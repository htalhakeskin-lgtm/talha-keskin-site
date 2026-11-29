import { expect, test } from "@playwright/test";

import { projects } from "../../content/index";

/** REQ-006 / REQ-007: project list, URL filter, detail page. Counts come from content. */

const withTech = (key: string) => projects.filter((p) => p.tech.includes(key)).length;

test("REQ-006: every project is listed with its status", async ({ page }) => {
  await page.goto("/tr/projeler");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(projects.length);
  // BR-PRJ-004: a status label on every card.
  for (const card of await cards.all()) {
    await expect(card.getByText(/Canlı|Tamamlandı|Geliştiriliyor|Akademik/).first()).toBeVisible();
  }
});

test("BR-PRJ-003: a skills-map chip filters the list through the URL; back works", async ({
  page,
}) => {
  await page.goto("/tr");
  await page.getByRole("link", { name: /^Next\.js/ }).click();
  await expect(page).toHaveURL(/\/tr\/projeler\?tech=nextjs$/);
  await expect(page.getByRole("article")).toHaveCount(withTech("nextjs"));
  await expect(page.getByText(`${String(withTech("nextjs"))} proje`)).toBeVisible();

  await page.getByRole("link", { name: "Filtreyi temizle" }).first().click();
  await expect(page).toHaveURL(/\/tr\/projeler$/);
  await expect(page.getByRole("article")).toHaveCount(projects.length);

  await page.goBack();
  await expect(page).toHaveURL(/tech=nextjs/);
  await expect(page.getByRole("article")).toHaveCount(withTech("nextjs"));
});

test("BR-PRJ-003: unknown filter values are ignored; an empty result offers a reset", async ({
  page,
}) => {
  await page.goto("/tr/projeler?tech=cobol&status=nope");
  await expect(page.getByRole("article")).toHaveCount(projects.length);

  await page.goto("/tr/projeler?status=in-progress&sector=food");
  await expect(page.getByText("Bu filtreyle proje yok")).toBeVisible();
  await page.getByRole("link", { name: "Filtreyi temizle" }).last().click();
  await expect(page.getByRole("article")).toHaveCount(projects.length);
});

test("BR-I18N-003: switching language keeps the filter", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop", "runs once");
  await page.goto("/tr/projeler?tech=postgresql");
  await page.getByRole("link", { name: "Switch to English" }).first().click();
  await expect(page).toHaveURL(/\/en\/projects\?tech=postgresql$/);
  await expect(page.getByRole("article")).toHaveCount(withTech("postgresql"));
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the full list is still there", async ({ page }) => {
    await page.goto("/tr/projeler");
    await expect(page.getByRole("article")).toHaveCount(projects.length);
  });
});

test("REQ-007: a live project shows status, role and a new-tab link to the site", async ({
  page,
}) => {
  await page.goto("/tr/projeler/golden-borekcilik");
  await expect(page.getByRole("heading", { level: 1, name: "Golden Börekçilik" })).toBeVisible();
  await expect(page.getByText("Canlı").first()).toBeVisible();
  await expect(page.getByText(/Tek geliştirici/)).toBeVisible();
  const site = page.getByRole("link", { name: /Siteyi aç/ });
  await expect(site).toHaveAttribute("href", "https://goldenborek.com");
  await expect(site).toHaveAttribute("target", "_blank");
  await expect(site).toHaveAttribute("rel", /noopener/);
});

test("BR-PRJ-001: no live address, no site link", async ({ page }) => {
  await page.goto("/en/projects/edunex");
  await expect(page.getByRole("link", { name: /Open the site/ })).toHaveCount(0);
  await expect(page.getByText("This project has no public address")).toBeVisible();
  await expect(page.getByText(/Lead of a 4-person team/)).toBeVisible();
});

test("REQ-007: breadcrumb (visible + JSON-LD) and previous / next", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop", "runs once");
  await page.goto("/tr/projeler/edunex");
  const crumbs = page.getByRole("navigation", { name: "Gezinti yolu" });
  await expect(crumbs.getByRole("link", { name: "Projeler" })).toBeVisible();
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(ld.some((s) => s.includes('"BreadcrumbList"'))).toBe(true);
  expect(ld.some((s) => s.includes('"CreativeWork"'))).toBe(true);

  const index = projects.findIndex((p) => p.slug === "edunex");
  const next = projects[index + 1];
  await page.getByRole("link", { name: /Sonraki proje/ }).click();
  await expect(page).toHaveURL(new RegExp(`/tr/projeler/${next?.slug ?? ""}$`));
});
