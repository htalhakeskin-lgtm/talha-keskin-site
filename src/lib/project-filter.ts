/**
 * Project list filter (REQ-006, BR-PRJ-003): the state lives in the URL (?status=…&sector=…
 * &tech=…) so the back button and shared links work. Unknown values are ignored, never an error.
 * Dependency-free on purpose: it runs in the browser (no Zod in the client bundle).
 */
export type ProjectFilter = { status?: string; sector?: string; tech?: string };

export type FilterableProject = { status: string; sector: string; tech: readonly string[] };

type Params = URLSearchParams | Record<string, string | string[] | undefined>;

function first(params: Params, key: string): string | undefined {
  const value = params instanceof URLSearchParams ? params.get(key) : params[key];
  const one = Array.isArray(value) ? value[0] : value;
  return one && one.length <= 40 ? one : undefined;
}

export type KnownValues = {
  status: ReadonlySet<string>;
  sector: ReadonlySet<string>;
  tech: ReadonlySet<string>;
};

export function parseFilter(params: Params, known: KnownValues): ProjectFilter {
  const filter: ProjectFilter = {};
  const status = first(params, "status");
  const sector = first(params, "sector");
  const tech = first(params, "tech");
  if (status && known.status.has(status)) filter.status = status;
  if (sector && known.sector.has(sector)) filter.sector = sector;
  if (tech && known.tech.has(tech)) filter.tech = tech;
  return filter;
}

export function matchesFilter(project: FilterableProject, filter: ProjectFilter): boolean {
  if (filter.status && project.status !== filter.status) return false;
  if (filter.sector && project.sector !== filter.sector) return false;
  if (filter.tech && !project.tech.includes(filter.tech)) return false;
  return true;
}

/** The query for a filter with one key toggled: selecting the active value clears it. */
export function toggledQuery(
  filter: ProjectFilter,
  key: keyof ProjectFilter,
  value: string,
): Record<string, string> {
  const next: ProjectFilter = { ...filter, [key]: filter[key] === value ? undefined : value };
  return Object.fromEntries(
    Object.entries(next).filter((entry): entry is [string, string] => Boolean(entry[1])),
  );
}

export function isEmptyFilter(filter: ProjectFilter): boolean {
  return !filter.status && !filter.sector && !filter.tech;
}
