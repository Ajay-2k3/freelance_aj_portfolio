import { test, expect } from "@playwright/test";

for (const width of [390, 1440]) {
  test(`text and scroll motion respond at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await page.locator(".hero-visual").scrollIntoViewIfNeeded();
    await expect(
      page.locator(".architecture-paths circle").first(),
    ).toBeAttached();
    const heading = page.locator("#services h2");
    await expect(heading).toHaveText("What can webuild together?");
    const samples = await heading.evaluate(async (element) => {
      const word = element.querySelector(".text-word")!;
      window.scrollTo({
        top: element.getBoundingClientRect().top + scrollY - innerHeight * 0.7,
        behavior: "instant",
      });
      const values: number[] = [];
      const start = performance.now();
      await new Promise<void>((resolve) => {
        function sample() {
          values.push(new DOMMatrix(getComputedStyle(word).transform).m42);
          if (performance.now() - start > 1300) resolve();
          else requestAnimationFrame(sample);
        }
        requestAnimationFrame(sample);
      });
      return values;
    });
    expect(Math.max(...samples)).toBeGreaterThan(2);
    expect(Math.abs(samples.at(-1)!)).toBeLessThan(0.1);

    const surface = page.locator(".scroll-surface-content").first();
    await surface.scrollIntoViewIfNeeded();
    const translation = () =>
      surface.evaluate(
        (element) => new DOMMatrix(getComputedStyle(element).transform).m42,
      );
    await expect.poll(translation).toBeLessThan(23);
    const before = await translation();
    await page.evaluate(() =>
      window.scrollBy({ top: 240, behavior: "instant" }),
    );
    await expect.poll(translation).toBeLessThan(before - 2);

    const line = page.locator(
      width === 390 ? ".timeline-line-mobile > div" : ".timeline-line > div",
    );
    await page.locator("#process").evaluate((element) =>
      window.scrollTo({
        top: element.getBoundingClientRect().top + scrollY - innerHeight * 0.6,
        behavior: "instant",
      }),
    );
    const scale = () =>
      line.evaluate((element, mobile) => {
        const matrix = new DOMMatrix(getComputedStyle(element).transform);
        return mobile ? matrix.m22 : matrix.m11;
      }, width === 390);
    await expect.poll(scale).toBeGreaterThan(0);
    const startScale = await scale();
    await page.evaluate(() =>
      window.scrollBy({ top: 250, behavior: "instant" }),
    );
    await expect.poll(scale).toBeGreaterThan(startScale);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
}

test("reduced motion stays static, including a live preference change", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText(
    "I build digitalsystems thatmove businesses forward.",
  );
  await page.locator(".scroll-surface").first().scrollIntoViewIfNeeded();
  const isStatic = () =>
    page
      .locator(".text-word, .scroll-surface-content")
      .evaluateAll((elements) =>
        elements.every(
          (element) => getComputedStyle(element).transform === "none",
        ),
      );
  expect(await isStatic()).toBe(true);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => window.scrollBy({ top: 200, behavior: "instant" }));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(isStatic).toBe(true);
});
