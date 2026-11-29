import { expect, type Page, test } from "@playwright/test";

import { projects } from "../../content/index";

/**
 * REQ-008: live preview. The live sites are answered by a stub page so the test never depends on
 * a third-party site being up; what is tested is OUR behaviour around the frame.
 */
const revnak = projects.find((p) => p.slug === "revnak");
const LIVE = revnak?.liveUrl ?? "";

async function stubLiveSites(page: Page) {
  for (const p of projects) {
    if (!p.liveUrl) continue;
    await page.route(`${p.liveUrl}/**`, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: `<title>${p.slug}</title><h1>${p.slug}</h1>`,
      }),
    );
    await page.route(p.liveUrl, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: `<title>${p.slug}</title><h1>${p.slug}</h1>`,
      }),
    );
  }
}

test.describe("desktop desk", () => {
  test.beforeEach(() => {
    test.skip(test.info().project.name !== "desktop", "desktop layout");
  });

  test("BR-PRV-002 / 003: nothing loads until asked; the frame is sandboxed", async ({ page }) => {
    await stubLiveSites(page);
    await page.goto("/tr/projeler/revnak");
    const region = page.getByRole("region", { name: "Canlı önizleme" });
    await expect(region.locator("iframe")).toHaveCount(0);

    await region.getByRole("button", { name: "Önizlemeyi başlat" }).click();
    const frame = region.locator("iframe");
    await expect(frame).toHaveAttribute("src", LIVE);
    await expect(frame).toHaveAttribute("sandbox", /allow-scripts/);
    await expect(frame).toHaveAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    await expect(frame).toHaveAttribute("title", "REVNAK canlı önizleme");
    await expect(
      page.frameLocator('iframe[title="REVNAK canlı önizleme"]').getByRole("heading"),
    ).toHaveText("revnak");
  });

  test("REQ-008: the desktop view renders at 1280px and scales; the phone view at 390px", async ({
    page,
  }) => {
    await stubLiveSites(page);
    await page.goto("/tr/projeler/revnak");
    const region = page.getByRole("region", { name: "Canlı önizleme" });
    await region.getByRole("button", { name: "Önizlemeyi başlat" }).click();
    const frame = region.locator("iframe");
    await expect(frame).toHaveCSS("width", "1280px");

    await region.getByRole("button", { name: "Telefon" }).click();
    await expect(region.getByRole("button", { name: "Telefon" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(frame).toHaveCSS("width", "390px");
  });

  test("a project without permission or address shows its screenshots instead", async ({
    page,
  }) => {
    await page.goto("/tr/projeler/golden-borekcilik");
    const region = page.getByRole("region", { name: "Canlı önizleme" });
    await expect(region.getByRole("button", { name: "Önizlemeyi başlat" })).toHaveCount(0);
    await expect(region.getByRole("img", { name: /masaüstü ekran görüntüsü 1/ })).toBeVisible();

    await page.goto("/tr/projeler/festos");
    await expect(page.getByText("Bu projenin herkese açık bir adresi yok")).toBeVisible();
  });

  test("REQ-008: the home page desk shows numbered spec notes", async ({ page }) => {
    await page.goto("/tr");
    const desk = page.getByRole("region", { name: "Canlı önizleme" });
    await expect(desk.getByRole("button", { name: "Önizlemeyi başlat" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Şartname notları" })).toBeVisible();
  });
});

test("phones: the preview opens full-screen and Esc returns to the page", async ({ browser }) => {
  test.skip(test.info().project.name !== "mobile", "phone layout");
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await stubLiveSites(page);
  await page.goto("/en/projects/revnak");
  const start = page.getByRole("button", { name: "Start the preview" });
  await start.click();
  const dialog = page.getByRole("dialog", { name: "REVNAK live preview" });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("iframe")).toHaveAttribute("src", LIVE);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(start).toBeFocused();
  await context.close();
});
