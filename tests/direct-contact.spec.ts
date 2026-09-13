import { test, expect } from "@playwright/test";

test("direct form pending, error, retry, success, and reset with a mocked endpoint", async ({
  page,
}) => {
  test.skip(
    !process.env.TEST_DIRECT_BASE_URL,
    "Requires the isolated QA server with dummy mail settings.",
  );
  let mode: "failure" | "success" = "failure";
  await page.route("**/api/contact", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 350));
    await route.fulfill({
      status: mode === "failure" ? 502 : 200,
      contentType: "application/json",
      body: JSON.stringify(
        mode === "failure"
          ? {
              error:
                "Delivery could not be confirmed. Your brief is still here.",
            }
          : { received: true },
      ),
    });
  });
  await page.goto(`${process.env.TEST_DIRECT_BASE_URL}/contact`);
  await page
    .getByRole("textbox", { name: "Your name *", exact: true })
    .fill("QA Visitor");
  await page
    .getByRole("textbox", { name: "Email address *", exact: true })
    .fill("qa@example.com");
  await page
    .getByRole("textbox", { name: "Tell me about the project *", exact: true })
    .fill("A synthetic request used only to test the project enquiry flow.");
  await page.getByRole("button", { name: "Send project brief" }).click();
  await expect(
    page.getByRole("button", { name: "Sending brief…" }),
  ).toBeDisabled();
  await expect(
    page.getByRole("form", { name: "Project enquiry" }).getByRole("alert"),
  ).toContainText("Delivery could not be confirmed");
  await expect(page.locator("#name")).toHaveValue("QA Visitor");
  mode = "success";
  await page.getByRole("button", { name: "Send project brief" }).click();
  await expect(
    page.getByRole("heading", { name: "Request received." }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Write another enquiry" }).click();
  await expect(page.locator("#name")).toHaveValue("");
  await expect(page.locator("#description")).toHaveValue("");
});
