import type { Ground } from "@/content/site";

/**
 * Horizontal page shell. The right padding is a gutter reserved for the SIGN HERE
 * tabs at every width: one folded tab below 1100px, the full set from 1100px up.
 */
export const shell = "mx-auto w-full max-w-page pl-5 pr-12 sm:pl-8 sm:pr-14 lg:pl-12 tabs:pr-44";

/** Right offset matching the shell's gutter, for absolutely placed furniture. */
export const gutterRight = "right-12 sm:right-14 tabs:right-44";

/**
 * Digit strings a visitor might copy (licence numbers, phones, fax): Plex Sans
 * with tabular figures, never the mono face, whose slashed zero reads as an 8
 * (pass-4 brief §4).
 */
export const digits = "font-sans tabular-nums tracking-[0.02em]";

/** Clause layout: mono clause number in a left gutter on desktop. */
export const clauseGrid = "lg:grid lg:grid-cols-[7.5rem_minmax(0,1fr)] lg:gap-x-10";

/** Literal class names so Tailwind can see them. */
export const groundBg: Record<Ground | "ink", string> = {
  original: "bg-paper-original text-ink",
  canary: "bg-paper-canary text-ink",
  pink: "bg-paper-pink text-ink",
  ink: "bg-ink text-paper-original",
};

/** Secondary text: ink-soft on white only; on canary and pink it must stay ink (brief §4). */
export const secondaryText: Record<Ground, string> = {
  original: "text-ink-soft",
  canary: "text-ink",
  pink: "text-ink",
};
