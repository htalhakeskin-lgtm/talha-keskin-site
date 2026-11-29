import { Link } from "@/i18n/navigation";

/**
 * Presentational project pieces shared by server pages and the client-side filter. No hooks and
 * no content imports here: callers pass already-localized strings (small client bundle).
 */

export type CardData = {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  statusLabel: string;
  year: number | null;
  sector: string;
  tech: readonly string[]; // keys, for filtering
  techNames: readonly string[]; // display names, in the same order
};

/** BR-PRJ-004: the status is visible on every card and detail page. "Live" carries the accent dot. */
export function StatusBadge({ status, label }: { status: string; label: string }) {
  const live = status === "live";
  const dashed = status === "in-progress";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-sm border px-2 py-0.5 font-mono text-xs ${
        live ? "bg-surface text-foreground" : "text-muted-foreground"
      } ${dashed ? "border-dashed" : ""}`}
    >
      {live ? <span aria-hidden="true" className="size-2 rounded-full bg-accent" /> : null}
      {label}
    </span>
  );
}

/**
 * Cover until real screenshots arrive (D-09, docs/proje-gorselleri.md): the project name set as a
 * spec-sheet plate. Decorative — the card's heading already names the project.
 */
export function ProjectCoverPlate({ name, large = false }: { name: string; large?: boolean }) {
  return (
    <div
      aria-hidden="true"
      // Large (featured lead): the cover grows to fill the card next to the stacked small cards.
      className={`spec-grid flex aspect-[16/10] items-end border-b bg-surface-muted p-4 md:p-6 ${
        large ? "lg:aspect-auto lg:min-h-0 lg:flex-1" : ""
      }`}
    >
      <span
        className={`font-mono leading-tight text-muted-foreground ${large ? "text-2xl md:text-3xl" : "text-lg"}`}
      >
        {name}
      </span>
    </div>
  );
}

const MAX_TECH = 4;

export function ProjectCard({
  project,
  large = false,
  moreTechLabel,
}: {
  project: CardData;
  large?: boolean;
  moreTechLabel: (count: number) => string;
}) {
  const shown = project.techNames.slice(0, MAX_TECH);
  const hidden = project.techNames.length - shown.length;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-md border bg-surface transition-colors hover:border-border-strong">
      <ProjectCoverPlate name={project.name} large={large} />
      <div className={`flex flex-col p-5 ${large ? "" : "flex-1"}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
          <span>{project.year ?? "—"}</span>
          <StatusBadge status={project.status} label={project.statusLabel} />
        </div>
        <h3 className={`mt-3 font-medium ${large ? "text-2xl" : "text-xl"}`}>
          <Link
            href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{project.tagline}</p>
        {shown.length > 0 ? (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {shown.map((name) => (
              <li key={name} className="rounded-sm bg-surface-muted px-2 py-0.5 font-mono text-xs">
                {name}
              </li>
            ))}
            {hidden > 0 ? (
              <li className="px-1 py-0.5 font-mono text-xs text-muted-foreground">
                {moreTechLabel(hidden)}
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>
      {/* Visible focus for the stretched link (the whole card is the target). */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-md ring-accent ring-offset-2 group-has-[a:focus-visible]:ring-2"
      />
    </article>
  );
}
