"use client";

import { useSearchParams } from "next/navigation";

import { Link } from "@/i18n/navigation";
import {
  isEmptyFilter,
  matchesFilter,
  parseFilter,
  type ProjectFilter,
  toggledQuery,
} from "@/lib/project-filter";

import { type CardData, ProjectCard } from "./project-card";

/**
 * Filterable project list (REQ-006, BR-PRJ-003). The filter lives in the URL; chips are links,
 * so the back button, shared links and middle-click all work. Rendered inside <Suspense> with
 * the full, unfiltered list as fallback: without JavaScript every project is still listed.
 */
type Option = { value: string; label: string };

export type ExplorerLabels = {
  filters: string;
  status: string;
  sector: string;
  tech: string;
  techMore: string;
  clear: string;
  emptyTitle: string;
  emptyBody: string;
  count: string[]; // [one, other] with "#" for the number
  moreTech: string; // "+#"
};

type Props = {
  items: CardData[];
  status: Option[];
  sector: Option[];
  tech: Option[];
  labels: ExplorerLabels;
};

function chipClass(active: boolean) {
  return `inline-flex min-h-11 items-center rounded-sm border px-3 text-sm ${
    active
      ? "border-foreground bg-foreground text-background"
      : "border-border-strong/60 hover:border-foreground"
  }`;
}

function ChipGroup({
  name,
  options,
  filterKey,
  filter,
}: {
  name: string;
  options: Option[];
  filterKey: keyof ProjectFilter;
  filter: ProjectFilter;
}) {
  return (
    <fieldset>
      <legend className="eyebrow">{name}</legend>
      <ul className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const active = filter[filterKey] === option.value;
          return (
            <li key={option.value}>
              <Link
                href={{
                  pathname: "/projects",
                  query: toggledQuery(filter, filterKey, option.value),
                }}
                scroll={false}
                aria-current={active ? "true" : undefined}
                className={chipClass(active)}
              >
                {option.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

export function ProjectGrid({ items, moreTech }: { items: readonly CardData[]; moreTech: string }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.slug}>
          <ProjectCard
            project={item}
            headingLevel={2}
            moreTechLabel={(n) => moreTech.replace("#", String(n))}
          />
        </li>
      ))}
    </ul>
  );
}

export function ProjectsExplorer({ items, status, sector, tech, labels }: Props) {
  const params = useSearchParams();
  const filter = parseFilter(params, {
    status: new Set(status.map((o) => o.value)),
    sector: new Set(sector.map((o) => o.value)),
    tech: new Set(tech.map((o) => o.value)),
  });
  const visible = items.filter((item) => matchesFilter(item, filter));
  const [one = "#", other = "#"] = labels.count;
  const countText = (visible.length === 1 ? one : other).replace("#", String(visible.length));
  const activeTech = tech.find((o) => o.value === filter.tech);

  return (
    <div>
      <section aria-label={labels.filters} className="grid gap-6 border-y py-6 lg:grid-cols-2">
        <ChipGroup name={labels.status} options={status} filterKey="status" filter={filter} />
        <ChipGroup name={labels.sector} options={sector} filterKey="sector" filter={filter} />
        <details className="lg:col-span-2" open={Boolean(activeTech)}>
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-medium">
            {labels.techMore}
            {activeTech ? (
              <span className="ml-2 font-mono text-sm text-accent">· {activeTech.label}</span>
            ) : null}
          </summary>
          <div className="mt-3">
            <ChipGroup name={labels.tech} options={tech} filterKey="tech" filter={filter} />
          </div>
        </details>
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-sm text-muted-foreground" aria-live="polite">
          {countText}
        </p>
        {!isEmptyFilter(filter) ? (
          <Link
            href="/projects"
            scroll={false}
            className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4"
          >
            {labels.clear}
          </Link>
        ) : null}
      </div>

      <div className="mt-6">
        {visible.length > 0 ? (
          <ProjectGrid items={visible} moreTech={labels.moreTech} />
        ) : (
          <div className="rounded-md border border-dashed p-8 text-center">
            <p className="text-lg font-medium">{labels.emptyTitle}</p>
            <p className="mt-2 text-muted-foreground">{labels.emptyBody}</p>
            <Link
              href="/projects"
              scroll={false}
              className="mt-4 inline-flex min-h-11 items-center rounded-md bg-primary px-5 font-medium text-primary-foreground"
            >
              {labels.clear}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
