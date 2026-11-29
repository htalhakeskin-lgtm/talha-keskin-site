import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

/** Everything the CV is printed from (BR-CV-004). */
const SOURCES = [
  "content/profile.ts",
  "content/experience.ts",
  "content/projects.ts",
  "content/skills.ts",
  "content/labels.ts",
  "messages/tr.json",
  "messages/en.json",
  "src/app/[locale]/cv/print/page.tsx",
];

export async function cvSourceHash(): Promise<string> {
  const hash = createHash("sha256");
  for (const file of SOURCES) hash.update((await readFile(file, "utf8")).replace(/\r\n/g, "\n"));
  return hash.digest("hex");
}
