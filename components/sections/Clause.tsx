import type { ReactNode } from "react";
import { sections } from "@/content/site";
import { Copy, type CopyKey } from "@/components/copy/Copy";
import { FormCode } from "@/components/form/FormCode";
import { clauseGrid, groundBg, shell } from "@/lib/layout";

type ClauseProps = {
  n: 1 | 2 | 3 | 4 | 5 | 6;
  heading: CopyKey;
  children: ReactNode;
  /** Extra content placed in the left gutter under the clause number (desktop). */
  gutter?: ReactNode;
  /** Decorative layer behind the clause (aria-hidden), e.g. the faint guilloche in § 6. */
  backdrop?: ReactNode;
};

/**
 * One clause of the policy: a <section> on its paper ground, a mono clause
 * number in the left gutter, a Besley heading, and a form code bottom-left.
 */
export function Clause({ n, heading, children, gutter, backdrop }: ClauseProps) {
  const s = sections[n];
  const headingId = `${s.id}-heading`;
  return (
    <section
      id={s.id}
      aria-labelledby={headingId}
      className={`${groundBg[s.ground]} relative isolate overflow-clip py-20 md:py-28`}
    >
      {backdrop ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          {backdrop}
        </div>
      ) : null}
      <div className={`${shell} ${clauseGrid}`}>
        <div className="mb-6 flex items-baseline gap-3 lg:mb-0 lg:block">
          <p className="font-mono text-[15px] font-medium tracking-[0.04em] lg:text-[22px]">§&nbsp;{n}</p>
          <p className="furniture lg:mt-2">{s.clause}</p>
          {gutter}
        </div>
        <div className="min-w-0">
          <Copy as="h2" id={headingId} k={heading} className="big-print max-w-[18ch] text-clause" />
          <div className="mt-10 md:mt-14">{children}</div>
          <FormCode n={n} className="mt-16 md:mt-24" />
        </div>
      </div>
    </section>
  );
}
