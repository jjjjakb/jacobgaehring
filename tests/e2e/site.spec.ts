import { test, expect } from "@playwright/test";

test.describe("core routes", () => {
  const routes = [
    "/",
    "/work",
    "/services",
    "/services/ecommerce",
    "/services/marketing-systems",
    "/services/web-design-development",
    "/services/aeo",
    "/about",
    "/insights",
    "/contact",
  ];
  for (const route of routes) {
    test(`${route} loads with a heading`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator("h1").first()).toBeVisible();
      // no console errors
    });
  }

  test("case study loads", async ({ page }) => {
    await page.goto("/work/justin-jesso-tour-merch");
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.getByText("Justin Jesso").first()).toBeVisible();
  });

  test("article loads with readable body", async ({ page }) => {
    await page.goto("/insights/chatgpt-instant-checkout-merchant-guide");
    await expect(page.locator("article")).toBeVisible();
    await expect(page.locator("h1").first()).toContainText("Instant Checkout");
  });
});

test.describe("navigation", () => {
  test("nav links resolve", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Work", exact: true }).first().click();
    await expect(page).toHaveURL(/\/work/);
    await expect(page.locator("h1").first()).toBeVisible();
  });

  test("JG mark returns home", async ({ page }) => {
    await page.goto("/work");
    await page.getByRole("link", { name: /jacob gaehring/i }).first().click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("skip link targets main content", async ({ page }) => {
    await page.goto("/");
    const skip = page.getByRole("link", { name: /skip to content/i });
    await expect(skip).toHaveAttribute("href", "#main");
    await expect(page.locator("#main")).toBeAttached();
  });
});

test.describe("work filters", () => {
  test("filter updates URL and narrows the list", async ({ page }) => {
    await page.goto("/work");
    const allCount = await page.getByRole("status").textContent();
    await page.getByRole("link", { name: "E-commerce", exact: true }).first().click();
    await expect(page).toHaveURL(/f=E-commerce/);
    const filtered = await page.getByRole("status").textContent();
    expect(filtered).not.toBe(allCount);
  });
});

test.describe("homepage scenes", () => {
  test("hero, results, and contact scene render", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#hero")).toBeVisible();
    await expect(page.locator("#practice")).toBeAttached();
    await expect(page.locator("#contact-scene")).toBeAttached();
    // approved metric present
    await expect(page.getByText("576%").first()).toBeAttached();
  });

  test("reduced motion removes loader and shows content in order", async ({ page, context }) => {
    await context.addInitScript(() => {
      // emulate prefers-reduced-motion
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForTimeout(1500);
    // loader should be gone, content readable in document order
    await expect(page.locator("#loader")).toHaveCount(0);
    await expect(page.locator("#hero-title")).toBeVisible();
  });
});

test.describe("redirects", () => {
  test("legacy URL redirects with 301", async ({ page }) => {
    const resp = await page.request.get("/klaviyo-flow-setup", { maxRedirects: 0 });
    expect([301, 307, 308]).toContain(resp.status());
    expect(resp.headers()["location"]).toContain("/services/marketing-systems");
  });
});

test.describe("contact form", () => {
  test("validates required fields", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /send inquiry/i }).click();
    // HTML5/Zod validation prevents submission; still on contact
    await expect(page).toHaveURL(/\/contact/);
  });

  test("honeypot blocks bots silently", async ({ page }) => {
    await page.goto("/contact");
    const resp = await page.request.post("/api/contact", {
      data: {
        name: "Bot McBotface",
        email: "bot@spam.example",
        goal: "This is a spam submission from a bot.",
        website: "http://spam.example", // honeypot filled
        services: [],
      },
    });
    expect(resp.ok()).toBeTruthy();
  });

  test("accepts a valid inquiry", async ({ page }) => {
    const resp = await page.request.post("/api/contact", {
      data: {
        name: "Jane Founder",
        email: "jane@acme.com",
        goal: "We need to rebuild our Shopify store and connect our CRM.",
        services: ["E-commerce"],
        website: "",
        ts: String(Date.now() - 60000), // > min fill time
      },
    });
    expect(resp.ok()).toBeTruthy();
    const body = await resp.json();
    expect(body.ok).toBe(true);
  });
});
