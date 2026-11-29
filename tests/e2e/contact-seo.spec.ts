import { expect, test } from "@playwright/test";

/** REQ-011 / REQ-012: contact, privacy, structured data, availability. */

async function ld(page: import("@playwright/test").Page): Promise<string[]> {
  return page.locator('script[type="application/ld+json"]').allTextContents();
}

test("Person + WebSite JSON-LD on the home page, never a telephone (BR-ICR-001)", async ({
  page,
}) => {
  test.skip(test.info().project.name !== "desktop", "runs once");
  for (const path of ["/tr", "/en"]) {
    await page.goto(path);
    const blocks = await ld(page);
    const person = blocks.find((b) => b.includes('"Person"')) ?? "";
    expect(person).toContain('"name":"Hasan Talha Keskin"');
    expect(person).toContain("github.com/htalhakeskin-lgtm");
    expect(person.toLowerCase()).not.toContain("telephone");
    expect(blocks.some((b) => b.includes('"WebSite"'))).toBe(true);
  }
  await page.goto("/en/about");
  expect((await ld(page)).some((b) => b.includes('"ProfilePage"'))).toBe(true);
});

test("REQ-011: the e-mail can be copied and the result is announced", async ({ browser }) => {
  test.skip(test.info().project.name !== "desktop", "clipboard permissions: Chromium desktop");
  const context = await browser.newContext({ permissions: ["clipboard-read", "clipboard-write"] });
  const page = await context.newPage();
  await page.goto("/tr");
  await page.getByRole("button", { name: "E-posta adresini kopyala" }).click();
  await expect(page.getByRole("status").filter({ hasText: "kopyalandı" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("h.talhakeskin@gmail.com");
  await context.close();
});

test("REQ-011: privacy page is linked from the footer and names the only cookie", async ({
  page,
}) => {
  await page.goto("/tr");
  await page.getByRole("contentinfo").getByRole("link", { name: "Gizlilik" }).click();
  await expect(page).toHaveURL(/\/tr\/gizlilik$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Gizlilik ve çerez");
  await expect(page.getByText(/NEXT_LOCALE/)).toBeVisible();
});

test("REQ-012: the availability line is visible in the hero", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByText("Open to new projects and roles")).toBeVisible();
});
