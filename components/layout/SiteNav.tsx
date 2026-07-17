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
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-carbon/85 backdrop-blur-sm" : "bg-transparent"
      } border-b border-line/60`}
    >
      <div className="container-site flex h-[var(--nav-h)] items-center justify-between gap-6">
        {/* JG mark = home */}
        <Link
          href="/"
          aria-label="Jacob Gaehring — home"
          className="font-display text-2xl font-extrabold leading-none tracking-tight"
        >
          JG<span className="text-accent">.</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {settings.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`label relative pb-1 transition-colors ${
                    isActive(item.href) ? "text-paper" : "text-mid hover:text-paper"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ${
                      isActive(item.href) ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="btn btn-solid !py-2.5 !px-4">
                Start a project ↗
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
          className="md:hidden flex flex-col justify-center gap-1.5 p-2"
        >
          <span className={`block h-0.5 w-6 bg-paper transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-paper transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-paper transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`md:hidden fixed inset-0 top-[var(--nav-h)] bg-carbon transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav aria-label="Mobile" className="container-site pt-10">
          <ul className="space-y-2">
            {settings.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`display-1 block py-3 text-5xl ${isActive(item.href) ? "text-accent" : "text-paper"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-6">
              <Link href="/contact" className="btn btn-solid">
                Start a project ↗
              </Link>
            </li>
          </ul>
          <div className="mt-12 border-t border-line pt-6">
            <p className="label text-mid">{settings.availability}</p>
            <a href={`mailto:${settings.email}`} className="mt-2 block text-lg underline underline-offset-4">
              {settings.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
