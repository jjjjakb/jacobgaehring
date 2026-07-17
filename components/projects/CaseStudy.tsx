import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/schemas";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import { creativeWorkJsonLd, breadcrumbJsonLd, JsonLd } from "@/lib/seo/jsonld";
import { getSettings } from "@/lib/content";

/**
 * Reusable case-study template. Content-driven; supports hero, gallery,
 * metrics, pull-quote reflection, next-project, and contact CTA.
 */
export default function CaseStudy({ project, next }: { project: Project; next?: Project }) {
  const settings = getSettings();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Work", href: "/work" },
    { name: project.title, href: `/work/${project.slug}` },
  ];

  return (
    <article className="pt-[var(--nav-h)]">
      <JsonLd
        data={[
          creativeWorkJsonLd(project, settings),
          breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, url: c.href }))),
        ]}
      />
      <div className="container-site py-12">
        <Breadcrumbs items={crumbs} />

        {/* 1-2: Title, client, year */}
        <header className="max-w-4xl">
          <p className="label text-accent">
            {project.client} · {project.year}
          </p>
          <h1 className="display-1 mt-4 text-[clamp(2.25rem,6vw,5rem)]">{project.title}</h1>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.disciplines.map((d) => (
              <li key={d} className="label border border-line px-2.5 py-1 text-mid">
                {d}
              </li>
            ))}
          </ul>
        </header>

        {/* 3: Hero media */}
        {project.hero ? (
          <figure className="mt-12 overflow-hidden bg-graphite">
            <Image
              src={project.hero}
              alt={project.heroAlt}
              width={1600}
              height={1100}
              priority
              sizes="100vw"
              className="aspect-[16/10] w-full object-cover"
            />
          </figure>
        ) : null}

        {/* 4: Summary */}
        <section className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-12" aria-label="Summary">
          <div className="md:col-span-4">
            <p className="label text-mid">Overview</p>
          </div>
          <p className="text-balance text-xl leading-relaxed text-paper/90 md:col-span-8 md:text-2xl">
            {project.summary}
          </p>
        </section>

        {/* 5-8: Challenge / Role / Approach / Deliverables */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-line pt-16 md:grid-cols-2">
          {project.challenge ? (
            <section aria-label="Challenge">
              <h2 className="label text-accent">Challenge</h2>
              <p className="mt-4 leading-relaxed text-paper/80">{project.challenge}</p>
            </section>
          ) : null}
          {project.role ? (
            <section aria-label="Role">
              <h2 className="label text-accent">Role</h2>
              <p className="mt-4 leading-relaxed text-paper/80">{project.role}</p>
            </section>
          ) : null}
          {project.approach.length > 0 ? (
            <section aria-label="Approach">
              <h2 className="label text-accent">Approach</h2>
              <ul className="mt-4 space-y-2">
                {project.approach.map((a, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-paper/80">
                    <span className="tnum text-mid">0{i + 1}</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {project.deliverables.length > 0 || project.tools.length > 0 ? (
            <section aria-label="Deliverables and tools">
              {project.deliverables.length > 0 ? (
                <>
                  <h2 className="label text-accent">Deliverables</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.deliverables.map((d) => (
                      <li key={d} className="border border-line px-3 py-1.5 text-sm text-paper/80">
                        {d}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
              {project.tools.length > 0 ? (
                <>
                  <h2 className="label mt-8 text-accent">Tools & platforms</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tools.map((t) => (
                      <li key={t} className="border border-line px-3 py-1.5 text-sm text-mid">
                        {t}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </section>
          ) : null}
        </div>

        {/* 9: Gallery */}
        {project.gallery.length > 0 ? (
          <section className="mt-16" aria-label="Selected visuals">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {project.gallery.map((g, i) => (
                <figure key={i} className={i % 3 === 0 ? "sm:col-span-2" : ""}>
                  <div className="overflow-hidden bg-graphite">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      width={1200}
                      height={900}
                      sizes={i % 3 === 0 ? "100vw" : "(min-width:640px) 50vw, 100vw"}
                      className="w-full object-cover"
                    />
                  </div>
                  {g.caption ? <figcaption className="mt-2 text-xs text-mid">{g.caption}</figcaption> : null}
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* 11: Results */}
        {project.metrics.length > 0 ? (
          <section className="mt-16 border-t border-line pt-16" aria-label="Results">
            <h2 className="label text-accent">Results</h2>
            <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {project.metrics.map((m) => (
                <figure key={`${m.client}-${m.value}`} className="border-t-2 border-accent pt-4">
                  <p className="tnum display-hero text-[clamp(2.5rem,6vw,4.5rem)]">{m.value}</p>
                  <figcaption className="mt-2 text-sm font-medium uppercase tracking-wide text-paper/85">
                    {m.label}
                  </figcaption>
                  <p className="label mt-2 text-mid">{m.client}</p>
                  {m.period ? <p className="mt-1 text-xs text-mid">{m.period}</p> : null}
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* Outcome */}
        {project.outcome ? (
          <section className="mt-16" aria-label="Outcome">
            <blockquote className="border-l-2 border-accent pl-6 text-xl italic leading-relaxed text-paper/90 md:text-2xl">
              {project.outcome}
            </blockquote>
          </section>
        ) : null}

        {/* 13-14: Next project + contact CTA */}
        <div className="mt-20 grid grid-cols-1 gap-6 border-t border-line pt-12 md:grid-cols-2">
          {next ? (
            <Link href={`/work/${next.slug}`} className="group block border border-line p-8 hover:bg-graphite/40">
              <p className="label text-mid">Next project</p>
              <p className="display-1 mt-4 text-3xl group-hover:text-accent md:text-4xl">{next.title}</p>
              <p className="label mt-3 text-accent">View case study →</p>
            </Link>
          ) : (
            <div />
          )}
          <Link href="/contact" className="group block bg-paper p-8 text-carbon hover:bg-accent">
            <p className="label text-carbon/60">Have a similar project?</p>
            <p className="display-1 mt-4 text-3xl md:text-4xl">Start a project ↗</p>
          </Link>
        </div>
      </div>
    </article>
  );
}
