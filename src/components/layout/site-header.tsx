import { getLocale, getTranslations } from "next-intl/server";

import { CvDownload } from "@/components/cv-download";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";

import { LocaleSwitcher } from "./locale-switcher";
import { MobileNav, type NavItem } from "./mobile-nav";

/**
 * Sticky header (PLAN.md §6 "Sabit öğeler"). Solid paper background, 1px rule, no blur (GK-06).
 * "CV indir" sits in the desktop header; on phones it is on the about page (D-10).
 */
export async function SiteHeader() {
  const locale = await getLocale();
  const t = await getTranslations("Nav");
  const ls = await getTranslations("LocaleSwitcher");
  const other: AppLocale = locale === "tr" ? "en" : "tr";

  const navItems: NavItem[] = [
    { key: "home", href: "/", label: t("home") },
    { key: "projects", href: "/projects", label: t("projects") },
    { key: "about", href: "/about", label: t("about") },
    { key: "contact", href: { pathname: "/", hash: "iletisim" }, label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b bg-background print:hidden">
      <div className="mx-auto flex h-(--header-height) max-w-content items-center justify-between gap-4 px-4 md:px-8">
        <Link href="/" className="inline-flex min-h-11 min-w-0 items-center gap-3 font-medium">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-sm bg-primary font-mono text-xs text-primary-foreground"
          >
            TK
          </span>
          <span className="truncate">{site.name}</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <nav aria-label={t("desktopLabel")}>
            <ul className="flex items-center gap-8 text-sm">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <CvDownload variant="header" />
          <LocaleSwitcher target={other} text={ls("switchToShort")} label={ls("switchToLabel")} />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LocaleSwitcher target={other} text={ls("switchToShort")} label={ls("switchToLabel")} />
          <MobileNav
            items={navItems}
            labels={{ menu: t("menu"), close: t("close"), nav: t("mobileLabel") }}
          />
        </div>
      </div>
    </header>
  );
}
