import { Copy } from "@/components/copy/Copy";
import { FormCode } from "@/components/form/FormCode";
import { FineSheet } from "@/components/hero/FineSheet";
import { HeroHeadline } from "@/components/hero/HeroHeadline";
import { TextWall } from "@/components/hero/TextWall";
import { ZoomHero } from "@/components/hero/ZoomHero";
import { clauseGrid, shell } from "@/lib/layout";

/**
 * § 0 Declarations: the zoom. The server renders the finished, static state
 * (what reduced-motion and no-JS visitors see); html.motion switches CSS to
 * the zoom's first frame before paint; ZoomHero drives the rest.
 */
export function Declarations() {
  return (
    <ZoomHero sheet={<FineSheet />} wall={<TextWall />}>
      <div className={`${shell} ${clauseGrid} flex flex-1 flex-col justify-end pb-10 pt-16 md:pb-14 lg:content-end lg:items-end`}>
        <div className="zoom-after mb-6 flex items-baseline gap-3 lg:mb-0 lg:block lg:self-end lg:pb-3">
          <p className="font-mono text-[15px] font-medium tracking-[0.04em] lg:text-[22px]">§&nbsp;0</p>
          <p className="furniture lg:mt-2">Declarations</p>
        </div>
        <div className="min-w-0">
          <HeroHeadline id="declarations-heading" className="zoom-h1 big-print max-w-[14ch] text-big-print" />
          <div className="zoom-after mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-12">
            <Copy as="p" k="hero.lede" className="max-w-[46ch] text-[19px] leading-[1.5]" />
            <a
              href="#signatures"
              className="furniture inline-flex shrink-0 items-center gap-3 self-start border border-ink bg-ink px-5 py-3.5 text-[12.5px] text-paper-original no-underline hover:bg-paper-original hover:text-ink md:self-auto"
            >
              <Copy k="hero.cta" />
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <FormCode n={0} className="zoom-after mt-12 text-ink-soft md:mt-16" />
        </div>
      </div>
    </ZoomHero>
  );
}
