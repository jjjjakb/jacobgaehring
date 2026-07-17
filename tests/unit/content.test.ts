import { describe, it, expect } from "vitest";
import { ProjectSchema, ServiceSchema, ArticleSchema, SettingsSchema } from "@/lib/schemas";
import { getProjects, getServices, getArticles, getSettings, getDisciplines } from "@/lib/content";

describe("content validity", () => {
  it("settings parse and have required fields", () => {
    const s = getSettings();
    expect(() => SettingsSchema.parse(s)).not.toThrow();
    expect(s.email).toContain("@");
    expect(s.linkedinUrl).toMatch(/^https:/);
    expect(s.nav.length).toBeGreaterThan(2);
  });

  it("all projects parse against the schema", () => {
    for (const p of getProjects()) {
      expect(() => ProjectSchema.parse(p), `project ${p.slug}`).not.toThrow();
    }
  });

  it("project slugs are unique", () => {
    const slugs = getProjects().map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every project has alt text on hero and gallery", () => {
    for (const p of getProjects()) {
      if (p.hero) expect(p.heroAlt.length, `${p.slug} heroAlt`).toBeGreaterThan(0);
      for (const g of p.gallery) expect(g.alt.length, `${p.slug} gallery alt`).toBeGreaterThan(0);
    }
  });

  it("metrics are only included when approved", () => {
    for (const p of getProjects()) {
      for (const m of p.metrics) {
        expect(m.approved, `${p.slug}/${m.client} metric must be approved to render`).toBe(true);
      }
    }
  });

  it("approved metrics are attached to a client", () => {
    for (const p of getProjects()) {
      for (const m of p.metrics) {
        expect(m.client.length).toBeGreaterThan(0);
        expect(m.value.length).toBeGreaterThan(0);
        expect(m.label.length).toBeGreaterThan(0);
      }
    }
  });

  it("services parse and four capability groups exist", () => {
    const services = getServices();
    expect(services).toHaveLength(4);
    for (const s of services) expect(() => ServiceSchema.parse(s)).not.toThrow();
  });

  it("articles parse and have unique slugs", () => {
    const articles = getArticles();
    expect(articles.length).toBeGreaterThan(0);
    const slugs = articles.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const a of articles) expect(() => ArticleSchema.parse(a)).not.toThrow();
  });

  it("articles have reading time and dates", () => {
    for (const a of getArticles()) {
      expect(a.readingTime).toBeGreaterThan(0);
      expect(() => new Date(a.date)).not.toThrow();
    }
  });

  it("discipline filters are derived from real projects", () => {
    const disciplines = getDisciplines();
    expect(disciplines.length).toBeGreaterThan(3);
    const all = new Set(getProjects().flatMap((p) => p.disciplines));
    for (const d of disciplines) expect(all.has(d)).toBe(true);
  });
});
