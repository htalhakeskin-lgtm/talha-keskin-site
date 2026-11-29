import { expect, test } from "@playwright/test";

/** REQ-010 (PLAN.md §5.3): CV download per language, the PDFs themselves, the print page. */

const PHONE = /(?:\+?90[\s.-]?)?\(?0?5\d{2}\)?[\s.-]?\d{3}[\s.-]?\d{2}[\s.-]?\d{2}\b/;

for (const [path, file, name] of [
  ["/tr/hakkimda", "hasan-talha-keskin-cv-tr.pdf", /CV indir/],
  ["/en/about", "hasan-talha-keskin-cv-en.pdf", /Download CV/],
] as const) {
  test(`BR-CV-001: ${path} downloads ${file}`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole("main").getByRole("link", { name });
    await expect(button).toHaveAttribute("href", `/cv/${file}`);
    await expect(button).toHaveAttribute("download", file);
    await expect(button).toContainText(/PDF, \d+ KB/);
    const box = await button.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  });
}

test("BR-CV-001: switching language switches the file", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop", "runs once");
  await page.goto("/tr/hakkimda");
  await page.getByRole("link", { name: "Switch to English" }).first().click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(page.getByRole("main").getByRole("link", { name: /Download CV/ })).toHaveAttribute(
    "href",
    "/cv/hasan-talha-keskin-cv-en.pdf",
  );
});

test("BR-CV-002: both PDFs are real, ≤ 300 KB and at most two pages", async ({ request }) => {
  test.skip(test.info().project.name !== "desktop", "runs once");
  for (const locale of ["tr", "en"]) {
    const response = await request.get(`/cv/hasan-talha-keskin-cv-${locale}.pdf`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("application/pdf");
    const body = await response.body();
    expect(body.subarray(0, 5).toString()).toBe("%PDF-");
    expect(body.byteLength).toBeLessThanOrEqual(300 * 1024);
    const pages = (body.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
    expect(pages).toBeGreaterThan(0);
    expect(pages).toBeLessThanOrEqual(2);
  }
});

test("BR-CV-005 / BR-ICR-001: the print page is noindex and has no phone number", async ({
  page,
  request,
}) => {
  test.skip(test.info().project.name !== "desktop", "runs once");
  for (const path of ["/tr/cv/yazdir", "/en/cv/print"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    const text = await page.locator("article").innerText();
    expect(PHONE.exec(text)?.[0]).toBeUndefined();
    expect(text).toContain("h.talhakeskin@gmail.com");
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("/cv/");
});

test("BR-IMG-001: the about page shows the second photo", async ({ page }) => {
  await page.goto("/tr/hakkimda");
  const photo = page.getByRole("img", { name: "Hasan Talha Keskin, yakın plan portre" });
  await expect(photo).toBeVisible();
  await expect(photo).toHaveAttribute("loading", "lazy");
});
