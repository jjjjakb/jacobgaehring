import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, JsonLd } from "@/lib/seo/jsonld";
import Breadcrumbs from "@/components/content/Breadcrumbs";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "One practice, multiple disciplines. Jacob Gaehring works between strategy, creative direction, technology, and operations.",
  path: "/about",
});

export default function AboutPage() {
  const s = getSettings();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ];
  return (
    <div className="pt-[var(--nav-h)]">
      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, url: c.href })))} />
      <div className="container-site py-12">
        <Breadcrumbs items={crumbs} />

        <header className="grid grid-cols-1 items-end gap-12 border-b border-line pb-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="label text-accent">About</p>
            <h1 className="display-hero mt-4 text-[clamp(2.5rem,8vw,7rem)]">
              One practice.
              <br />
              Multiple disciplines.
            </h1>
          </div>
          <div className="relative md:col-span-5">
            <div className="overflow-hidden bg-graphite">
              <Image
                src="/images/portrait.jpg"
                alt={`Portrait of ${s.name}`}
                width={900}
                height={900}
                priority
                sizes="(min-width:1024px) 40vw, 100vw"
                className="aspect-square w-full object-cover grayscale"
              />
            </div>
            <p className="display-hero jg-stroke pointer-events-none absolute -bottom-6 -left-6 text-[8rem]" aria-hidden>
              J
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-16 py-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="label text-accent">The short version</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-paper/85">
              <p>
                My work sits between strategy, creative direction, technology, and operations. I&rsquo;ve
                worked across agency environments, e-commerce, digital marketing, web production,
                CRM implementation, automation, and visual design.
              </p>
              <p>
                I&rsquo;m most useful when a project crosses departmental boundaries and needs one person
                who can understand the strategy, execute the experience, connect the supporting
                systems, and communicate with both creative and technical teams.
              </p>
              <p>
                I don&rsquo;t only recommend ideas. I design the experience, build the supporting systems,
                implement the technology, launch the work, and improve it based on performance.
              </p>
            </div>

            <h2 className="label mt-14 text-accent">How I work</h2>
            <ul className="mt-6 space-y-4">
              {[
                ["Strategy first", "Every build starts with an objective, an audience, and a way to measure it."],
                ["Systems over tactics", "Isolated tactics decay; connected systems compound."],
                ["One accountable owner", "Strategy, design, and implementation from a single point of responsibility."],
                ["Measured, then improved", "Launch is the start. Real behavior drives the next iteration."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4 border-b border-line pb-4">
                  <span className="display-1 min-w-[10rem] text-lg">{t}</span>
                  <span className="text-paper/70">{d}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sidebar facts */}
          <aside className="md:col-span-5">
            <div className="border border-line p-8">
              <p className="label text-mid">Details</p>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="label text-mid">Location</dt>
                  <dd className="mt-1 text-paper/90">{s.location}</dd>
                </div>
                {s.yearsExperience ? (
                  <div>
                    <dt className="label text-mid">Experience</dt>
                    <dd className="mt-1 text-paper/90">{s.yearsExperience}+ years</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="label text-mid">Availability</dt>
                  <dd className="mt-1 flex items-center gap-2 text-paper/90">
                    <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                    {s.availability}
                  </dd>
                </div>
                <div>
                  <dt className="label text-mid">Contact</dt>
                  <dd className="mt-1 space-y-1">
                    <a href={`mailto:${s.email}`} className="block text-paper/90 underline underline-offset-4 hover:text-accent">
                      {s.email}
                    </a>
                    <a href={s.linkedinUrl} target="_blank" rel="noopener noreferrer" className="block text-paper/90 underline underline-offset-4 hover:text-accent">
                      LinkedIn ↗
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-col gap-3">
                {s.bookingUrl ? (
                  <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid justify-center">
                    Book a call ↗
                  </a>
                ) : null}
                {s.resumeUrl ? (
                  <a href={s.resumeUrl} className="btn justify-center">
                    Download résumé
                  </a>
                ) : null}
              </div>
            </div>

            {s.clients.length > 0 ? (
              <div className="mt-8">
                <p className="label text-mid">Selected clients</p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {s.clients.map((c) => (
                    <li key={c} className="font-display text-lg font-bold text-paper/70">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
