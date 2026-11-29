import "server-only";

import { statSync } from "node:fs";
import { join } from "node:path";

import type { AppLocale } from "@/i18n/routing";

/**
 * CV files (REQ-010, PLAN.md §5.3): one PDF per locale, generated from the content by
 * `pnpm cv:pdf` and committed. BR-CV-001: the button always points at the visitor's language.
 */
export function cvFileName(locale: AppLocale): string {
  return `hasan-talha-keskin-cv-${locale}.pdf`;
}

export function cvHref(locale: AppLocale): string {
  return `/cv/${cvFileName(locale)}`;
}

/** Size in KB for the button label ("PDF, 142 KB"); null when the file has not been generated. */
export function cvSizeKb(locale: AppLocale): number | null {
  try {
    return Math.round(
      statSync(join(process.cwd(), "public", "cv", cvFileName(locale))).size / 1024,
    );
  } catch {
    return null;
  }
}
