import lighthouse from "lighthouse";
import desktopConfig from "lighthouse/core/config/desktop-config.js";
import { launch } from "chrome-launcher";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const output = path.resolve("qa-artifacts");
await mkdir(output, { recursive: true });
await mkdir(path.join(output, "lighthouse-profile"), { recursive: true });
const url = process.env.TEST_BASE_URL || "http://127.0.0.1:3001";
// Explicit, task-owned profile avoids chrome-launcher's Windows temp cleanup race.
const browser = await launch({
  chromePath: process.env.CHROME_PATH,
  chromeFlags: ["--headless=new"],
  userDataDir: path.join(output, "lighthouse-profile"),
});
try {
  for (const mode of ["mobile", "desktop"]) {
    const result = await lighthouse(
      url,
      { port: browser.port, output: ["json", "html"], logLevel: "error" },
      mode === "desktop" ? desktopConfig : undefined,
    );
    if (!result || result.lhr.runtimeError)
      throw new Error(result?.lhr.runtimeError?.message || "No audit result");
    await writeFile(
      path.join(output, `lighthouse-${mode}.report.json`),
      result.report[0],
    );
    await writeFile(
      path.join(output, `lighthouse-${mode}.report.html`),
      result.report[1],
    );
    console.log(
      JSON.stringify({
        mode,
        url: result.lhr.finalDisplayedUrl,
        scores: Object.fromEntries(
          Object.entries(result.lhr.categories).map(([key, value]) => [
            key,
            value.score,
          ]),
        ),
        metrics: Object.fromEntries(
          [
            "first-contentful-paint",
            "largest-contentful-paint",
            "total-blocking-time",
            "cumulative-layout-shift",
          ].map((key) => [key, result.lhr.audits[key].displayValue]),
        ),
        warnings: result.lhr.runWarnings,
      }),
    );
  }
} finally {
  await browser.kill();
}
