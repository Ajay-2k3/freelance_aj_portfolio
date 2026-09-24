import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
import { businessDemos } from "../data/business-demos";
const routes = [
  "/",
  "/work",
  "/services",
  "/about",
  "/contact",
  "/work/clinic-growth-platform",
  "/work/hyperlocal-commerce",
  "/work/stock-intelligence",
  ...businessDemos.map((demo) => `/work/${demo.slug}`),
];

test("every route renders, links resolve, and metadata is specific", async ({
  page,
  request,
}) => {
  const failures: string[] = [];
  page.on("pageerror", (error) => failures.push(error.message));
  const destinations = new Set<string>();
  for (const route of routes) {
    const response = await page.goto(route);
    await expect(page.locator(".site-loader")).toBeHidden();
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Ajay S/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.+/,
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      /Ajay S/,
    );
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href") || ""),
      ))
      destinations.add(href.split("#")[0]);
    if (route.startsWith("/work/")) {
      const isDemo = businessDemos.some(
        (demo) => route === `/work/${demo.slug}`,
      );
      await expect(page.locator(".case-heading .concept-tag")).toContainText(
        isDemo ? "Demo Build" : /Concept study|Production-Ready MVP/,
      );
      await expect(page.locator(".case-article>section")).toHaveCount(
        isDemo ? 14 : 18,
      );
    }
  }
  for (const destination of destinations) {
    if (destination)
      expect((await request.get(destination)).status(), destination).toBe(200);
  }
  expect(failures).toEqual([]);
  expect((await request.get("/work/does-not-exist")).status()).toBe(404);
  expect((await request.get("/missing-page")).status()).toBe(404);
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
});

for (const width of [390, 768, 1440]) {
  test(`responsive layouts and screenshots at ${width}px`, async ({ page }) => {
    await mkdir("qa-artifacts", { recursive: true });
    await page.setViewportSize({ width, height: 960 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator(".site-loader")).toBeHidden();
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.evaluate(() => document.fonts.ready);
      if (route === "/")
        await page.screenshot({ path: `qa-artifacts/${width}-hero.png` });
      const overflow = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        viewport: innerWidth,
      }));
      expect(
        overflow.scroll,
        `${route} overflows at ${width}px`,
      ).toBeLessThanOrEqual(overflow.viewport);
      const outside = await page
        .locator(
          "main h1, main h2, main button:not(.motion-toggle), main input, main select, main textarea",
        )
        .evaluateAll((elements) =>
          elements
            .filter((element) => {
              const b = element.getBoundingClientRect();
              return (
                b.width > 0 &&
                (b.left < -1 || b.right > innerWidth + 1) &&
                !element.closest(".honeypot")
              );
            })
            .map(
              (element) => element.textContent?.slice(0, 50) || element.tagName,
            ),
        );
      expect(outside, route).toEqual([]);
      if (
        ["/", "/work", "/contact", "/work/clinic-growth-platform"].includes(
          route,
        )
      )
        await page.screenshot({
          path: `qa-artifacts/${width}-${route.replaceAll("/", "_") || "home"}.png`,
          fullPage: true,
        });
    }
  });
}

test("project categories separate website demos from system concepts", async ({
  page,
}) => {
  await page.goto("/work?category=business-websites");
  await expect(
    page.getByRole("button", { name: "Business Websites", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".business-demo")).toHaveCount(
    businessDemos.length,
  );
  await expect(page.locator(".project-panel")).toHaveCount(0);
  await page.getByRole("button", { name: "AI Projects", exact: true }).click();
  await expect(page.locator(".project-panel")).toHaveCount(1);
  await expect(page.locator(".business-demo")).toHaveCount(0);
  await expect(page.locator(".project-panel h3")).toContainText(
    "Stock Intelligence",
  );
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator(".business-demo")).toHaveCount(
    businessDemos.length,
  );
  await expect(page.locator(".project-panel")).toHaveCount(3);
});

test("mobile menu traps focus, closes with Escape, and follows navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Navigation", exact: true });
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => !!document.activeElement?.closest("dialog")),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await dialog.getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(dialog).not.toBeVisible();
});

