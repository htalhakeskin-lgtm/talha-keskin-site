import { z } from "zod";

/**
 * Content schemas (PLAN.md §9, REQ-003). Every visitor-facing text is `{ tr, en }` and both
 * must be filled (BR-I18N-001). Technology names are never translated: they are keys into the
 * skills dictionary (BR-I18N-006). There is deliberately no phone field anywhere (BR-ICR-001).
 */
export const localized = z.object({
  tr: z.string().trim().min(1, "Türkçe metin boş"),
  en: z.string().trim().min(1, "English text is empty"),
});
export type Localized = z.infer<typeof localized>;

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "küçük harf, rakam ve tire");
const httpsUrl = z.url().refine((url) => url.startsWith("https://"), "https only");
/** "2026" or "2026-07": months only where the source states them (no invented dates). */
const yearMonth = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "YYYY or YYYY-MM");

export const projectStatus = z.enum(["live", "demo", "completed", "in-progress", "academic"]);
export type ProjectStatus = z.infer<typeof projectStatus>;

export const sectorKey = z.enum([
  "food",
  "government",
  "education",
  "real-estate",
  "health",
  "beauty",
  "wellness",
  "hospitality",
  "logistics",
  "finance",
  "music",
  "productivity",
  "events",
]);
export type SectorKey = z.infer<typeof sectorKey>;

export const projectKind = z.enum(["web", "desktop", "mobile"]);

export const skillGroupKey = z.enum([
  "frontend",
  "backend",
  "data",
  "mobile-desktop",
  "quality",
  "auth-payments",
  "ops",
  "maps-charts",
]);
export type SkillGroupKey = z.infer<typeof skillGroupKey>;

export const skill = z.object({
  key: slug,
  name: z.string().min(1),
  group: skillGroupKey,
});
export type Skill = z.infer<typeof skill>;

export const project = z
  .object({
    slug,
    name: localized,
    tagline: localized, // one line under the name (cards, meta description)
    status: projectStatus,
    statusNote: localized.optional(), // "academic project at first", "target: Q1 2027 store release"
    year: z.number().int().min(2020).max(2030).nullable(),
    sector: sectorKey,
    kind: projectKind,
    role: localized,
    organization: localized.optional(), // where the work was done (internship, team)
    tech: z.array(slug), // keys into skills
    summary: localized,
    highlights: z.array(localized).min(1), // what I built
    decisions: z.array(localized), // engineering decisions worth showing
    metrics: z.array(localized), // only measured facts
    liveUrl: httpsUrl.optional(),
    preview: z.object({ mode: z.enum(["iframe", "screenshots"]) }),
    featured: z.boolean(),
  })
  .strict();
export type Project = z.infer<typeof project>;

export const experience = z
  .object({
    key: slug,
    start: yearMonth,
    end: yearMonth.nullable(), // null = ongoing
    title: localized,
    place: localized,
    body: localized,
    projects: z.array(slug), // related project slugs
  })
  .strict();
export type Experience = z.infer<typeof experience>;

export const processStep = z
  .object({ key: slug, title: localized, body: localized, proof: localized })
  .strict();
export type ProcessStep = z.infer<typeof processStep>;

export const profile = z
  .object({
    name: z.string().min(1),
    title: localized,
    intro: localized,
    location: localized,
    email: z.email(),
    github: httpsUrl,
    linkedin: httpsUrl,
    availability: z.object({ open: z.boolean(), text: localized }),
    education: z.object({
      school: localized,
      program: localized,
      start: z.number().int(),
      end: z.number().int(),
      graduated: z.boolean(),
      courses: localized,
    }),
    photo: z.object({ heroAlt: localized, aboutAlt: localized }),
  })
  .strict();
export type Profile = z.infer<typeof profile>;
