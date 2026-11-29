import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { projectsRaw } from "./content/projects";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/**
 * Security headers for every response (11-guvenlik §8, NFR-04). All pages are static, so the CSP
 * is static too (no per-request nonce). The portfolio itself may never be framed
 * (frame-ancestors 'none' + X-Frame-Options); it frames the projects instead.
 * frame-src lists exactly the live origins of projects previewed in an iframe (BR-PRV-004): no
 * wildcard, nothing else may be framed.
 */
const previewOrigins = [
  ...new Set(
    projectsRaw
      .filter((p) => p.preview.mode === "iframe" && p.liveUrl)
      .map((p) => new URL(p.liveUrl ?? "").origin),
  ),
];

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'", // static pages cannot carry a per-request nonce (GV-03)
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  previewOrigins.length > 0 ? `frame-src ${previewOrigins.join(" ")}` : "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Only on Vercel (always https). On a local / CI http server WebKit would upgrade the CSS and
  // JS requests of http://localhost to https and render the page unstyled.
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Content-Security-Policy", value: csp },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  // PLAN.md §10: every page is static content from content/*.ts; nothing is dynamic.
  cacheComponents: false,
  typedRoutes: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  images: {
    qualities: [60, 75, 90],
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  headers() {
    return Promise.resolve([{ source: "/:path*", headers: securityHeaders }]);
  },
};

export default withNextIntl(nextConfig);
