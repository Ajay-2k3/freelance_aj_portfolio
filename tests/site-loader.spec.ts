import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

test("loader precedes content and releases after application scripts arrive", async ({
  page,
}) => {
  let release = () => {};
  const ready = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/_next/static/**/*.js", async (route) => {
    await ready;
    await route.continue();
  });
  try {
    await page.goto("/", { waitUntil: "commit" });
    await expect(
      page.getByRole("status", { name: "Loading website" }),
    ).toBeVisible();
    await expect(page.locator("h1")).toBeHidden();
    await mkdir("qa-artifacts", { recursive: true });
    await page.screenshot({ path: "qa-artifacts/site-loader.png" });
  } finally {
    release();
  }
  await expect(page.locator(".site-loader")).toBeHidden();
  await expect(page.locator("h1")).toBeVisible();
  await page
    .locator(".desktop-nav")
    .getByRole("link", { name: "Work", exact: true })
    .click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator("html")).toHaveAttribute(
    "data-site-loading",
    "ready",
  );
});

test("loader fails open when application scripts fail and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".site-loader")).toBeVisible();
  await expect(page.locator(".site-loader-line > span")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.locator(".site-loader")).toBeHidden({ timeout: 6000 });
  await expect(page.locator("h1")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View Demo Website" }).first(),
  ).toBeVisible();
});
