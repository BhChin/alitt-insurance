"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Triplicate sheets that peel (pass-2 brief §5).
 *
 * The brief's first idea, each lower sheet `position: sticky; top: 0`, can't
 * work for sheets several screens tall: a sticky element that tall can never
 * scroll its own content, and a bottom-stuck sheet reports a shifted position,
 * which breaks the SIGN HERE anchor links. So instead each lower sheet gets a
 * scroll-linked translate, only while the sheet above is leaving: from the
 * moment its top reaches the bottom of the screen until it reaches the anchor
 * landing line just under the header,
 * it moves up exactly as fast as the page scrolls down, so it stays still
 * beneath the tearing sheet. Outside that window its transform is zero, so
 * anchors and measurements are true. Transform only: no layout shift.
 *
 * Reduced motion: nothing runs; the torn edges remain.
 */
export function PeelSheets() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced !== false) return;
    let cancelled = false;
    let kill = () => {};

    (async () => {
      const { ScrollTrigger } = await import("@/lib/gsap");
      if (cancelled) return;
      // The peel ends where an anchor lands (html's scroll-padding-top), so a
      // SIGN HERE tab always lands on an untransformed sheet.
      const landing = () =>
        Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) ||
        (document.querySelector("header")?.offsetHeight ?? 56);
      const sheets = Array.from(document.querySelectorAll<HTMLElement>("[data-peel]"));
      const triggers = sheets.map((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: () => `top ${landing()}px`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const travel = window.innerHeight - landing();
            el.style.transform = p > 0 && p < 1 ? `translate3d(0, ${(-travel * (1 - p)).toFixed(1)}px, 0)` : "";
          },
          onToggle: (self) => {
            if (!self.isActive) el.style.transform = "";
          },
        }),
      );
      // The tear lifts (pass-3 brief B4): as a torn edge crosses the middle of
      // the screen, the sheet it belongs to rises 8px, its contact shadow
      // deepens, and it settles again. A bump over a 30%-of-screen window,
      // scrubbed by scroll. It uses the `translate` property, which composes
      // with the peel's `transform` instead of fighting it.
      const LIFT = 8;
      const edges = Array.from(document.querySelectorAll<HTMLElement>(".paper-sheet > .torn"));
      const lifts = edges.map((edge) => {
        const sheet = edge.parentElement as HTMLElement;
        return ScrollTrigger.create({
          trigger: edge,
          start: "top 65%",
          end: "top 35%",
          onUpdate: (self) => {
            const b = Math.sin(Math.PI * self.progress);
            sheet.style.translate = b > 0.001 ? `0 ${(-LIFT * b).toFixed(2)}px` : "";
            sheet.style.setProperty("--lift", b.toFixed(3));
          },
          onToggle: (self) => {
            if (!self.isActive) {
              sheet.style.translate = "";
              sheet.style.removeProperty("--lift");
            }
          },
        });
      });

      kill = () => {
        triggers.forEach((t) => t.kill());
        lifts.forEach((t) => t.kill());
        sheets.forEach((el) => (el.style.transform = ""));
        edges.forEach((e) => {
          const s = e.parentElement as HTMLElement;
          s.style.translate = "";
          s.style.removeProperty("--lift");
        });
      };
    })();

    return () => {
      cancelled = true;
      kill();
    };
  }, [reduced]);

  return null;
}
