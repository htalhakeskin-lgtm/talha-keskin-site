import type { Localized, Skill, SkillGroupKey } from "./schema";

/**
 * Technology dictionary (BR-I18N-006): names are never translated; projects reference keys.
 * Groups follow the portfolio's "Teknik yetkinlikler" table.
 */
export const skillGroups: Record<SkillGroupKey, Localized> = {
  frontend: { tr: "Web arayüzü", en: "Frontend" },
  backend: { tr: "Sunucu tarafı", en: "Backend" },
  data: { tr: "Veritabanı", en: "Databases" },
  "mobile-desktop": { tr: "Mobil ve masaüstü", en: "Mobile and desktop" },
  quality: { tr: "Test ve kalite", en: "Testing and quality" },
  "auth-payments": { tr: "Kimlik ve ödeme", en: "Auth and payments" },
  ops: { tr: "Yayına alma", en: "Deployment" },
  "maps-charts": { tr: "Harita, grafik ve ses", en: "Maps, charts and audio" },
};

export const skillsRaw: Skill[] = [
  { key: "nextjs", name: "Next.js", group: "frontend" },
  { key: "react", name: "React", group: "frontend" },
  { key: "typescript", name: "TypeScript", group: "frontend" },
  { key: "javascript", name: "JavaScript", group: "frontend" },
  { key: "vite", name: "Vite", group: "frontend" },
  { key: "tailwind", name: "Tailwind CSS", group: "frontend" },
  { key: "html-css", name: "HTML / CSS", group: "frontend" },

  { key: "nodejs", name: "Node.js", group: "backend" },
  { key: "express", name: "Express", group: "backend" },
  { key: "nestjs", name: "NestJS", group: "backend" },
  { key: "aspnet-core", name: "ASP.NET Core (.NET)", group: "backend" },
  { key: "signalr", name: "SignalR", group: "backend" },
  { key: "php", name: "PHP", group: "backend" },
  { key: "python", name: "Python", group: "backend" },
  { key: "flask", name: "Flask", group: "backend" },

  { key: "postgresql", name: "PostgreSQL", group: "data" },
  { key: "mysql", name: "MySQL", group: "data" },
  { key: "sqlite", name: "SQLite", group: "data" },
  { key: "drizzle", name: "Drizzle ORM", group: "data" },
  { key: "prisma", name: "Prisma", group: "data" },
  { key: "ef-core", name: "EF Core", group: "data" },

  { key: "react-native", name: "React Native (Expo)", group: "mobile-desktop" },
  { key: "electron", name: "Electron", group: "mobile-desktop" },

  { key: "playwright", name: "Playwright", group: "quality" },
  { key: "vitest", name: "Vitest", group: "quality" },
  { key: "jest", name: "Jest", group: "quality" },
  { key: "pytest", name: "Pytest", group: "quality" },
  { key: "selenium", name: "Selenium WebDriver", group: "quality" },

  { key: "better-auth", name: "Better Auth", group: "auth-payments" },
  { key: "jwt", name: "JWT", group: "auth-payments" },
  { key: "iyzico", name: "iyzico", group: "auth-payments" },
  { key: "nodemailer", name: "Nodemailer", group: "auth-payments" },

  { key: "docker", name: "Docker", group: "ops" },
  { key: "openpyxl", name: "openpyxl (Excel)", group: "ops" },

  { key: "maplibre", name: "MapLibre", group: "maps-charts" },
  { key: "recharts", name: "Recharts", group: "maps-charts" },
  { key: "web-audio", name: "Web Audio API", group: "maps-charts" },
  { key: "demucs", name: "Demucs", group: "maps-charts" },
];
