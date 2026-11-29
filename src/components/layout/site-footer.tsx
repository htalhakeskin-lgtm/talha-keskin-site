import { getTranslations } from "next-intl/server";

import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";

import { CopyEmail } from "./copy-email";
import { SiteCredit } from "./site-credit";

/**
 * Footer = the contact block (PLAN.md K-05): e-mail, GitHub, LinkedIn. No phone (BR-ICR-001).
 * Copy-to-clipboard next to the address; privacy link in the last row.
 */
const linkClass =
  "inline-flex min-h-11 items-center underline decoration-border-strong underline-offset-4 hover:decoration-accent";

export async function SiteFooter() {
  const t = await getTranslations("Footer");
  const year = new Date().getFullYear();
  return (
    <footer id="iletisim" className="border-t bg-surface-muted print:hidden">
      <div className="mx-auto max-w-content px-4 py-12 md:px-8 md:py-16">
        <p className="eyebrow">{t("contact")}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-11 items-center text-2xl font-medium break-all underline decoration-border-strong underline-offset-8 hover:decoration-accent md:text-3xl"
          >
            {site.email}
          </a>
          <CopyEmail
            email={site.email}
            labels={{ copy: t("copy"), copied: t("copied"), copyLabel: t("copyLabel") }}
          />
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
          <li>
            <a href={site.github} className={linkClass} target="_blank" rel="noopener noreferrer">
              {t("github")}
              <span className="sr-only"> {t("newTab")}</span>
            </a>
          </li>
          <li>
            <a href={site.linkedin} className={linkClass} target="_blank" rel="noopener noreferrer">
              {t("linkedin")}
              <span className="sr-only"> {t("newTab")}</span>
            </a>
          </li>
        </ul>

        <div className="mt-12 flex flex-col gap-2 border-t border-border-strong/40 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-4 font-mono text-xs text-muted-foreground">
            <span>
              © {year} {site.name}
            </span>
            <Link
              href="/privacy"
              className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              {t("privacy")}
            </Link>
          </p>
          <SiteCredit />
        </div>
      </div>
    </footer>
  );
}
