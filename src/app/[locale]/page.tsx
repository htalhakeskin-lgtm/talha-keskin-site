import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

/**
 * Faz 3 shell hero, now bilingual (D-02). The full home page (photo, story, featured work,
 * preview desk) is slice D-05.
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
  const meta = await getTranslations({ locale, namespace: "Meta" });

  return (
    <section className="spec-grid border-b">
      <div className="mx-auto max-w-content px-4 py-section md:px-8">
        <p className="eyebrow">{t("eyebrow", { location: site.location })}</p>
        <h1 className="mt-4 max-w-4xl text-4xl leading-[1.05] font-semibold tracking-[-0.02em] md:text-6xl">
          {t.rich("title", {
            accent: (chunks) => <span className="text-accent">{chunks}</span>,
          })}
        </h1>
        <p className="mt-6 max-w-text text-lg text-muted-foreground">
          {t("lead", { name: site.name, title: meta("title") })}
        </p>
        <Link
          href={{ pathname: "/", hash: "iletisim" }}
          className="mt-10 inline-flex min-h-11 items-center rounded-md bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90"
        >
          {t("cta")}
        </Link>
      </div>
    </section>
  );
}
