import { Fragment } from "react";
import { facts, formCode } from "@/content/site";
import { fineClauses, sheetFields, targetNotice } from "@/content/fineprint";
import images from "@/content/images.json";
import { HeroTarget } from "./HeroTarget";

/**
 * Zoom Layer 0: the declarations sheet.
 *
 * Laid out at a readable 12px and shrunk with transform: scale(var(--s))
 * (CSS: .sheet in globals.css), never set in 3–5px type, which some
 * browsers would refuse. CSS multi-column at 44ch, justified, with a fixed
 * height so the text fills column after column and bleeds off the bottom
 * (and on wide screens, off the right). Text from content/fineprint.ts:
 * no placeholders, no repetition.
 *
 * The target notice is placed at a different point in the text per
 * breakpoint (only one copy is ever displayed) so that the headline
 * sentence lands roughly 40% across and 45% down at each screen size.
 */

type Para = { heading?: string; text: string };

export const sheetParagraphs: Para[] = fineClauses.flatMap((c) =>
  c.paragraphs.map((text, i) => (i === 0 ? { heading: c.heading, text } : { text })),
);

/**
 * Where the notice goes, as an index into sheetParagraphs, per breakpoint.
 * Tuned by measurement: moving the notice through every position in the
 * browser and keeping the one nearest 40% across, 45% down for the widths
 * in each range (scripts/shots.mjs prints where it lands at p = 0).
 */
export const TARGET_SLOTS = { phone: 4, tablet: 34, desktop: 16, large: 33, wide: 33 } as const;
type Slot = keyof typeof TARGET_SLOTS;

function TargetNotice({ slots }: { slots: Slot[] }) {
  return (
    <p className={`sheet-notice ${slots.map((s) => `slot-${s}`).join(" ")}`}>
      <span className="sheet-runin">{targetNotice.heading} </span>
      {targetNotice.before} <HeroTarget /> {targetNotice.after}
    </p>
  );
}

export function FineSheet() {
  const bySlot = new Map<number, Slot[]>();
  (Object.keys(TARGET_SLOTS) as Slot[]).forEach((s) => {
    const i = TARGET_SLOTS[s];
    bySlot.set(i, [...(bySlot.get(i) ?? []), s]);
  });

  return (
    <div aria-hidden="true" className="sheet">
      <div className="sheet-head">
        <div className="flex items-center gap-6">
          {/* The agency's logo, as printed on the real form (pass-5 brief §2). The sheet is aria-hidden; a plain img keeps it out of next/image's lazy loading. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images.logo.src} width={images.logo.width} height={images.logo.height} alt="" className="sheet-logo" />
          <div className="min-w-0 flex-1">
            <p className="sheet-kicker">{facts.agencyName} · Policy declarations</p>
            <p className="sheet-title">Declarations</p>
          </div>
          <div className="sheet-code hidden md:block">
            <p>{formCode(0)}</p>
            <p>Page 1 of 1</p>
          </div>
        </div>
        <div className="sheet-fields">
          {sheetFields.map((label) => (
            <div key={label} className="sheet-field">
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="sheet-body">
        {sheetParagraphs.map((p, i) => (
          <Fragment key={i}>
            {bySlot.has(i) ? <TargetNotice slots={bySlot.get(i)!} /> : null}
            <p>
              {p.heading ? <span className="sheet-runin">{p.heading} </span> : null}
              {p.text}
            </p>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
