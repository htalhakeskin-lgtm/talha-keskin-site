import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import sharp from "sharp";
import { describe, expect, it } from "vitest";

/**
 * The photo files themselves (PLAN.md §5.4). Runs on whatever is in src/assets/profile, so a
 * replacement photo that is too small or reused in both roles fails here before it ships.
 */
const HERO = "src/assets/profile/hero.jpg";
const ABOUT = "src/assets/profile/about.jpg";

const sha = (path: string) => createHash("sha256").update(readFileSync(path)).digest("hex");

describe("profile photos", () => {
  it("BR-IMG-001: hero and about are two different files", () => {
    expect(sha(HERO)).not.toBe(sha(ABOUT));
  });

  it("BR-IMG-003: hero is a ≥ 1600 × 2000 portrait (4:5)", async () => {
    const { width, height } = await sharp(HERO).metadata();
    expect(width).toBeGreaterThanOrEqual(1600);
    expect(height).toBeGreaterThanOrEqual(2000);
    expect(width / height).toBeCloseTo(4 / 5, 1);
  });

  it("BR-IMG-003: about is a ≥ 1800 × 1200 landscape (3:2)", async () => {
    const { width, height } = await sharp(ABOUT).metadata();
    expect(width).toBeGreaterThanOrEqual(1800);
    expect(height).toBeGreaterThanOrEqual(1200);
    expect(width / height).toBeCloseTo(3 / 2, 1);
  });

  it("carries no location data (EXIF GPS)", async () => {
    for (const path of [HERO, ABOUT]) {
      const { exif } = await sharp(path).metadata();
      expect(exif?.includes(Buffer.from("GPS")) ?? false, path).toBe(false);
    }
  });
});
