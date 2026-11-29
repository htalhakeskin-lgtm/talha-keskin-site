import "server-only";

import type { Metadata } from "next";

import { getPathname } from "@/i18n/navigation";
import { type AppLocale, OG_LOCALE, routing } from "@/i18n/routing";
import { env } from "@/lib/env";
import { publicEnv } from "@/lib/public-env";

/**
 * One helper for every public page's metadata (09-seo §2). Only the production deployment is
 * indexed (env.INDEXABLE). Every page carries canonical + hreflang alternates for tr, en and
 * x-default (PLAN.md §5.2 step 7).
 */
export type Href = Parameters<typeof getPathname>[0]["href"];

type PageSeo = {
  locale: AppLocale;
  href: Href;
  title: string;
  description: string;
  image?: string; // absolute or site-relative; defaults to the locale's opengraph-image
  noindex?: boolean;
  absoluteTitle?: boolean; // skip the "· Talha Keskin" template (home page)
};

export function absoluteUrl(path: string): string {
  return new URL(path, publicEnv.NEXT_PUBLIC_SITE_URL).toString();
}

export function localizedUrl(locale: AppLocale, href: Href): string {
  return absoluteUrl(getPathname({ locale, href }));
}

export function languageAlternates(href: Href): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) languages[locale] = localizedUrl(locale, href);
  languages["x-default"] = localizedUrl(routing.defaultLocale, href);
  return languages;
}

export function pageMetadata({
  locale,
  href,
  title,
  description,
  image,
  noindex = false,
  absoluteTitle = false,
}: PageSeo): Metadata {
  const index = env.INDEXABLE && !noindex;
  const url = localizedUrl(locale, href);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(href) },
    robots: { index, follow: index },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      url,
      title,
      description,
      // A page-level `openGraph` object replaces the inherited one, so without an explicit image
      // every page but the home page would lose the share image (SEO-06).
      images: [
        { url: absoluteUrl(image ?? `/${locale}/opengraph-image`), width: 1200, height: 630 },
      ],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** JSON-LD script content with "<" escaped so data can never close the script tag (11-guvenlik §6). */
export function jsonLd(data: Record<string, unknown>): string {
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
}
