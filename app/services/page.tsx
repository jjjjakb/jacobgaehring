import type { Metadata } from "next";
import Link from "next/link";
import { getServices, getSubServicesFor } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Four connected capability groups — Grow, Build, Connect, Position — that carry ideas through implementation as one system.",
  path: "/services",
});

export default function ServicesPage() {
  const services = getServices();
  return (
    <div className="pt-[var(--nav-h)]">
      <header className="container-site border-b border-line py-16">
        <p className="label text-accent">Services</p>
        <h1 className="display-hero mt-4 text-[clamp(2.75rem,10vw,9rem)]">
          One system,
          <br />
          four disciplines
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink2">
          Grow sets direction. Build gives it structure. Connect links the parts. Position resolves
          it into a clear external signal. Each links to a dedicated page.
        </p>
      </header>

      <section className="container-site py-8" aria-label="Capability groups">
        {services.map((s) => {
          const subs = getSubServicesFor(s.slug);
          return (
            <div key={s.slug} className="border-b border-line py-12">
              <Link href={`/services/${s.slug}`} className="group grid grid-cols-12 items-start gap-6">
                <span className="tnum display-1 col-span-2 text-[2.5rem] text-accent md:col-span-1">{s.index}</span>
                <div className="col-span-10 md:col-span-4">
                  <h2 className="display-1 text-[clamp(1.75rem,4vw,3rem)] group-hover:text-accent">{s.title}</h2>
                  <p className="label mt-3 text-mut">{s.tagline}</p>
                </div>
                <div className="col-span-12 md:col-span-6">
                  <p className="max-w-lg leading-relaxed text-ink2">{s.summary}</p>
                </div>
                <span className="hidden text-right text-2xl text-accent md:col-span-1 md:block" aria-hidden>
                  →
                </span>
              </Link>
              {subs.length > 0 ? (
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:ml-[calc(8.333%+1.5rem)] md:grid-cols-2">
                  {subs.map((sub) => (
                    <li key={sub.slug}>
                      <Link
                        href={`/services/${sub.slug}`}
                        className="group/sub flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-accent"
                      >
                        <span className="font-display text-sm font-semibold group-hover/sub:text-accent">{sub.title}</span>
                        <span className="text-mut transition-transform duration-300 group-hover/sub:translate-x-0.5 group-hover/sub:text-accent" aria-hidden>→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        })}
      </section>

      <section className="container-site py-16" aria-label="Get started">
        <div className="bg-surface p-10 text-ink md:p-16">
          <h2 className="display-1 text-[clamp(1.75rem,4vw,3rem)]">Not sure where to start?</h2>
          <p className="mt-4 max-w-lg text-mut">
            Tell me what you are trying to build, improve, connect, or launch — I will point you at
            the right starting point.
          </p>
          <Link href="/contact" className="btn mt-8 border-ink text-ink hover:bg-bg hover:text-ink">
            Start a project ↗
          </Link>
        </div>
      </section>
    </div>
  );
}
