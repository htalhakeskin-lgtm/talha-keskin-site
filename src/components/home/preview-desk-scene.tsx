import { l, projects } from "@content";
import { getLocale, getTranslations } from "next-intl/server";

import { PreviewDesk } from "@/components/preview/preview-desk";
import { Link } from "@/i18n/navigation";

/**
 * Scene 5 (PLAN.md §11.5): the preview desk on the home page — a project NOT among the featured
 * cards above (so no screenshot appears twice, GK-03) whose live site allows framing, with three
 * of its highlights as numbered spec notes.
 */
export async function PreviewDeskScene() {
  const locale = await getLocale();
  const t = await getTranslations("Home.desk");
  const project =
    projects.find((p) => !p.featured && p.preview.mode === "iframe") ??
    projects.find((p) => p.preview.mode === "iframe");
  if (!project) return null;

  return (
    <section aria-labelledby="masa-baslik" className="border-b">
      <div className="mx-auto max-w-content px-4 py-section md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2
              id="masa-baslik"
              className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.01em] md:text-4xl"
            >
              {t("title")}
              <span className="text-muted-foreground"> · {l(project.name, locale)}</span>
            </h2>
          </div>
          <Link
            href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }}
            className="inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-4"
          >
            {t("more")}
          </Link>
        </div>
        <div className="mt-10">
          <PreviewDesk
            project={project}
            notes={project.highlights.slice(0, 3).map((h) => l(h, locale))}
          />
        </div>
      </div>
    </section>
  );
}
