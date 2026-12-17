/**
 * Guilloche seal: the security-paper rosette, generated procedurally.
 *
 * Each ring is one closed curve, r(θ) = R + A·sin(pθ) + B·sin(qθ + φ),
 * drawn once and repeated N times (120–200 per the brief) by small rotations
 * across one lobe, which produces the woven moiré of banknote engraving.
 * Strokes are 0.5px at any size (non-scaling-stroke).
 *
 * Pure SVG, rendered on the server, no client JS. Used as the logo stand-in
 * and faintly behind § 6.
 */

type Ring = {
  /** Base radius in a 200×200 viewBox centred on 0,0. */
  R: number;
  /** Primary lobe amplitude and count. */
  A: number;
  p: number;
  /** Secondary ripple amplitude, count and phase. */
  B: number;
  q: number;
  phase?: number;
  /** Line repeats. */
  n: number;
  /** Spread repeats across one lobe (dense moiré) or the full circle (open mesh, for small sizes). */
  spread?: "lobe" | "circle";
};

export const SEAL: Ring[] = [
  { R: 76, A: 12, p: 16, B: 4, q: 5, n: 180, spread: "circle" },
  { R: 48, A: 13, p: 9, B: 3, q: 3, phase: 1.1, n: 150, spread: "circle" },
  { R: 20, A: 9, p: 6, B: 2, q: 2, phase: 0.4, n: 120, spread: "circle" },
];

/**
 * Header-mark version. Deliberately below the brief's 120–200 repeats: at ~36px
 * even 120 hairlines fill in to a solid disc, so the mark uses an open mesh.
 * The full-density SEAL is used wherever the seal is large enough to resolve.
 */
export const SEAL_SMALL: Ring[] = [{ R: 60, A: 32, p: 5, B: 5, q: 2, n: 28, spread: "circle" }];

function ringPath({ R, A, p, B, q, phase = 0 }: Ring): string {
  const steps = Math.max(240, p * 20);
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = R + A * Math.sin(p * t) + B * Math.sin(q * t + phase);
    const x = r * Math.cos(t);
    const y = r * Math.sin(t);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d + "Z";
}

type GuillocheProps = {
  /** Unique per instance on a page (used for <use> references). */
  id: string;
  rings?: Ring[];
  className?: string;
  strokeWidth?: number;
  title?: string;
};

export function Guilloche({ id, rings = SEAL, className = "", strokeWidth = 0.5, title }: GuillocheProps) {
  return (
    <svg
      viewBox="-100 -100 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        {rings.map((ring, i) => (
          <path
            key={i}
            id={`${id}-r${i}`}
            d={ringPath(ring)}
            strokeWidth={strokeWidth}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </defs>
      {rings.map((ring, i) => {
        // Spread the repeats across one lobe (360/p degrees) or the whole circle.
        const step = ring.spread === "circle" ? 360 / ring.n : 360 / ring.p / ring.n;
        return (
          <g key={i}>
            {Array.from({ length: ring.n }, (_, k) => (
              <use key={k} href={`#${id}-r${i}`} transform={k === 0 ? undefined : `rotate(${(k * step).toFixed(3)})`} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
