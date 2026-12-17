/**
 * Rubber stamp in `stamp` red, rotated -4deg, roughened by the #stamp-rough
 * SVG filter (turbulence displacement plus missing-ink speckle), defined once
 * in <FurnitureDefs>. Used at most three times on the page.
 */
export function Stamp({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`inline-block -rotate-[4deg] ${className}`}>
      <span
        className="block border-[3px] border-stamp px-3 py-1.5 font-mono text-[15px] font-medium uppercase tracking-[0.14em] text-stamp"
        style={{ filter: "url(#stamp-rough)" }}
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Shared SVG filter definitions. Rendered once, in the root layout.
 */
export function FurnitureDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute" focusable="false">
      <defs>
        <filter id="stamp-rough" x="-5%" y="-20%" width="110%" height="140%">
          {/* Wobble the edges like a rubber stamp pressed unevenly. */}
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="wobbled" />
          {/* Knock out small specks where the ink didn't take. */}
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" result="speck" />
          <feColorMatrix
            in="speck"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -8 6"
            result="speckMask"
          />
          <feComposite in="wobbled" in2="speckMask" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}
