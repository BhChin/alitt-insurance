"use client";

import { useEffect } from "react";

/**
 * Draws pen marks and highlighter strokes as they scroll into view: sets
 * [data-drawn] on every [data-draw] element once it is well inside the
 * viewport. CSS does the drawing, and only while html has .motion (set
 * before first paint by the inline script in the root layout), so without
 * JS or with reduced motion the marks are simply there, finished.
 *
 * Also watches for marks added later (e.g. a note that renders on tick).
 */
export function DrawObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).setAttribute("data-drawn", "");
          io.unobserve(e.target);
        }
      },
      // Draw once the mark is past the bottom fifth of the screen.
      { rootMargin: "0px 0px -20% 0px", threshold: 0 },
    );

    const watch = (root: ParentNode) =>
      root.querySelectorAll<HTMLElement>("[data-draw]:not([data-drawn])").forEach((el) => io.observe(el));
    watch(document);

    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof HTMLElement && watch(n.parentElement ?? n));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
