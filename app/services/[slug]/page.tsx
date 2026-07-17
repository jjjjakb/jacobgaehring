import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, getServices, getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { serviceJsonLd, breadcrumbJsonLd, JsonLd } from "@/lib/seo/jsonld";
import Breadcrumbs from "@/components/content/Breadcrumbs";

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  return buildMetadata({ title: `${s.title} — ${s.tagline}`, description: s.summary, path: `/services/${s.slug}`, seo: s.seo });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();
  const settings = getSettings();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.title, href: `/services/${service.slug}` },
  ];

  return (
    <div className="pt-[var(--nav-h)]">
      <JsonLd data={[serviceJsonLd(service, settings), breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, url: c.href })))]} />
      <div className="container-site py-12">
        <Breadcrumbs items={crumbs} />

        <header className="grid grid-cols-1 gap-8 border-b border-line pb-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="tnum label text-accent">{service.index} / {service.title}</p>
            <h1 className="display-hero mt-4 text-[clamp(2.75rem,9vw,8rem)]">{service.title}</h1>
            <p className="mt-4 max-w-md text-lg font-medium text-paper/85">{service.tagline}</p>
          </div>
          <div className="flex items-end md:col-span-5">
            <p className="max-w-md leading-relaxed text-paper/75">{service.summary}</p>
          </div>
        </header>

        {/* Capabilities */}
        <section className="grid grid-cols-1 gap-10 border-b border-line py-16 md:grid-cols-12" aria-label="Capabilities">
          <div className="md:col-span-4">
            <h2 className="label text-accent">Capabilities</h2>
          </div>
          <ul className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 md:col-span-8">
            {service.capabilities.map((c) => (
              <li key={c} className="bg-carbon p-5 font-display text-xl font-bold">
                {c}
              </li>
            ))}
          </ul>
        </section>

        {/* Process */}
        {service.process.length > 0 ? (
          <section className="border-b border-line py-16" aria-label="Process">
            <h2 className="label text-accent">How it runs</h2>
            <ol className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-4">
              {service.process.map((p, i) => (
                <li key={p.step} className="border-t-2 border-line pt-4">
                  <p className="tnum label text-mid">0{i + 1}</p>
                  <p className="display-1 mt-2 text-2xl">{p.step}</p>
                  <p className="mt-3 text-sm leading-relaxed text-paper/70">{p.detail}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* FAQ (only if present and real) */}
        {service.faq.length > 0 ? (
          <section className="border-b border-line py-16" aria-label="Frequently asked questions">
            <h2 className="label text-accent">FAQ</h2>
            <div className="mt-8 space-y-6">
              {service.faq.map((f) => (
                <details key={f.q} className="group border border-line p-5">
                  <summary className="cursor-pointer font-display text-lg font-bold marker:text-accent">
                    {f.q}
                  </summary>
                  <p className="mt-3 leading-relaxed text-paper/75">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        {/* CTA */}
        <section className="py-16">
          <div className="bg-paper p-10 text-carbon md:p-16">
            <h2 className="display-1 text-[clamp(1.75rem,4vw,3rem)]">{service.cta}</h2>
            <p className="mt-4 max-w-lg text-carbon/75">
              Tell me what you are trying to build, improve, connect, or launch.
            </p>
            <Link href="/contact" className="btn mt-8 border-carbon text-carbon hover:bg-carbon hover:text-paper">
              {service.cta} ↗
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