test("theme follows system, persists explicit choice, and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page
    .getByRole("button", { name: "Switch color theme" })
    .first()
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator(".architecture-paths circle")).toHaveCount(0);
  await page.screenshot({
    path: "qa-artifacts/desktop-light.png",
    fullPage: true,
  });
  await page
    .getByRole("button", { name: "Switch color theme" })
    .first()
    .click();
  await page.screenshot({
    path: "qa-artifacts/desktop-dark.png",
    fullPage: true,
  });
});

test("keyboard node explanations and expandable engineering details", async ({
  page,
}) => {
  await page.goto("/");
  const api = page.getByRole("button", { name: /Business API/ });
  await api.focus();
  await expect(page.locator(".diagram-detail").first()).toContainText(
    "Business logic",
  );
  await page.getByRole("button", { name: "Pause flow" }).first().click();
  await expect(page.locator(".architecture-paths circle")).toHaveCount(0);
  await page.locator(".engineering-group summary").first().click();
  await expect(
    page.locator(".engineering-group details").first(),
  ).toHaveAttribute("open", "");
});

test("contact validates, preserves a brief, and never pretends an email draft was received", async ({
  page,
}) => {
  await page.goto("/contact?type=Business%20Automation");
  await expect(
    page.getByLabel("What are you looking to build?", { exact: false }),
  ).toHaveValue("Business Automation");
  await page.getByRole("button", { name: "Prepare email brief" }).click();
  await expect(
    page.getByText("Enter your name (at least 2 characters)."),
  ).toBeVisible();
  await expect(page.locator("#name")).toBeFocused();
  await page.getByLabel("Your name", { exact: false }).fill("QA Visitor");
  await page
    .getByRole("textbox", { name: "Email address *", exact: true })
    .fill("qa@example.com");
  await page
    .getByLabel("Tell me about the project", { exact: false })
    .fill("A synthetic test brief for a small internal operations dashboard.");
  await page.getByRole("button", { name: "Prepare email brief" }).click();
  await expect(
    page.getByRole("heading", { name: "Your brief is ready." }),
  ).toBeFocused();
  await expect(
    page.getByText("Your brief has not been sent.", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open email draft" }),
  ).toHaveAttribute("href", /^mailto:ajaysettu1@gmail.com\?/);
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download", exact: true }).click();
  expect((await download).suggestedFilename()).toBe("project-brief.txt");
  await page.getByRole("button", { name: "Edit brief" }).click();
  await expect(page.locator("#name")).toHaveValue("QA Visitor");
});

test("contact API rejects bad, oversized, cross-origin, and unconfigured requests", async ({
  request,
}) => {
  const payload = {
    name: "QA Visitor",
    company: "",
    email: "qa@example.com",
    projectType: "Business Website",
    budget: "Not sure yet",
    timeline: "Flexible / exploring",
    description: "A synthetic request to validate the portfolio contact API.",
    website: "",
  };
  expect((await request.post("/api/contact", { data: {} })).status()).toBe(400);
  expect(
    (
      await request.post("/api/contact", {
        data: { ...payload, website: "spam" },
      })
    ).status(),
  ).toBe(400);
  expect(
    (
      await request.post("/api/contact", {
        data: payload,
        headers: { origin: "https://untrusted.example" },
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await request.post("/api/contact", {
        data: { ...payload, description: "a".repeat(40_000) },
      })
    ).status(),
  ).toBe(413);
  const unavailable = await request.post("/api/contact", { data: payload });
  expect(unavailable.status()).toBe(503);
  expect(await unavailable.json()).not.toHaveProperty("received");
});

for (const theme of ["light", "dark"] as const) {
  test(`automated WCAG AA audit in ${theme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    for (const route of [
      "/",
      "/work",
      "/services",
      "/about",
      "/contact",
      "/work/clinic-growth-platform",
      ...businessDemos.map((demo) => `/work/${demo.slug}`),
    ]) {
      await page.goto(route);
      await expect(page.locator(".site-loader")).toBeHidden();
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            summary: n.failureSummary,
          })),
        })),
        `${theme} ${route}`,
      ).toEqual([]);
    }
  });
}

test("content remains available without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(process.env.TEST_BASE_URL || "http://127.0.0.1:3000");
  await expect(page.locator("h1")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Start a Project" }).first(),
  ).toBeVisible();
  await context.close();
});
