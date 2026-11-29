import type { ProcessStep } from "./schema";

/** "Çalışma biçimim": five steps, each with real proof from the projects (PLAN.md §11.5 scene 7). */
export const processRaw: ProcessStep[] = [
  {
    key: "listen",
    title: { tr: "Önce dinlerim", en: "I listen first" },
    body: {
      tr: "İşin bugün nasıl yürüdüğünü, nerede zaman kaybedildiğini öğrenirim.",
      en: "I learn how the work runs today and where time gets lost.",
    },
    proof: {
      tr: "Golden Börek: kasa tableti ve personel telefonları masada nasıl kullanılıyor, önce bu izlendi.",
      en: "Golden Börek: how the till tablet and staff phones are used at the table was observed first.",
    },
  },
  {
    key: "scope",
    title: { tr: "Yazılı kapsam", en: "Written scope" },
    body: {
      tr: "İhtiyaçları numaralı bir listeye ve kabul ölçütlerine dökerim; kapsam dışı kalanları da yazarım.",
      en: "I turn needs into a numbered list with acceptance criteria, and write down what is out of scope.",
    },
    proof: {
      tr: "FestOS: 91 numaralı iş kuralı ve 62 durum geçişi belgelendi.",
      en: "FestOS: 91 numbered business rules and 62 state transitions documented.",
    },
  },
  {
    key: "show",
    title: { tr: "Erken gösterim", en: "Show it early" },
    body: {
      tr: "Ekran akışını onaya sunar, geliştirme sırasında çalışan sürümler paylaşırım.",
      en: "I get the screen flow approved and share working versions during development.",
    },
    proof: {
      tr: "Bu sitedeki her proje, siteden çıkmadan denenebilecek bir sürüm olarak yayında.",
      en: "Every project on this site is published as a version you can try without leaving.",
    },
  },
  {
    key: "test",
    title: { tr: "Test", en: "Test" },
    body: {
      tr: "Kritik hesaplar birim testleriyle, kullanıcı akışları uçtan uca testlerle doğrulanır.",
      en: "Critical calculations get unit tests; user flows get end-to-end tests.",
    },
    proof: {
      tr: "Kurumsal test otomasyonu: 7.100'ün üzerinde test senaryosu.",
      en: "Enterprise test automation: more than 7,100 test scenarios.",
    },
  },
  {
    key: "deliver",
    title: { tr: "Teslim", en: "Delivery" },
    body: {
      tr: "Kaynak kod, yayına alma, dokümantasyon ve kullanım eğitimiyle teslim ederim.",
      en: "I hand over source code, deployment, documentation and training.",
    },
    proof: {
      tr: "Diyetisyen sitesi: danışan içeriği geliştiriciye ihtiyaç duymadan panelden güncelliyor.",
      en: "Dietitian site: the client updates content from the panel without a developer.",
    },
  },
];
