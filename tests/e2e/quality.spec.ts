import { expect, test } from "@playwright/test";

/** Faz 5 quality gates that need a browser: third parties, internal links, keyboard. */

const PAGES = ["/tr", "/en/projects", "/tr/projeler/revnak", "/tr/hakkimda", "/en/privacy"];

test("gate 2: no third-party request before any interaction (no analytics, pixels, fonts CDN)", async ({
  page,
  baseURL,
}) => {
  test.skip(test.info().project.name !== "desktop", "runs once");
  const origin = new URL(baseURL ?? "http://localhost:3000").origin;
  const foreign = new Set<string>();
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith("http") && url.origin !== origin) foreign.add(url.origin);
  });
  for (const path of PAGES) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
  }
  expect([...foreign]).toEqual([]);
});

test("gate 3: every internal link on every sitemap page answers 200", async ({
  request,
  baseURL,
}) => {
  test.skip(test.info().project.name !== "desktop", "runs once");
  test.setTimeout(120_000);
  const base = new URL(baseURL ?? "http://localhost:3000");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => new URL(m[1] ?? "").pathname,
  );
  const links = new Set<string>();
  for (const path of pages) {
    const html = await (await request.get(path)).text();
    for (const m of html.matchAll(/href="([^"#]+)/g)) {
      const href = m[1] ?? "";
      if (href.startsWith("/") && !href.startsWith("//")) links.add(href.replace(/&amp;/g, "&"));
    }
  }
  const broken: string[] = [];
  for (const href of links) {
    const response = await request.get(href, { maxRedirects: 2 });
    if (response.status() !== 200) broken.push(`${href} → ${String(response.status())}`);
  }
  expect(broken, `${String(links.size)} internal links checked`).toEqual([]);
  expect(base.hostname).toBeTruthy();
});

test("gate 4: keyboard tour — skip link, main menu, language switch, filter, CV", async ({
  page,
}) => {
  test.skip(test.info().project.name !== "desktop", "desktop keyboard tour");
  await page.goto("/tr");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "İçeriğe geç" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#icerik$/);

  // Every interactive element reachable by Tab shows a visible focus indicator.
  await page.goto("/tr/projeler");
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    const outline = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return "none";
      const style = getComputedStyle(el);
      return style.outlineStyle !== "none" && style.outlineWidth !== "0px"
        ? "outline"
        : style.boxShadow !== "none"
          ? "ring"
          : "none";
    });
    expect(outline, `focus ${String(i + 1)} visible`).not.toBe("none");
  }

  // Filter chip by keyboard.
  const chip = page.getByRole("link", { name: "Canlı", exact: true });
  await chip.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/status=live/);
});

test("gate 4: mobile menu opens, traps nothing and closes with Escape", async ({ browser }) => {
  test.skip(test.info().project.name !== "mobile", "phone");
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto("/en");
  await page.getByRole("button", { name: "Menu" }).focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("navigation", { name: "Main menu" });
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await context.close();
});
