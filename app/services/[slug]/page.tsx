import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAnyService, getService, getSubServices, getSubServicesFor, getServices, getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { serviceJsonLd, breadcrumbJsonLd, JsonLd } from "@/lib/seo/jsonld";
import Breadcrumbs from "@/components/content/Breadcrumbs";

export function generateStaticParams() {
  return [...getServices(), ...getSubServices()].map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getAnyService(params.slug);
  if (!s) return {};
  return buildMetadata({ title: `${s.title} — ${s.tagline}`, description: s.summary, path: `/services/${s.slug}`, seo: s.seo });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getAnyService(params.slug);
  if (!service) notFound();
  const settings = getSettings();
  const parent = service.parent ? getService(service.parent) : undefined;
  const children = service.parent ? [] : getSubServicesFor(service.slug);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    ...(parent ? [{ name: parent.title, href: `/services/${parent.slug}` }] : []),
    { name: service.title, href: `/services/${service.slug}` },
  ];

  return (
    <div className="pt-[var(--nav-h)]">
      <JsonLd data={[serviceJsonLd(service, settings), breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, url: c.href })))]} />
      <div className="container-site py-12">
        <Breadcrumbs items={crumbs} />

        <header className="grid grid-cols-1 gap-8 border-b border-line pb-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="tnum label text-accent">
              {parent ? `${parent.title} · ` : ""}{service.title}
            </p>
            <h1 className="display-hero mt-4 text-[clamp(2.25rem,6vw,4.5rem)]">{service.title}</h1>
            <p className="mt-4 max-w-md text-lg font-medium text-ink2">{service.tagline}</p>
          </div>
          <div className="flex items-end md:col-span-5">
            <p className="max-w-md leading-relaxed text-ink2">{service.summary}</p>
          </div>
        </header>

        {/* Sub-services (on cluster pages) */}
        {children.length > 0 ? (
          <section className="border-b border-line py-16" aria-label="Specialized services">
            <h2 className="label text-accent">Specialized services</h2>
            <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {children.map((c) => (
                <Link key={c.slug} href={`/services/${c.slug}`} className="group bg-surface p-6 transition-colors hover:bg-bg">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-display text-lg font-semibold">{c.title}</p>
                    <span className="text-mut transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" aria-hidden>→</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink2">{c.tagline}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {/* Capabilities */}
        <section className="grid grid-cols-1 gap-10 border-b border-line py-16 md:grid-cols-12" aria-label="Capabilities">
          <div className="md:col-span-4">
            <h2 className="label text-accent">Capabilities</h2>
          </div>
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-2 md:col-span-8">
            {service.capabilities.map((c) => (
              <li key={c} className="bg-surface p-5 font-display text-lg font-semibold">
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
                  <p className="tnum label text-mut">0{i + 1}</p>
                  <p className="display-1 mt-2 text-2xl">{p.step}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink2">{p.detail}</p>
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
                  <p className="mt-3 leading-relaxed text-ink2">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        {/* CTA */}
        <section className="py-16">
          <div className="bg-surface p-10 text-ink md:p-16">
            <h2 className="display-1 text-[clamp(1.75rem,4vw,3rem)]">{service.cta}</h2>
            <p className="mt-4 max-w-lg text-mut">
              Tell me what you are trying to build, improve, connect, or launch.
            </p>
            <Link href="/contact" className="btn mt-8 border-ink text-ink hover:bg-bg hover:text-ink">
              {service.cta} ↗
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
