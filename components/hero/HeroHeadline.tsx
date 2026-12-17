"use client";

import { copy } from "@/content/site";
import { useRegister } from "@/components/copy/RegisterProvider";
import { HighlightMark } from "@/components/annotate/Marks";

/**
 * The real <h1> (zoom Layer 2). "big print" carries the highlighter stroke
 * the yellow flood recedes into. The phrase appears verbatim in both registers.
 */
export function HeroHeadline({ id, className = "" }: { id?: string; className?: string }) {
  const { register } = useRegister();
  const text = copy.hero.headline[register];
  const k = copy.hero.knockout;
  const at = text.indexOf(k);

  return (
    <h1 id={id} className={className} data-copy="hero.headline">
      {at < 0 ? (
        text
      ) : (
        <>
          {text.slice(0, at)}
          <span className="hl hero-landing">
            <HighlightMark />
            {k}
          </span>
          {text.slice(at + k.length)}
        </>
      )}
    </h1>
  );
}
