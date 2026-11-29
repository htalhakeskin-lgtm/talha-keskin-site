import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

/**
 * Quality gate 4 (S2+): every text / background token pair used by the design meets WCAG AA.
 * Values are read from globals.css, so changing a token re-runs the check.
 */
const css = readFileSync("src/app/globals.css", "utf8");
const root = css.slice(css.indexOf(":root {"), css.indexOf("}", css.indexOf(":root {")));
const token = (name: string): string => {
  const match = new RegExp(String.raw`--${name}:\s*(#[0-9a-fA-F]{6})`).exec(root);
  if (!match?.[1]) throw new Error(`token --${name} not found`);
  return match[1];
};

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const v = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return ((x ?? 0) + 0.05) / ((y ?? 0) + 0.05);
}

// [text token, background token, minimum ratio]: 4.5 for text, 3 for UI boundaries.
const PAIRS: [string, string, number][] = [
  ["foreground", "background", 4.5],
  ["foreground", "surface", 4.5],
  ["foreground", "surface-muted", 4.5],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "surface", 4.5],
  ["muted-foreground", "surface-muted", 4.5],
  ["accent", "background", 4.5],
  ["accent", "surface", 4.5],
  ["accent", "surface-muted", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["on-ink", "ink-section", 4.5],
  ["on-ink-muted", "ink-section", 4.5],
  ["border-strong", "background", 3],
  ["border-strong", "surface", 3],
  ["border-strong", "surface-muted", 3],
];

describe("colour contrast (WCAG 2.2 AA)", () => {
  for (const [fg, bg, min] of PAIRS) {
    it(`--${fg} on --${bg} ≥ ${String(min)}:1`, () => {
      expect(ratio(token(fg), token(bg))).toBeGreaterThanOrEqual(min);
    });
  }
});
