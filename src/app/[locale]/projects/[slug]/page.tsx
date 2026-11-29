import { getProject, l, me, projects, sectorLabels, skillName, statusLabels } from "@content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { JsonLd } from "@/components/common/safe-html";
import { ProjectCoverPlate, StatusBadge } from "@/components/projects/project-card";
import { Link } from "@/i18n/navigation";
import { type AppLocale, routing } from "@/i18n/routing";
import { jsonLd, localizedUrl, pageMetadata } from "@/lib/seo";

/**
 * SCR-003: project detail as a case study (X-PRT-01, REQ-007): context → what I built → key
 * decisions → measured facts; role, year, stack and the live link. The live preview desk
 * replaces the cover plate in D-08.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

type Props = PageProps<"/[locale]/projects/[slug]">;

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return { locale: locale as AppLocale, project };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, project } = await load(params);
  return pageMetadata({
    locale,
    href: { pathname: "/projects/[slug]", params: { slug: project.slug } },
    title: l(project.name, locale),
    description: l(project.tagline, locale),
  });
}

export default async function ProjectPage({ params }: Props) {
  const { locale, project } = await load(params);
  const t = await getTranslations({ locale, namespace: "Project" });
  const name = l(project.name, locale);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const href = { pathname: "/projects/[slug]" as const, params: { slug: project.slug } };

  const breadcrumb = jsonLd({
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("home"), item: localizedUrl(locale, "/") },
      {
        "@type": "ListItem",
        position: 2,
        name: t("projects"),
        item: localizedUrl(locale, "/projects"),
      },
      { "@type": "ListItem", position: 3, name, item: localizedUrl(locale, href) },
    ],
  });
  const work = jsonLd({
    "@type": "CreativeWork",
    name,
    description: l(project.tagline, locale),
    inLanguage: locale,
    url: localizedUrl(locale, href),
    ...(project.year ? { dateCreated: String(project.year) } : {}),
    keywords: project.tech.map(skillName).join(", "),
    author: { "@type": "Person", name: me.name, url: localizedUrl(locale, "/") },
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  });

  const facts: [string, React.ReactNode][] = [
    [
      t("status"),
      <StatusBadge
        key="s"
        status={project.status}
        label={l(statusLabels[project.status], locale)}
      />,
    ],
    [t("year"), project.year ?? "—"],
    [t("role"), l(project.role, locale)],
    ...(project.organization
      ? ([[t("organization"), l(project.organization, locale)]] as [string, string][])
      : []),
  ];

  return (
    <article className="mx-auto max-w-content px-4 py-10 md:px-8 md:py-14">
      <JsonLd json={breadcrumb} />
      <JsonLd json={work} />

      <nav aria-label={t("breadcrumb")} className="font-mono text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-x-2">
          <li>
            <Link
              href="/"
              className="inline-flex min-h-11 min-w-11 items-center hover:text-foreground"
            >
              {t("home")}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/projects"
              className="inline-flex min-h-11 min-w-11 items-center hover:text-foreground"
            >
              {t("projects")}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {name}
          </li>
        </ol>
      </nav>

      <header className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="eyebrow">
            {l(sectorLabels[project.sector], locale)}
            {project.year ? ` · ${String(project.year)}` : ""}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.02em] md:text-5xl">{name}</h1>
          <p className="mt-4 max-w-text text-lg text-muted-foreground">
            {l(project.tagline, locale)}
          </p>
          {project.statusNote ? (
            <p className="mt-3 font-mono text-sm">{l(project.statusNote, locale)}</p>
          ) : null}
        </div>
        {project.liveUrl ? (
          <div className="lg:col-span-4 lg:text-right">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border-strong px-5 font-medium hover:bg-surface"
            >
              {t("openSite")} <span aria-hidden="true">↗</span>
              <span className="sr-only">{t("newTab")}</span>
            </a>
          </div>
        ) : null}
      </header>

      <section aria-label={t("preview")} className="mt-10 overflow-hidden rounded-md border">
        <ProjectCoverPlate name={name} large />
        <p className="bg-surface px-4 py-3 text-sm text-muted-foreground md:px-6">
          {project.liveUrl ? t("imagesSoon") : t("noLiveUrl")}
        </p>
      </section>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <aside className="lg:order-2 lg:col-span-4">
          <h2 className="eyebrow">{t("facts")}</h2>
          <dl className="mt-4 divide-y border-y">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 py-3 text-sm">
                <dt className="text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            {project.tech.length > 0 ? (
              <div className="py-3 text-sm">
                <dt className="text-muted-foreground">{t("tech")}</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tech.map((key) => (
                      <li key={key}>
                        <Link
                          href={{ pathname: "/projects", query: { tech: key } }}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm bg-surface-muted px-2 font-mono text-xs hover:bg-border"
                        >
                          {skillName(key)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}
          </dl>
        </aside>

        <div className="lg:order-1 lg:col-span-8">
          <section aria-labelledby="ozet">
            <h2 id="ozet" className="eyebrow">
              {t("overview")}
            </h2>
            <p className="mt-4 max-w-text text-lg">{l(project.summary, locale)}</p>
          </section>

          <section aria-labelledby="yaptiklarim" className="mt-12">
            <h2 id="yaptiklarim" className="text-2xl font-medium">
              {t("highlights")}
            </h2>
            <ul className="mt-4 max-w-text space-y-3">
              {project.highlights.map((item) => (
                <li key={item.tr} className="border-l-2 border-border-strong pl-4">
                  {l(item, locale)}
                </li>
              ))}
            </ul>
          </section>

          {project.decisions.length > 0 ? (
            <section aria-labelledby="kararlar" className="mt-12">
              <h2 id="kararlar" className="text-2xl font-medium">
                {t("decisions")}
              </h2>
              <ol className="mt-4 max-w-text space-y-4">
                {project.decisions.map((item, i) => (
                  <li key={item.tr} className="grid grid-cols-[2.5rem_1fr] gap-2">
                    <span className="font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{l(item, locale)}</span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {project.metrics.length > 0 ? (
            <section aria-labelledby="olculenler" className="mt-12">
              <h2 id="olculenler" className="text-2xl font-medium">
                {t("metrics")}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.metrics.map((m) => (
                  <li key={m.tr} className="rounded-sm border px-3 py-2 font-mono text-sm">
                    {l(m, locale)}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>

      {previous && next ? (
        <nav aria-label={t("navigation")} className="mt-16 grid gap-4 border-t pt-6 sm:grid-cols-2">
          <Link
            href={{ pathname: "/projects/[slug]", params: { slug: previous.slug } }}
            className="flex min-h-11 flex-col justify-center rounded-md border px-4 py-3 hover:border-border-strong"
          >
            <span className="font-mono text-xs text-muted-foreground">← {t("previous")}</span>
            <span className="mt-1 font-medium">{l(previous.name, locale)}</span>
          </Link>
          <Link
            href={{ pathname: "/projects/[slug]", params: { slug: next.slug } }}
            className="flex min-h-11 flex-col justify-center rounded-md border px-4 py-3 text-right hover:border-border-strong"
          >
            <span className="font-mono text-xs text-muted-foreground">{t("next")} →</span>
            <span className="mt-1 font-medium">{l(next.name, locale)}</span>
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
