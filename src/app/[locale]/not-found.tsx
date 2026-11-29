import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

/** Localized 404 in the concept's language (GK-20). Rendered for unknown paths under a locale. */
export async function generateMetadata() {
  const t = await getTranslations("NotFound");
  return { title: t("metaTitle"), robots: { index: false, follow: false } };
}

export default async function NotFound() {
  const t = await getTranslations("NotFound");
  return (
    <section className="spec-grid border-b">
      <div className="mx-auto max-w-content px-4 py-section md:px-8">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.02em] md:text-5xl">{t("title")}</h1>
        <p className="mt-4 max-w-text text-lg text-muted-foreground">{t("body")}</p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center rounded-md bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90"
        >
          {t("back")}
        </Link>
      </div>
    </section>
  );
}
