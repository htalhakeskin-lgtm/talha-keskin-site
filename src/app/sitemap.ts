import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import { type Href, languageAlternates, localizedUrl } from "@/lib/seo";

/**
 * Only published, indexable pages (09-seo §3). Each entry is listed per locale and carries the
 * tr / en / x-default alternates (xhtml:link). Project detail pages join from content (D-07).
 */
const pages: Href[] = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, href),
      alternates: { languages: languageAlternates(href) },
    })),
  );
}
