import type { Localized, Project } from "./schema";

/**
 * The 15 projects (PLAN.md §4 V-01 … V-09, K-12, K-22). Source: Hasan_Talha_Keskin_Portfolyo.md
 * with the CV corrections of Q-02 (EduNex: PostgreSQL, JWT, team lead; Acutus: Demucs).
 * The anniversary project is out of scope (K-09). Order = display order.
 *
 * preview.mode "iframe" only where `pnpm embed:check` confirmed that the live site allows the
 * portfolio to frame it (BR-PRV-001); otherwise the screenshot gallery is shown.
 * Adding a project: one entry here + images in public/projects/<slug>/ (docs/proje-gorselleri.md).
 */

const SOLE: Localized = {
  tr: "Tek geliştirici: analizden yayına",
  en: "Sole developer: from analysis to launch",
};

export const projectsRaw: Project[] = [
  {
    slug: "golden-borekcilik",
    name: { tr: "Golden Börekçilik", en: "Golden Börekçilik" },
    tagline: {
      tr: "QR menü, canlı masa ve sipariş takibi, raporlu yönetim paneli",
      en: "QR menu, live table and order tracking, admin panel with reports",
    },
    status: "live",
    statusNote: { tr: "İşletmede her gün kullanılıyor", en: "Used every day by the business" },
    year: 2026,
    sector: "food",
    kind: "web",
    role: {
      tr: "Tek geliştirici: işletme sahibiyle ihtiyaç görüşmesinden yayına",
      en: "Sole developer: from the first talk with the owner to launch",
    },
    tech: [
      "nextjs",
      "react",
      "typescript",
      "postgresql",
      "drizzle",
      "better-auth",
      "tailwind",
      "docker",
      "playwright",
      "vitest",
    ],
    summary: {
      tr: "Golden Börekçilik için sade bir web sitesi ve QR menü, personelin telefondan ya da kasa tabletinden bir iki dokunuşla sipariş girdiği canlı masa takibi ve işletme sahibinin her şeyi telefonundan yönettiği, satış raporları sunan bir yönetim paneli.",
      en: "A simple website and QR menu for Golden Börekçilik, live table tracking where staff enter orders in one or two taps from a phone or the till tablet, and an admin panel with sales reports that the owner runs from a phone.",
    },
    highlights: [
      {
        tr: "Masadaki QR okutulunca menü açılıyor; satıştan kaldırılan ürün menüden 10 saniye içinde kalkıyor, müşteriden hesap ya da kişisel veri istenmiyor.",
        en: "Scanning the table's QR code opens the menu; a product taken off sale leaves the menu within 10 seconds, and guests are never asked for an account or personal data.",
      },
      {
        tr: "Sipariş iki dokunuşta giriliyor; bir cihazdaki değişiklik diğerlerine 2 saniye içinde yansıyor. Hesap bölme, masa aktarma, paket servis ve özel sipariş destekleniyor.",
        en: "An order takes two taps; a change on one device reaches the others within 2 seconds. Split bills, table transfers, takeaway and off-menu orders are supported.",
      },
      {
        tr: "Raporlarda ciro, en çok satan ürünler, fiyat geçmişi, haftanın günü × saat ısı haritası, ödeme türü dağılımı, kasa raporu ve gün sonu var.",
        en: "Reports cover revenue, best sellers, price history, a weekday × hour heat map, payment types, the till report and end of day.",
      },
    ],
    decisions: [
      {
        tr: "Her gereksinim numaralandırıldı (ör. WEB-01, MSA-07, RPR-06) ve kabul ölçütüyle yazıldı; kapsam dışı kalanlar da açıkça listelendi.",
        en: "Every requirement was numbered (e.g. WEB-01, MSA-07, RPR-06) and written with acceptance criteria; what is out of scope is listed too.",
      },
      {
        tr: "Fiyat değişikliği geçmiş satışları etkilemiyor; ciro yalnızca kapanmış hesaplardan, satış anındaki fiyatla hesaplanıyor.",
        en: "A price change never alters past sales; revenue counts closed bills only, at the price of the moment of sale.",
      },
      {
        tr: "Personelin yetkisiz işlemleri sunucuda reddediliyor, yalnızca gizlenmiyor. Siparişte silme yok, iptal var: her iptal ve ödeme kimin, hangi cihazdan, ne zaman yaptığıyla kayıtlı.",
        en: "Unauthorised staff actions are rejected on the server, not just hidden. Orders are cancelled, never deleted: every cancellation and payment records who, from which device and when.",
      },
      {
        tr: "Bağlantı koptuğunda sipariş sessizce kaybolmuyor ya da iki kez kaydedilmiyor; günlük şifreli yedek alınıyor.",
        en: "When the connection drops, an order is neither silently lost nor saved twice; an encrypted backup runs daily.",
      },
    ],
    metrics: [
      { tr: "2 sn içinde cihazlar arası güncelleme", en: "Cross-device updates within 2 s" },
      { tr: "360 px'ten itibaren telefonda kullanılabilir", en: "Usable on phones from 360 px" },
    ],
    liveUrl: "https://goldenborek.com",
    preview: { mode: "screenshots" }, // header change merged (#141), server deploy pending
    featured: true,
  },
  {
    slug: "kurumsal-test-otomasyonu",
    name: {
      tr: "Kurumsal web test otomasyonu ve kalite izleme",
      en: "Enterprise web test automation and quality monitoring",
    },
    tagline: {
      tr: "11 resmî web platformunu otomatik denetleyen sistem",
      en: "A system that audits 11 official web platforms automatically",
    },
    status: "live",
    statusNote: { tr: "Kurumda kullanılıyor", en: "In use at the institution" },
    year: 2026,
    sector: "government",
    kind: "web",
    role: {
      tr: "Stajyer geliştirici: sistemin tasarımı ve geliştirmesi",
      en: "Intern developer: designed and built the system",
    },
    organization: {
      tr: "Sakarya Büyükşehir Belediyesi, Bilgi İşlem Dairesi Başkanlığı, Yazılım Şubesi",
      en: "Sakarya Metropolitan Municipality, IT Department, Software Unit",
    },
    tech: ["python", "selenium", "pytest", "flask", "postgresql", "openpyxl", "docker"],
    summary: {
      tr: "Kuruma ait 11 resmî web platformunun kalitesini otomatik denetleyen sistem. Daha önce elle yapılan ve günler süren kontrol, zamanlanmış koşularla kendiliğinden yapılır hâle geldi.",
      en: "A system that automatically audits the quality of the institution's 11 official web platforms. A check that used to take days by hand now runs on its own on a schedule.",
    },
    highlights: [
      {
        tr: "Sayfaları tek tek gezip sayfa bütünlüğünü doğruluyor; 404 ve 500 gibi HTTP hatalarını, kırık bağlantıları ve yüklenmeyen içerikleri yakalıyor.",
        en: "Visits every page and checks its integrity; catches HTTP errors such as 404 and 500, broken links and content that fails to load.",
      },
      {
        tr: "Flask panelinde siteler durum rozetleriyle listeleniyor; testler panelden başlatılıyor, kuyruğa alınıyor ve zamanlanıyor. Her site için 100 üzerinden sağlık skoru var.",
        en: "A Flask dashboard lists the sites with status badges; tests are started, queued and scheduled from it. Each site gets a health score out of 100.",
      },
      {
        tr: "Sonuçlar PostgreSQL'de ilişkisel bir şemada; tek tıkla Excel ve PDF rapor alınıyor, teknik olmayan birimler de bulguları okuyabiliyor.",
        en: "Results live in a relational PostgreSQL schema; one click exports Excel and PDF reports that non-technical departments can read.",
      },
    ],
    decisions: [
      {
        tr: "Yeni çıkan ve düzelen sorunlar ayrı izleniyor; gerçek sorunlar öncelikli listede.",
        en: "New and resolved issues are tracked separately; real problems come first in a priority list.",
      },
      {
        tr: "Docker ile paketlendi; kurum sunucusuna aynı şekilde kurulabiliyor.",
        en: "Packaged with Docker so it installs the same way on the institution's servers.",
      },
    ],
    metrics: [
      { tr: "11 web platformu", en: "11 web platforms" },
      { tr: "5.600+ sayfa", en: "5,600+ pages" },
      { tr: "7.100+ test senaryosu", en: "7,100+ test scenarios" },
    ],
    preview: { mode: "screenshots" },
    featured: true,
  },
  {
    slug: "edunex",
    name: { tr: "EduNex", en: "EduNex" },
    tagline: {
      tr: "Eğitmenlerin kurs yayımladığı, öğrencilerin satın alıp takip ettiği eğitim platformu",
      en: "An online learning platform where instructors publish courses and students buy and follow them",
    },
    status: "completed",
    statusNote: { tr: "Akademik proje olarak başladı", en: "Started as an academic project" },
    year: 2026,
    sector: "education",
    kind: "web",
    role: {
      tr: "4 kişilik ekibin lideri: backend mimarisi, veritabanı ilişkileri ve API sözleşmeleri",
      en: "Lead of a 4-person team: backend architecture, database relations and API contracts",
    },
    tech: ["nodejs", "express", "postgresql", "jwt", "iyzico", "nodemailer"],
    summary: {
      tr: "Eğitmen, öğrenci ve yönetici rollerinin ayrıştığı, ders ve içerik döngüsünü uçtan uca yöneten öğrenme yönetim sistemi.",
      en: "A learning management system with separate instructor, student and admin roles that runs the course and content cycle end to end.",
    },
    highlights: [
      {
        tr: "Öğrenci kursları inceliyor, sepete ekleyip iyzico ile ödüyor, kaldığı yerden devam ediyor, bitirince sertifika alıyor.",
        en: "Students browse courses, pay through iyzico from the cart, resume where they left off and get a certificate at the end.",
      },
      {
        tr: "Eğitmen kendi kurslarını, öğrencilerini ve kazancını grafiklerle izliyor.",
        en: "Instructors follow their courses, students and earnings in charts.",
      },
      {
        tr: "Yönetici komuta merkezinde canlı aktivite akışı, kurs onayı, kullanıcı yönetimi, indirim kampanyaları, sipariş ve ciro takibi, destek talepleri var.",
        en: "The admin command centre has a live activity feed, course approval, user management, discount campaigns, order and revenue tracking and support tickets.",
      },
    ],
    decisions: [
      {
        tr: "JWT tabanlı oturum; ödeme başlatma ve doğrulama adımları ayrı kaydediliyor, sipariş dekontu ödeme kimlikleriyle.",
        en: "JWT-based sessions; payment start and verification are recorded as separate steps, and receipts carry the payment IDs.",
      },
      {
        tr: "E-posta bildirimleri ve zamanlanmış görevler; rollere göre ayrı yetkiler.",
        en: "E-mail notifications and scheduled jobs; permissions per role.",
      },
    ],
    metrics: [],
    preview: { mode: "screenshots" },
    featured: false,
  },
  {
    slug: "revnak",
    name: { tr: "REVNAK", en: "REVNAK" },
    tagline: {
      tr: "Harita tabanlı gayrimenkul portföy sitesi ve ofis paneli",
      en: "Map-based real estate portfolio site and office panel",
    },
    status: "demo",
    year: 2026,
    sector: "real-estate",
    kind: "web",
    role: SOLE,
    tech: ["nextjs", "react", "typescript", "drizzle", "tailwind", "maplibre"],
    summary: {
      tr: "Gayrimenkul ofisleri için portföy sitesi ve yönetim paneli: ilanlar harita üzerinde, ofis işleri tek panelde.",
      en: "A portfolio site and admin panel for real estate offices: listings on a map, office work in one panel.",
    },
    highlights: [
      {
        tr: "İlanlar harita üzerinde; semt, fiyat, oda sayısı ve tipe göre filtreleniyor. Bölge rehberi ve ilan karşılaştırma var.",
        en: "Listings on a map, filtered by district, price, rooms and type, with a neighbourhood guide and listing comparison.",
      },
      {
        tr: "İlan detayında fotoğraf galerisi, kredi hesaplayıcı, bina ve deprem bilgisi, danışmana WhatsApp ile ulaşma.",
        en: "Listing pages have a photo gallery, mortgage calculator, building and earthquake details and WhatsApp contact with the agent.",
      },
      {
        tr: "Ofis panelinde ilan yönetimi, aşamalı CRM hunisi, randevu takvimi ve kaynağa göre talep raporu.",
        en: "The office panel has listing management, a staged CRM funnel, an appointment calendar and a lead report by source.",
      },
    ],
    decisions: [
      {
        tr: "Mobil öncelikli tasarım; KVKK aydınlatma ve onay akışı.",
        en: "Mobile-first design; KVKK (Turkish GDPR) notice and consent flow.",
      },
    ],
    metrics: [],
    liveUrl: "https://revnak-gayrimenkul.vercel.app",
    preview: { mode: "iframe" },
    featured: true,
  },
  {
    slug: "vetflow",
    name: { tr: "VetFlow", en: "VetFlow" },
    tagline: {
      tr: "Veteriner kliniği randevu sistemi ve klinik paneli",
      en: "Veterinary clinic booking system and clinic panel",
    },
    status: "demo",
    year: 2026,
    sector: "health",
    kind: "web",
    role: SOLE,
    tech: ["nestjs", "prisma", "postgresql", "react", "vite", "typescript", "tailwind"],
    summary: {
      tr: "Veteriner klinikleri için online randevu sistemi ve yönetim paneli.",
      en: "Online booking and an admin panel for veterinary clinics.",
    },
    highlights: [
      {
        tr: "Ziyaretçi hizmeti, tarihi ve saati seçip randevu alıyor; sistem yalnızca hizmet süresine uygun boş saatleri açıyor, aynı saate ikinci randevu düşmüyor.",
        en: "Visitors pick a service, date and time; only free slots long enough for the service are offered and no two bookings share a slot.",
      },
      {
        tr: "Klinik panelinde günlük ajanda, hasta kayıtları, hekim ve personel yönetimi, hizmet ve fiyat düzenleme, blog ve site ayarları.",
        en: "The clinic panel has a daily agenda, patient records, vet and staff management, services and prices, a blog and site settings.",
      },
    ],
    decisions: [
      {
        tr: "Ayrık API (NestJS) ve React ön yüz; tüm içerik panelden güncelleniyor.",
        en: "A separate API (NestJS) and a React front end; all content is edited from the panel.",
      },
    ],
    metrics: [],
    liveUrl: "https://veteriner-site-web.vercel.app",
    preview: { mode: "iframe" },
    featured: false,
  },
  {
    slug: "nail-art-studios",
    name: { tr: "Nail Art Studios", en: "Nail Art Studios" },
    tagline: {
      tr: "Güzellik stüdyosu için online randevu sistemi",
      en: "Online booking for a beauty studio",
    },
    status: "demo",
    year: 2026,
    sector: "beauty",
    kind: "web",
    role: SOLE,
    tech: ["nextjs", "react", "typescript", "postgresql", "drizzle", "better-auth", "tailwind"],
    summary: {
      tr: "Güzellik stüdyoları için randevu alabilen tanıtım sitesi ve stüdyo paneli.",
      en: "A showcase site that takes bookings, with a studio panel, for beauty studios.",
    },
    highlights: [
      {
        tr: "Müşteri hizmeti seçiyor, gün ve saati belirliyor, onay ekranıyla talebini tamamlıyor; yalnızca hizmet süresine yetecek boş saatler gösteriliyor.",
        en: "Clients choose a service, day and time and confirm; only slots long enough for the service are shown.",
      },
      {
        tr: "Stüdyo panelinde günün ajandası, gelen talepler ve galeriye yeni iş ekleme.",
        en: "The studio panel shows the day's agenda and incoming requests and adds new work to the gallery.",
      },
    ],
    decisions: [
      {
        tr: "Trafiğin büyük kısmı telefondan geldiği için mobil öncelikli tasarlandı.",
        en: "Designed mobile first, because most traffic comes from phones.",
      },
    ],
    metrics: [],
    liveUrl: "https://bahadirkarasu-nails.vercel.app",
    preview: { mode: "iframe" },
    featured: false,
  },
  {
    slug: "levha",
    name: { tr: "Levha", en: "Levha" },
    tagline: {
      tr: "Dövme ve piercing stüdyosu için talep ve randevu sistemi",
      en: "Request and booking system for a tattoo and piercing studio",
    },
    status: "demo",
    year: 2026,
    sector: "beauty",
    kind: "web",
    role: SOLE,
    tech: [
      "nextjs",
      "react",
      "typescript",
      "postgresql",
      "drizzle",
      "better-auth",
      "maplibre",
      "playwright",
    ],
    summary: {
      tr: "Dövme ve piercing stüdyoları için site ve yönetim paneli.",
      en: "A website and admin panel for tattoo and piercing studios.",
    },
    highlights: [
      {
        tr: "Kulak düzenleyici: ziyaretçi piercing yerlerini etkileşimli bir kulak çizimi üzerinde deniyor.",
        en: "Ear planner: visitors try piercing positions on an interactive ear drawing.",
      },
      {
        tr: "Dövme talebi beden silueti üzerinden yer seçilerek oluşturuluyor; müşteri talebini takip numarasıyla izliyor.",
        en: "A tattoo request starts by picking a spot on a body silhouette; clients follow it with a tracking number.",
      },
      {
        tr: "Panelde talep hunisi, sanatçı takvimi, tablette dijital onam formu, rötuş takibi ve raporlar.",
        en: "The panel has a request funnel, artist calendars, a digital consent form on a tablet, touch-up tracking and reports.",
      },
    ],
    decisions: [
      {
        tr: "Sanatçı portfolyosu filtrelenebilir; hazır desenler flash duvarında. Uçtan uca testlerle doğrulandı.",
        en: "Filterable artist portfolios and a flash wall of ready designs. Verified with end-to-end tests.",
      },
    ],
    metrics: [],
    liveUrl: "https://levha-dovme-piercing.vercel.app",
    preview: { mode: "iframe" },
    featured: false,
  },
  {
    slug: "diyetisyen",
    name: { tr: "Diyetisyen danışmanlık sitesi", en: "Dietitian consultancy website" },
    tagline: {
      tr: "Hizmet tanıtımı, VKİ hesaplayıcı ve içerik yönetim paneli",
      en: "Service pages, a BMI calculator and a content panel",
    },
    status: "completed",
    year: 2026,
    sector: "wellness",
    kind: "web",
    role: SOLE,
    tech: ["php", "html-css", "javascript"],
    summary: {
      tr: "Bir diyetisyenin hizmetlerini anlattığı ve düzenli içerik yayımladığı site.",
      en: "A site where a dietitian presents services and publishes regular content.",
    },
    highlights: [
      {
        tr: "Hizmetler, hakkında, danışan yorumları ve sık sorulan sorular; sitede çalışan VKİ hesaplayıcı.",
        en: "Services, about, client comments and FAQ; a working BMI calculator.",
      },
      {
        tr: "Blog yazıları ve WhatsApp ile ön görüşme talebi.",
        en: "Blog posts and pre-consultation requests via WhatsApp.",
      },
    ],
    decisions: [
      {
        tr: "Yönetim panelinden ayarlar, menü, hizmetler, blog, yorumlar ve KVKK metinleri düzenleniyor; danışan siteyi geliştiriciye ihtiyaç duymadan güncelliyor.",
        en: "Settings, menu, services, blog, comments and privacy texts are edited from the panel, so the client updates the site without a developer.",
      },
    ],
    metrics: [],
    liveUrl: "https://bionluk-diyetisyen-web-sitesi.vercel.app",
    preview: { mode: "iframe" },
    featured: false,
  },
  {
    slug: "butik-otel",
    name: { tr: "Butik otel sitesi", en: "Boutique hotel website" },
    tagline: {
      tr: "Tanıtım ve online rezervasyon sitesi",
      en: "Showcase and online booking website",
    },
    status: "academic",
    statusNote: { tr: "Ders projesi", en: "Course project" },
    year: null,
    sector: "hospitality",
    kind: "web",
    role: SOLE,
    tech: [],
    summary: {
      tr: "Bir butik otel için tanıtım ve rezervasyon sitesi.",
      en: "A showcase and booking website for a boutique hotel.",
    },
    highlights: [
      {
        tr: "Oda listesi ve detayları, müsaitlik takvimi, hizmetler, misafir yorumları ve galeri.",
        en: "Room list and details, an availability calendar, services, guest reviews and a gallery.",
      },
    ],
    decisions: [],
    metrics: [],
    preview: { mode: "screenshots" },
    featured: false,
  },
  {
    slug: "nk-nakliye",
    name: { tr: "NK Nakliye", en: "NK Nakliye" },
    tagline: {
      tr: "Teklif bazlı nakliye pazaryeri",
      en: "Bid-based freight marketplace",
    },
    status: "demo",
    year: 2026,
    sector: "logistics",
    kind: "web",
    role: SOLE,
    tech: ["nextjs", "nestjs", "prisma", "postgresql", "typescript", "iyzico"],
    summary: {
      tr: "Yük gönderenlerle nakliye firmalarını teklif üzerinden buluşturan pazaryeri.",
      en: "A marketplace that matches shippers with carriers through bids.",
    },
    highlights: [
      {
        tr: "Kullanıcı güzergâh, yük, ağırlık ve tarihle ilan açıyor; firmalar fiyat ve süreyle teklif veriyor, teklifler tek ekranda karşılaştırılıyor.",
        en: "Users post a route, load, weight and date; carriers bid with price and time, and bids are compared on one screen.",
      },
      {
        tr: "Sipariş durumu ve bildirimler iki taraf için de anlık; ödeme altyapısı iyzico ile.",
        en: "Order status and notifications are live for both sides; payments run through iyzico.",
      },
      {
        tr: "Yönetim panelinde kullanıcılar, ilan moderasyonu, destek talepleri ve uyuşmazlıklar.",
        en: "The admin panel handles users, listing moderation, support tickets and disputes.",
      },
    ],
    decisions: [],
    metrics: [],
    preview: { mode: "screenshots" },
    featured: false,
  },
  {
    slug: "butce-takip",
    name: { tr: "Bütçe takip uygulaması", en: "Budget tracker" },
    tagline: {
      tr: "Gelir ve giderleri hesap ve kategori bazında izleyen web uygulaması",
      en: "A web app that tracks income and expenses by account and category",
    },
    status: "demo",
    year: 2026,
    sector: "finance",
    kind: "web",
    role: SOLE,
    tech: [
      "nextjs",
      "react",
      "typescript",
      "drizzle",
      "better-auth",
      "recharts",
      "playwright",
      "vitest",
    ],
    summary: {
      tr: "Gelir ve giderleri hesap ve kategori bazında takip eden, bütçe hedefi koyulabilen web uygulaması.",
      en: "A web app that tracks income and spending by account and category, with budget targets.",
    },
    highlights: [
      {
        tr: "Özet ekranında bakiye, aylık gelir–gider grafiği ve kategori dağılımı; hızlı işlem ekleme ve filtreleme.",
        en: "A summary with balance, a monthly income–expense chart and category split; quick entry and filters.",
      },
      {
        tr: "İç içe kategori ağacı, kategori bazında bütçe hedefi ve aşım uyarısı.",
        en: "A nested category tree, budgets per category and overspend alerts.",
      },
      {
        tr: "Kayıt, e-posta doğrulama, şifre sıfırlama, gizlilik ayarları, veri dışa aktarma; koyu tema.",
        en: "Sign-up, e-mail verification, password reset, privacy settings, data export; dark theme.",
      },
    ],
    decisions: [
      {
        tr: "Para hesabında hata kabul edilemeyeceği için hesaplamalar birim testleriyle, kullanıcı akışları uçtan uca testlerle doğrulandı.",
        en: "Money maths cannot be wrong, so calculations are covered by unit tests and user flows by end-to-end tests.",
      },
    ],
    metrics: [],
    liveUrl: "https://butce-demo.vercel.app",
    preview: { mode: "iframe" },
    featured: true,
  },
  {
    slug: "kartela",
    name: { tr: "Kartela", en: "Kartela" },
    tagline: {
      tr: "Kafe ve restoranlar için QR menü platformu",
      en: "QR menu platform for cafés and restaurants",
    },
    status: "demo",
    year: 2026,
    sector: "food",
    kind: "web",
    role: SOLE,
    tech: ["nextjs", "react", "typescript", "postgresql", "drizzle", "better-auth", "tailwind"],
    summary: {
      tr: "Kafe, restoran ve barların kendi QR menülerini açtığı platform.",
      en: "A platform where cafés, restaurants and bars open their own QR menus.",
    },
    highlights: [
      {
        tr: "Tanıtım sayfası, işletmenin ne kazanacağını ilk ekranda canlı menü örnekleriyle gösteriyor ve süreci üç adımda anlatıyor.",
        en: "The landing page shows live menu examples on the first screen and explains the process in three steps.",
      },
      {
        tr: "Her mekân kendi temasıyla çalışıyor; menü telefonda hızlı açılıyor.",
        en: "Every venue has its own theme; menus open fast on phones.",
      },
    ],
    decisions: [
      {
        tr: "Renkler, yazı ölçeği ve bileşenler “Kartela” adlı bir stil sayfasında belgelendi; tüm ekranlar bu kurallarla üretiliyor.",
        en: "Colours, type scale and components are documented in a style sheet called “Kartela”; every screen follows it.",
      },
    ],
    metrics: [],
    liveUrl: "https://kartela-jade.vercel.app",
    preview: { mode: "iframe" },
    featured: false,
  },
  {
    slug: "acutus",
    name: { tr: "Acutus", en: "Acutus" },
    tagline: {
      tr: "Müzik kütüphanesi ve DJ masaüstü uygulaması",
      en: "Music library and DJ desktop app",
    },
    status: "completed",
    statusNote: { tr: "Çalışır durumda", en: "Working" },
    year: 2026,
    sector: "music",
    kind: "desktop",
    role: SOLE,
    tech: [
      "electron",
      "react",
      "typescript",
      "sqlite",
      "tailwind",
      "python",
      "demucs",
      "web-audio",
    ],
    summary: {
      tr: "Binlerce parçalık müzik arşivini yöneten, çalan ve parçaları kanallarına ayırabilen masaüstü uygulaması.",
      en: "A desktop app that manages and plays a music archive of thousands of tracks and splits tracks into stems.",
    },
    highlights: [
      {
        tr: "Parçaların temposunu (BPM) ve tonunu analiz edip kütüphanede gösteriyor; uyumlu ton filtresiyle arama.",
        en: "Analyses tempo (BPM) and key and shows them in the library; search with a compatible-key filter.",
      },
      {
        tr: "Demucs ile parçayı vokal ve enstrümanlara ayırma.",
        en: "Splits a track into vocals and instruments with Demucs.",
      },
      {
        tr: "İki kanallı çalarda dalga formu, tempo eşleme, ses ve filtre kontrolleriyle geçiş.",
        en: "A two-deck player with waveforms, tempo sync, volume and filter controls for transitions.",
      },
    ],
    decisions: [
      {
        tr: "Tüm veri yerel SQLite veritabanında; internet gerektirmiyor.",
        en: "All data lives in a local SQLite database; no internet needed.",
      },
    ],
    metrics: [],
    preview: { mode: "screenshots" },
    featured: false,
  },
  {
    slug: "ritim",
    name: { tr: "Ritim", en: "Ritim" },
    tagline: {
      tr: "Affedici serilerle günlük takip ve motivasyon uygulaması",
      en: "Habit tracking with forgiving streaks",
    },
    status: "in-progress",
    statusNote: {
      tr: "Hedef: 2027'nin ilk çeyreğinde App Store ve Google Play",
      en: "Target: App Store and Google Play in Q1 2027",
    },
    year: 2026,
    sector: "productivity",
    kind: "mobile",
    role: SOLE,
    tech: ["react-native", "typescript", "drizzle", "jest"],
    summary: {
      tr: "iOS ve Android için alışkanlık ve günlük takip uygulaması. Seriyi tek bir kaçırmada sıfırlamayan “affedici seri” yaklaşımıyla motivasyonu korumayı hedefliyor.",
      en: "A habit and daily tracking app for iOS and Android. Its “forgiving streak” does not reset after a single missed day, to keep people motivated.",
    },
    highlights: [
      {
        tr: "Çıkış noktası: takip uygulaması kullananların yaklaşık yarısı ilk ay içinde bırakıyor; en büyük sebeplerden biri tek kaçırmada sıfırlanan seri.",
        en: "Starting point: about half of tracker users quit within the first month, often because one missed day resets the streak.",
      },
      {
        tr: "Görev eklemeyi birkaç dokunuşa indiren sade kullanım; Türkçe ve İngilizce, anlık bildirimler.",
        en: "Adding a task takes a few taps; Turkish and English, push notifications.",
      },
    ],
    decisions: [
      {
        tr: "İş mantığı (tarih, tekrar, seri hesabı) ekranlardan ayrı ve cihaz gerektirmeden test ediliyor.",
        en: "Business logic (dates, repeats, streaks) is separate from the screens and tested without a device.",
      },
    ],
    metrics: [],
    preview: { mode: "screenshots" },
    featured: false,
  },
  {
    slug: "festos",
    name: { tr: "FestOS", en: "FestOS" },
    tagline: {
      tr: "Konser ve canlı etkinlik prodüksiyon şirketleri için ERP",
      en: "ERP for concert and live event production companies",
    },
    status: "in-progress",
    statusNote: {
      tr: "Planlama fazı tamamlandı, ilk sürüm geliştiriliyor",
      en: "Planning done, first release in development",
    },
    year: 2026,
    sector: "events",
    kind: "web",
    role: SOLE,
    tech: ["aspnet-core", "ef-core", "postgresql", "signalr", "react", "vite"],
    summary: {
      tr: "Bir etkinliği ilk talepten mekân opsiyonuna, onaya, kuruluma, gösteriye, sökümüne ve hesap kapanışına kadar izleyen; ekipmanı, depoları ve personeli planlayan kurumsal kaynak planlama sistemi.",
      en: "An ERP that follows an event from the first request through venue hold, approval, setup, show, teardown and closing, and plans the equipment, warehouses and crew behind it.",
    },
    highlights: [
      {
        tr: "Ekipman ihtiyacı sanatçının teknik rider'ından hesaplanıyor; mekânın ekipmanı düşülüp kalanı depolardan, transferle ya da dış kiralamadan karşılanıyor.",
        en: "Equipment needs are derived from the artist's technical rider; the venue's own gear is subtracted and the rest comes from warehouses, transfers or rentals.",
      },
      {
        tr: "Dakika hassasiyetinde çok depolu stok; depo işleri telefon kamerası ya da barkod okuyucuyla.",
        en: "Minute-precise multi-warehouse stock; warehouse work runs on a phone camera or barcode scanner.",
      },
    ],
    decisions: [
      {
        tr: "10 modül, her birinin kendi şeması; modüller 32 entegrasyon olayıyla haberleşiyor ve mimari testler sınırları koruyor.",
        en: "10 modules, each with its own schema, talking through 32 integration events; architecture tests guard the boundaries.",
      },
      {
        tr: "91 numaralı iş kuralı ve 62 durum geçişi belgelendi; her biri için etiketli test zorunlu.",
        en: "91 numbered business rules and 62 state transitions are documented, each with a required tagged test.",
      },
    ],
    metrics: [
      {
        tr: "Hedef: değişikliklerin %95'i 300 ms içinde",
        en: "Target: 95% of changes within 300 ms",
      },
    ],
    preview: { mode: "screenshots" },
    featured: false,
  },
];
