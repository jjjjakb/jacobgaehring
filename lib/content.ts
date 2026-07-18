import { settings } from "@/content/settings";
import { services, serviceBySlug, subServices, subServiceBySlug } from "@/content/services";
import { projects, projectBySlug, featuredProjects } from "@/content/projects";
import { articles, articleBySlug, allTopics } from "@/content/insights/articles";
import {
  SettingsSchema,
  ServiceSchema,
  ProjectSchema,
  ArticleSchema,
  type Settings,
  type Service,
  type Project,
  type Article,
} from "./schemas";

/**
 * Central content access layer. All content is validated against its Zod
 * schema the first time it is read, so malformed content fails fast at
 * build time rather than at runtime.
 */

let _settings: Settings | null = null;
export function getSettings(): Settings {
  if (!_settings) _settings = SettingsSchema.parse(settings);
  return _settings;
}

let _services: Service[] | null = null;
export function getServices(): Service[] {
  if (!_services) _services = services.map((s) => ServiceSchema.parse(s));
  return _services;
}
export function getService(slug: string): Service | undefined {
  const s = serviceBySlug.get(slug);
  return s ? ServiceSchema.parse(s) : undefined;
}

// Sub-services (granular pages under each cluster)
let _subServices: Service[] | null = null;
export function getSubServices(): Service[] {
  if (!_subServices) _subServices = subServices.map((s) => ServiceSchema.parse(s));
  return _subServices;
}
export function getSubServicesFor(parentSlug: string): Service[] {
  return getSubServices().filter((s) => s.parent === parentSlug);
}
export function getSubService(slug: string): Service | undefined {
  const s = subServiceBySlug.get(slug);
  return s ? ServiceSchema.parse(s) : undefined;
}
/** Resolve any service slug — cluster or sub-service — for the [slug] route. */
export function getAnyService(slug: string): Service | undefined {
  return getService(slug) ?? getSubService(slug);
}

let _projects: Project[] | null = null;
export function getProjects(): Project[] {
  if (!_projects) _projects = projects.map((p) => ProjectSchema.parse(p));
  return _projects;
}
export function getProject(slug: string): Project | undefined {
  const p = projectBySlug.get(slug);
  return p ? ProjectSchema.parse(p) : undefined;
}
export function getFeaturedProjects(): Project[] {
  return getProjects().filter((p) => p.featured);
}

let _articles: Article[] | null = null;
export function getArticles(): Article[] {
  if (!_articles) {
    _articles = articles
      .map((a) => ArticleSchema.parse(a))
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }
  return _articles;
}
export function getArticle(slug: string): Article | undefined {
  const a = articleBySlug.get(slug);
  return a ? ArticleSchema.parse(a) : undefined;
}
export function getTopics(): string[] {
  return allTopics.filter((t): t is string => typeof t === "string");
}
export function getRelatedArticles(slug: string, limit = 3): Article[] {
  const current = getArticle(slug);
  if (!current) return [];
  return getArticles()
    .filter((a) => a.slug !== slug)
    .map((a) => ({
      a,
      score: a.topics.filter((t) => current.topics.includes(t)).length,
    }))
    .sort((x, y) => y.score - x.score || (x.a.date < y.a.date ? 1 : -1))
    .slice(0, limit)
    .map((x) => x.a);
}

/** All disciplines used for the /work filter, derived from content. */
export function getDisciplines(): string[] {
  return Array.from(new Set(getProjects().flatMap((p) => p.disciplines))).sort();
}
