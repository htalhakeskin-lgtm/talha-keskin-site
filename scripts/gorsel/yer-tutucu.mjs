// Placeholder profile photos (PLAN.md §5.4, D-04). Neutral, concept-coloured silhouettes with no
// face and no text, so nobody mistakes them for the real photo. Replace the two files with real
// photos of the same name and size class (README → "Fotoğrafı değiştirme"); no code change needed.
// Usage: node scripts/gorsel/yer-tutucu.mjs
import { mkdir } from "node:fs/promises";

import sharp from "sharp";

const OUT = "src/assets/profile";
const PAPER = "#ece9e2";
const GRID = "#e1ddd3";
const SHAPE = "#cfcabd";

function svg(width, height, { cx, headY, headR, shoulderY }) {
  const lines = [];
  for (let x = 0; x <= width; x += 64) lines.push(`<path d="M${x} 0V${height}"/>`);
  for (let y = 0; y <= height; y += 64) lines.push(`<path d="M0 ${y}H${width}"/>`);
  const w = headR * 3.4;
  const body = `M${cx - w} ${height} C${cx - w} ${shoulderY + headR * 0.6} ${cx - headR * 1.3} ${shoulderY} ${cx} ${shoulderY} C${cx + headR * 1.3} ${shoulderY} ${cx + w} ${shoulderY + headR * 0.6} ${cx + w} ${height} Z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="100%" height="100%" fill="${PAPER}"/>
  <g stroke="${GRID}" stroke-width="2">${lines.join("")}</g>
  <circle cx="${cx}" cy="${headY}" r="${headR}" fill="${SHAPE}"/>
  <path d="${body}" fill="${SHAPE}"/>
</svg>`;
}

await mkdir(OUT, { recursive: true });
const jobs = [
  // Hero: portrait 4:5, ≥ 1600 × 2000 (PLAN.md §11.6)
  ["hero.jpg", 1600, 2000, { cx: 800, headY: 820, headR: 300, shoulderY: 1260 }],
  // About: landscape 3:2, ≥ 1800 × 1200, a wider crop (GK-03: a different file and framing)
  ["about.jpg", 1800, 1200, { cx: 1180, headY: 470, headR: 210, shoulderY: 780 }],
];
for (const [name, width, height, shape] of jobs) {
  await sharp(Buffer.from(svg(width, height, shape)))
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${OUT}/${name}`);
  console.log(`${OUT}/${name} ${width}×${height}`);
}
