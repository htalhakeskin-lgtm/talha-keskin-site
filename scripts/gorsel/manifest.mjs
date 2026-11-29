// `pnpm gorsel:manifest` (D-09, docs/proje-gorselleri.md, BR-IMG-005…007):
// - checks every file in public/projects/<slug>/ against the naming rule and fails on anything else
//   (a misnamed file is never silently ignored),
// - strips metadata (EXIF / GPS / XMP) by re-encoding files that carry any,
// - writes content/generated/project-images.json: width, height and a tiny blur preview per image.
// Runs before every build; the JSON is committed so type checks and tests work without a build.
import { mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";

import sharp from "sharp";

const ROOT = "public/projects";
const OUT = "content/generated/project-images.json";
const NAME = /^(cover|desktop-(0[1-8])|mobile-(0[1-6]))\.(png|jpe?g|webp)$/;
const MAX_BYTES = 5 * 1024 * 1024;

const projectsSource = await readFile("content/projects.ts", "utf8");
const slugs = new Set(
  [...projectsSource.matchAll(/^\s{4}slug: "([a-z0-9-]+)",$/gm)].map((m) => m[1]),
);

const errors = [];
const manifest = {};

let dirs = [];
try {
  dirs = (await readdir(ROOT, { withFileTypes: true })).filter((d) => d.isDirectory());
} catch {
  dirs = [];
}

for (const dir of dirs) {
  const slug = dir.name;
  if (!slugs.has(slug)) {
    errors.push(`${ROOT}/${slug}: no project with this slug in content/projects.ts`);
    continue;
  }
  const entry = { cover: null, desktop: [], mobile: [] };
  for (const file of (await readdir(join(ROOT, slug))).sort()) {
    const path = join(ROOT, slug, file);
    const match = NAME.exec(file);
    if (!match) {
      errors.push(`${path}: name must be cover / desktop-NN / mobile-NN (.png .jpg .webp)`);
      continue;
    }
    const buffer = await readFile(path);
    if (buffer.byteLength > MAX_BYTES) errors.push(`${path}: larger than 5 MB`);
    const meta = await sharp(buffer).metadata();
    if (meta.exif || meta.xmp || meta.iptc) {
      // Re-encode without metadata (keeps the format); rotate() bakes in the EXIF orientation first.
      const clean = await sharp(buffer).rotate().toFormat(meta.format, { quality: 90 }).toBuffer();
      await writeFile(`${path}.tmp`, clean);
      await rename(`${path}.tmp`, path);
      console.log(`metadata removed: ${path}`);
    }
    const blur = await sharp(buffer).resize(16).webp({ quality: 40 }).toBuffer();
    const image = {
      src: `/projects/${slug}/${file}`,
      width: meta.autoOrient?.width ?? meta.width,
      height: meta.autoOrient?.height ?? meta.height,
      blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    };
    if (match[1] === "cover") entry.cover = image;
    else if (match[2]) entry.desktop.push(image);
    else entry.mobile.push(image);
  }
  manifest[slug] = entry;
}

if (errors.length > 0) {
  console.error(errors.map((e) => `✖ ${e}`).join("\n"));
  process.exit(1);
}

await mkdir("content/generated", { recursive: true });
const sorted = Object.fromEntries(
  Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b, "en")),
);
await writeFile(OUT, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`${OUT}: ${String(Object.keys(sorted).length)} projects with images`);
