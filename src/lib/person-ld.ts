import "server-only";

import { l, me, skills } from "@content";

import type { AppLocale } from "@/i18n/routing";
import { absoluteUrl, jsonLd, localizedUrl } from "@/lib/seo";

/** Person JSON-LD (PLAN.md §15) from content only. No telephone, by design (BR-ICR-001). */
export function personLd(locale: AppLocale): string {
  return jsonLd({
    "@type": "Person",
    name: me.name,
    jobTitle: l(me.title, locale),
    description: l(me.intro, locale),
    email: `mailto:${me.email}`,
    url: localizedUrl(locale, "/"),
    image: absoluteUrl(`/${locale}/opengraph-image`),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Adapazarı",
      addressRegion: "Sakarya",
      addressCountry: "TR",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: l(me.education.school, locale) },
    knowsAbout: skills.map((s) => s.name),
    sameAs: [me.github, me.linkedin],
  });
}
