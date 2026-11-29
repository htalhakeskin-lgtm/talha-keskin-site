import { locale as rootLocale } from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import { routing } from "./routing";

/**
 * Locale: an explicit override (getTranslations({ locale })) first — route handlers such as the
 * share image cannot read root params yet — otherwise the root parameter src/app/[locale]
 * (next/root-params, Next.js 16).
 */
export default getRequestConfig(async ({ locale: explicit }) => {
  const requested = explicit ?? (await rootLocale());
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const messages = (
    (await import(`../../messages/${locale}.json`)) as { default: Record<string, unknown> }
  ).default;
  return { locale, messages, timeZone: "Europe/Istanbul" };
});
