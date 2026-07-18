import { describe, it, expect } from "vitest";
import redirects from "../../redirects.mjs";

describe("redirect map", () => {
  it("has entries", () => {
    expect(redirects.length).toBeGreaterThan(100);
  });

  it("every redirect has a source and destination", () => {
    for (const r of redirects) {
      expect(r.source.startsWith("/"), `source ${r.source}`).toBe(true);
      expect(r.destination.startsWith("/"), `destination ${r.destination}`).toBe(true);
      expect(r.permanent, `${r.source} should be a 301`).toBe(true);
    }
  });

  it("sources are unique (no duplicate redirects)", () => {
    const sources = redirects.map((r) => r.source);
    expect(new Set(sources).size).toBe(sources.length);
  });

  it("no redirect points to itself", () => {
    for (const r of redirects) expect(r.source).not.toBe(r.destination);
  });

  it("no redirect chains (destination is not another source)", () => {
    const sources = new Set(redirects.map((r) => r.source));
    const chains = redirects.filter((r) => sources.has(r.destination));
    expect(chains, `chained: ${chains.map((c) => c.destination).join(", ")}`).toHaveLength(0);
  });

  it("key legacy URLs redirect to the right destination", () => {
    const map = new Map(redirects.map((r) => [r.source, r.destination]));
    expect(map.get("/klaviyo-flow-setup")).toBe("/services/klaviyo-implementation");
    expect(map.get("/digital-marketing-services/ecommerce-services/shopify-development")).toBe(
      "/services/shopify-development"
    );
    expect(map.get("/digital-marketing-services/ecommerce-services")).toBe("/services/ecommerce");
    expect(map.get("/feed")).toBe("/feed.xml");
  });

  it("no destination points at a removed/placeholder page", () => {
    const bad = ["/sample-page", "/home-3", "/?et_blog", "/2024/08"];
    for (const r of redirects) expect(bad).not.toContain(r.destination);
  });
});
