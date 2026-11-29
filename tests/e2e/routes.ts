/**
 * Every route the responsive and accessibility checks visit (07-mobil §10).
 * Adding a page = adding it here (quality gate B). Both locales are listed: each page exists
 * as /tr/… and /en/… (PLAN.md §5.2).
 */
export const publicRoutes = [
  "/tr",
  "/en",
  "/tr/projeler",
  "/en/projects",
  "/tr/projeler/golden-borekcilik",
  "/en/projects/edunex",
  "/tr/projeler/butik-otel", // edge case: no year, no tech, no live address
  "/tr/hakkimda",
  "/en/about",
  "/tr/gizlilik",
  "/en/privacy",
  "/tr/stil", // review page (preview / local only)
  "/tr/bu-sayfa-yok", // 404 page
  "/en/no-such-page", // 404 page
] as const;

/** 404 check routes: excluded from SEO and image checks. */
export const notFoundRoutes: readonly string[] = ["/tr/bu-sayfa-yok", "/en/no-such-page"];

/** Review pages: noindex by design, excluded from the SEO spec. */
export const reviewRoutes: readonly string[] = ["/tr/stil"];

/** Routes whose job is to show many images; the same file may appear twice (thumbnail + large). */
export const galleryRoutes: readonly string[] = [];

/** Pairs of the same page in both locales: [tr, en]. Used by the language switcher spec. */
export const localePairs: readonly (readonly [string, string])[] = [
  ["/tr", "/en"],
  ["/tr/projeler", "/en/projects"],
  ["/tr/projeler/golden-borekcilik", "/en/projects/golden-borekcilik"],
  ["/tr/hakkimda", "/en/about"],
  ["/tr/gizlilik", "/en/privacy"],
];

/** Widths from 07-mobil §3. */
export const widths = [360, 390, 768, 1024, 1280, 1536] as const;
