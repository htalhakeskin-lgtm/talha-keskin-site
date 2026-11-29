import Image from "next/image";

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
  cover: { src: string; width: number; height: number; blurDataURL: string } | null;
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
 * Fallback cover when a project has no screenshot yet (BR-IMG-005, docs/proje-gorselleri.md):
 * the project name set as a spec-sheet plate. Decorative — the card's heading names the project.
 */
export function ProjectCoverPlate({ name, large = false }: { name: string; large?: boolean }) {
  return (
    <div
      aria-hidden="true"
      // Large (featured lead): image left, text right on wide screens.
      className={`spec-grid flex aspect-[16/10] shrink-0 items-end border-b bg-surface-muted p-4 md:p-6 ${
        large ? "lg:w-3/5 lg:border-r lg:border-b-0" : ""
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
  headingLevel = 3,
  moreTechLabel,
}: {
  project: CardData;
  large?: boolean;
  /** h2 on the project list (directly under the h1), h3 inside a home page section. */
  headingLevel?: 2 | 3;
  moreTechLabel: (count: number) => string;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const shown = project.techNames.slice(0, MAX_TECH);
  const hidden = project.techNames.length - shown.length;
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-md border bg-surface transition-colors hover:border-border-strong ${
        large ? "lg:flex-row" : ""
      }`}
    >
      {project.cover ? (
        <div
          className={`relative aspect-[16/10] shrink-0 overflow-hidden border-b bg-surface-muted ${
            large ? "lg:w-3/5 lg:border-r lg:border-b-0" : ""
          }`}
        >
          <Image
            src={project.cover.src}
            alt=""
            fill
            placeholder="blur"
            blurDataURL={project.cover.blurDataURL}
            sizes={
              large
                ? "(min-width: 1024px) 40vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover object-top transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none"
          />
        </div>
      ) : (
        <ProjectCoverPlate name={project.name} large={large} />
      )}
      <div className={`flex flex-1 flex-col p-5 ${large ? "lg:justify-center lg:p-8" : ""}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
          <span>{project.year ?? "—"}</span>
          <StatusBadge status={project.status} label={project.statusLabel} />
        </div>
        <Heading className={`mt-3 font-medium ${large ? "text-2xl" : "text-xl"}`}>
          <Link
            href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.name}
          </Link>
        </Heading>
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
