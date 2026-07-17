import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/content";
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
        <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70">
          Grow sets direction. Build gives it structure. Connect links the parts. Position resolves
          it into a clear external signal. Each links to a dedicated page.
        </p>
      </header>

      <section className="container-site py-8" aria-label="Capability groups">
        {services.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="group grid grid-cols-12 items-start gap-6 border-b border-line py-12 transition-colors hover:bg-graphite/40"
          >
            <span className="tnum display-1 col-span-2 text-[3rem] text-accent md:col-span-1">{s.index}</span>
            <div className="col-span-10 md:col-span-4">
              <h2 className="display-1 text-[clamp(2rem,5vw,4rem)] group-hover:text-accent">{s.title}</h2>
              <p className="label mt-3 text-mid">{s.tagline}</p>
            </div>
            <div className="col-span-12 md:col-span-6">
              <p className="max-w-lg leading-relaxed text-paper/75">{s.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.capabilities.map((c) => (
                  <li key={c} className="label border border-line px-2.5 py-1 text-mid">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <span className="hidden text-right text-2xl text-accent md:col-span-1 md:block" aria-hidden>
              →
            </span>
          </Link>
        ))}
      </section>

      <section className="container-site py-16" aria-label="Get started">
        <div className="bg-paper p-10 text-carbon md:p-16">
          <h2 className="display-1 text-[clamp(1.75rem,4vw,3rem)]">Not sure where to start?</h2>
          <p className="mt-4 max-w-lg text-carbon/75">
            Tell me what you are trying to build, improve, connect, or launch — I will point you at
            the right starting point.
          </p>
          <Link href="/contact" className="btn mt-8 border-carbon text-carbon hover:bg-carbon hover:text-paper">
            Start a project ↗
          </Link>
        </div>
      </section>
    </div>
  );
}
