import { z } from "zod";

/**
 * Content schemas. All portfolio, article, service, and settings content is
 * validated against these at build time. Content lives as typed data in
 * `content/` and is read through `lib/content.ts`.
 */

export const SEOMetaSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  ogImage: z.string().optional(),
  noindex: z.boolean().optional(),
});
export type SEOMeta = z.infer<typeof SEOMetaSchema>;

export const MetricSchema = z.object({
  value: z.string(), // e.g. "576%"
  label: z.string(), // e.g. "Increase in sales"
  client: z.string(),
  project: z.string().optional(),
  period: z.string().optional(), // verified measurement period
  source: z.string().optional(), // where the number came from
  approved: z.boolean().default(false), // Jacob approved for publication
});
export type Metric = z.infer<typeof MetricSchema>;

export const ProjectSchema = z.object({
  slug: z.string(),
  title: z.string(),
  client: z.string(),
  year: z.string(),
  disciplines: z.array(z.string()),
  services: z.array(z.string()).default([]),
  summary: z.string(),
  challenge: z.string().optional(),
  role: z.string().optional(),
  approach: z.array(z.string()).default([]),
  deliverables: z.array(z.string()).default([]),
  tools: z.array(z.string()).default([]),
  outcome: z.string().optional(),
  metrics: z.array(MetricSchema).default([]),
  hero: z.string().optional(), // /images/... path
  heroAlt: z.string().default(""),
  gallery: z
    .array(z.object({ src: z.string(), alt: z.string().default(""), caption: z.string().optional() }))
    .default([]),
  video: z.string().optional(),
  featured: z.boolean().default(false),
  confidential: z.boolean().default(false),
  externalUrl: z.string().url().optional(),
  seo: SEOMetaSchema.default({}),
});
export type Project = z.infer<typeof ProjectSchema>;

export const ServiceSchema = z.object({
  slug: z.string(),
  index: z.string(), // "01".."04" for clusters, "01.1" etc. for sub-services
  title: z.string(),
  tagline: z.string(),
  summary: z.string(),
  capabilities: z.array(z.string()),
  process: z.array(z.object({ step: z.string(), detail: z.string() })).default([]),
  relatedProjects: z.array(z.string()).default([]),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  cta: z.string().default("Start a project"),
  parent: z.string().optional(), // slug of the parent cluster for sub-services
  seo: SEOMetaSchema.default({}),
});
export type Service = z.infer<typeof ServiceSchema>;

export const ArticleSchema = z.object({
  slug: z.string(),
  title: z.string(),
  excerpt: z.string(),
  author: z.string().default("Jacob Gaehring"),
  date: z.string(), // ISO
  updated: z.string().optional(),
  topics: z.array(z.string()).default([]),
  readingTime: z.number().int().positive(),
  featuredImage: z.string().optional(),
  featuredImageAlt: z.string().default(""),
  relatedServices: z.array(z.string()).default([]),
  relatedProjects: z.array(z.string()).default([]),
  body: z.array(z.string()).default([]), // paragraphs (migrated verbatim)
  legacyPath: z.string().optional(), // original WP permalink for redirects
  seo: SEOMetaSchema.default({}),
});
export type Article = z.infer<typeof ArticleSchema>;

export const SettingsSchema = z.object({
  name: z.string(),
  role: z.string(),
  tagline: z.string(),
  location: z.string(), // editable; verified before launch
  availability: z.string(), // editable status line
  email: z.string().email(),
  bookingUrl: z.string().url().optional(),
  linkedinUrl: z.string().url(),
  resumeUrl: z.string().optional(),
  yearsExperience: z.number().int().optional(),
  nav: z.array(z.object({ label: z.string(), href: z.string() })),
  footerNote: z.string().optional(),
  clients: z.array(z.string()).default([]),
});
export type Settings = z.infer<typeof SettingsSchema>;

/**
 * Author-time input types. Content files provide partial objects (Zod fills
 * defaults), so authors write these looser input shapes while consumers read
 * the fully-parsed output types above.
 */
export type ProjectInput = z.input<typeof ProjectSchema>;
export type ServiceInput = z.input<typeof ServiceSchema>;
export type ArticleInput = z.input<typeof ArticleSchema>;
