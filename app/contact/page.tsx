import type { Metadata } from "next";
import { getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, JsonLd } from "@/lib/seo/jsonld";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import ContactForm from "@/components/content/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Start a project",
  description:
    "Tell me what you are trying to build, improve, connect, or launch. Start a project with Jacob Gaehring.",
  path: "/contact",
});

export default function ContactPage() {
  const s = getSettings();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ];
  return (
    <div className="pt-[var(--nav-h)]">
      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, url: c.href })))} />
      <div className="container-site py-12">
        <Breadcrumbs items={crumbs} />

        <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label text-accent">Contact</p>
            <h1 className="display-hero mt-4 text-[clamp(2.5rem,7vw,6rem)]">
              Start a
              <br />
              project
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/75">
              Tell me what you are trying to build, improve, connect, or launch. The more specific
              you can be about the objective and the constraints, the faster we can get to work.
            </p>

            <div className="mt-12 space-y-8 border-t border-line pt-10">
              <div>
                <p className="label text-mid">Prefer email?</p>
                <a href={`mailto:${s.email}`} className="mt-2 block text-xl font-semibold underline underline-offset-4 hover:text-accent">
                  {s.email}
                </a>
              </div>
              <div>
                <p className="label text-mid">Elsewhere</p>
                <ul className="mt-2 space-y-2">
                  <li>
                    <a href={s.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-paper/85 underline underline-offset-4 hover:text-accent">
                      LinkedIn ↗
                    </a>
                  </li>
                  {s.bookingUrl ? (
                    <li>
                      <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="text-paper/85 underline underline-offset-4 hover:text-accent">
                        Book a call ↗
                      </a>
                    </li>
                  ) : null}
                  {s.resumeUrl ? (
                    <li>
                      <a href={s.resumeUrl} className="text-paper/85 underline underline-offset-4 hover:text-accent">
                        Download résumé
                      </a>
                    </li>
                  ) : null}
                </ul>
              </div>
              <div>
                <p className="label text-mid">Status</p>
                <p className="mt-2 flex items-center gap-2 text-paper/85">
                  <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                  {s.availability}
                </p>
                <p className="mt-1 text-sm text-mid">{s.location}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="border border-line p-8 md:p-12">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
