/**
 * `pnpm cv:check` (BR-CV-004): warns (GitHub annotation, exit 0) when the CV sources changed
 * after the PDFs were last generated. Regenerate with `pnpm build && pnpm cv:pdf`.
 */
import { readFile } from "node:fs/promises";

import { cvSourceHash } from "./cv-source-hash";

async function main() {
  const recorded = (await readFile("public/cv/cv-source.sha256", "utf8").catch(() => "")).trim();
  const current = await cvSourceHash();
  if (recorded === current) {
    console.log("CV PDFs are up to date with the content.");
    return;
  }
  console.log(
    "::warning title=CV PDF out of date::Content changed since the CV PDFs were generated. Run `pnpm build && pnpm cv:pdf` and commit public/cv/.",
  );
}

void main();
