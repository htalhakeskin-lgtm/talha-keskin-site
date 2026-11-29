import { projects } from "@content";
import { getLocale, getTranslations } from "next-intl/server";

import { ProjectCard } from "@/components/projects/project-card";
import { Link } from "@/i18n/navigation";
import { toCardData } from "@/lib/project-view";

/**
 * Scene 4 (PLAN.md §11.5): a wide lead card (image left, text right) over three small cards. The featured
 * set comes from content (BR-PRJ-002: at most four, none in development).
 */
export async function FeaturedWork() {
  const locale = await getLocale();
  const t = await getTranslations("Home.featured");
  const p = await getTranslations("Projects");
  const featured = projects.filter((x) => x.featured).map((x) => toCardData(x, locale));
  const [lead, ...rest] = featured;
  if (!lead) return null;
  const more = (n: number) => p("moreTech", { count: n });

  return (
    <section aria-labelledby="one-cikan-baslik" className="border-b bg-surface-muted">
      <div className="mx-auto max-w-content px-4 py-section md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2
              id="one-cikan-baslik"
              className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.01em] md:text-4xl"
            >
              {t("title")}
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-4"
          >
            {t("all", { count: projects.length })}
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li className="sm:col-span-2 lg:col-span-3">
            <ProjectCard project={lead} large moreTechLabel={more} />
          </li>
          {rest.map((item) => (
            <li key={item.slug}>
              <ProjectCard project={item} moreTechLabel={more} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
