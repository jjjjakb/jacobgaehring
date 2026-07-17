import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/work",
  "/work/justin-jesso-tour-merch",
  "/services",
  "/services/ecommerce",
  "/about",
  "/insights",
  "/insights/chatgpt-instant-checkout-merchant-guide",
  "/contact",
];

test.describe("accessibility", () => {
  for (const route of routes) {
    test(`${route} has no serious/critical axe violations`, async ({ page }) => {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const serious = results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical"
      );
      expect(
        serious,
        `${route} violations: ${serious.map((v) => `${v.id}(${v.impact})`).join(", ")}`
      ).toHaveLength(0);
    });
  }

  test("home has a single h1", async ({ page }) => {
    await page.goto("/");
    expect(await page.locator("h1").count()).toBe(1);
  });

  test("images have alt attributes", async ({ page }) => {
    await page.goto("/work");
    const imgs = page.locator("img");
    const count = await imgs.count();
    for (let i = 0; i < count; i++) {
      await expect(imgs.nth(i)).toHaveAttribute("alt", /.*/);
    }
  });

  test("contact form fields are labelled", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByLabel(/name/i).first()).toBeVisible();
    await expect(page.getByLabel(/email/i).first()).toBeVisible();
    await expect(page.getByLabel(/what are you trying to accomplish/i)).toBeVisible();
  });
});
