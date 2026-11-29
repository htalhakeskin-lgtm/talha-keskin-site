import "../globals.css";

import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { site } from "@/config/site";
import { routing } from "@/i18n/routing";

// latin-ext carries İ ı Ş ş Ğ ğ (create-next-app's default subset is latin only).
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin", "latin-ext"],
  // One variable file instead of three weights (LCP: fewer font downloads, K-30).
  weight: "variable",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400"], // mono is only used at regular weight
  // Small labels only: not preloaded, so it stays off the critical path (K-34). Still swaps in.
  preload: false,
  display: "swap",
});

/** Only "tr" and "en" exist; any other first segment is a 404 (no global-not-found needed). */
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} · ${t("title")}`, template: `%s · ${site.shortName}` },
    description: t("description"),
    applicationName: site.shortName,
  };
}

export const viewport: Viewport = { themeColor: "#f5f3ee" };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale });

  return (
    <html lang={locale} className={`${plexSans.variable} ${plexMono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        {/* Full 44px box parked above the viewport (not sr-only: a 1px box fails the target check). */}
        <a
          href="#icerik"
          className="fixed top-2 left-2 z-50 inline-flex min-h-11 -translate-y-[200%] items-center rounded-md bg-primary px-4 text-primary-foreground focus:translate-y-0 print:hidden"
        >
          {t("SkipLink")}
        </a>
        {/* Client components get only the locale; their strings arrive as props (smaller bundle). */}
        <NextIntlClientProvider locale={locale} messages={null}>
          <SiteHeader />
          <main id="icerik" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
