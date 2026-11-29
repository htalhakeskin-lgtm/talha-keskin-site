import { l, me, projects, skillGroups, skillName, skills, statusLabels, story } from "@content";
import type { SkillGroupKey } from "@content/schema";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { site } from "@/config/site";
import type { AppLocale } from "@/i18n/routing";
import { formatDate, formatPeriod, formatYearRange } from "@/lib/format";
import { localizedUrl, pageMetadata } from "@/lib/seo";

/**
 * SCR-007: the CV as a printable A4 page (REQ-010, PLAN.md §5.3). `pnpm cv:pdf` prints it to
 * public/cv/*.pdf. Same content as the site, so the CV can never disagree with it (BR-CV-004).
 * There is no phone field in the model, so none can appear here (BR-ICR-001). noindex, not in
 * the sitemap, disallowed in robots (BR-CV-005). Site chrome is hidden in print.
 */
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/cv/print">): Promise<Metadata> {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "Cv" });
  return pageMetadata({
    locale,
    href: "/cv/print",
    title: t("metaTitle"),
    description: `${me.name} · ${l(me.title, locale)}`,
    noindex: true,
  });
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-5 mb-2 border-b border-foreground pb-0.5 font-mono text-[9pt] tracking-[0.08em] uppercase">
      {children}
    </h2>
  );
}

export default async function CvPrintPage({ params }: PageProps<"/[locale]/cv/print">) {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "Cv" });
  const groups = Object.keys(skillGroups) as SkillGroupKey[];
  const selected = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <article className="cv-sheet mx-auto max-w-[210mm] bg-white px-[14mm] py-[12mm] text-[9.5pt] leading-[1.45] text-foreground">
      <header className="flex items-end justify-between gap-6 border-b-2 border-foreground pb-3">
        <div>
          <h1 className="text-[22pt] leading-none font-semibold tracking-[-0.01em]">{me.name}</h1>
          <p className="mt-1 text-[11pt]">{l(me.title, locale)}</p>
        </div>
        <ul className="text-right font-mono text-[8.5pt] leading-[1.5]">
          <li>{l(me.location, locale)}</li>
          <li>{me.email}</li>
          <li>{me.github.replace("https://", "")}</li>
          <li>{me.linkedin.replace("https://www.", "")}</li>
          <li>
            {t("web")}: {site.url.replace("https://", "")}
          </li>
        </ul>
      </header>

      <Heading>{t("profile")}</Heading>
      <p>{l(me.intro, locale)}</p>

      <Heading>{t("experience")}</Heading>
      <ol className="space-y-2">
        {story.map((stop) => (
          <li key={stop.key} className="grid break-inside-avoid grid-cols-[30mm_1fr] gap-3">
            <span className="font-mono text-[8.5pt] text-muted-foreground">
              {formatPeriod(stop.start, stop.end, locale, t("ongoing"))}
            </span>
            <div>
              <p>
                <strong className="font-semibold">{l(stop.title, locale)}</strong> ·{" "}
                {l(stop.place, locale)}
              </p>
              <p>{l(stop.body, locale)}</p>
            </div>
          </li>
        ))}
      </ol>

      <Heading>{t("education")}</Heading>
      <div className="grid grid-cols-[30mm_1fr] gap-3">
        <span className="font-mono text-[8.5pt] text-muted-foreground">
          {formatYearRange(me.education.start, me.education.end)}
        </span>
        <div>
          <p>
            <strong className="font-semibold">{l(me.education.program, locale)}</strong> ·{" "}
            {l(me.education.school, locale)}
          </p>
          <p className="text-muted-foreground">{l(me.education.courses, locale)}</p>
        </div>
      </div>

      <Heading>{t("projects")}</Heading>
      <ul className="space-y-1.5">
        {selected.map((p) => (
          <li key={p.slug} className="break-inside-avoid">
            <strong className="font-semibold">{l(p.name, locale)}</strong>
            <span className="text-muted-foreground">
              {" "}
              · {l(statusLabels[p.status], locale)}
              {p.year ? ` · ${String(p.year)}` : ""}
            </span>
            {" — "}
            {l(p.tagline, locale)}
            {p.tech.length > 0 ? (
              <span className="font-mono text-[8pt] text-muted-foreground">
                {" "}
                [{p.tech.slice(0, 6).map(skillName).join(", ")}]
              </span>
            ) : null}
            {p.featured ? (
              <span className="block text-[8.5pt]">
                {t("role")}: {l(p.role, locale)}
                {p.liveUrl ? ` · ${t("live")}: ${p.liveUrl.replace("https://", "")}` : ""}
              </span>
            ) : null}
          </li>
        ))}
      </ul>

      <Heading>{t("skills")}</Heading>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-1">
        {groups.map((group) => (
          <div key={group} className="break-inside-avoid">
            <dt className="inline font-semibold">{l(skillGroups[group], locale)}: </dt>
            <dd className="inline">
              {skills
                .filter((s) => s.group === group)
                .map((s) => s.name)
                .join(", ")}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-5 font-mono text-[7.5pt] text-muted-foreground">
        {t("updated", { date: formatDate(new Date(), locale) })} · {localizedUrl(locale, "/")}
      </p>
    </article>
  );
}
