import Link from "next/link";
import { getSettings, getServices } from "@/lib/content";

export default function SiteFooter() {
  const settings = getSettings();
  const services = getServices();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-site py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div>
            <p className="font-display text-lg font-semibold">
              Jacob Gaehring<span className="text-accent">.</span>
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-ink2">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden />
              {settings.availability}
            </p>
            <p className="mt-1 text-sm text-mut">{settings.location}</p>
          </div>
          <div>
            <p className="label text-mut">Explore</p>
            <ul className="mt-4 space-y-2">
              {settings.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-sm text-ink2 transition-colors hover:text-ink">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-sm text-ink2 transition-colors hover:text-ink">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="label text-mut">Services</p>
            <ul className="mt-4 space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm text-ink2 transition-colors hover:text-ink">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label text-mut">Connect</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={`mailto:${settings.email}`} className="text-sm text-ink2 transition-colors hover:text-ink">
                  Email
                </a>
              </li>
              <li>
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink2 transition-colors hover:text-ink"
                >
                  LinkedIn
                </a>
              </li>
              {settings.bookingUrl ? (
                <li>
                  <a
                    href={settings.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink2 transition-colors hover:text-ink"
                  >
                    Book a call
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 md:flex-row md:items-center">
          <p className="text-xs text-mut">
            © {year} {settings.name}. {settings.footerNote}
          </p>
          <p className="label text-mut">Strategy into systems.</p>
        </div>
      </div>
    </footer>
  );
}
