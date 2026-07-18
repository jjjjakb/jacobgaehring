"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getSettings, getServices, getSubServicesFor } from "@/lib/content";

/**
 * Fixed navigation with a mega-menu for Services. The Services item opens a
 * full-width panel listing the four clusters and their sub-services, triggered
 * by hover, focus, and click — fully keyboard accessible. Mobile uses a
 * full-screen menu with an expandable Services group and focus management.
 */
export default function SiteNav() {
  const settings = getSettings();
  const services = getServices();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const megaTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  // Mobile menu: lock scroll, focus first item, Escape to close
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const first = menuRef.current?.querySelector<HTMLElement>("a, button");
      first?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggleRef.current?.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onKey);
      };
    }
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  const openMega = () => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    megaTimeout.current = setTimeout(() => setMegaOpen(false), 120);
  };

  const otherNav = settings.nav.filter((i) => i.href !== "/services");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || megaOpen ? "border-line bg-bg/95 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-site flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Link href="/" aria-label="Jacob Gaehring — home" className="font-display text-lg font-semibold tracking-tight">
          Jacob Gaehring<span className="text-accent">.</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {/* Services with mega-menu */}
            <li className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((v) => !v)}
                onFocus={openMega}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setMegaOpen(false);
                  if (e.key === "ArrowDown") {
                    setMegaOpen(true);
                    document.getElementById("mega-first-link")?.focus();
                  }
                }}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  isActive("/services") ? "text-ink" : "text-mut hover:text-ink"
                }`}
              >
                Services
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden className={`transition-transform ${megaOpen ? "rotate-180" : ""}`}>
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </li>
            {otherNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`text-sm font-medium transition-colors ${
                    isActive(item.href) ? "text-ink" : "text-mut hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="btn btn-solid !py-2 !px-4 !text-[0.8125rem]">
                Start a project
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col justify-center gap-1.5 p-2 md:hidden"
        >
          <span className={`block h-0.5 w-6 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* ===== Desktop mega-menu panel ===== */}
      <div
        onMouseEnter={openMega}
        onMouseLeave={closeMega}
        className={`absolute inset-x-0 top-full hidden border-b border-line bg-bg shadow-[0_24px_40px_-24px_rgba(0,0,0,0.18)] transition-all duration-200 md:block ${
          megaOpen ? "pointer-events-auto visible opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      >
        <div className="container-site grid grid-cols-1 gap-10 py-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="label text-mut">Services</p>
            <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-ink2">
              Four connected disciplines, each with dedicated specialized services.
            </p>
            <Link href="/services" className="label mt-5 inline-block text-accent hover:text-ink">
              All services →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4 lg:col-span-9">
            {services.map((s, idx) => {
              const subs = getSubServicesFor(s.slug);
              return (
                <div key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    id={idx === 0 ? "mega-first-link" : undefined}
                    className="font-display text-base font-semibold text-ink hover:text-accent"
                  >
                    {s.title}
                  </Link>
                  <ul className="mt-3 space-y-2">
                    {subs.map((sub) => (
                      <li key={sub.slug}>
                        <Link href={`/services/${sub.slug}`} className="block text-sm leading-snug text-ink2 transition-colors hover:text-accent">
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ===== Mobile full-screen menu ===== */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 top-[var(--nav-h)] overflow-y-auto bg-bg transition-opacity duration-200 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="container-site pb-16 pt-6">
          <ul className="space-y-1">
            {/* Expandable Services group */}
            <li className="border-b border-line">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((v) => !v)}
                className={`flex w-full items-center justify-between py-4 text-left font-display text-2xl font-semibold ${
                  isActive("/services") ? "text-accent" : "text-ink"
                }`}
              >
                Services
                <svg width="14" height="8" viewBox="0 0 10 6" fill="none" aria-hidden className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}>
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className={`overflow-hidden transition-all ${mobileServicesOpen ? "max-h-[80rem] pb-4" : "max-h-0"}`}>
                {services.map((s) => {
                  const subs = getSubServicesFor(s.slug);
                  return (
                    <div key={s.slug} className="py-2">
                      <Link href={`/services/${s.slug}`} className="font-display text-lg font-semibold text-ink">
                        {s.title}
                      </Link>
                      <ul className="mt-2 space-y-1.5 border-l border-line pl-4">
                        {subs.map((sub) => (
                          <li key={sub.slug}>
                            <Link href={`/services/${sub.slug}`} className="block text-[0.95rem] text-ink2">
                              {sub.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </li>
            {otherNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`font-display block border-b border-line py-4 text-2xl font-semibold ${
                    isActive(item.href) ? "text-accent" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-6">
              <Link href="/contact" className="btn btn-solid">
                Start a project
              </Link>
            </li>
          </ul>
          <div className="mt-10">
            <p className="label text-mut">{settings.availability}</p>
            <a href={`mailto:${settings.email}`} className="mt-2 block text-base text-ink underline underline-offset-4">
              {settings.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
