import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { me, projects, skills, story, workProcess } from "./index";
import { privacySections } from "./legal/privacy";
import type { Localized } from "./schema";

/** Every { tr, en } object anywhere in a value. */
function localizedIn(value: unknown, path = "$"): [string, Localized][] {
  if (Array.isArray(value)) return value.flatMap((v, i) => localizedIn(v, `${path}[${String(i)}]`));
  if (typeof value !== "object" || value === null) return [];
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record).sort().join(",");
  if (keys === "en,tr") return [[path, record as Localized]];
  return Object.entries(record).flatMap(([k, v]) => localizedIn(v, `${path}.${k}`));
}

describe("content (REQ-003)", () => {
  const all = { me, projects, story, workProcess, privacySections };

  it("BR-I18N-001: every localized field is filled in both languages", () => {
    const fields = localizedIn(all);
    expect(fields.length).toBeGreaterThan(100);
    for (const [path, text] of fields) {
      expect(text.tr.trim(), `${path}.tr`).not.toBe("");
      expect(text.en.trim(), `${path}.en`).not.toBe("");
    }
  });

  it("BR-I18N-001: English text is not a copy of the Turkish text with Turkish-only letters", () => {
    for (const [path, text] of localizedIn(all)) {
      // Proper names (Börekçilik, Dokuz Eylül, Adapazarı) may keep Turkish letters; full sentences may not.
      const words = text.en.split(/\s+/).length;
      if (words < 6) continue;
      const turkishOnly = (text.en.match(/[ğışĞİŞ]/g) ?? []).length;
      expect(turkishOnly, `${path}.en looks Turkish: ${text.en.slice(0, 60)}`).toBeLessThan(4);
    }
  });

  it("has the 15 projects of the plan and no anniversary project (K-09)", () => {
    expect(projects).toHaveLength(15);
    expect(projects.map((p) => p.slug)).not.toContain("yildonumu");
  });

  it("BR-I18N-006: technologies come from the dictionary", () => {
    const keys = new Set(skills.map((s) => s.key));
    for (const p of projects)
      for (const t of p.tech) expect(keys.has(t), `${p.slug}: ${t}`).toBe(true);
  });

  it("BR-PRJ-001: no live address means no iframe preview", () => {
    for (const p of projects) {
      if (!p.liveUrl) expect(p.preview.mode, p.slug).toBe("screenshots");
    }
  });

  it("BR-PRJ-002: at most 4 featured projects, none in development", () => {
    const featured = projects.filter((p) => p.featured);
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.length).toBeLessThanOrEqual(4);
    for (const p of featured) expect(p.status, p.slug).not.toBe("in-progress");
  });

  it("Q-02 corrections are applied (EduNex PostgreSQL + JWT, Acutus Demucs, graduated)", () => {
    const edunex = projects.find((p) => p.slug === "edunex");
    expect(edunex?.tech).toEqual(expect.arrayContaining(["postgresql", "jwt"]));
    expect(edunex?.tech).not.toContain("mysql");
    expect(projects.find((p) => p.slug === "acutus")?.tech).toContain("demucs");
    expect(me.education.graduated).toBe(true);
  });

  it("story stops point at existing projects", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const stop of story) for (const s of stop.projects) expect(slugs.has(s), s).toBe(true);
  });
});

/** Turkish phone numbers in any common spelling: +90 5xx…, 05xx…, 5xx xxx xx xx. */
const PHONE = /(?:\+?90[\s.-]?)?\(?0?5\d{2}\)?[\s.-]?\d{3}[\s.-]?\d{2}[\s.-]?\d{2}\b/;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.(ts|tsx|json|md|css)$/.test(name) && !name.endsWith(".test.ts") ? [path] : [];
  });
}

describe("BR-ICR-001: no phone number anywhere in the site", () => {
  it("the content model has no phone field", () => {
    expect(JSON.stringify(me).toLowerCase()).not.toMatch(/phone|telefon|whatsapp/);
  });

  it("no phone number in content, messages or source", () => {
    for (const file of [...files("content"), ...files("messages"), ...files("src")]) {
      const text = readFileSync(file, "utf8");
      expect(PHONE.exec(text)?.[0], file).toBeUndefined();
    }
  });

  it("the pattern does catch the usual spellings", () => {
    for (const sample of ["+90 532 123 45 67", "0532 123 45 67", "05321234567", "+905321234567"]) {
      expect(PHONE.test(sample), sample).toBe(true);
    }
    expect(PHONE.test("5.600+ sayfa · 7.100+ test")).toBe(false);
  });
});
