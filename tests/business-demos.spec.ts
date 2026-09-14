import { test, expect } from "@playwright/test";
import { businessDemos } from "../data/business-demos";

test("visible desktop and phone previews decode for every live demo", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 960 });
    for (const demo of businessDemos) {
      await page.goto(`/work/${demo.slug}`);
      await expect(page.locator(".site-loader")).toBeHidden();
      const frames = width === 390 ? ["phone"] : ["browser", "phone"];
      for (const frame of frames) {
        const preview = page.locator(`.demo-case-intro .${frame}-frame img`);
        await preview.scrollIntoViewIfNeeded();
        await expect
          .poll(
            () =>
              preview.evaluate(
                (image: HTMLImageElement) =>
                  image.complete && image.naturalWidth > 0,
              ),
            {
              message: `${demo.slug} ${frame} preview must render at ${width}px`,
            },
          )
          .toBe(true);
      }
    }
  }
});

test("each demo has real preview assets, fourteen sections and honest link states", async ({
  page,
  request,
}) => {
  for (const demo of businessDemos) {
    for (const image of [
      demo.desktopImage,
      demo.mobileImage,
      ...demo.screens.map((screen) => screen.image),
    ]) {
      const response = await request.get(image);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("image/");
    }
    await page.goto(`/work/${demo.slug}`);
    await expect(page.locator("h1")).toHaveText(demo.title);
    await expect(page.locator(".case-article > section")).toHaveCount(14);
    await expect(page.locator("#business-goal")).toContainText(
      demo.businessGoal,
    );
    const liveLink = page.getByRole("link", { name: "Open Live Demo" });
    await expect(liveLink).toHaveAttribute("href", demo.liveUrl!);
    await expect(liveLink).toHaveAttribute("target", "_blank");
    await expect(liveLink).toHaveAttribute("rel", "noopener noreferrer");
    await expect(
      page
        .locator(".demo-case-intro")
        .getByRole("link", { name: "View Demo Website" }),
    ).toHaveAttribute("href", demo.liveUrl!);
    await expect(page.locator("#demo .demo-link-status")).toHaveCount(0);
    await expect(page.locator(".demo-next a")).toHaveAttribute(
      "href",
      /^\/work\//,
    );
  }
});

test("industry selector shows available demos and an honest future-industry enquiry", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator(".industry-selector");
  await section
    .getByRole("group", { name: "Choose your industry" })
    .getByRole("button", { name: "Gym / Fitness", exact: true })
    .click();
  await expect(section.locator(".industry-selection h3")).toHaveText(
    "Fitness & Gym Website",
  );
  await expect(
    section.getByRole("link", { name: "View Gym / Fitness Demo" }),
  ).toHaveAttribute("href", "https://gym-lead-demo.vercel.app/");
  await section
    .getByRole("button", { name: "Ironpulse Prime", exact: true })
    .click();
  await expect(section.locator(".industry-selection h3")).toHaveText(
    "Ironpulse Prime Fitness",
  );
  await expect(
    section.getByRole("link", { name: "View Ironpulse Prime Demo" }),
  ).toHaveAttribute("href", "https://ironpulse-prime-demo.vercel.app/");
  await section
    .getByRole("button", { name: "Restaurant", exact: true })
    .click();
  await expect(section.locator(".industry-selection h3")).toHaveText(
    "Premium Plate Design",
  );
  await expect(
    section.getByRole("link", { name: "View Restaurant Demo" }),
  ).toHaveAttribute("href", "https://premium-plate-design.vercel.app/");
  await section
    .getByRole("button", { name: "Salon / Beauty", exact: true })
    .click();
  await expect(section.locator(".industry-selection h3")).toHaveText(
    "Lumina Beauty Studio",
  );
  await section
    .getByRole("button", { name: "Real Estate", exact: true })
    .click();
  await expect(section.locator(".industry-selection h3")).toHaveText(
    "Need a website for this industry?",
  );
  await expect(section.locator(".website-preview")).toHaveCount(0);
  await section.getByRole("link", { name: "Discuss Your Project" }).click();
  await expect(page).toHaveURL(/industry=Real%20Estate/);
  await expect(
    page.getByLabel("Tell me about the project", { exact: false }),
  ).toHaveValue(/Real Estate business/);
});

test("mobile preview controls work with keyboard and preserve the selected device", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work/dental-clinic");
  const preview = page.locator(".demo-case-intro .website-preview");
  await expect(preview.locator(".phone-frame")).toBeVisible();
  await expect(preview.locator(".browser-frame")).toBeHidden();
  const desktop = preview.getByRole("button", { name: "Desktop", exact: true });
  await desktop.focus();
  await page.keyboard.press("Enter");
  await expect(desktop).toHaveAttribute("aria-pressed", "true");
  await expect(preview.locator(".browser-frame")).toBeVisible();
  await expect(preview.locator(".phone-frame")).toBeHidden();
  await preview.getByRole("button", { name: "Mobile", exact: true }).click();
  await expect(preview.locator(".phone-frame")).toBeVisible();
});

test("journey motion can be paused and reduced motion removes moving dots", async ({
  page,
}) => {
  await page.goto("/");
  const journey = page.locator("#website-demos .business-journey").first();
  await journey.scrollIntoViewIfNeeded();
  await expect(journey.locator("circle").first()).toBeAttached();
  await journey.getByRole("button", { name: /Pause/ }).click();
  await expect(journey.locator("circle")).toHaveCount(0);
  await journey.getByRole("button", { name: /Play/ }).click();
  await expect(journey.locator("circle").first()).toBeAttached();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(journey.locator("circle")).toHaveCount(0);
});

test("demo links and service examples survive without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(
    `${process.env.TEST_BASE_URL || "http://127.0.0.1:3000"}/work?category=business-websites`,
  );
  await expect(page.locator(".business-demo")).toHaveCount(
    businessDemos.length,
  );
  await expect(page.locator(".site-loader")).toBeHidden();
  for (const demo of businessDemos) {
    await expect(
      page
        .locator(".business-demo")
        .filter({ has: page.locator(`#demo-${demo.slug}`) })
        .getByRole("link", { name: "View Demo Website" }),
    ).toHaveAttribute("href", demo.liveUrl!);
  }
  await expect(
    page.getByRole("link", { name: "Explore Case Study" }).first(),
  ).toBeVisible();
  await page.goto(
    `${process.env.TEST_BASE_URL || "http://127.0.0.1:3000"}/services`,
  );
  for (const demo of businessDemos)
    await expect(
      page
        .locator("#websites .service-demo-examples")
        .getByRole("link", { name: demo.shortTitle }),
    ).toHaveAttribute("href", `/work/${demo.slug}`);
  await context.close();
});

test("reduced-motion pages hydrate cleanly and keep theme controls usable", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "light" });
  for (const route of ["/", "/work/dental-clinic", "/work/gym-fitness"]) {
    await page.goto(route);
    const theme = page
      .getByRole("button", { name: "Switch color theme" })
      .first();
    const before = await page.locator("html").getAttribute("data-theme");
    await theme.click();
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      before === "light" ? "dark" : "light",
    );
  }
  expect(errors).toEqual([]);
});
