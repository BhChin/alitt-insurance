import type { ReactNode } from "react";
import type { Ground } from "@/content/site";
import { groundBg } from "@/lib/layout";

const fill: Record<Ground, string> = {
  original: "#FFFFFF",
  canary: "#FFF2A8",
  pink: "#F7C6CF",
};

/**
 * One sheet of the carbonless triplicate (pass-2 brief §5): white, canary,
 * pink. Each sheet sits above the next (higher z-index), and ends in a torn,
 * perforated edge whose label names the sheet being torn away.
 *
 * With motion, <PeelSheets> holds each lower sheet still beneath the one
 * above while the upper sheet scrolls up and off it ([data-peel]).
 */
export function PaperSheet({
  ground,
  label,
  z,
  peel = false,
  children,
}: {
  ground: Ground;
  label: string;
  z: number;
  peel?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`paper-sheet relative ${groundBg[ground]}`} style={{ zIndex: z }} data-peel={peel ? "" : undefined}>
      {children}
      <TornEdge ground={ground} label={label} />
    </div>
  );
}

/**
 * The bottom of a sheet: a row of punched holes, the label, and a scalloped
 * tear (a CSS mask) hanging over the sheet beneath, with a soft contact shadow.
 */
function TornEdge({ ground, label }: { ground: Ground; label: string }) {
  return (
    <div aria-hidden="true" className="torn relative h-11" style={{ ["--paper" as string]: fill[ground] }}>
      <div className="torn-holes absolute inset-x-0 bottom-3" />
      <span className="furniture absolute bottom-5 right-12 sm:right-14 tabs:right-44">{label}</span>
      {/* The shadow sits on a wrapper: a mask would clip a filter on the same element. */}
      <div className="torn-shadow absolute inset-x-0 top-full h-3">
        <div className="torn-scallops h-full" />
      </div>
    </div>
  );
}
