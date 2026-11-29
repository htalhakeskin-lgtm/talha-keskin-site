/**
 * `pnpm cv:pdf` (REQ-010, PLAN.md §5.3): prints /tr/cv/yazdir and /en/cv/print of the current
 * production build to public/cv/hasan-talha-keskin-cv-{tr,en}.pdf and records a hash of the
 * sources, so CI can warn when the content changed but the PDFs did not (BR-CV-004).
 * Run after a build made with the PRODUCTION address:
 *   NEXT_PUBLIC_SITE_URL=https://talha-keskin.vercel.app pnpm build && pnpm cv:pdf
 * Fails if the page still links to localhost, if a PDF is over 300 KB (P-05) or longer than two
 * pages (BR-CV-002).
 */
import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";

import { chromium } from "@playwright/test";

import { cvSourceHash } from "./cv-source-hash";

const PORT = 3217;
const BASE = `http://localhost:${String(PORT)}`;
const MAX_BYTES = 300 * 1024;
const PAGES = { tr: "/tr/cv/yazdir", en: "/en/cv/print" } as const;

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`${BASE}/tr`)).ok) return;
    } catch {
      // not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("next start did not come up");
}

async function main() {
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--port", String(PORT)],
    {
      stdio: "ignore",
    },
  );
  try {
    await waitForServer();
    const browser = await chromium.launch();
    for (const [locale, path] of Object.entries(PAGES)) {
      const page = await browser.newPage();
      await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
      const text = await page.locator("article").innerText();
      if (/localhost|127\.0\.0\.1/.test(text)) {
        throw new Error(
          "The CV links to localhost: build with NEXT_PUBLIC_SITE_URL set to the production address.",
        );
      }
      await page.evaluate(() => document.fonts.ready);
      await page.emulateMedia({ media: "print" });
      const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
      const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
      const file = `public/cv/hasan-talha-keskin-cv-${locale}.pdf`;
      await writeFile(file, pdf);
      console.log(
        `${file}: ${String(Math.round(pdf.byteLength / 1024))} KB, ${String(pages)} page(s)`,
      );
      if (pdf.byteLength > MAX_BYTES) throw new Error(`${file} is over 300 KB (P-05)`);
      if (pages > 2) throw new Error(`${file} has ${String(pages)} pages; at most 2 (BR-CV-002)`);
      await page.close();
    }
    await browser.close();
    await writeFile("public/cv/cv-source.sha256", `${await cvSourceHash()}\n`);
  } finally {
    server.kill();
  }
}

void main();
