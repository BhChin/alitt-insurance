"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { sections } from "@/content/site";

const tabs = sections.filter((s) => s.n > 0);

/* Arrow-shaped tab pointing left, like a SIGN HERE flag stuck to the page edge. */
const arrow = { clipPath: "polygon(0 50%, 14px 0, 100% 0, 100% 100%, 14px 100%)" };

/**
 * SIGN HERE tabs: a <nav> of anchor links (pass-2 brief §3.4).
 *
 * - Hidden for the whole hero; they slide in from the right, 60ms apart,
 *   when the zoom lands (html[data-hero-landed], set by ZoomHero). Without
 *   JS or with reduced motion they are simply there.
 * - From 1100px up: the full set on the right edge, inside the gutter the
 *   page shell reserves for them (lib/layout.ts), so they never cover text.
 * - Below 1100px: one narrow upright tab in that gutter, opening a sheet.
 *   A <details>, so it opens without JS; with JS it closes on a choice or Esc.
 */
export function SignHereTabs() {
  const sheetRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const d = sheetRef.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && d.open) {
        d.open = false;
        d.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const close = () => {
    if (sheetRef.current) sheetRef.current.open = false;
  };

  return (
    <>
      <nav aria-label="Clauses" className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 tabs:block">
        <ul className="flex flex-col items-end gap-1.5">
          {tabs.map((s, i) => (
            <li key={s.id} className="sign-tab" style={{ "--i": i } as CSSProperties}>
              {/* Ink outer shape + highlighter inner shape = a 1px ink edge that clip-path can't clip,
                  so the tabs still read when they float over canary. */}
              <a
                href={`#${s.id}`}
                style={arrow}
                className="block translate-x-3 bg-ink py-px pl-px text-ink no-underline transition-transform duration-150 hover:translate-x-0 focus-visible:translate-x-0"
              >
                <span style={arrow} className="furniture block bg-highlighter py-2 pl-6 pr-6">
                  §{s.n} {s.tab}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <details ref={sheetRef} className="group tabs:hidden">
        <summary
          className="sign-tab furniture fixed right-0 top-1/2 z-40 flex -translate-y-1/2 cursor-pointer list-none items-center border border-r-0 border-ink bg-highlighter px-2 py-4 text-ink [writing-mode:vertical-rl] [&::-webkit-details-marker]:hidden"
          style={{ "--i": 0 } as CSSProperties}
        >
          <span className="rotate-180">Sign here ▸ Clauses</span>
        </summary>
        <div className="fixed inset-0 z-[45] bg-ink/30" aria-hidden="true" onClick={close} />
        <nav
          aria-label="Clauses"
          className="fixed bottom-0 right-0 top-[calc(3.5rem+var(--strip))] z-50 flex w-[min(20rem,calc(100vw-3rem))] flex-col border-l border-ink bg-paper-original"
        >
          <p className="furniture flex items-center justify-between border-b border-ink px-4 py-3">
            Sign here
            <button type="button" onClick={close} className="furniture border border-ink px-2 py-1 text-ink">
              Close
            </button>
          </p>
          <ul>
            {tabs.map((s) => (
              <li key={s.id} className="border-b border-ink">
                <a href={`#${s.id}`} onClick={close} className="furniture flex gap-3 px-4 py-3.5 text-ink no-underline">
                  <span className="w-8">§{s.n}</span>
                  {s.tab}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </details>
    </>
  );
}
