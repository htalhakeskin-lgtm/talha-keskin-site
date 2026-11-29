/**
 * `pnpm embed:check` (REQ-009, BR-PRV-001): reads every live project's headers and reports, for
 * each origin in PORTFOLIO_ORIGINS, whether the portfolio may frame it. Exits 1 when a project
 * set to preview.mode "iframe" is NOT allowed for some origin, so CI catches a broken preview.
 * Network access required. Rules: CSP frame-ancestors wins; without it X-Frame-Options decides.
 */
import { loadEnvConfig } from "@next/env";

import { projectsRaw } from "../../content/projects";

loadEnvConfig(process.cwd());

/** Does one frame-ancestors source expression match an origin? (CSP3 §6.7.2, simplified) */
export function sourceMatches(source: string, origin: string): boolean {
  if (source === "*") return true;
  if (source === "'none'" || source === "'self'") return false;
  if (source === "https:") return origin.startsWith("https://");
  const url = new URL(origin);
  const match = /^(https?:\/\/)?(\*\.)?([^/:]+)(:\d+)?\/?$/i.exec(source);
  if (!match) return false;
  const [, scheme, wildcard, host = ""] = match;
  if (scheme && `${url.protocol}//` !== scheme.toLowerCase()) return false;
  const h = url.hostname.toLowerCase();
  const target = host.toLowerCase();
  return wildcard ? h.endsWith(`.${target}`) : h === target;
}

export function frameVerdict(headers: Headers, origin: string): { allowed: boolean; why: string } {
  const csp = headers.get("content-security-policy") ?? "";
  const directive = csp
    .split(";")
    .map((d) => d.trim())
    .find((d) => d.toLowerCase().startsWith("frame-ancestors"));
  if (directive) {
    const sources = directive.split(/\s+/).slice(1);
    const allowed = sources.some((s) => sourceMatches(s, origin));
    return { allowed, why: directive };
  }
  const xfo = headers.get("x-frame-options")?.toUpperCase();
  if (xfo) return { allowed: false, why: `X-Frame-Options: ${xfo}` };
  return { allowed: true, why: "no framing restriction" };
}

async function main() {
  const origins = (process.env.PORTFOLIO_ORIGINS ?? "")
    .split(/\s+/)
    .filter((o) => /^https:\/\/[a-z0-9.-]+$/i.test(o));
  if (origins.length === 0) {
    console.error("PORTFOLIO_ORIGINS is empty (see .env.example).");
    process.exit(2);
  }
  let failures = 0;
  for (const project of projectsRaw) {
    if (!project.liveUrl) continue;
    let headers: Headers;
    try {
      const response = await fetch(project.liveUrl, {
        redirect: "follow",
        signal: AbortSignal.timeout(15_000),
        headers: { "user-agent": "portfolio-embed-check" },
      });
      headers = response.headers;
    } catch (error) {
      console.log(`✖ ${project.slug.padEnd(26)} unreachable: ${String(error)}`);
      if (project.preview.mode === "iframe") failures++;
      continue;
    }
    for (const origin of origins) {
      const { allowed, why } = frameVerdict(headers, origin);
      const expected = project.preview.mode === "iframe";
      const mark = allowed ? "✅" : expected ? "✖" : "–";
      console.log(
        `${mark} ${project.slug.padEnd(26)} ${origin.padEnd(34)} mode=${project.preview.mode.padEnd(11)} ${why}`,
      );
      if (expected && !allowed) failures++;
      if (!expected && allowed) {
        console.log(`   ↳ allowed but preview.mode is "screenshots": can switch to "iframe".`);
      }
    }
  }
  if (failures > 0) {
    console.error(`\n${String(failures)} iframe preview(s) would be blocked (BR-PRV-001).`);
    process.exit(1);
  }
  console.log("\nAll iframe previews are allowed.");
}

if (process.argv[1]?.includes("embed-check")) void main();
