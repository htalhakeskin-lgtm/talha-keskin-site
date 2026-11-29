import { defineRouting } from "next-intl/routing";

/**
 * Locales and localized pathnames (PLAN.md §5.2, K-06). Folders under src/app/[locale] use the
 * English internal names on the left; visitors see the localized path on the right.
 * Every URL carries its locale prefix (/tr, /en); the root "/" is redirected by src/proxy.ts:
 * NEXT_LOCALE cookie → Accept-Language → "tr" (BR-I18N-004).
 */
export const routing = defineRouting({
  locales: ["tr", "en"],
  defaultLocale: "tr",
  localePrefix: "always",
  // BR-I18N-005: the choice is remembered for a year. Functional cookie, no consent needed.
  localeCookie: { maxAge: 60 * 60 * 24 * 365 },
  pathnames: {
    "/": "/",
    "/projects": { tr: "/projeler", en: "/projects" },
    "/projects/[slug]": { tr: "/projeler/[slug]", en: "/projects/[slug]" },
    "/about": { tr: "/hakkimda", en: "/about" },
    "/privacy": { tr: "/gizlilik", en: "/privacy" },
    "/cv/print": { tr: "/cv/yazdir", en: "/cv/print" },
    "/stil": "/stil",
  },
});

export type AppLocale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;

export const INTL_LOCALE: Record<AppLocale, string> = { tr: "tr-TR", en: "en-US" };
export const OG_LOCALE: Record<AppLocale, string> = { tr: "tr_TR", en: "en_US" };
