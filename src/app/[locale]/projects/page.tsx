import { projects } from "@content";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import {
  type ExplorerLabels,
  ProjectGrid,
  ProjectsExplorer,
} from "@/components/projects/projects-explorer";
import type { AppLocale } from "@/i18n/routing";
import { allCards, filterOptions } from "@/lib/project-view";
import { pageMetadata } from "@/lib/seo";

/** SCR-002: project list with URL filters (REQ-006). Static page; filtering happens client-side. */
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "Projects" });
  return pageMetadata({
    locale,
    href: "/projects",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "Projects" });
  const items = allCards(locale);
  const options = filterOptions(locale);
  // Plural forms for the client, with "#" where the number goes.
  const count = [t("count", { count: 1 }), t("count", { count: 2 })].map((s) =>
    s.replace(/\d+/, "#"),
  );
  const labels: ExplorerLabels = {
    filters: t("filters"),
    status: t("status"),
    sector: t("sector"),
    tech: t("tech"),
    techMore: t("techMore", { count: options.tech.length }),
    clear: t("clear"),
    emptyTitle: t("emptyTitle"),
    emptyBody: t("emptyBody"),
    count,
    moreTech: t("moreTech", { count: 0 }).replace("0", "#"),
  };

  return (
    <div className="mx-auto max-w-content px-4 py-12 md:px-8 md:py-16">
      <p className="eyebrow">{t("eyebrow")}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.02em] md:text-5xl">{t("title")}</h1>
      <p className="mt-4 max-w-text text-lg text-muted-foreground">{t("intro")}</p>
      <div className="mt-10">
        <Suspense
          fallback={
            <div>
              <p className="border-y py-6 font-mono text-sm text-muted-foreground">
                {t("count", { count: projects.length })}
              </p>
              <div className="mt-6">
                <ProjectGrid items={items} moreTech={labels.moreTech} />
              </div>
            </div>
          }
        >
          <ProjectsExplorer items={items} {...options} labels={labels} />
        </Suspense>
      </div>
    </div>
  );
}
