"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in step.
 * Not initialised for reduced motion (brief §8). Loaded lazily after hydration.
 */
export function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced !== false) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([import("lenis"), import("@/lib/gsap")]);
      if (cancelled) return;

      const lenis = new Lenis({
        lerp: 0.12,
        // In-page anchors (SIGN HERE tabs, GET A QUOTE) scroll smoothly. Lenis
        // already honours html's scroll-padding-top, which clears the sticky
        // header, so no extra offset here (it would be counted twice).
        anchors: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [reduced]);

  return null;
}
