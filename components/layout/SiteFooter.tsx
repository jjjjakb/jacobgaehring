import Link from "next/link";
import { getSettings, getServices } from "@/lib/content";

export default function SiteFooter() {
  const settings = getSettings();
  const services = getServices();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-carbon">
      <div className="container-site py-16">
        {/* Large JG sign-off */}
        <div className="flex items-end justify-between gap-8">
          <p className="display-1 text-[18vw] leading-none text-graphite md:text-[10vw]" aria-hidden>
            JG<span className="text-accent">.</span>
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-10 border-t border-line pt-12 md:grid-cols-4">
          <div>
            <p className="label text-mid">Explore</p>
            <ul className="mt-4 space-y-2">
              {settings.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-sm text-paper/80 hover:text-paper">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-sm text-paper/80 hover:text-paper">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="label text-mid">Services</p>
            <ul className="mt-4 space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm text-paper/80 hover:text-paper">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label text-mid">Connect</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={`mailto:${settings.email}`} className="text-sm text-paper/80 hover:text-paper">
                  Email
                </a>
              </li>
              <li>
                <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-paper/80 hover:text-paper">
                  LinkedIn ↗
                </a>
              </li>
              {settings.bookingUrl ? (
                <li>
                  <a href={settings.bookingUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-paper/80 hover:text-paper">
                    Book a call ↗
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
          <div>
            <p className="label text-mid">Status</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-paper/80">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden />
              {settings.availability}
            </p>
            <p className="mt-2 text-sm text-mid">{settings.location}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 md:flex-row md:items-center">
          <p className="text-xs text-mid">
            © {year} {settings.name}. {settings.footerNote}
          </p>
          <p className="label text-mid">Strategy into systems.</p>
        </div>
      </div>
    </footer>
  );
}
