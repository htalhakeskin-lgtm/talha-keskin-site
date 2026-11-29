import { l, skillGroups, skills } from "@content";
import type { SkillGroupKey } from "@content/schema";
import { getLocale, getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { projectCountByTech } from "@/lib/project-view";

/**
 * Scene 6 (PLAN.md §11.5, N-03): grouped mono chips. Not decoration — each chip is a link that
 * filters the project list (/projeler?tech=…). No percentage bars (concept "olmayacaklar").
 */
export async function SkillsMap() {
  const locale = await getLocale();
  const t = await getTranslations("Home.skills");
  const counts = projectCountByTech();
  const groups = Object.keys(skillGroups) as SkillGroupKey[];

  return (
    <section aria-labelledby="yetkinlik-baslik" className="border-b">
      <div className="mx-auto max-w-content px-4 py-section md:px-8">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h2
          id="yetkinlik-baslik"
          className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.01em] md:text-4xl"
        >
          {t("title")}
        </h2>
        <p className="mt-3 max-w-text text-muted-foreground">{t("hint")}</p>
        <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {groups.map((group) => {
            const items = skills.filter((s) => s.group === group);
            return (
              <div key={group} className="border-t pt-4">
                <dt className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
                  {l(skillGroups[group], locale)}
                </dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {items.map((skill) => {
                      const count = counts.get(skill.key) ?? 0;
                      return (
                        <li key={skill.key}>
                          {count > 0 ? (
                            <Link
                              href={{ pathname: "/projects", query: { tech: skill.key } }}
                              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-border-strong/60 px-3 font-mono text-sm hover:border-foreground"
                            >
                              {skill.name}
                              <span className="text-xs text-muted-foreground">
                                {t("projectCount", { count })}
                              </span>
                            </Link>
                          ) : (
                            <span className="inline-flex min-h-11 items-center rounded-sm bg-surface-muted px-3 font-mono text-sm">
                              {skill.name}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
