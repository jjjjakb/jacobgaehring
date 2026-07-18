"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Minimal entrance layer. The redesign intentionally removes all scroll-driven
 * choreography (pinned scenes, scrubbed transforms, wheel effects). The only
 * motion is a brief, subtle loader that fades out on load — everything else is
 * static, calm, and readable. No GSAP, no ScrollTrigger, no Lenis.
 */
export default function HomeClient({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const loader = document.getElementById("loader");
    if (!loader) return;

    if (reduced) {
      loader.remove();
      return;
    }

    // Quick, quiet fade — under 700ms, no scroll hijacking.
    const t = setTimeout(() => {
      loader.style.transition = "opacity 0.4s ease";
      loader.style.opacity = "0";
      const done = setTimeout(() => loader.remove(), 420);
      return () => clearTimeout(done);
    }, 420);

    return () => clearTimeout(t);
  }, [reduced]);

  return <>{children}</>;
}
