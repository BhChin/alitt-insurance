import Image from "next/image";
import { facts } from "@/content/site";
import images from "@/content/images.json";
import { Copy } from "@/components/copy/Copy";
import { RegisterSwitch } from "@/components/copy/RegisterSwitch";

/** The form header: logo mark and wordmark, register switch, quote link. */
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
            {/*
             * The agency's wave mark, from its own logo (pass-5 brief §2). The
             * lockup's wordmark is unreadable at header height, so the mark
             * stands alone and the name stays typeset beside it. The name is
             * the link text, so the image is decorative.
             */}
            <Image
              src={images.logoMark.src}
              width={images.logoMark.width}
              height={images.logoMark.height}
              alt=""
              unoptimized
              loading="eager"
              className="h-7 w-auto shrink-0 sm:h-8"
            />
            {/* On phones the mark and the register switch share 390px: the name stays as the link's accessible text only. */}
            <span className="sr-only sm:not-sr-only">{facts.agencyName}</span>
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
