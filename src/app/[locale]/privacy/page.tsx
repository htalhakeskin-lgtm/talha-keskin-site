import { privacySections, privacyUpdated } from "@content/legal/privacy";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { AppLocale } from "@/i18n/routing";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

/** SCR-005: privacy and cookie notice (REQ-011, PLAN.md §14). */
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "Privacy" });
  return pageMetadata({
    locale,
    href: "/privacy",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as AppLocale;
  const t = await getTranslations({ locale, namespace: "Privacy" });
  return (
    <div className="mx-auto max-w-content px-4 py-12 md:px-8 md:py-16">
      <p className="eyebrow">{t("eyebrow")}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.02em] md:text-5xl">{t("title")}</h1>
      <p className="mt-3 font-mono text-sm text-muted-foreground">
        {t("updated", { date: formatDate(`${privacyUpdated}T12:00:00Z`, locale) })}
      </p>
      <div className="mt-10 max-w-text divide-y border-y">
        {privacySections.map((section, i) => (
          <section key={section.title.en} className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr]">
            <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2 className="text-xl font-medium">{section.title[locale]}</h2>
              <p className="mt-2">{section.body[locale]}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
