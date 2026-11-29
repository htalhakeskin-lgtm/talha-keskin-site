import type { Experience } from "./schema";

/** Career story stops, oldest first (PLAN.md §11.5 scene 3, REQ-005). */
export const experienceRaw: Experience[] = [
  {
    key: "deu",
    start: "2024",
    end: "2026",
    title: { tr: "Bilgisayar Programcılığı", en: "Computer Programming" },
    place: { tr: "Dokuz Eylül Üniversitesi", en: "Dokuz Eylül University" },
    body: {
      tr: "Veri yapıları, ilişkisel veritabanları, web ve mobil programlama. Ders projeleri olarak EduNex'te 4 kişilik ekibe liderlik ettim ve bir butik otel sitesi geliştirdim. 2026'da mezun oldum.",
      en: "Data structures, relational databases, web and mobile programming. As course projects I led a 4-person team on EduNex and built a boutique hotel site. Graduated in 2026.",
    },
    projects: ["edunex", "butik-otel"],
  },
  {
    key: "freelance",
    start: "2026",
    end: null,
    title: { tr: "Serbest yazılım geliştirici", en: "Freelance software developer" },
    place: { tr: "İşletmeler için", en: "For businesses" },
    body: {
      tr: "Gayrimenkul, veteriner, güzellik, dövme stüdyosu, diyetisyen, nakliye ve kafe–restoran gibi sektörlere özel ihtiyaçları gösteren, uçtan uca çalışan siteler ve paneller.",
      en: "End-to-end websites and panels that show sector-specific needs: real estate, veterinary, beauty, tattoo studios, dietitians, freight and cafés.",
    },
    projects: ["revnak", "vetflow", "nail-art-studios", "levha", "kartela", "butce-takip"],
  },
  {
    key: "internship",
    start: "2026-07",
    end: "2026-08",
    title: { tr: "Yazılım stajyeri", en: "Software intern" },
    place: {
      tr: "Sakarya Büyükşehir Belediyesi, Bilgi İşlem Dairesi Başkanlığı, Yazılım Şubesi",
      en: "Sakarya Metropolitan Municipality, IT Department, Software Unit",
    },
    body: {
      tr: "Kurumun 11 web platformunu denetleyen test otomasyonu ve kalite izleme sistemini geliştirdim; 5.600'den fazla sayfa ve 7.100'ün üzerinde test senaryosu otomatik denetimden geçti. Sistem kurumda kullanılıyor.",
      en: "Built the test automation and quality monitoring system that audits the institution's 11 web platforms; more than 5,600 pages and 7,100 test scenarios went through automated checks. The system is in use.",
    },
    projects: ["kurumsal-test-otomasyonu"],
  },
  {
    key: "golden-borek",
    start: "2026",
    end: null,
    title: { tr: "Canlı müşteri sistemi", en: "Live client system" },
    place: { tr: "Golden Börekçilik", en: "Golden Börekçilik" },
    body: {
      tr: "QR menü, canlı masa ve sipariş takibi ve raporlu yönetim paneli; işletmede her gün kullanılıyor.",
      en: "QR menu, live table and order tracking and an admin panel with reports, used every day by the business.",
    },
    projects: ["golden-borekcilik"],
  },
  {
    key: "now",
    start: "2026",
    end: null,
    title: { tr: "Şu an", en: "Now" },
    place: { tr: "Geliştirmede", en: "In development" },
    body: {
      tr: "Etkinlik prodüksiyon şirketleri için ERP (FestOS) ve affedici serilerle çalışan takip uygulaması Ritim; Ritim'in mağaza yayını 2027'nin ilk çeyreğinde.",
      en: "An ERP for event production companies (FestOS) and Ritim, a tracker with forgiving streaks, due in the app stores in Q1 2027.",
    },
    projects: ["festos", "ritim"],
  },
];
