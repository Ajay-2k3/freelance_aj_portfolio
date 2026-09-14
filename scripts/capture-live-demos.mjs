import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

// Owner-supplied URLs. Captures are interface evidence, not client results.
const demos = [
  {
    slug: "lumina-beauty-studio",
    url: "https://lumina-beauty-studio-six.vercel.app/",
    section: "#services",
  },
  {
    slug: "premium-plate-design",
    url: "https://premium-plate-design.vercel.app/",
    section: "#menu",
  },
  {
    slug: "ironpulse-prime",
    url: "https://ironpulse-prime-demo.vercel.app/",
    section: "#programs",
  },
  { slug: "gym-fitness", url: "https://gym-lead-demo.vercel.app/" },
  { slug: "dental-clinic", url: "https://smilecare-360.vercel.app/" },
];
await mkdir("qa-artifacts", { recursive: true });
const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHROMIUM_PATH
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH }
    : {}),
});
const evidence = [];
try {
  for (const demo of demos) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1080 },
      reducedMotion: "reduce",
    });
    const response = await page.goto(demo.url, {
      waitUntil: "networkidle",
      timeout: 45_000,
    });
    if (!response?.ok())
      throw new Error(`${demo.url}: HTTP ${response?.status()}`);
    await page.evaluate(() => document.fonts.ready);
    const record = {
      ...demo,
      status: response.status(),
      title: await page.title(),
      heading: await page.locator("h1").allTextContents(),
    };
    console.log(JSON.stringify(record));
    evidence.push(record);
    if (demo.section) {
      await page.screenshot({
        path: `public/demos/${demo.slug}-desktop.jpg`,
        type: "jpeg",
        quality: 86,
      });
      await page.setViewportSize({ width: 390, height: 1100 });
      await page.screenshot({
        path: `public/demos/${demo.slug}-mobile.jpg`,
        type: "jpeg",
        quality: 86,
      });
      await page.setViewportSize({ width: 1440, height: 1080 });
      await page.locator(demo.section).scrollIntoViewIfNeeded();
      await page.evaluate(() =>
        Promise.all(
          [...document.images]
            .filter(
              (image) =>
                image.getBoundingClientRect().top < innerHeight &&
                image.getBoundingClientRect().bottom > 0,
            )
            .map((image) => image.decode().catch(() => {})),
        ),
      );
      await page.screenshot({
        path: `public/demos/${demo.slug}-sections.jpg`,
        type: "jpeg",
        quality: 86,
      });
    }
    await page.close();
  }
  await writeFile(
    "qa-artifacts/live-demo-verification.json",
    JSON.stringify(
      { checkedAt: new Date().toISOString(), demos: evidence },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
