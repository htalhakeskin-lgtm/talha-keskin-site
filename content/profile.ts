import type { Profile } from "./schema";

/** Identity (PLAN.md V-03, K-12). No phone number, by design (BR-ICR-001, K-05). */
export const profileRaw: Profile = {
  name: "Hasan Talha Keskin",
  title: { tr: "Full Stack Yazılım Geliştirici", en: "Full Stack Software Developer" },
  intro: {
    tr: "İşletmeler için web siteleri, yönetim panelleri, randevu ve sipariş sistemleri, otomasyonlar ve masaüstü uygulamalar geliştiriyorum. Bir işe kodla değil, işletmenin nasıl çalıştığını anlamakla başlıyorum: ihtiyaçları numaralı bir listeye döküyor, kapsamı netleştiriyor, sonra geliştiriyor, test ediyor ve yayına alıyorum.",
    en: "I build websites, admin panels, booking and ordering systems, automation and desktop apps for businesses. I start not with code but with how the business actually works: I write the needs down as a numbered list, settle the scope, then build, test and ship.",
  },
  location: { tr: "Adapazarı, Sakarya", en: "Adapazarı, Sakarya, Türkiye" },
  email: "h.talhakeskin@gmail.com",
  github: "https://github.com/htalhakeskin-lgtm",
  linkedin: "https://www.linkedin.com/in/hasan-talha-keskin-407593274/",
  availability: {
    open: true,
    text: { tr: "Yeni projelere ve iş tekliflerine açığım", en: "Open to new projects and roles" },
  },
  education: {
    school: { tr: "Dokuz Eylül Üniversitesi", en: "Dokuz Eylül University" },
    program: {
      tr: "Bilgisayar Programcılığı (Ön Lisans)",
      en: "Computer Programming (Associate degree)",
    },
    start: 2024,
    end: 2026,
    graduated: true,
    courses: {
      tr: "Veri Yapıları ve Algoritmalar, İlişkisel Veritabanı Sistemleri, Web ve Mobil Programlama, Nesne Yönelimli Analiz ve Tasarım, Grafik ve Animasyon",
      en: "Data Structures and Algorithms, Relational Database Systems, Web and Mobile Programming, Object-Oriented Analysis and Design, Graphics and Animation",
    },
  },
  photo: {
    heroAlt: { tr: "Hasan Talha Keskin'in portresi", en: "Portrait of Hasan Talha Keskin" },
    aboutAlt: {
      tr: "Hasan Talha Keskin, yakın plan portre",
      en: "Hasan Talha Keskin, close-up portrait",
    },
  },
};
