import type { Metadata } from "next";
import Link from "next/link";
import { getArticles, getTopics } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Insights",
  description:
    "Articles on AEO, AI search, e-commerce, conversion optimization, web development, automation, CRM, and design.",
  path: "/insights",
});

export default function InsightsPage({ searchParams }: { searchParams: { topic?: string; q?: string } }) {
  const articles = getArticles();
  const topics = getTopics();
  const topic = searchParams.topic?.trim() || null;
  const q = searchParams.q?.trim().toLowerCase() || "";

  let filtered = articles;
  if (topic) filtered = filtered.filter((a) => a.topics.includes(topic));
  if (q) {
    filtered = filtered.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.topics.some((t) => t.toLowerCase().includes(q))
    );
  }

  const [featured, ...rest] = filtered;

  return (
    <div className="pt-[var(--nav-h)]">
      <header className="container-site border-b border-line py-16">
        <p className="label text-accent">Insights</p>
        <h1 className="display-hero mt-4 text-[clamp(2.75rem,10vw,9rem)]">Insights</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70">
          Notes on AEO, AI search, e-commerce, conversion, development, automation, and design.
        </p>
      </header>

      {/* Search + filters (server-driven via GET, works without JS) */}
      <div className="container-site border-b border-line py-6">
        <form method="get" action="/insights" className="flex flex-wrap items-center gap-3" role="search">
          <label htmlFor="q" className="sr-only">
            Search articles
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Search articles…"
            className="w-full max-w-xs border border-line bg-transparent px-3 py-2 text-sm text-paper placeholder:text-mid focus:border-accent"
          />
          {topic ? <input type="hidden" name="topic" value={topic} /> : null}
          <button type="submit" className="btn !py-2">
            Search
          </button>
          {q || topic ? (
            <Link href="/insights" className="label text-mid hover:text-paper">
              Clear
            </Link>
          ) : null}
        </form>
        <ul className="mt-5 flex flex-wrap gap-2">
          <li>
            <Link href="/insights" className={`label border px-3 py-1.5 ${!topic ? "border-accent text-accent" : "border-line text-mid hover:text-paper"}`}>
              All
            </Link>
          </li>
          {topics.map((t) => (
            <li key={t}>
              <Link
                href={`/insights?topic=${encodeURIComponent(t)}`}
                className={`label border px-3 py-1.5 ${topic === t ? "border-accent text-accent" : "border-line text-mid hover:text-paper"}`}
              >
                {t}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <section className="container-site py-16" aria-label="Articles">
        <p className="label mb-10 text-mid" role="status">
          {filtered.length} {filtered.length === 1 ? "article" : "articles"}
        </p>
        {filtered.length === 0 ? (
          <p className="text-mid">No articles match your search.</p>
        ) : (
          <div className="space-y-0">
            {featured ? (
              <Link href={`/insights/${featured.slug}`} className="group block border border-line p-8 hover:bg-graphite/40 md:p-12">
                <p className="label text-accent">Featured</p>
                <h2 className="display-1 mt-4 max-w-3xl text-[clamp(1.75rem,4vw,3.5rem)] group-hover:text-accent">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-paper/70">{featured.excerpt}</p>
                <p className="label mt-6 text-mid">
                  {new Date(featured.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} · {featured.readingTime} min read
                </p>
              </Link>
            ) : null}
            <ul className="mt-px divide-y divide-line border border-line">
              {rest.map((a) => (
                <li key={a.slug}>
                  <Link href={`/insights/${a.slug}`} className="group grid grid-cols-12 items-baseline gap-4 p-6 hover:bg-graphite/40">
                    <span className="label col-span-12 text-mid md:col-span-2">
                      {new Date(a.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                    <span className="col-span-12 md:col-span-7">
                      <span className="block font-display text-xl font-bold group-hover:text-accent md:text-2xl">{a.title}</span>
                      <span className="mt-2 line-clamp-2 block text-sm text-paper/60">{a.excerpt}</span>
                    </span>
                    <span className="label col-span-6 text-mid md:col-span-2">{a.topics.join(" · ")}</span>
                    <span className="label col-span-6 text-mid md:col-span-1 md:text-right">{a.readingTime} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
