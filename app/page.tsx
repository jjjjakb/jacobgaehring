import Link from "next/link";
import Image from "next/image";
import { getSettings, getFeaturedProjects, getProjects, getArticles, getServices, getSubServicesFor } from "@/lib/content";
import { PRACTICE_VERBS, TOOL_INDEX, HERO_META } from "@/content/home";

/**
 * Homepage — calm, editorial, 2026-direction. Light warm background, quiet
 * typography, generous whitespace. No loader, no scroll choreography.
 */
export default function HomePage() {
  const settings = getSettings();
  const featured = getFeaturedProjects();
  const results = getProjects().find((p) => p.slug === "ecommerce-growth");
  const services = getServices();
  const latestArticles = getArticles().slice(0, 3);

  return (
    <>
      {/* ============ HERO ============ */}
      <section id="hero" aria-labelledby="hero-title" className="pt-[var(--nav-h)]">
        <div className="container-site grid grid-cols-1 items-center gap-14 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label text-mut">Jacob Gaehring — Digital strategy & systems</p>
            <h1 id="hero-title" className="display-hero mt-5 text-[clamp(2.6rem,6.5vw,5rem)]">
              Strategy into systems<span className="text-accent">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink2">
              I help organizations connect strategy, e-commerce, marketing technology, design, and
              development — so ideas are carried all the way through implementation and improved by
              real results.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/work" className="btn btn-solid">
                View selected work
              </Link>
              <Link href="/contact" className="btn">
                Start a project
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
              {HERO_META.map((m) => (
                <li key={m} className="label text-mut">
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src="/images/portrait.jpg"
                alt={`Portrait of ${settings.name}`}
                width={900}
                height={900}
                sizes="(min-width:1024px) 40vw, 100vw"
                className="aspect-[4/5] w-full object-cover"
                priority
              />
            </figure>
            <div className="mt-4 flex items-center justify-between">
              <p className="label flex items-center gap-2 text-mut">
                <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden />
                {settings.availability}
              </p>
              <p className="label text-mut">{settings.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ HOW I WORK ============ */}
      <section id="practice" aria-labelledby="practice-title" className="border-t border-line">
        <div className="container-site py-20 md:py-24">
          <div className="max-w-2xl">
            <p className="label text-accent">How I work</p>
            <h2 id="practice-title" className="display-1 mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)]">
              From strategy to a working system
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink2">
              Every engagement follows the same arc: define, shape, build, connect, and refine. It
              keeps the work grounded in outcomes, not deliverables.
            </p>
          </div>
          <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {PRACTICE_VERBS.map((v, i) => (
              <li key={v.verb} className="bg-surface p-6">
                <span className="tnum label text-mut">{String(i + 1).padStart(2, "0")}</span>
                <p className="font-display mt-3 text-lg font-semibold capitalize">{v.verb.toLowerCase()}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink2">{v.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ SELECTED WORK ============ */}
      <section id="work" aria-labelledby="work-title" className="border-t border-line">
        <div className="container-site py-20 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="label text-accent">Selected work</p>
              <h2 id="work-title" className="display-1 mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)]">
                Recent projects
              </h2>
            </div>
            <Link href="/work" className="label hidden shrink-0 text-mut hover:text-ink sm:block">
              View all →
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {featured.map((p) => (
              <article key={p.slug} className="group">
                <Link href={`/work/${p.slug}`} aria-label={`${p.title} — case study`} className="block overflow-hidden rounded-2xl border border-line bg-surface">
                  {p.hero ? (
                    <Image
                      src={p.hero}
                      alt={p.heroAlt}
                      width={1200}
                      height={900}
                      sizes="(min-width:768px) 46vw, 100vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="aspect-[4/3] w-full bg-line" />
                  )}
                </Link>
                <div className="mt-5">
                  <p className="label text-mut">
                    {p.client} · {p.year}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold">
                    <Link href={`/work/${p.slug}`} className="transition-colors group-hover:text-accent">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink2">{p.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.disciplines.slice(0, 3).map((d) => (
                      <li key={d} className="label rounded-full border border-line px-2.5 py-1 text-mut">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ RESULTS ============ */}
      {results && results.metrics.length > 0 && (
        <section id="results" aria-labelledby="results-title" className="border-t border-line bg-surface">
          <div className="container-site py-20 md:py-24">
            <div className="max-w-2xl">
              <p className="label text-accent">Results</p>
              <h2 id="results-title" className="display-1 mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)]">
                Proof, not promises
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink2">
                Verified outcomes from recent e-commerce and growth engagements.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {results.metrics.map((m) => (
                <figure key={`${m.client}-${m.value}`} className="border-t border-line pt-5">
                  <p className="tnum display-hero text-[clamp(2.5rem,5vw,3.75rem)] text-ink">{m.value}</p>
                  <p className="mt-2 text-sm font-medium text-ink">{m.label}</p>
                  <figcaption className="label mt-3 text-mut">{m.client}</figcaption>
                  {m.project ? <p className="mt-1 text-xs text-mut">{m.project}</p> : null}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ SERVICES ============ */}
      <section id="services" aria-labelledby="services-title" className="border-t border-line">
        <div className="container-site py-20 md:py-24">
          <div className="max-w-2xl">
            <p className="label text-accent">Services</p>
            <h2 id="services-title" className="display-1 mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)]">
              What I do
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group bg-surface p-7 transition-colors hover:bg-bg">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="tnum label text-mut">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-mut transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" aria-hidden>
                    →
                  </span>
                </div>
                <p className="font-display mt-4 text-xl font-semibold">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink2">{s.summary}</p>
                {getSubServicesFor(s.slug).length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                    {getSubServicesFor(s.slug).map((sub) => (
                      <li key={sub.slug} className="text-xs font-medium text-mut">
                        {sub.title}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TOOLS ============ */}
      <section id="tools" aria-labelledby="tools-title" className="border-t border-line">
        <div className="container-site py-20 md:py-24">
          <div className="max-w-2xl">
            <p className="label text-accent">Tools & platforms</p>
            <h2 id="tools-title" className="display-1 mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)]">
              The systems I implement and connect
            </h2>
          </div>
          <div className="mt-12 space-y-10">
            {TOOL_INDEX.map((group) => (
              <div key={group.category} className="grid grid-cols-1 gap-4 border-t border-line pt-6 md:grid-cols-12">
                <p className="label text-mut md:col-span-3">{group.category}</p>
                <ul className="flex flex-wrap gap-2 md:col-span-9">
                  {group.items.map((t) => (
                    <li key={t} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium text-ink">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ABOUT (teaser) ============ */}
      <section id="about" aria-labelledby="about-title" className="border-t border-line bg-surface">
        <div className="container-site grid grid-cols-1 items-center gap-14 py-20 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/portrait.jpg"
                alt={`Portrait of ${settings.name}`}
                width={1000}
                height={1000}
                sizes="(min-width:1024px) 40vw, 100vw"
                className="aspect-[4/5] w-full object-cover"
              />
            </figure>
          </div>
          <div className="lg:col-span-7">
            <p className="label text-accent">About</p>
            <h2 id="about-title" className="display-1 mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)]">
              One practice. Multiple disciplines.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink2">
              My work sits between strategy, creative direction, technology, and operations. I&rsquo;m
              most useful when a project crosses departmental boundaries and needs one person who can
              understand the strategy, execute the experience, connect the supporting systems, and
              communicate with both creative and technical teams.
            </p>
            <Link href="/about" className="btn mt-8">
              More about me
            </Link>
          </div>
        </div>
      </section>

      {/* ============ INSIGHTS (teaser) ============ */}
      <section id="insights" aria-labelledby="insights-title" className="border-t border-line">
        <div className="container-site py-20 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="label text-accent">Insights</p>
              <h2 id="insights-title" className="display-1 mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)]">
                Latest writing
              </h2>
            </div>
            <Link href="/insights" className="label hidden shrink-0 text-mut hover:text-ink sm:block">
              All articles →
            </Link>
          </div>
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {latestArticles.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`} className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5">
                  <span className="font-display max-w-2xl text-lg font-medium transition-colors group-hover:text-accent">
                    {a.title}
                  </span>
                  <span className="label shrink-0 text-mut">
                    {new Date(a.date).toLocaleDateString("en-US", { year: "numeric", month: "short" })} · {a.readingTime} min
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ CONTACT CTA ============ */}
      <section id="contact-scene" aria-labelledby="contact-title" className="border-t border-line bg-surface">
        <div className="container-site py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="contact-title" className="display-1 text-[clamp(2rem,4.5vw,3.25rem)]">
              Have a project that needs to work as one system<span className="text-accent">?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ink2">
              Tell me what you are trying to build, improve, connect, or launch.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn btn-solid">
                Start a project
              </Link>
              <a href={`mailto:${settings.email}`} className="btn">
                Email
              </a>
              <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
