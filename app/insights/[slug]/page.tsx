import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, getArticles, getRelatedArticles, getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, breadcrumbJsonLd, JsonLd } from "@/lib/seo/jsonld";
import { renderMarkdown } from "@/lib/markdown";
import Breadcrumbs from "@/components/content/Breadcrumbs";

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug);
  if (!a) return {};
  return buildMetadata({
    title: a.title,
    description: a.excerpt,
    path: `/insights/${a.slug}`,
    seo: a.seo,
    ogImage: a.featuredImage,
    type: "article",
    publishedTime: a.date,
    modifiedTime: a.updated,
  });
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();
  const settings = getSettings();
  const related = getRelatedArticles(article.slug, 3);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Insights", href: "/insights" },
    { name: article.title, href: `/insights/${article.slug}` },
  ];

  return (
    <article className="pt-[var(--nav-h)]">
      <JsonLd
        data={[
          articleJsonLd(article, settings),
          breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, url: c.href }))),
        ]}
      />
      <div className="container-site py-12">
        <Breadcrumbs items={crumbs} />

        {/* Article header — readability first, no pinned scrolling */}
        <header className="mx-auto max-w-prose">
          <p className="label text-accent">{article.topics.join(" · ")}</p>
          <h1 className="display-1 mt-4 text-[clamp(1.9rem,4.5vw,3.5rem)] leading-tight">
            {article.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-6 text-sm text-mid">
            <span>By {article.author}</span>
            <span>
              Published{" "}
              <time dateTime={article.date}>
                {new Date(article.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </time>
            </span>
            {article.updated ? (
              <span>
                Updated{" "}
                <time dateTime={article.updated}>
                  {new Date(article.updated).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </time>
              </span>
            ) : null}
            <span>{article.readingTime} min read</span>
          </div>
        </header>

        {/* Body */}
        <div className="mx-auto mt-10 max-w-prose text-[1.05rem] leading-relaxed">
          {renderMarkdown(article.body)}
        </div>

        {/* Footer: related + CTA */}
        <div className="mx-auto mt-16 max-w-prose">
          <div className="border-t border-line pt-10">
            <p className="label text-accent">Keep reading</p>
            <ul className="mt-4 space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/insights/${r.slug}`} className="group flex items-baseline justify-between gap-4">
                    <span className="font-display text-lg font-bold group-hover:text-accent">{r.title}</span>
                    <span className="label shrink-0 text-mid">{r.readingTime} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 bg-paper p-8 text-carbon">
            <p className="display-1 text-2xl">Have a project that needs to work as one system?</p>
            <Link href="/contact" className="btn mt-6 border-carbon text-carbon hover:bg-carbon hover:text-paper">
              Start a project ↗
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
