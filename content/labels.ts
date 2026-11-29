import type { Localized, ProjectStatus, SectorKey } from "./schema";

/** Display labels for content enums (BR-PRJ-004: the status is visible on every card and page). */
export const statusLabels: Record<ProjectStatus, Localized> = {
  live: { tr: "Canlı", en: "Live" },
  demo: { tr: "Tamamlandı · demo", en: "Completed · demo" },
  completed: { tr: "Tamamlandı", en: "Completed" },
  "in-progress": { tr: "Geliştiriliyor", en: "In development" },
  academic: { tr: "Akademik", en: "Academic" },
};

export const sectorLabels: Record<SectorKey, Localized> = {
  food: { tr: "Yeme içme", en: "Food and drink" },
  government: { tr: "Kamu", en: "Public sector" },
  education: { tr: "Eğitim", en: "Education" },
  "real-estate": { tr: "Gayrimenkul", en: "Real estate" },
  health: { tr: "Sağlık", en: "Health" },
  beauty: { tr: "Güzellik ve stüdyo", en: "Beauty and studios" },
  wellness: { tr: "Beslenme", en: "Nutrition" },
  hospitality: { tr: "Konaklama", en: "Hospitality" },
  logistics: { tr: "Lojistik", en: "Logistics" },
  finance: { tr: "Kişisel finans", en: "Personal finance" },
  music: { tr: "Müzik", en: "Music" },
  productivity: { tr: "Verimlilik", en: "Productivity" },
  events: { tr: "Etkinlik", en: "Events" },
};
