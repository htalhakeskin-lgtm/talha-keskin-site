import { getProject, l, story } from "@content";
import { getLocale, getTranslations } from "next-intl/server";

import { formatPeriod } from "@/lib/format";

/**
 * Scene 3 (PLAN.md §11.5): the career story as a vertical spec log — date on the left (mono),
 * the stop on the right. The page's one big effect: the line fills as you scroll and each stop
 * fades in (CSS scroll-driven animation, transform/opacity only; static where unsupported or
 * with reduced motion — see globals.css `.story-*`).
 */
export async function Story() {
  const locale = await getLocale();
  const t = await getTranslations("Home.story");

  return (
    <section id="hikaye" aria-labelledby="hikaye-baslik" className="border-b">
      <div className="mx-auto max-w-content px-4 py-section md:px-8">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2
          id="hikaye-baslik"
          className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.01em] md:text-4xl"
        >
          {t("title")}
        </h2>

        <ol className="story-track relative mt-12 md:mt-16">
          <span
            aria-hidden="true"
            className="story-line absolute top-2 bottom-2 left-[5px] w-px bg-accent md:left-[calc(12rem+5px)]"
          />
          {story.map((stop) => (
            <li
              key={stop.key}
              className="story-stop relative grid gap-2 pb-12 pl-8 last:pb-0 md:grid-cols-[12rem_1fr] md:gap-10 md:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-2 left-0 size-[11px] rounded-full border-2 border-accent bg-background md:left-48"
              />
              <p className="font-mono text-sm text-muted-foreground md:pt-0.5 md:pr-6 md:text-right">
                {formatPeriod(stop.start, stop.end, locale, t("ongoing"))}
              </p>
              <div className="md:pl-8">
                <h3 className="text-xl font-medium">{l(stop.title, locale)}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{l(stop.place, locale)}</p>
                <p className="mt-3 max-w-text">{l(stop.body, locale)}</p>
                {stop.projects.length > 0 ? (
                  <p className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="sr-only">{t("related")}:</span>
                    {stop.projects.map((slug) => {
                      const project = getProject(slug);
                      return project ? (
                        <span
                          key={slug}
                          className="inline-flex items-center rounded-sm bg-surface-muted px-2 py-1 font-mono text-xs"
                        >
                          {l(project.name, locale)}
                        </span>
                      ) : null;
                    })}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
