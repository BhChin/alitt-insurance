import { facts } from "@/content/site";
import { Copy } from "@/components/copy/Copy";
import { RegisterSwitch } from "@/components/copy/RegisterSwitch";
import { Guilloche, SEAL_SMALL } from "@/components/form/Guilloche";

/** The form header: wordmark, register switch, quote link. */
export function Header() {
  return (
    <>
      <a
        href="#main"
        className="furniture sr-only-focusable fixed left-3 top-[calc(var(--strip)+0.75rem)] z-[60] bg-ink px-4 py-3 text-paper-original"
      >
        <Copy k="header.skip" />
      </a>
      <header className="sticky top-[var(--strip)] z-50 border-b border-ink bg-paper-original">
        <div className="mx-auto flex h-14 w-full max-w-page items-center justify-between gap-4 px-5 sm:px-8 lg:pl-12 tabs:pr-44">
          <a
            href="#declarations"
            className="furniture flex items-center gap-2.5 whitespace-nowrap text-ink no-underline sm:text-[13px] sm:tracking-[0.14em]"
          >
            {/* Guilloche seal: logo stand-in until a real logo arrives (brief §12 q5). */}
            <Guilloche
              id="seal-header"
              rings={SEAL_SMALL}
              strokeWidth={0.3}
              className="hidden h-9 w-9 shrink-0 sm:block"
            />
            {facts.agencyName}
          </a>
          <div className="flex shrink-0 items-center gap-5">
            <RegisterSwitch />
            <a href="#signatures" className="furniture hidden text-ink md:inline">
              <Copy k="hero.cta" />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
