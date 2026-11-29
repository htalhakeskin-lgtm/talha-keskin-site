import { l, me } from "@content";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ProofStrip } from "@/components/home/proof-strip";
import { Story } from "@/components/home/story";
import { WorkProcess } from "@/components/home/work-process";
import { ProfilePhoto } from "@/components/profile-photo";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

/**
 * Home page (PLAN.md §11.5): 1 hero · 2 proof strip · 3 story · 7 working process · 8 contact
 * (footer). Featured work + skills map (scenes 4, 6) come with D-06, the preview desk (5) with D-08.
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

  return (
    <>
      <section className="spec-grid border-b">
        {/* Mobile: photo first and dominant (GK-01); desktop: asymmetric two columns. */}
        <div className="mx-auto grid max-w-content gap-8 px-4 pt-6 pb-16 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-24">
          <div className="lg:order-2 lg:col-span-5">
            <ProfilePhoto
              variant="hero"
              alt={l(me.photo.heroAlt, locale)}
              className="aspect-[4/5] max-h-[38dvh] w-full rounded-md border object-cover object-top lg:max-h-none"
            />
          </div>
          <div className="lg:order-1 lg:col-span-7">
            <p className="eyebrow">{t("eyebrow", { location: site.location })}</p>
            <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-[-0.02em] md:text-6xl">
              {t.rich("title", {
                accent: (chunks) => <span className="text-accent">{chunks}</span>,
              })}
            </h1>
            <p className="mt-6 max-w-text text-lg text-muted-foreground">
              {t("lead", { name: me.name, title: l(me.title, locale) })}
            </p>
            <Link
              href={{ pathname: "/", hash: "iletisim" }}
              className="mt-8 inline-flex min-h-11 items-center rounded-md bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90"
            >
              {t("cta")}
            </Link>
          </div>
        </div>
      </section>
      <ProofStrip />
      <Story />
      <WorkProcess />
    </>
  );
}
