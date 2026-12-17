"use client";

import { useEffect } from "react";
import { allCoverageLines, copy, type CoverageLine } from "@/content/site";
import { Copy } from "@/components/copy/Copy";
import { HighlightMark, Tick } from "@/components/annotate/Marks";
import { Checkbox } from "@/components/form/Checkbox";
import { useCoverage } from "./CoverageProvider";

export const QUOTE_FORM_ID = "quote-form";

type Line = CoverageLine;

/**
 * § 2 form table. Each row is a line of coverage with a real checkbox that
 * belongs to the § 6 form (form="quote-form"), so it submits with or without JS.
 *
 * Five main rows, then three collapsed groups (<details>, so they open without
 * JS) with a count on each. Then a short note of services that are not
 * insurance, with no checkboxes.
 *
 * Ticking a row draws the pen X in its box, highlights the line, and (in
 * Plain English) puts a pen tick in the margin beside it. While anything is
 * ticked, a slip sticks to the bottom of the screen for as long as § 2 is
 * in view: "2 ticked. Take them to § 6 →".
 */
export function CoverageTable() {
  const { ticked, setTicked } = useCoverage();

  // Inputs stay uncontrolled (they work before hydration and keep browser-restored
  // state). On mount, pick up anything already ticked.
  useEffect(() => {
    document
      .querySelectorAll<HTMLInputElement>('input[name="coverage"]:checked')
      .forEach((el) => setTicked(el.value, true));
  }, [setTicked]);

  const c = copy.coverages;
  const n = ticked.size;
  const main = c.lines.length;

  return (
    <div className="relative">
      <Rows lines={c.lines} prefix="2." header />

      <div className="mt-6 grid gap-3">
        {c.groups.map((g, gi) => {
          const num = `2.${main + gi + 1}`;
          const on = g.lines.filter((l) => ticked.has(l.id)).length;
          return (
            <details key={g.id} className="cov-group group border border-ink">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-3 px-3 py-3 md:px-4 [&::-webkit-details-marker]:hidden">
                <span className="furniture shrink-0">{num}</span>
                <Copy value={g.name} className="big-print flex-1 text-[clamp(1.2rem,2vw,1.6rem)] leading-tight" />
                {/* How many are ticked inside, so a closed group doesn't hide a choice. Visual only: the boxes say it. */}
                {on > 0 ? (
                  <span aria-hidden="true" className="furniture shrink-0 text-pen">
                    ✕ {on}
                  </span>
                ) : null}
                <span className="cov-group-count furniture shrink-0">
                  <Copy k="coverages.groupCount" vars={{ n: g.lines.length }} />
                </span>
                <span aria-hidden="true" className="cov-group-caret furniture shrink-0">
                  ▸
                </span>
              </summary>
              <div className="border-t border-ink px-3 md:px-4">
                <Rows lines={g.lines} prefix={`${num}.`} caption={g.name} />
              </div>
            </details>
          );
        })}
      </div>

      <aside aria-labelledby="not-insurance-heading" className="mt-8 border border-dashed border-ink px-4 py-4 md:max-w-[46rem]">
        <Copy as="h3" id="not-insurance-heading" k="coverages.notInsurance.heading" className="furniture" />
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[17px]">
          {c.notInsurance.items.map((item, i) => (
            <li key={i} className="flex items-baseline gap-2">
              <span aria-hidden="true" className="furniture">
                ·
              </span>
              <Copy value={item} />
            </li>
          ))}
        </ul>
        <Copy as="p" k="coverages.notInsurance.legalShield" className="mt-3 text-[15px]" />
      </aside>

      <p
        aria-live="polite"
        className="mt-8 flex min-h-[3.2em] items-start gap-3 border-l-2 border-pen pl-4 text-[19px] leading-snug"
      >
        {n > 0 ? (
          <Copy k="coverages.summary" vars={{ n, total: allCoverageLines.length }} />
        ) : (
          <Copy k="coverages.summaryEmpty" />
        )}
      </p>

      {/* The slip: sticky to the bottom of the screen while § 2 is on screen and something is ticked. */}
      <div className="cov-slip-wrap pointer-events-none sticky bottom-4 z-30 mt-6 flex justify-end">
        <a
          href="#signatures"
          data-show={n > 0 ? "" : undefined}
          tabIndex={n > 0 ? 0 : -1}
          aria-hidden={n > 0 ? undefined : true}
          className="cov-slip furniture pointer-events-auto inline-flex min-h-[44px] items-center gap-3 border border-ink bg-paper-original px-4 py-3 text-[12.5px] text-ink no-underline shadow-[3px_3px_0_#101214]"
        >
          <Copy k="coverages.slip" vars={{ n }} />
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}

/** One table of tickable rows. Stacked rows on phones, a table row from md up. */
function Rows({
  lines,
  prefix,
  header = false,
  caption,
}: {
  lines: readonly Line[];
  prefix: string;
  header?: boolean;
  caption?: Line["name"];
}) {
  const { ticked, setTicked } = useCoverage();
  return (
    <table className="w-full border-collapse text-left">
      {caption ? (
        <caption className="sr-only">
          <Copy value={caption} />
        </caption>
      ) : null}
      <thead className={header ? "hidden md:table-header-group" : "sr-only"}>
        <tr className="rule-t rule-b">
          <th scope="col" className="furniture w-20 py-2.5 pr-4 font-medium">
            <Copy k="coverages.columns.select" />
          </th>
          <th scope="col" className="furniture w-[38%] py-2.5 pr-6 font-medium">
            <Copy k="coverages.columns.line" />
          </th>
          <th scope="col" className="furniture py-2.5 font-medium">
            <Copy k="coverages.columns.detail" />
          </th>
        </tr>
      </thead>
      <tbody>
        {lines.map((line, i) => {
          const inputId = `coverage-${line.id}`;
          const on = ticked.has(line.id);
          return (
            <tr
              key={line.id}
              data-ticked={on ? "" : undefined}
              className={`cov-row grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 border-b border-ink py-5 md:table-row md:py-0 ${
                header ? "first:border-t md:first:border-t-0" : "last:border-b-0"
              }`}
            >
              <td className="row-span-2 pt-0.5 align-top md:py-6 md:pr-4">
                <Checkbox
                  id={inputId}
                  name="coverage"
                  value={line.id}
                  form={QUOTE_FORM_ID}
                  onChange={(e) => setTicked(line.id, e.currentTarget.checked)}
                />
              </td>
              <th scope="row" className="align-top font-normal md:py-6 md:pr-6">
                <label htmlFor={inputId} className="flex cursor-pointer gap-3">
                  <span className="furniture mt-[0.45em] shrink-0">
                    {prefix}
                    {i + 1}
                  </span>
                  <span className="hl row-hl big-print text-[clamp(1.4rem,2.4vw,2rem)] leading-tight">
                    <HighlightMark />
                    <Copy value={line.name} />
                  </span>
                </label>
              </th>
              <td className="relative mt-2 pr-9 align-top md:mt-0 md:py-6 md:pr-12 md:pt-7">
                <Copy value={line.detail} />
                <Tick observe={false} className="row-tick absolute -right-1 top-1 md:right-0 md:top-6" />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
