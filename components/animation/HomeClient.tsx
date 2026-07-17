"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Homepage choreography layer. Enhances the static composition with:
 *  - a ≤1.2s loader whose calibration rule becomes the hero baseline
 *  - restrained Lenis smooth scrolling
 *  - GSAP ScrollTrigger scenes (hero J→G, practice, work, results, tools)
 *
 * Everything is skipped under prefers-reduced-motion, and all animations are
 * created inside a gsap.context() that is reverted on unmount.
 */
export default function HomeClient({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loader = document.getElementById("loader");

    // Reduced motion: remove loader immediately, no animation at all.
    if (reduced) {
      loader?.remove();
      return;
    }

    let raf = 0;
    let killed = false;
    let cleanupCtx: (() => void) | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (killed) return;
      gsap.registerPlugin(ScrollTrigger);

      // Wait for fonts so display measurements are correct.
      try {
        await document.fonts.ready;
      } catch {
        /* no-op */
      }

      // NOTE: Native scrolling is kept. Lenis smooth-scroll was intentionally
      // omitted — it hijacked the wheel, prevented normal page scrolling, and
      // violated the "no scroll-jacking" requirement. ScrollTrigger's scrubbed,
      // transform-based scenes deliver the cinematic pacing without the trap.

      const ctx = gsap.context(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) return;

        // ---- 00 LOADER → hero baseline ----
        const bar = document.getElementById("loader-bar");
        const pct = document.getElementById("loader-pct");
        const baseline = document.getElementById("hero-baseline");
        const loaderTl = gsap.timeline({
          onComplete: () => loader?.remove(),
        });
        const progress = { v: 0 };
        loaderTl
          .to(progress, {
            v: 100,
            duration: 1.0,
            ease: "power2.inOut",
            onUpdate: () => {
              const val = Math.round(progress.v);
              if (bar) bar.style.width = `${val}%`;
              if (pct) pct.textContent = `${val}%`;
            },
          })
          // calibration rule becomes the hero baseline (morph, no fade)
          .to(loader, { yPercent: -100, duration: 0.5, ease: "power3.inOut" }, ">-0.05")
          .from(baseline, { scaleX: 0, transformOrigin: "left center", duration: 0.6, ease: "power3.out" }, "<")
          .from(
            ".hero-word",
            { yPercent: 110, duration: 0.9, stagger: 0.08, ease: "power4.out" },
            "<0.1"
          )
          .from("#hero-meta li, #hero-tag, #hero-sub, #hero-cta", {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.05,
            ease: "power3.out",
          }, "<0.2");

        // ---- 01 HERO scroll: names exit, retain J & G, image appears through letters ----
        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "+=120%",
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
          },
        });
        heroTl
          .to(".hero-word", { xPercent: (i) => (i === 0 ? -30 : 30), ease: "none" }, 0)
          .to("#hero-meta", { opacity: 0, y: -20, ease: "none" }, 0)
          .to("#hero-sub, #hero-cta", { opacity: 0, y: 30, ease: "none" }, 0)
          .to("#hero-tag", { letterSpacing: "0.2em", opacity: 0.0, ease: "none" }, 0);

        // ---- 02 PRACTICE: verbs assemble from clipped type ----
        gsap.utils.toArray<HTMLElement>(".practice-row").forEach((row) => {
          gsap.from(row.querySelector(".practice-verb"), {
            clipPath: "inset(0 100% 0 0)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 85%" },
          });
          gsap.from(row, {
            opacity: 0,
            y: 30,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 88%" },
          });
        });

        // ---- 03 WORK: image-led entrances through letter masks ----
        gsap.utils.toArray<HTMLElement>(".work-item").forEach((item) => {
          const img = item.querySelector("img");
          const num = item.querySelector("span[aria-hidden]");
          const tl = gsap.timeline({
            scrollTrigger: { trigger: item, start: "top 80%" },
          });
          tl.from(item, { opacity: 0, y: 60, duration: 0.8, ease: "power3.out" })
            .from(img, { clipPath: "inset(0 0 100% 0)", scale: 1.15, duration: 1.1, ease: "power4.out" }, "<")
            .from(num, { yPercent: 60, opacity: 0, duration: 0.8, ease: "power3.out" }, "<0.2");
        });

        // ---- 04 RESULTS: numbers grow from cropped geometry ----
        gsap.utils.toArray<HTMLElement>(".result-item").forEach((el) => {
          const big = el.querySelector(".display-hero");
          gsap.from(big, {
            clipPath: "inset(100% 0 0 0)",
            y: 40,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

        // ---- 05 CAPABILITIES rows ----
        gsap.utils.toArray<HTMLElement>(".cap-row").forEach((row, i) => {
          gsap.from(row, {
            opacity: 0,
            x: -40,
            duration: 0.7,
            delay: i * 0.05,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 90%" },
          });
        });

        // ---- 06 TOOLS: rows highlight as they cross a reference line ----
        gsap.utils.toArray<HTMLElement>(".tool-row").forEach((row) => {
          gsap.from(row, {
            opacity: 0.15,
            duration: 0.5,
            scrollTrigger: { trigger: row, start: "top 92%" },
          });
        });

        // ---- 09 CONTACT: the G closes to resolve the system ----
        const gMark = document.querySelector("#contact-scene .jg-stroke");
        if (gMark) {
          gsap.fromTo(
            gMark,
            { rotate: -18, scale: 0.9, opacity: 0.4 },
            {
              rotate: 0,
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: "#contact-scene", start: "top bottom", end: "bottom bottom", scrub: 0.8 },
            }
          );
        }

        ScrollTrigger.refresh();
      }, rootRef);

      cleanupCtx = () => ctx.revert();
    })();

    return () => {
      killed = true;
      cancelAnimationFrame(raf);
      cleanupCtx?.();
    };
  }, [reduced]);

  return <div ref={rootRef}>{children}</div>;
}
