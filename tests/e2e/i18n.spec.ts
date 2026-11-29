import { expect, test } from "@playwright/test";

import { localePairs } from "./routes";

/**
 * Bilingual routing (PLAN.md §5.2, REQ-002). Runs once (desktop project); the mobile header
 * variant of the switcher is covered by the last test.
 */
test.beforeEach(() => {
  test.skip(test.info().project.name !== "desktop", "runs once");
});

test.describe("BR-I18N-004: root redirect order cookie → Accept-Language → tr", () => {
  test("English browser lands on /en", async ({ browser }) => {
    const context = await browser.newContext({ locale: "en-US" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await context.close();
  });

  test("an unsupported language falls back to /tr", async ({ browser }) => {
    const context = await browser.newContext({ locale: "de-DE" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/tr$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "tr");
    await context.close();
  });

  test("the cookie wins over Accept-Language", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ locale: "en-US" });
    await context.addCookies([{ name: "NEXT_LOCALE", value: "tr", url: baseURL ?? "" }]);
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/tr$/);
    await context.close();
  });
});

test("BR-I18N-003 / 005: the switcher opens the same page and the choice is remembered", async ({
  browser,
}) => {
  const context = await browser.newContext({ locale: "tr-TR" });
  const page = await context.newPage();
  for (const [tr, en] of localePairs) {
    await page.goto(tr);
    await page.getByRole("link", { name: "Switch to English" }).first().click();
    await expect(page).toHaveURL(new RegExp(`${en}$`));
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  }

  const cookie = (await context.cookies()).find((c) => c.name === "NEXT_LOCALE");
  expect(cookie?.value).toBe("en");
  // Remembered for about a year (maxAge 365 days), not a session cookie.
  expect(cookie?.expires ?? 0).toBeGreaterThan(Date.now() / 1000 + 360 * 24 * 3600);

  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);

  await page.getByRole("link", { name: "Türkçeye geç" }).first().click();
  await expect(page).toHaveURL(/\/tr$/);
  await context.close();
});

test("every page declares hreflang alternates and a localized canonical", async ({ page }) => {
  for (const [tr, en] of localePairs) {
    await page.goto(en);
    const alternates = page.locator('link[rel="alternate"][hreflang]');
    await expect(alternates.locator('xpath=self::*[@hreflang="tr"]')).toHaveAttribute(
      "href",
      new RegExp(`${tr}$`),
    );
    await expect(alternates.locator('xpath=self::*[@hreflang="en"]')).toHaveAttribute(
      "href",
      new RegExp(`${en}$`),
    );
    await expect(alternates.locator('xpath=self::*[@hreflang="x-default"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`${en}$`),
    );
  }
});

test("the Turkish page shows no English interface text and vice versa", async ({ page }) => {
  await page.goto("/tr");
  await expect(page.getByRole("link", { name: "İletişime geç" })).toBeVisible();
  await expect(page.getByText("Get in touch")).toHaveCount(0);
  await page.goto("/en");
  await expect(page.getByRole("link", { name: "Get in touch" })).toBeVisible();
  await expect(page.getByText("İletişime geç")).toHaveCount(0);
});

test("the sitemap lists both locales with alternates", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).toMatch(/<loc>[^<]+\/tr<\/loc>/);
  expect(xml).toMatch(/<loc>[^<]+\/en<\/loc>/);
  expect(xml).toContain('hreflang="x-default"');
});

test("mobile header: the switcher is reachable and at least 44px", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 360, height: 800 } });
  const page = await context.newPage();
  await page.goto("/tr");
  const switcher = page.getByRole("link", { name: "Switch to English" }).last();
  await expect(switcher).toBeVisible();
  const box = await switcher.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
  await context.close();
});
