import { l, me } from "@content";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { JsonLd } from "@/components/common/safe-html";
import { FeaturedWork } from "@/components/home/featured-work";
import { PreviewDeskScene } from "@/components/home/preview-desk-scene";
import { ProofStrip } from "@/components/home/proof-strip";
import { SkillsMap } from "@/components/home/skills-map";
import { Story } from "@/components/home/story";
import { WorkProcess } from "@/components/home/work-process";
import { ProfilePhoto } from "@/components/profile-photo";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { personLd } from "@/lib/person-ld";
import { jsonLd, localizedUrl, pageMetadata } from "@/lib/seo";

/**
 * Home page (PLAN.md §11.5): 1 hero · 2 proof strip · 3 story · 4 featured work · 6 skills map ·
 * 5 preview desk · 7 working process · 8 contact (footer).
 */
export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({
    locale,
    href: "/",
    title: `${site.name} · ${t("title")}`,
    description: t("homeDescription"),
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "Home" });

  const website = jsonLd({
    "@type": "WebSite",
    name: me.name,
    url: localizedUrl(locale, "/"),
    inLanguage: locale,
  });

  return (
    <>
      <JsonLd json={personLd(locale)} />
      <JsonLd json={website} />
      <section className="spec-grid border-b">
        {/* Mobile: photo first and dominant (GK-01); desktop: asymmetric two columns. */}
        <div className="mx-auto grid max-w-content gap-6 px-4 pt-5 pb-16 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-24">
          <div className="lg:order-2 lg:col-span-5">
            <ProfilePhoto
              variant="hero"
              alt={l(me.photo.heroAlt, locale)}
              className="aspect-[4/5] max-h-[32dvh] w-full rounded-md border object-cover object-top lg:max-h-none"
            />
          </div>
          <div className="lg:order-1 lg:col-span-7">
            <p className="eyebrow">{t("eyebrow", { location: site.location })}</p>
            <h1 className="mt-3 text-4xl leading-[1.05] font-semibold tracking-[-0.02em] md:text-6xl">
              {t.rich("title", {
                accent: (chunks) => <span className="text-accent">{chunks}</span>,
              })}
            </h1>
            <p className="mt-4 max-w-text text-lg text-muted-foreground md:mt-6">
              {t("lead", { name: me.name, title: l(me.title, locale) })}
            </p>

            {/* GK-14: one primary action, one text-only secondary. */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-8">
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center rounded-md bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90"
              >
                {t("cta")}
              </Link>
              <Link
                href={{ pathname: "/", hash: "iletisim" }}
                className="inline-flex min-h-11 items-center font-medium underline decoration-border-strong underline-offset-4 hover:decoration-accent"
              >
                {t("ctaSecondary")}
              </Link>
            </div>
            {me.availability.open ? (
              <p className="mt-6 inline-flex items-center gap-2 font-mono text-sm">
                <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                <span className="sr-only">{t("availability")}: </span>
                {l(me.availability.text, locale)}
              </p>
            ) : null}
          </div>
        </div>
      </section>
      <ProofStrip />
      <Story />
      <FeaturedWork />
      <PreviewDeskScene />
      <SkillsMap />
      <WorkProcess />
    </>
  );
}
