"use client";

import { useParams } from "next/navigation";
import type { MouseEvent } from "react";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";

/**
 * Language switcher (PLAN.md §5.2 step 4, BR-I18N-003): goes to the SAME page in the other
 * locale — never back to the home page — and keeps the query string (project filters).
 * Works without JavaScript as a plain link (query dropped); with JavaScript the click keeps the
 * query. The choice is stored in NEXT_LOCALE (BR-I18N-005) by next-intl on navigation.
 */
type Props = {
  target: AppLocale;
  label: string; // accessible name, in the TARGET language ("Switch to English")
  text: string; // visible text ("EN" / "English")
  className?: string;
};

export function LocaleSwitcher({ target, label, text, className }: Props) {
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  // The internal pathname is a template ("/projects/[slug]"); params fill it in the other locale.
  const href = { pathname, params } as Parameters<typeof router.replace>[0];

  function keepQuery(event: MouseEvent<HTMLAnchorElement>) {
    const search = window.location.search;
    if (!search || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const query = Object.fromEntries(new URLSearchParams(search));
    router.replace({ ...(href as object), query } as Parameters<typeof router.replace>[0], {
      locale: target,
    });
  }

  return (
    <Link
      href={href}
      locale={target}
      hrefLang={target}
      lang={target}
      onClick={keepQuery}
      className={
        className ??
        "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border-strong px-3 font-mono text-sm hover:bg-surface"
      }
    >
      {text}
      {/* WCAG 2.5.3: the accessible name starts with the visible text ("EN (Switch to English)"). */}
      <span className="sr-only"> ({label})</span>
    </Link>
  );
}
