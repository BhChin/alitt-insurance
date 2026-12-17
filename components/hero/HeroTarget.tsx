"use client";

import { copy } from "@/content/site";
import { useRegister } from "@/components/copy/RegisterProvider";
import { HighlightMark } from "@/components/annotate/Marks";

/**
 * The sentence the zoom resolves into the headline, inside the fine print,
 * already marked with the highlighter. Follows the register so the zoom
 * always lands on the headline being shown. Never wraps, so its box is one
 * line in every layer and the layers can be registered on it.
 */
export function HeroTarget() {
  const { register } = useRegister();
  return (
    <span data-zoom-target className="hl hero-target">
      <HighlightMark />
      {copy.hero.headline[register]}
    </span>
  );
}
