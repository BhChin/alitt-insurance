"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { copy } from "@/content/site";
import { Copy } from "@/components/copy/Copy";

/**
 * § 3 items as redaction bars that lift (pass-2 brief §5): on scroll, on
 * hover, on keyboard focus, and on tap. Once lifted, a line stays lifted.
 *
 * The bar is a background on the text itself (box-decoration-break: clone,
 * so every line gets its own bar), shrinking to the right as it lifts. The
 * words are always in the DOM and always read by screen readers. Without JS
 * or with reduced motion (no html.motion) the bars start lifted, with a thin
 * outline where they were.
 *
 * When the last bar lifts, § 3 gets [data-all-lifted] and the NOTHING
 * REDACTED stamp lands (CSS: .stamp-land, pass-3 brief B4).
 */
function Item({ i, value, lifted, onLift }: { i: number; value: (typeof copy.exclusions.items)[number]; lifted: boolean; onLift: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || lifted) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) onLift(i);
      },
      // Lifts once the line is past the lower third of the screen, so you see it happen.
      { rootMargin: "0px 0px -35% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lifted, i, onLift]);

  const lift = () => onLift(i);

  return (
    <li
      ref={ref}
      data-lifted={lifted ? "" : undefined}
      tabIndex={lifted ? -1 : 0}
      onPointerEnter={lift}
      onFocus={lift}
      onClick={lift}
      className="excl grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-4 border-b border-ink py-6 outline-offset-4 first:border-t md:grid-cols-[4.5rem_minmax(0,1fr)]"
    >
      <span className="furniture pt-[0.55em]">3.{i + 1}</span>
      <span className="big-print text-[clamp(1.35rem,2.3vw,1.9rem)] leading-snug">
        <Copy value={value} className="redact" />
      </span>
    </li>
  );
}

export function ExclusionList() {
  const items = copy.exclusions.items;
  const [lifted, setLifted] = useState<readonly boolean[]>(() => items.map(() => false));
  const onLift = useCallback((i: number) => setLifted((prev) => (prev[i] ? prev : prev.map((v, k) => v || k === i))), []);
  const all = lifted.every(Boolean);

  useEffect(() => {
    document.getElementById("exclusions")?.toggleAttribute("data-all-lifted", all);
  }, [all]);

  return (
    <ol className="mt-12 md:mt-16" aria-describedby="exclusions-bars">
      {items.map((item, i) => (
        <Item key={i} i={i} value={item} lifted={lifted[i]} onLift={onLift} />
      ))}
    </ol>
  );
}
