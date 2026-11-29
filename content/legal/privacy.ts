import type { Localized } from "../schema";

/**
 * Privacy notice (REQ-011, PLAN.md §14). States only what the site actually does: no forms, no
 * accounts, no analytics, one functional cookie, hosting logs, previews loaded on request.
 * Plain-language notice, not reviewed by a lawyer (KURALLAR C "Yasal").
 */
export const privacyUpdated = "2026-11-29";

export const privacySections: { title: Localized; body: Localized }[] = [
  {
    title: { tr: "Kim sorumlu", en: "Who is responsible" },
    body: {
      tr: "Bu site Hasan Talha Keskin'in kişisel portfolyosudur. Kişisel verilerle ilgili her soru için: h.talhakeskin@gmail.com.",
      en: "This site is Hasan Talha Keskin's personal portfolio. For any question about personal data: h.talhakeskin@gmail.com.",
    },
  },
  {
    title: { tr: "Toplanan veriler", en: "What is collected" },
    body: {
      tr: "Sitede form, üyelik ya da yorum yoktur; sizden ad, e-posta ya da telefon istenmez. Ziyaret istatistiği (analitik) ve reklam izleme kullanılmaz.",
      en: "The site has no forms, accounts or comments; it never asks for your name, e-mail or phone. No visitor statistics (analytics) or ad tracking are used.",
    },
  },
  {
    title: { tr: "Çerez", en: "Cookie" },
    body: {
      tr: "Yalnızca bir işlevsel çerez vardır: NEXT_LOCALE. Seçtiğiniz dili (Türkçe ya da İngilizce) 1 yıl hatırlar. İçinde kimliğinizi gösteren bir bilgi yoktur ve tarayıcınızdan silebilirsiniz; silerseniz dil, tarayıcınızın dil ayarına göre seçilir.",
      en: "There is a single functional cookie: NEXT_LOCALE. It remembers your language (Turkish or English) for one year. It holds nothing that identifies you and you can delete it in your browser; the language then follows your browser setting.",
    },
  },
  {
    title: { tr: "Barındırma kayıtları", en: "Hosting logs" },
    body: {
      tr: "Site Vercel Inc. (ABD) altyapısında çalışır. Vercel, güvenlik ve işletim için IP adresi, tarayıcı bilgisi ve istenen adres gibi teknik kayıtları kısa süre tutar; bu kayıtlar yurt dışında işlenir. Bu kayıtlara site sahibi kişisel amaçla erişmez.",
      en: "The site runs on Vercel Inc. (USA). For security and operations Vercel keeps short-lived technical logs such as IP address, browser details and the requested address; they are processed outside Türkiye. The site owner does not use these logs for any personal purpose.",
    },
  },
  {
    title: { tr: "Canlı önizlemeler ve dış bağlantılar", en: "Live previews and external links" },
    body: {
      tr: "Proje sayfalarındaki önizleme, yalnızca \u201cÖnizlemeyi başlat\u201d düğmesine bastığınızda o projenin sitesini bu sayfanın içinde açar. O andan sonra açılan sitenin kendi gizlilik kuralları geçerlidir. GitHub, LinkedIn ve proje bağlantıları da kendi kurallarına tabidir.",
      en: "The preview on project pages opens that project's site inside this page only after you press \u201cStart the preview\u201d. From then on that site's own privacy rules apply. GitHub, LinkedIn and project links follow their own rules too.",
    },
  },
  {
    title: { tr: "Haklarınız", en: "Your rights" },
    body: {
      tr: "6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 11. maddesindeki haklarınızı (bilgi talep etme, düzeltme, silme vb.) yukarıdaki e-posta adresine yazarak kullanabilirsiniz.",
      en: "You can exercise your rights under Article 11 of Türkiye's Personal Data Protection Law No. 6698 (access, correction, deletion and others) by writing to the e-mail address above.",
    },
  },
];
