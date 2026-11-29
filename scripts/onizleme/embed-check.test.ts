import { describe, expect, it } from "vitest";

import { frameVerdict, sourceMatches } from "./embed-check";

const ORIGIN = "https://talha-keskin.vercel.app";

describe("embed:check verdict (BR-PRV-001)", () => {
  it("frame-ancestors with the origin allows it; 'none' and 'self' do not", () => {
    expect(
      frameVerdict(
        new Headers({ "content-security-policy": `default-src 'self'; frame-ancestors ${ORIGIN}` }),
        ORIGIN,
      ).allowed,
    ).toBe(true);
    expect(
      frameVerdict(new Headers({ "content-security-policy": "frame-ancestors 'none'" }), ORIGIN)
        .allowed,
    ).toBe(false);
    expect(
      frameVerdict(new Headers({ "content-security-policy": "frame-ancestors 'self'" }), ORIGIN)
        .allowed,
    ).toBe(false);
  });

  it("CSP wins over X-Frame-Options; XFO alone blocks; no header allows", () => {
    expect(
      frameVerdict(
        new Headers({
          "content-security-policy": `frame-ancestors ${ORIGIN}`,
          "x-frame-options": "DENY",
        }),
        ORIGIN,
      ).allowed,
    ).toBe(true);
    expect(frameVerdict(new Headers({ "x-frame-options": "SAMEORIGIN" }), ORIGIN).allowed).toBe(
      false,
    );
    expect(frameVerdict(new Headers(), ORIGIN).allowed).toBe(true);
  });

  it("source expressions: wildcard host, scheme, exact host", () => {
    expect(sourceMatches("https://*.vercel.app", ORIGIN)).toBe(true);
    expect(sourceMatches("talha-keskin.vercel.app", ORIGIN)).toBe(true);
    expect(sourceMatches("https://other.vercel.app", ORIGIN)).toBe(false);
    expect(sourceMatches("http://talha-keskin.vercel.app", ORIGIN)).toBe(false);
  });
});
