import "server-only";

import { l, type Project, projects, sectorLabels, skillName, skills, statusLabels } from "@content";

import type { CardData } from "@/components/projects/project-card";
import type { AppLocale } from "@/i18n/routing";
import { projectCover } from "@/lib/project-images";

/** Content → localized, serialisable view data for cards and filters (no content in the client). */
export function toCardData(project: Project, locale: AppLocale): CardData {
  return {
    slug: project.slug,
    name: l(project.name, locale),
    tagline: l(project.tagline, locale),
    status: project.status,
    statusLabel: l(statusLabels[project.status], locale),
    year: project.year,
    sector: project.sector,
    tech: project.tech,
    techNames: project.tech.map(skillName),
    cover: projectCover(project.slug),
  };
}

export function allCards(locale: AppLocale): CardData[] {
  return projects.map((p) => toCardData(p, locale));
}

type Option = { value: string; label: string };

/** Only values that occur in at least one project, in a stable order. */
export function filterOptions(locale: AppLocale): {
  status: Option[];
  sector: Option[];
  tech: Option[];
} {
  const used = <T extends string>(values: T[]) => [...new Set(values)];
  const status = used(projects.map((p) => p.status)).map((value) => ({
    value,
    label: l(statusLabels[value], locale),
  }));
  const sector = used(projects.map((p) => p.sector)).map((value) => ({
    value,
    label: l(sectorLabels[value], locale),
  }));
  const usedTech = new Set(projects.flatMap((p) => p.tech));
  const tech = skills
    .filter((s) => usedTech.has(s.key))
    .map((s) => ({ value: s.key, label: s.name }));
  return { status, sector, tech };
}

/** How many projects use a technology (skills map counts). */
export function projectCountByTech(): Map<string, number> {
  const counts = new Map<string, number>();
  for (const p of projects) for (const t of p.tech) counts.set(t, (counts.get(t) ?? 0) + 1);
  return counts;
}
