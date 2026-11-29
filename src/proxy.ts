import createMiddleware from "next-intl/middleware";

import { routing } from "./i18n/routing";

/**
 * Locale routing (BR-I18N-004): "/" and unprefixed paths go to the visitor's locale —
 * NEXT_LOCALE cookie first, then Accept-Language, then "tr". Localized pathnames are rewritten
 * to the internal folders (/tr/projeler → /tr/projects).
 */
export default createMiddleware(routing);

export const config = {
  // Static string (Next.js requirement). Skips API, Next internals, Vercel, files with a dot
  // (robots.txt, sitemap.xml, icon.svg, *.pdf…) and the extension-less share image.
  matcher: "/((?!api|_next|_vercel|opengraph-image|.*\\..*).*)",
};
