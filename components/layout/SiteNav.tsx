"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getSettings } from "@/lib/content";

/**
 * Minimal fixed navigation. JG mark = home. Current-section indicator via the
 * accent rule under the active link. Mobile uses a full-screen menu with
 * focus management and Escape-to-close.
 */
export default function SiteNav() {
  const settings = getSettings();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change + manage focus
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? "border-line bg-bg/90 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-site flex h-[var(--nav-h)] items-center justify-between gap-6">
        {/* Wordmark = home */}
        <Link
          href="/"
          aria-label="Jacob Gaehring — home"
          className="font-display text-lg font-semibold tracking-tight"
        >
          Jacob Gaehring<span className="text-accent">.</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {settings.nav.map((item) => (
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

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 top-[var(--nav-h)] bg-bg transition-opacity duration-200 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="container-site pt-8">
          <ul className="space-y-1">
            {settings.nav.map((item) => (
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
