import type { Service, Project, Article, Settings } from "../schemas";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jacobgaehring.com";
export const siteUrl = BASE.replace(/\/$/, "");

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Person schema for the whole site. */
export function personJsonLd(settings: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.name,
    url: siteUrl,
    jobTitle: "Digital Strategy & Systems Consultant",
    description: settings.tagline,
    address: { "@type": "PostalAddress", addressLocality: settings.location },
    sameAs: [settings.linkedinUrl].filter(Boolean),
    knowsAbout: [
      "Digital strategy",
      "E-commerce",
      "Marketing automation",
      "CRM",
      "Web design",
      "Web development",
      "Conversion optimization",
      "Answer Engine Optimization",
    ],
  };
}

/** ProfessionalService schema (accurate, non-inflated). */
export function professionalServiceJsonLd(settings: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${settings.name} — Digital Strategy & Systems`,
    url: siteUrl,
    description:
      "Digital strategy, e-commerce, automation, design, and development for organizations that need ideas carried through implementation.",
    founder: { "@type": "Person", name: settings.name },
    address: { "@type": "PostalAddress", addressLocality: settings.location },
    areaServed: "Worldwide",
  };
}

export function serviceJsonLd(service: Service, settings: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.tagline,
    serviceType: service.title,
    provider: { "@type": "Person", name: settings.name, url: siteUrl },
    description: service.summary,
    url: absoluteUrl(`/services/${service.slug}`),
  };
}

export function articleJsonLd(article: Article, settings: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: { "@type": "Person", name: article.author, url: siteUrl },
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    mainEntityOfPage: absoluteUrl(`/insights/${article.slug}`),
    keywords: article.topics.join(", "),
    wordCount: article.body.join(" ").split(/\s+/).length,
    ...(article.featuredImage ? { image: absoluteUrl(article.featuredImage) } : {}),
  };
}

export function creativeWorkJsonLd(project: Project, settings: Settings) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    creator: { "@type": "Person", name: settings.name, url: siteUrl },
    about: project.summary,
    dateCreated: project.year,
    genre: project.disciplines.join(", "),
    url: absoluteUrl(`/work/${project.slug}`),
    ...(project.hero ? { image: absoluteUrl(project.hero) } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.url),
    })),
  };
}

/** FAQ schema — only used where a visible FAQ genuinely exists. */
export function faqJsonLd(faq: { q: string; a: string }[]) {
  if (!faq.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function JsonLd({ data }: { data: object | (object | null)[] }) {
  const items = Array.isArray(data) ? data.filter(Boolean) : [data];
  return (
    <>
      {items.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
    </>
  );
}
