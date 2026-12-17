"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useRegister } from "@/components/copy/RegisterProvider";

/**
 * Pen circles and pen underlines that follow the text they mark (pass-3 brief A1).
 *
 * The mark is drawn from the anchor's own line boxes (getClientRects), in
 * real pixels, never stretched:
 * - one line box: a loop drawn round it (circle) or a wavering line under it;
 * - more than one (the phrase wrapped): never a circle. One underline per line.
 *
 * The anchor is nowrap so the break falls before it. If even a whole line
 * can't hold it (a narrow phone), nowrap is dropped so it wraps rather than
 * overflowing, and it gets per-line underlines.
 *
 * Re-measured on resize, after fonts load, and when the register changes.
 * Without JS the anchor carries a plain CSS underline in pen instead.
 *
 * Earlier version: one SVG stretched over the phrase with
 * preserveAspectRatio="none". With pathLength + non-scaling-stroke Chrome
 * only drew part of the loop, which read as a strike-through.
 */

type Kind = "circle" | "underline";
type Stroke = { x: number; y: number; w: number; h: number; d: string };

/** Small deterministic wobble, so the same phrase gets the same hand every time. */
function seeded(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/** Catmull-Rom through the points, as cubic Béziers. */
function smoothPath(pts: [number, number][]) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/**
 * A loop round a box of w × h (the line box of the anchor), drawn quickly:
 * starts upper left, goes clockwise, and overshoots past where it began.
 * A superellipse, so a long phrase gets flat sides and round ends that hug
 * the words instead of a lens that slices through them.
 */
function loop(w: number, h: number, em: number, rnd: () => number): Stroke {
  // w × h is the box of the glyphs themselves (cap/ascender top to descender
  // bottom), so the loop sits in the gap between lines, not across them.
  const padX = Math.min(Math.max(em * 0.32, 8), 26);
  const padY = em * 0.08;
  const rx = w / 2 + padX;
  const ry = h / 2 + padY;
  const cx = w / 2;
  const cy = h / 2;
  const n = 2 + Math.min(1.8, w / h / 4);
  // Starts at about eleven o'clock, goes clockwise, and comes back past the
  // start on the inside of the line, not above it.
  const t0 = -2.7;
  const span = Math.PI * 2 + 0.55;
  const phase = rnd() * Math.PI * 2;
  const steps = 84;
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const t = t0 + span * u;
    // The hand drifts a little, so the two ends of the loop don't meet.
    const driftX = 1 + 0.025 * (u - 0.5);
    const driftY = 1 - 0.1 * Math.max(0, u - 0.8) / 0.2;
    const wob = 1 + 0.015 * Math.sin(3 * t + phase);
    const c = Math.cos(t);
    const s = Math.sin(t);
    pts.push([
      cx + rx * driftX * wob * Math.sign(c) * Math.pow(Math.abs(c), 2 / n),
      cy + ry * driftY * wob * Math.sign(s) * Math.pow(Math.abs(s), 2 / n),
    ]);
  }
  // Stroke box, with room for the line width.
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs) - 3;
  const y0 = Math.min(...ys) - 3;
  const x1 = Math.max(...xs) + 3;
  const y1 = Math.max(...ys) + 3;
  const local = pts.map(([x, y]) => [x - x0, y - y0] as [number, number]);
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, d: smoothPath(local) };
}

/** A wavering line of width w at height y (just under the baseline). */
function underline(w: number, y: number, rnd: () => number): Stroke {
  const steps = Math.max(4, Math.round(w / 60));
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    pts.push([-2 + (w + 4) * u, y + (rnd() - 0.5) * 2.4 - 1.5 * u]);
  }
  const ys = pts.map((p) => p[1]);
  const y0 = Math.min(...ys) - 3;
  const y1 = Math.max(...ys) + 3;
  const local = pts.map(([px, py]) => [px + 3, py - y0] as [number, number]);
  return { x: -3, y: y0, w: w + 6, h: y1 - y0, d: smoothPath(local) };
}

/** Merge line-box fragments that sit on the same line. */
function lines(rects: DOMRect[]) {
  const out: { left: number; top: number; right: number; bottom: number }[] = [];
  for (const r of rects) {
    if (r.width < 1) continue;
    const same = out.find((o) => Math.abs(o.top - r.top) < 3);
    if (same) {
      same.left = Math.min(same.left, r.left);
      same.right = Math.max(same.right, r.right);
      same.bottom = Math.max(same.bottom, r.bottom);
    } else out.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom });
  }
  return out;
}

let canvas: HTMLCanvasElement | null = null;

