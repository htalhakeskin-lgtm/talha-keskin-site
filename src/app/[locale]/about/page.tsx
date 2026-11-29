import { l, me, skillGroups, skills, story } from "@content";
import type { SkillGroupKey } from "@content/schema";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { JsonLd } from "@/components/common/safe-html";
import { CvDownload } from "@/components/cv-download";
import { ProfilePhoto } from "@/components/profile-photo";
import type { AppLocale } from "@/i18n/routing";
import { formatPeriod, formatYearRange } from "@/lib/format";
import { personLd } from "@/lib/person-ld";
import { jsonLd, localizedUrl, pageMetadata } from "@/lib/seo";

/** SCR-004: about + CV (REQ-010). The second photo role lives here (BR-IMG-001). */
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "About" });
  return pageMetadata({
    locale,
    href: "/about",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "About" });
  const cv = await getTranslations({ locale, namespace: "Cv" });
  const groups = Object.keys(skillGroups) as SkillGroupKey[];

  return (
    <div className="mx-auto max-w-content px-4 py-12 md:px-8 md:py-16">
      <JsonLd
        json={jsonLd({
          "@type": "ProfilePage",
          url: localizedUrl(locale, "/about"),
          inLanguage: locale,
          mainEntity: JSON.parse(personLd(locale)) as Record<string, unknown>,
        })}
      />
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-6">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.02em] md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-2 font-mono text-sm text-muted-foreground">
            {me.name} · {l(me.title, locale)} · {l(me.location, locale)}
          </p>
          <p className="mt-6 max-w-text text-lg">{l(me.intro, locale)}</p>
        </div>
        <div className="lg:col-span-6">
          <ProfilePhoto
            variant="about"
            alt={l(me.photo.aboutAlt, locale)}
            className="aspect-[3/2] w-full rounded-md border object-cover"
          />
        </div>
      </div>

      <section
        aria-labelledby="cv-baslik"
        className="mt-12 rounded-md border bg-surface p-6 md:p-8"
      >
        <h2 id="cv-baslik" className="eyebrow">
          {t("cvTitle")}
        </h2>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-text text-muted-foreground">{t("cvBody")}</p>
          <CvDownload />
        </div>
      </section>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <section aria-labelledby="deneyim-baslik" className="lg:col-span-7">
          <h2 id="deneyim-baslik" className="text-2xl font-medium">
            {t("experience")}
          </h2>
          <ol className="mt-6 divide-y border-y">
            {story.map((stop) => (
              <li key={stop.key} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <p className="font-mono text-sm text-muted-foreground">
                  {formatPeriod(stop.start, stop.end, locale, cv("ongoing"))}
                </p>
                <div>
                  <h3 className="font-medium">{l(stop.title, locale)}</h3>
                  <p className="text-sm text-muted-foreground">{l(stop.place, locale)}</p>
                  <p className="mt-2 max-w-text">{l(stop.body, locale)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="space-y-12 lg:col-span-5">
          <section aria-labelledby="egitim-baslik">
            <h2 id="egitim-baslik" className="text-2xl font-medium">
              {t("education")}
            </h2>
            <div className="mt-6 border-y py-5">
              <p className="font-mono text-sm text-muted-foreground">
                {formatYearRange(me.education.start, me.education.end)}
                {me.education.graduated ? ` · ${t("graduated")}` : ""}
              </p>
              <h3 className="mt-1 font-medium">{l(me.education.program, locale)}</h3>
              <p className="text-sm text-muted-foreground">{l(me.education.school, locale)}</p>
              <p className="mt-2 text-sm">{l(me.education.courses, locale)}</p>
            </div>
          </section>

          <section aria-labelledby="yetkinlik-ozet-baslik">
            <h2 id="yetkinlik-ozet-baslik" className="text-2xl font-medium">
              {t("skills")}
            </h2>
            <dl className="mt-6 divide-y border-y">
              {groups.map((group) => (
                <div key={group} className="py-3">
                  <dt className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
                    {l(skillGroups[group], locale)}
                  </dt>
                  <dd className="mt-1 text-sm">
                    {skills
                      .filter((s) => s.group === group)
                      .map((s) => s.name)
                      .join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
