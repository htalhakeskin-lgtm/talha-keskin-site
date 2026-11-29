/**
 * `pnpm screenshots:projects` (D-09, BR-IMG-007): captures desktop-01 (1440 × 900 @2x) and
 * mobile-01 (390 × 844 @2x) for every project WITH a live address, as WebP, into
 * public/projects/<slug>/. Never overwrites an existing file (the owner's own images win) and never
 * touches projects without a live address (only the owner's redacted images are used there).
 */
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";

import { chromium } from "@playwright/test";
import sharp from "sharp";

import { projectsRaw } from "../../content/projects";

const SHOTS = [
  { file: "desktop-01.webp", viewport: { width: 1440, height: 900 }, isMobile: false },
  { file: "mobile-01.webp", viewport: { width: 390, height: 844 }, isMobile: true },
] as const;

async function main() {
  const only = process.argv.slice(2);
  const browser = await chromium.launch();
  try {
    for (const project of projectsRaw) {
      if (!project.liveUrl) continue;
      if (only.length > 0 && !only.includes(project.slug)) continue;
      const dir = `public/projects/${project.slug}`;
      await mkdir(dir, { recursive: true });
      for (const shot of SHOTS) {
        const path = `${dir}/${shot.file}`;
        if (existsSync(path)) {
          console.log(`skip ${path} (exists)`);
          continue;
        }
        const context = await browser.newContext({
          viewport: shot.viewport,
          deviceScaleFactor: 2,
          isMobile: shot.isMobile,
          hasTouch: shot.isMobile,
          locale: "tr-TR",
          timezoneId: "Europe/Istanbul",
          reducedMotion: "reduce",
        });
        const page = await context.newPage();
        await page.goto(project.liveUrl, { waitUntil: "networkidle", timeout: 60_000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(800); // late hero images and map tiles
        const png = await page.screenshot({ type: "png" });
        await sharp(png).webp({ quality: 82 }).toFile(path);
        console.log(`saved ${path}`);
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
}

void main();