/**
 * Where the glyphs sit inside an inline box of this element's font: the
 * baseline's offset from the box top, and the ink's ascent and descent.
 * An inline box is the font's whole ascent + descent, which for Besley is
 * far taller than the line height, so it can't be used to circle text.
 */
function glyphMetrics(el: HTMLElement) {
  const cs = getComputedStyle(el);
  const em = parseFloat(cs.fontSize) || 16;
  canvas ??= document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return { em, boxAscent: em * 0.9, ascent: em * 0.72, descent: em * 0.22 };
  ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const m = ctx.measureText(el.textContent || "Hxg");
  return {
    em,
    boxAscent: m.fontBoundingBoxAscent,
    boxDescent: m.fontBoundingBoxDescent,
    ascent: m.actualBoundingBoxAscent,
    descent: m.actualBoundingBoxDescent,
  };
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function PenMark({ kind, children, className = "" }: { kind: Kind; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const originRef = useRef<HTMLSpanElement>(null);
  const [strokes, setStrokes] = useState<Stroke[] | null>(null);
  const { register } = useRegister();

  useIsoLayoutEffect(() => {
    const el = ref.current;
    const origin = originRef.current;
    if (!el || !origin) return;
    let frame = 0;

    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Does the phrase fit on one line? If not, let it wrap rather than overflow.
        el.removeAttribute("data-wrap");
        const block = el.closest("p, li, h1, h2, h3, div") as HTMLElement | null;
        const blockW = block?.clientWidth ?? Infinity;
        const fits = el.getBoundingClientRect().width <= blockW + 0.5;
        if (!fits) el.setAttribute("data-wrap", "");

        const o = origin.getBoundingClientRect();
        const ls = lines(Array.from(el.getClientRects()));
        const rnd = seeded(el.textContent ?? "");
        const g = glyphMetrics(el);
        // Baseline within each line box: centre the font's box in the line box.
        const baseline = (l: { top: number; bottom: number }) => {
          const fontBox = (g.boxAscent ?? 0) + (g.boxDescent ?? 0);
          return l.top + (l.bottom - l.top - fontBox) / 2 + (g.boxAscent ?? g.em * 0.9);
        };
        const next: Stroke[] =
          kind === "circle" && ls.length === 1
            ? (() => {
                const l = ls[0];
                const top = baseline(l) - g.ascent;
                const s = loop(l.right - l.left, g.ascent + g.descent, g.em, rnd);
                return [{ ...s, x: s.x + l.left - o.left, y: s.y + top - o.top }];
              })()
            : ls.map((l) => {
                const s = underline(l.right - l.left, baseline(l) - l.top + g.em * 0.14, rnd);
                return { ...s, x: s.x + l.left - o.left, y: s.y + l.top - o.top };
              });
        setStrokes(next);
      });
    };

    // Marks sit below the hero: measure once the browser is idle and the fonts
    // are in, not during start-up (each measure forces a layout of the page).
    // After that, the block's ResizeObserver catches resizes and reflows.
    let ro: ResizeObserver | null = null;
    let idle = 0;
    const start = () => {
      ro = new ResizeObserver(measure); // its first callback is the first measure
      const block = el.parentElement?.closest("p, li, h1, h2, h3, div") ?? el.parentElement;
      if (block) ro.observe(block);
    };
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const cic = window.cancelIdleCallback ?? window.clearTimeout;
    let alive = true;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (alive) idle = ric(start, { timeout: 1500 });
    });
    return () => {
      alive = false;
      cic(idle);
      cancelAnimationFrame(frame);
      ro?.disconnect();
    };
  }, [kind, register]);

  return (
    <span
      ref={ref}
      className={`pen-mark pen-${kind} ${className}`}
      data-draw=""
      data-measured={strokes ? "" : undefined}
      data-lines={strokes ? strokes.length : undefined}
    >
      {/* Where this inline box's absolute children are measured from, whatever the browser decides that is. */}
      <span ref={originRef} aria-hidden="true" className="pen-mark-origin" />
      {strokes?.map((s, i) => (
        <svg
          key={i}
          aria-hidden="true"
          className={`pen-svg pen-mark-svg annot ${kind === "circle" && strokes.length === 1 ? "pen-mark-loop" : "pen-mark-line"}`}
          width={s.w}
          height={s.h}
          viewBox={`0 0 ${s.w.toFixed(1)} ${s.h.toFixed(1)}`}
          style={{ left: s.x, top: s.y }}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={s.d} pathLength={1} className="ink-path" style={{ transitionDelay: `${0.12 + i * 0.2}s` }} />
        </svg>
      ))}
      {children}
    </span>
  );
}
