/**
 * Display formatting: the only place where numbers and dates become user-facing text
 * (KURALLAR C, 03-kod §8). The site shows no money, phone numbers or areas, so only numbers,
 * dates and year ranges are here. Locale-aware from the start; the i18n slice (D-02) passes
 * the active locale.
 */

import { type AppLocale, INTL_LOCALE } from "@/i18n/routing";

export type { AppLocale };

export const DISPLAY_TIME_ZONE = "Europe/Istanbul";
/** En dash with thin spaces is overkill on small screens; "2024–2026" stays on one line. */
const EN_DASH = "–";

/** 5600 → "5.600" (tr) · "5,600" (en) */
export function formatNumber(value: number, locale: AppLocale = "tr"): string {
  return new Intl.NumberFormat(INTL_LOCALE[locale], { maximumFractionDigits: 2 }).format(value);
}

type DateInput = Date | string | number;
const toDate = (value: DateInput): Date => (value instanceof Date ? value : new Date(value));

/** "Temmuz 2026" (tr) · "July 2026" (en) */
export function formatMonthYear(value: DateInput, locale: AppLocale = "tr"): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    month: "long",
    year: "numeric",
    timeZone: DISPLAY_TIME_ZONE,
  }).format(toDate(value));
}

/** "15 Ekim 2026" (tr) · "October 15, 2026" (en) */
export function formatDate(value: DateInput, locale: AppLocale = "tr"): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: DISPLAY_TIME_ZONE,
  }).format(toDate(value));
}

/** (2024, 2026) → "2024–2026" · (2026, 2026) → "2026" · (2026, null) → "2026–" */
export function formatYearRange(start: number, end: number | null): string {
  if (end === null) return `${start}${EN_DASH}`;
  return start === end ? String(start) : `${start}${EN_DASH}${end}`;
}

const MONTH_FORMAT: Record<AppLocale, Intl.DateTimeFormat> = {
  tr: new Intl.DateTimeFormat(INTL_LOCALE.tr, { month: "long", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat(INTL_LOCALE.en, { month: "long", timeZone: "UTC" }),
};

/** "2026-07" → "Temmuz" / "July"; "2026" → "" (no invented months). */
function monthName(value: string, locale: AppLocale): string {
  const [year, month] = value.split("-");
  if (!month) return "";
  return MONTH_FORMAT[locale].format(new Date(Date.UTC(Number(year), Number(month) - 1, 15)));
}

/**
 * A period with the precision the source gives (content uses "YYYY" or "YYYY-MM"):
 * ("2024", "2026") → "2024–2026" · ("2026-07", "2026-08") → "Temmuz–Ağustos 2026" ·
 * ("2026", null) → "2026–<ongoing>" · ("2026", "2026") → "2026".
 */
export function formatPeriod(
  start: string,
  end: string | null,
  locale: AppLocale,
  ongoing: string,
): string {
  const startYear = start.slice(0, 4);
  if (end === null) {
    const month = monthName(start, locale);
    return `${month ? `${month} ` : ""}${startYear}${EN_DASH}${ongoing}`;
  }
  const endYear = end.slice(0, 4);
  const startMonth = monthName(start, locale);
  const endMonth = monthName(end, locale);
  if (startMonth && endMonth && startYear === endYear) {
    return startMonth === endMonth
      ? `${startMonth} ${startYear}`
      : `${startMonth}${EN_DASH}${endMonth} ${startYear}`;
  }
  const from = startMonth ? `${startMonth} ${startYear}` : startYear;
  const to = endMonth ? `${endMonth} ${endYear}` : endYear;
  return from === to ? from : `${from}${EN_DASH}${to}`;
}
