import { describe, expect, it } from "vitest";

import { isEmptyFilter, matchesFilter, parseFilter, toggledQuery } from "./project-filter";

const known = {
  status: new Set(["live", "demo"]),
  sector: new Set(["food"]),
  tech: new Set(["nextjs", "postgresql"]),
};
const project = { status: "live", sector: "food", tech: ["nextjs", "postgresql"] };

describe("project filter", () => {
  it("BR-PRJ-003: reads valid values from the URL", () => {
    expect(parseFilter(new URLSearchParams("status=live&sector=food&tech=nextjs"), known)).toEqual({
      status: "live",
      sector: "food",
      tech: "nextjs",
    });
  });

  it("BR-PRJ-003: ignores unknown values instead of failing", () => {
    expect(
      parseFilter(new URLSearchParams("status=nope&sector=<script>&tech=cobol"), known),
    ).toEqual({});
    expect(parseFilter({ tech: ["nextjs", "postgresql"] }, known)).toEqual({ tech: "nextjs" });
  });

  it("matches every set criterion", () => {
    expect(matchesFilter(project, {})).toBe(true);
    expect(matchesFilter(project, { tech: "nextjs", status: "live" })).toBe(true);
    expect(matchesFilter(project, { tech: "nextjs", status: "demo" })).toBe(false);
  });

  it("toggling the active value clears it; other keys stay", () => {
    expect(toggledQuery({ tech: "nextjs", status: "live" }, "tech", "nextjs")).toEqual({
      status: "live",
    });
    expect(toggledQuery({ status: "live" }, "tech", "postgresql")).toEqual({
      status: "live",
      tech: "postgresql",
    });
    expect(isEmptyFilter({})).toBe(true);
  });
});
