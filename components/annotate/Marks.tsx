import type { ReactNode } from "react";
import { PenMark } from "./PenMark";

/**
 * Annotation primitives (pass-2 brief §4): somebody has been through this
 * policy with a highlighter and a blue pen before you got here.
 *
 * All server-safe, no hooks. Behaviour comes from CSS and one observer:
 * - Register: in Legalese every pen mark fades out over 250ms and the
 *   highlighter drains to grey (CSS keys off html[data-register], which
 *   RegisterProvider keeps in step with the register context).
 * - Drawing: anything with [data-draw] draws itself when <DrawObserver>
 *   sees it enter the viewport. Without JS, or with reduced motion
 *   (html lacks .motion), everything is shown finished.
 */

/* A marker stroke: slightly uneven edges, chisel-tip ends. 200 × 24 box, stretched to fit. */
export const HL_PATH =
  "M3.2 5.6C31 3.4 70 4.8 112 3.5S176 3.6 196.4 4.4L199.2 10.6 197.8 18.9C161 20.4 119 19.1 73 20.9S21 19.8 2.4 19.5L.8 12.2Z";

/** The marker stroke itself. Positioned over its text and multiplied, so ink stays black. */
export function HighlightMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 24" preserveAspectRatio="none" className={`hl-mark ${className}`}>
      <path d={HL_PATH} />
    </svg>
  );
}

/** Wraps inline text in a marker stroke that draws in when it scrolls into view. */
export function Highlight({ children, draw = true, className = "" }: { children: ReactNode; draw?: boolean; className?: string }) {
  return (
    <span className={`hl ${className}`} data-draw={draw ? "" : undefined}>
      <HighlightMark />
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Pen marks: hand-drawn SVG paths, drawn with stroke-dashoffset.       */
/* ------------------------------------------------------------------ */

function PenSvg({ viewBox, d, className = "", stretch = false }: { viewBox: string; d: string | string[]; className?: string; stretch?: boolean }) {
  const paths = Array.isArray(d) ? d : [d];
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio={stretch ? "none" : undefined}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pen-svg ${className}`}
    >
      {paths.map((p, i) => (
        <path key={i} d={p} pathLength={1} vectorEffect="non-scaling-stroke" className="ink-path" style={{ transitionDelay: `${0.12 + i * 0.28}s` }} />
      ))}
    </svg>
  );
}

/**
 * Circles inline content. Measured from its line boxes (see PenMark): a loop
 * when the phrase is on one line, an underline under each line when it wraps.
 */
export function Circle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <PenMark kind="circle" className={className}>
      {children}
    </PenMark>
  );
}

/** A wavering pen underline, one per line if the phrase wraps. */
export function Underline({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <PenMark kind="underline" className={className}>
      {children}
    </PenMark>
  );
}

const TICK_PATH = "M3 15.5C6 17.6 9 20.6 11.4 23.6 15.4 15.2 21.6 7.4 30.4 1.8";

/** A pen tick. `drawn` false leaves it to the caller's CSS (e.g. the § 2 rows). */
export function Tick({ className = "", observe = true }: { className?: string; observe?: boolean }) {
  return (
    <span className={`pen-tick-mark annot ${className}`} data-draw={observe ? "" : undefined}>
      <PenSvg viewBox="0 0 34 26" d={TICK_PATH} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Arrows, for margin notes                                             */
/* ------------------------------------------------------------------ */

/** Direction the arrow travels, from the note to what it points at. */
export type ArrowDir = "left" | "right" | "down-left" | "down-right" | "up-left" | "up-right" | "down";

const ARROWS: Record<ArrowDir, { box: string; shaft: string; head: string }> = {
  left: { box: "0 0 90 40", shaft: "M86 14C66 6 40 8 8 24", head: "M20 15 7 24.6 21 29.4" },
  right: { box: "0 0 90 40", shaft: "M4 14C24 6 50 8 82 24", head: "M70 15 83 24.6 69 29.4" },
  "down-left": { box: "0 0 70 70", shaft: "M62 4C60 32 42 52 9 62", head: "M14 50 7 63 22 66" },
  "down-right": { box: "0 0 70 70", shaft: "M8 4C10 32 28 52 61 62", head: "M56 50 63 63 48 66" },
  "up-left": { box: "0 0 70 70", shaft: "M62 66C58 38 40 18 9 8", head: "M22 4 7 8.4 15 21" },
  "up-right": { box: "0 0 70 70", shaft: "M8 66C12 38 30 18 61 8", head: "M48 4 63 8.4 55 21" },
  down: { box: "0 0 40 80", shaft: "M18 3C25 25 14 48 21 74", head: "M11 63 21 75 29 62" },
};

export function PenArrow({ dir, className = "" }: { dir: ArrowDir; className?: string }) {
  const a = ARROWS[dir];
  return <PenSvg viewBox={a.box} d={[a.shaft, a.head]} className={`pen-arrow ${className}`} />;
}

/**
 * A handwritten note in the margin, in pen. Plain English only.
 *
 * On phones it sits inline under its paragraph. From `lg` up the caller
 * places it in the margin with `className` (it is position: relative by
 * default; pass absolute positioning classes for a true margin note).
 */
export function MarginNote({
  children,
  side = "right",
  arrow,
  className = "",
}: {
  children: string;
  side?: "left" | "right";
  arrow?: ArrowDir;
  className?: string;
}) {
  // The arrow sits on the side it points to, so it leaves the note toward its anchor.
  const arrowEl = arrow ? <PenArrow dir={arrow} className={`note-arrow note-arrow-${arrow}`} /> : null;
  const arrowFirst = arrow === "left" || arrow === "down-left" || arrow === "up-left";
  return (
    <span className={`margin-note annot note-${side} ${className}`} data-draw="" role="note">
      {arrowFirst ? arrowEl : null}
      <span className="note-text">{children}</span>
      {arrowFirst ? null : arrowEl}
    </span>
  );
}

/**
 * A block of content with a margin note beside it from `lg` up, and under it
 * on phones (where arrows are dropped: there is no margin to point across).
 */
export function WithNote({
  children,
  note,
  arrow,
  className = "",
  noteClassName = "",
}: {
  children: ReactNode;
  note: string;
  arrow?: ArrowDir;
  className?: string;
  noteClassName?: string;
}) {
  return (
    <div className={`lg:flex lg:items-start lg:gap-6 ${className}`}>
      <div className="min-w-0">{children}</div>
      <MarginNote arrow={arrow} className={`mt-4 lg:mt-3 lg:w-56 lg:shrink-0 ${noteClassName}`}>
        {note}
      </MarginNote>
    </div>
  );
}
