import Link from "next/link";
import { getSettings, getFeaturedProjects, getProjects, getArticles } from "@/lib/content";
import { PRACTICE_VERBS, TOOL_INDEX, HERO_META } from "@/content/home";
import HomeClient from "@/components/animation/HomeClient";
import Image from "next/image";

/**
 * Homepage — static, semantic composition of all scenes in document order.
 * Every scene is fully readable and navigable with JavaScript and motion
 * disabled. The HomeClient layer adds the scroll choreography on top.
 */
export default function HomePage() {
  const settings = getSettings();
  const featured = getFeaturedProjects();
  const results = getProjects().find((p) => p.slug === "ecommerce-growth");
  const services = [
    { n: "01", slug: "ecommerce", title: "Grow" },
    { n: "02", slug: "web-design-development", title: "Build" },
    { n: "03", slug: "marketing-systems", title: "Connect" },
    { n: "04", slug: "aeo", title: "Position" },
  ];
  const latestArticles = getArticles().slice(0, 3);

  return (
    <HomeClient>
      {/* ============ 00 — LOADER (progressive; see HomeClient) ============ */}
      <div
        id="loader"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-carbon"
      >
        {/* Remove the loader immediately (before hydration) for reduced-motion users
            or when JS is unavailable-as-animation — keeps content accessible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){var l=document.getElementById('loader');l&&l.remove();}}catch(e){}`,
          }}
        />
        <div className="text-center">
          <p className="display-1 text-5xl">
            JG <span className="text-mid">/ 00</span>
          </p>
          <p className="label mt-3 text-mid">Assembling system</p>
          <div className="mt-6 h-px w-56 bg-line">
            <div id="loader-bar" className="h-px w-0 bg-accent" />
          </div>
          <p id="loader-pct" className="tnum label mt-3 text-mid">
            0%
          </p>
        </div>
      </div>

      {/* ============ 01 — HERO ============ */}
      <section
        id="hero"
        aria-labelledby="hero-title"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-[var(--nav-h)]"
      >
        <div className="container-site flex flex-1 flex-col justify-center">
          {/* metadata row */}
          <ul id="hero-meta" className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
            {HERO_META.map((m) => (
              <li key={m} className="label text-mid">
                {m}
              </li>
            ))}
          </ul>

          <h1 id="hero-title" className="display-hero select-none">
            <span className="hero-line block overflow-hidden">
              <span className="hero-word block text-[clamp(3.5rem,16vw,15rem)]">
                JACO<span className="hero-j">B</span>
              </span>
            </span>
            <span className="hero-line block overflow-hidden">
              <span className="hero-word block text-[clamp(3.5rem,16vw,15rem)]">
                GAEHRIN<span className="hero-g">G</span>
              </span>
            </span>
          </h1>

          <p id="hero-tag" className="display-1 mt-6 text-[clamp(1.25rem,4vw,3rem)] text-accent">
            Strategy into systems.
          </p>
          <p id="hero-sub" className="mt-6 max-w-xl text-base leading-relaxed text-paper/80 md:text-lg">
            Digital strategy, e-commerce, automation, design, and development for organizations
            that need ideas carried through implementation.
          </p>

          <div id="hero-cta" className="mt-10 flex flex-wrap gap-4">
            <Link href="/work" className="btn btn-solid">
              View selected work
            </Link>
            <Link href="/contact" className="btn">
              Start a project ↗
            </Link>
          </div>
        </div>

        {/* hero baseline: calibration rule becomes grid baseline */}
        <div className="container-site flex items-end justify-between pb-8">
          <p className="label text-mid">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" aria-hidden />
            {settings.availability}
          </p>
          <p className="label hidden text-mid sm:block">{settings.location}</p>
          <p className="label text-mid">Scroll to explore ↓</p>
        </div>
        <div id="hero-baseline" className="h-px w-full bg-line" aria-hidden />
      </section>

      {/* ============ 02 — THE PRACTICE ============ */}
      <section id="practice" aria-labelledby="practice-title" className="relative border-t border-line py-28">
        <div className="container-site">
          <p className="label text-accent">02 / The practice</p>
          <h2 id="practice-title" className="sr-only">
            Think, design, build, connect, improve
          </h2>
          <div className="mt-10 space-y-2">
            {PRACTICE_VERBS.map((v, i) => (
              <div
                key={v.verb}
                className="practice-row grid grid-cols-1 items-baseline gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-6"
              >
                <span className="tnum label text-mid md:col-span-1">0{i + 1}</span>
                <span className="practice-verb display-1 text-[clamp(2.25rem,8vw,7rem)] leading-none md:col-span-5">
                  {v.verb}
                </span>
                <span className="max-w-md text-sm leading-relaxed text-paper/70 md:col-span-6 md:justify-self-end md:text-right">
                  {v.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 03 — SELECTED WORK ============ */}
      <section id="work" aria-labelledby="work-title" className="border-t border-line py-28">
        <div className="container-site">
          <div className="flex items-end justify-between">
            <p className="label text-accent">03 / Selected work</p>
            <Link href="/work" className="label text-mid hover:text-paper">
              View all ↗
            </Link>
          </div>
          <h2 id="work-title" className="sr-only">
            Selected projects
          </h2>

          <div className="mt-12 space-y-24">
            {featured.map((p, i) => (
              <article key={p.slug} className="work-item group grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className={`relative overflow-hidden bg-graphite md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                  <Link href={`/work/${p.slug}`} aria-label={`${p.title} — case study`} className="block">
                    {p.hero ? (
                      <Image
                        src={p.hero}
                        alt={p.heroAlt}
                        width={1200}
                        height={900}
                        sizes="(min-width:1024px) 58vw, 100vw"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="aspect-[4/3] w-full" />
                    )}
                  </Link>
                  <span className="tnum display-1 pointer-events-none absolute -bottom-3 left-2 text-[6rem] text-paper/10 md:text-[9rem]" aria-hidden>
                    0{i + 1}
                  </span>
                </div>
                <div className={`flex flex-col justify-center md:col-span-5 ${i % 2 ? "md:order-1" : ""}`}>
                  <p className="label text-mid">
                    {p.client} · {p.year}
                  </p>
                  <h3 className="display-1 mt-3 text-[clamp(1.75rem,3.5vw,3rem)]">
                    <Link href={`/work/${p.slug}`} className="hover:text-accent">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/70">{p.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.disciplines.slice(0, 3).map((d) => (
                      <li key={d} className="label border border-line px-2 py-1 text-mid">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/work/${p.slug}`} className="btn mt-8 w-fit">
                    Case study ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 04 — RESULTS & PROOF ============ */}
      {results && results.metrics.length > 0 && (
        <section id="results" aria-labelledby="results-title" className="border-t border-line bg-paper text-carbon py-28">
          <div className="container-site">
            <p className="label text-accent">04 / Results</p>
            <h2 id="results-title" className="display-1 mt-4 text-[clamp(2rem,5vw,4rem)]">
              Proof, not promises.
            </h2>
            <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {results.metrics.map((m) => (
                <figure key={`${m.client}-${m.value}`} className="result-item border-t-2 border-carbon/80 pt-5">
                  <figcaption className="label text-carbon/60">{m.client}</figcaption>
                  <p className="tnum display-hero mt-2 text-[clamp(3rem,8vw,6.5rem)] text-carbon">{m.value}</p>
                  <p className="mt-2 text-sm font-medium uppercase tracking-wide text-carbon/80">{m.label}</p>
                  {m.project ? <p className="mt-1 text-xs text-carbon/50">{m.project}</p> : null}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ 05 — CAPABILITIES ============ */}
      <section id="capabilities" aria-labelledby="cap-title" className="border-t border-line py-28">
        <div className="container-site">
          <p className="label text-accent">05 / Capabilities</p>
          <h2 id="cap-title" className="sr-only">
            Grow, build, connect, position
          </h2>
          <div className="mt-12 space-y-0">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="cap-row group grid grid-cols-12 items-baseline gap-4 border-b border-line py-6 transition-colors hover:bg-graphite/40"
              >
                <span className="tnum label col-span-2 text-accent md:col-span-1">{s.n}</span>
                <span className="display-1 col-span-10 text-[clamp(1.75rem,5vw,4rem)] group-hover:text-accent md:col-span-4">
                  {s.title}
                </span>
                <span className="col-span-12 text-sm text-paper/60 md:col-span-6 md:text-right">
                  {s.slug === "ecommerce" && "E-commerce strategy · Conversion · Retention · Lifecycle"}
                  {s.slug === "web-design-development" && "Web design · Development · Migrations · Integrations"}
                  {s.slug === "marketing-systems" && "CRM · Automation · Workflows · Integrations"}
                  {s.slug === "aeo" && "AEO · AI search · SEO · Brand"}
                </span>
                <span className="hidden text-right text-accent md:col-span-1 md:block" aria-hidden>
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 06 — TOOL & PLATFORM INDEX ============ */}
      <section id="tools" aria-labelledby="tools-title" className="border-t border-line py-28">
        <div className="container-site grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="display-hero jg-stroke text-[10rem] leading-none md:text-[14rem]" aria-hidden>
              JG
            </p>
            <p className="label mt-4 text-accent">06 / Tools & platforms</p>
            <h2 id="tools-title" className="mt-4 max-w-xs text-xl font-semibold leading-snug">
              The systems I implement and connect.
            </h2>
          </div>
          <div className="md:col-span-8">
            {TOOL_INDEX.map((group) => (
              <div key={group.category} className="tool-group border-b border-line py-6">
                <p className="label text-mid">{group.category}</p>
                <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                  {group.items.map((t) => (
                    <li key={t} className="tool-row font-display text-2xl font-bold text-paper/85 md:text-3xl">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 07 — ABOUT (teaser) ============ */}
      <section id="about" aria-labelledby="about-title" className="border-t border-line py-28">
        <div className="container-site grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <div className="overflow-hidden bg-graphite">
              <Image
                src="/images/portrait.jpg"
                alt={`Portrait of ${settings.name}`}
                width={1000}
                height={1000}
                sizes="(min-width:1024px) 40vw, 100vw"
                className="aspect-square w-full object-cover grayscale"
              />
            </div>
            <p className="display-hero jg-stroke pointer-events-none absolute -right-4 -top-8 text-[7rem]" aria-hidden>
              J
            </p>
          </div>
          <div className="md:col-span-7">
            <p className="label text-accent">07 / About</p>
            <h2 id="about-title" className="display-1 mt-4 text-[clamp(2rem,5vw,4rem)]">
              One practice.
              <br />
              Multiple disciplines.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/80">
              My work sits between strategy, creative direction, technology, and operations. I&rsquo;m most
              useful when a project crosses departmental boundaries and needs one person who can
              understand the strategy, execute the experience, connect the supporting systems, and
              communicate with both creative and technical teams.
            </p>
            <Link href="/about" className="btn mt-8">
              More about me ↗
            </Link>
          </div>
        </div>
      </section>

      {/* ============ 08 — INSIGHTS (teaser) ============ */}
      <section id="insights" aria-labelledby="insights-title" className="border-t border-line py-28">
        <div className="container-site">
          <div className="flex items-end justify-between">
            <p className="label text-accent">08 / Insights</p>
            <Link href="/insights" className="label text-mid hover:text-paper">
              All articles ↗
            </Link>
          </div>
          <h2 id="insights-title" className="sr-only">
            Latest insights
          </h2>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {latestArticles.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`} className="group grid grid-cols-12 items-baseline gap-4 py-6 hover:bg-graphite/40">
                  <span className="label col-span-12 text-mid md:col-span-2">
                    {new Date(a.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                  </span>
                  <span className="col-span-12 font-display text-xl font-bold group-hover:text-accent md:col-span-8 md:text-2xl">
                    {a.title}
                  </span>
                  <span className="label col-span-12 text-mid md:col-span-2 md:text-right">{a.readingTime} min</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ 09 — FINAL CONTACT SCENE ============ */}
      <section id="contact-scene" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line py-32">
        <p className="display-hero jg-stroke pointer-events-none absolute -bottom-24 right-0 text-[28rem] leading-none" aria-hidden>
          G
        </p>
        <div className="container-site relative">
          <h2 id="contact-title" className="display-hero text-[clamp(2.5rem,8vw,7.5rem)]">
            Have a project
            <br />
            that needs to work
            <br />
            as one system?
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/80 md:text-lg">
            Tell me what you are trying to build, improve, connect, or launch.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-solid">
              Start a project ↗
            </Link>
            <a href={`mailto:${settings.email}`} className="btn">
              Email
            </a>
            <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn">
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>
    </HomeClient>
  );
}
