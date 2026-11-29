import { expect, test } from "@playwright/test";

import { story, workProcess } from "../../content/index";

/** REQ-005: the home page scenes, read from content so the test follows content changes. */

test("REQ-005: hero, proof strip, story and working process in Turkish", async ({ page }) => {
  await page.goto("/tr");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("region", { name: "Kanıtlar" })).toContainText("7.100+");

  const storyList = page
    .getByRole("region", { name: "Okul sırasından canlı sisteme" })
    .getByRole("list")
    .first();
  await expect(storyList.getByRole("listitem")).toHaveCount(story.length);
  await expect(storyList).toContainText("Temmuz–Ağustos 2026");

  const process = page.getByRole("region", { name: /Koda değil/ });
  await expect(process.getByRole("heading", { level: 3 })).toHaveCount(workProcess.length);
});

test("REQ-005: the same scenes in English with English dates", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("region", { name: "Evidence" })).toContainText("7,100+");
  const storyRegion = page.getByRole("region", { name: "From the classroom to a live system" });
  await expect(storyRegion).toContainText("July–August 2026");
  await expect(storyRegion).not.toContainText("Temmuz");
});

test("headings are in order: one h1, then h2 scenes, then h3 items", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop", "runs once");
  await page.goto("/tr");
  const levels = await page
    .locator("main h1, main h2, main h3")
    .evaluateAll((nodes) => nodes.map((n) => Number(n.tagName.slice(1))));
  expect(levels[0]).toBe(1);
  for (let i = 1; i < levels.length; i++) {
    expect(levels[i]! - levels[i - 1]!, `jump at heading ${String(i)}`).toBeLessThanOrEqual(1);
  }
});
