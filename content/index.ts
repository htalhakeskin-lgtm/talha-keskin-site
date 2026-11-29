import { z } from "zod";

import { experienceRaw } from "./experience";
import { processRaw } from "./process";
import { profileRaw } from "./profile";
import { projectsRaw } from "./projects";
import {
  type Experience,
  experience,
  type Localized,
  processStep,
  profile,
  type Project,
  project,
  type Skill,
  skill,
} from "./schema";
import { skillGroups, skillsRaw } from "./skills";

/**
 * The single entry point for content (REQ-003). Everything is validated when the module loads,
 * so a missing translation or an unknown technology key fails `next build` and the tests.
 */

function parse<T>(schema: z.ZodType<T>, value: unknown, what: string): T {
  const result = schema.safeParse(value);
  if (!result.success) throw new Error(`content/${what}: ${z.prettifyError(result.error)}`);
  return result.data;
}

export const skills: Skill[] = parse(z.array(skill), skillsRaw, "skills.ts");
const skillKeys = new Set(skills.map((s) => s.key));

export const projects: Project[] = parse(
  z.array(project).superRefine((list, ctx) => {
    const seen = new Set<string>();
    for (const p of list) {
      if (seen.has(p.slug)) ctx.addIssue({ code: "custom", message: `duplicate slug ${p.slug}` });
      seen.add(p.slug);
      for (const key of p.tech) {
        if (!skillKeys.has(key))
          ctx.addIssue({
            code: "custom",
            message: `${p.slug}: unknown tech "${key}" (BR-I18N-006)`,
          });
      }
      if (p.preview.mode === "iframe" && !p.liveUrl)
        ctx.addIssue({
          code: "custom",
          message: `${p.slug}: iframe preview needs liveUrl (BR-PRJ-001)`,
        });
    }
    const featured = list.filter((p) => p.featured);
    if (featured.length > 4)
      ctx.addIssue({ code: "custom", message: "at most 4 featured projects (BR-PRJ-002)" });
    for (const p of featured) {
      if (p.status === "in-progress")
        ctx.addIssue({
          code: "custom",
          message: `${p.slug}: in-progress cannot be featured (BR-PRJ-002)`,
        });
    }
  }),
  projectsRaw,
  "projects.ts",
);
const projectSlugs = new Set(projects.map((p) => p.slug));

export const story: Experience[] = parse(
  z.array(experience).superRefine((list, ctx) => {
    for (const stop of list)
      for (const slug of stop.projects)
        if (!projectSlugs.has(slug))
          ctx.addIssue({ code: "custom", message: `${stop.key}: unknown project "${slug}"` });
  }),
  experienceRaw,
  "experience.ts",
);

export const workProcess = parse(z.array(processStep), processRaw, "process.ts");
export const me = parse(profile, profileRaw, "profile.ts");
export { skillGroups };
export { sectorLabels, statusLabels } from "./labels";
export type { Experience, Localized, Project, Skill };

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function skillName(key: string): string {
  return skills.find((s) => s.key === key)?.name ?? key;
}

/** Text in the visitor's language. */
export function l(text: Localized, locale: "tr" | "en"): string {
  return text[locale];
}
