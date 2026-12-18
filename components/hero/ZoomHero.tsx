"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Copy } from "@/components/copy/Copy";
import { useRegister } from "@/components/copy/RegisterProvider";
import { PenArrow } from "@/components/annotate/Marks";
import { HL_PATH } from "@/components/annotate/Marks";
import { notes } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { gutterRight } from "@/lib/layout";

/**
 * § 0, the zoom (pass-2 brief §3.3). One sticky pin, one scrubbed timeline,
 * progress p from 0 to 1:
 *
 *   0.00–0.40  Layer 0, the sheet, scales from s up to 2.6 toward the highlight
 *   0.30–0.65  Layer 1, a wall of 44px text around the same highlighted sentence
 *   0.60–0.78  the flood: the highlighter stroke grows until the pin is solid yellow
 *   0.78–1.00  Layer 2, the real <h1>; the yellow recedes under "big print"
 *
 * Phones skip Layer 1 and go from the sheet straight into the flood.
 *
 * Registration: one camera drives everything. It is a target height h(p) and
 * a target centre c(p). Each text layer is transformed so its own target
 * sentence (measured with getBoundingClientRect on mount and on resize) has
 * exactly that height and centre, so at every handoff the outgoing and
 * incoming sentences coincide. The flood starts from the live highlight box
 * of the layer under it and ends on the measured highlight box under
 * "big print" in the h1. No hand-tuned offsets.
 *
 * The h1 is never transformed: at p = 1 it is exactly the static state that
 * CSS renders for reduced-motion and no-JS visitors.
 */

type Phases = {
  /** Layer 0 reaches 2.6× layout scale at the end of this range. */
  grow: number;
  pan: [number, number];
  l0Out: [number, number];
  l1In: [number, number] | null;
  l1Out: [number, number] | null;
  flood: [number, number];
  h1In: [number, number];
  recede: [number, number];
  after: [number, number];
};

const DESKTOP: Phases = {
  grow: 0.4,
  pan: [0, 0.62],
  l0Out: [0.3, 0.4],
  l1In: [0.3, 0.38],
  l1Out: [0.63, 0.74],
  flood: [0.6, 0.78],
  h1In: [0.76, 0.84],
  recede: [0.8, 1],
  after: [0.9, 1],
};

const PHONE: Phases = {
  grow: 0.42,
  pan: [0, 0.45],
  l0Out: [0.5, 0.62],
  l1In: null,
  l1Out: null,
  flood: [0.42, 0.66],
  h1In: [0.64, 0.72],
  recede: [0.7, 1],
  after: [0.9, 1],
};

/** Layer 0 ends at this layout scale (its 12px type then reads as about 31px). */
const L0_END_SCALE = 2.6;

type Box = { x: number; y: number; w: number; h: number };

type Layer = {
  el: HTMLElement;
  /** Untransformed top-left of the layer, in pin coordinates. */
  ox: number;
  oy: number;
  /** Untransformed target centre and height, in pin coordinates. */
  cx: number;
  cy: number;
  th: number;
  tw: number;
  target: HTMLElement;
  /** Untransformed highlight mark box, in pin coordinates. */
  mark: Box;
  markEl: SVGElement;
};

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ramp = (t: number, [a, b]: [number, number]) => clamp01((t - a) / (b - a));
const smooth = (v: number) => v * v * (3 - 2 * v);
const easeInOut = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const easeIn = (v: number) => v * v * v;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpBox = (a: Box, b: Box, t: number): Box => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  w: lerp(a.w, b.w, t),
  h: lerp(a.h, b.h, t),
});

const visible = (el: Element) => el.getClientRects().length > 0;

export function ZoomHero({ sheet, wall, children }: { sheet: ReactNode; wall: ReactNode; children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const l0Ref = useRef<HTMLDivElement>(null);
  const l0CamRef = useRef<HTMLDivElement>(null);
  const l1Ref = useRef<HTMLDivElement>(null);
  const floodRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const refreshRef = useRef<() => void>(() => {});

  const reduced = useReducedMotion();
  const { register } = useRegister();

  useEffect(() => {
    if (reduced !== false) return;
    const section = sectionRef.current!;
    const pin = pinRef.current!;
    const l0 = l0Ref.current!;
    const l0Cam = l0CamRef.current!;
    const l1 = l1Ref.current!;
    const flood = floodRef.current!;
    const note = noteRef.current!;
    const hint = hintRef.current!;
    const h1 = section.querySelector<HTMLElement>(".zoom-h1")!;
    const after = Array.from(section.querySelectorAll<HTMLElement>(".zoom-after"));
    const root = document.documentElement;

    let cancelled = false;
    let kill = () => {};
    let markTimer: number | undefined;

    let L0: Layer | null = null;
    let L1: Layer | null = null;
    let phases = DESKTOP;
    let pinBox: Box = { x: 0, y: 0, w: 0, h: 0 };
    let landing: Box = { x: 0, y: 0, w: 0, h: 0 };
    let h0 = 1;
    let rate = 1;
    let zFinal = 1;
    /** The sheet's 12px type, times its layout scale: the sentence's size at p = 0, in px. */
    let fontAtStart = 6;

    const measureLayer = (el: HTMLElement, pinRect: DOMRect): Layer | null => {
      const target = Array.from(el.querySelectorAll<HTMLElement>("[data-zoom-target]")).find(visible);
      if (!target) return null;
      const markEl = target.querySelector<SVGElement>(".hl-mark")!;
      const r = el.getBoundingClientRect();
      const t = target.getBoundingClientRect();
      const m = markEl.getBoundingClientRect();
      return {
        el,
        ox: r.left - pinRect.left,
        oy: r.top - pinRect.top,
        cx: t.left - pinRect.left + t.width / 2,
        cy: t.top - pinRect.top + t.height / 2,
        th: t.height,
        tw: t.width,
        target,
        mark: { x: m.left - pinRect.left, y: m.top - pinRect.top, w: m.width, h: m.height },
        markEl,
      };
    };

    const measure = () => {
      l0Cam.style.transform = "";
      l1.style.transform = "";
      const pinRect = pin.getBoundingClientRect();
      pinBox = { x: 0, y: 0, w: pinRect.width, h: pinRect.height };
      L0 = measureLayer(l0Cam, pinRect);
      const l1On = getComputedStyle(l1).display !== "none";
      L1 = l1On ? measureLayer(l1, pinRect) : null;
      if (L0 && L1) {
        // Glyph advances round differently at 12px and 44px, so the same sentence
        // comes out a few percent wider or narrower. Correct Layer 1's tracking
        // until its box has Layer 0's proportions: then height, centre AND width match.
        L1.target.style.letterSpacing = "";
        const base = measureLayer(l1, pinRect)!;
        const chars = Math.max(1, (base.target.textContent ?? "").length);
        const wanted = base.th * (L0.tw / L0.th);
        L1.target.style.letterSpacing = `${((wanted - base.tw) / chars).toFixed(3)}px`;
        L1 = measureLayer(l1, pinRect);
      }
      phases = L1 ? DESKTOP : PHONE;
      if (!L0) return;

      const landMark = h1.querySelector<SVGElement>(".hero-landing .hl-mark");
      const lm = (landMark ?? h1).getBoundingClientRect();
      landing = { x: lm.left - pinRect.left, y: lm.top - pinRect.top, w: lm.width, h: lm.height };

      // The camera: target height grows exponentially, reaching 2.6× layout
      // scale for the sheet at the end of its range, and keeps that rate after.
      h0 = L0.th;
      const s = parseFloat(getComputedStyle(l0Cam.firstElementChild as HTMLElement).getPropertyValue("--s")) || 0.5;
      rate = Math.log(L0_END_SCALE / s) / phases.grow;
      fontAtStart = 12 * s;
      zFinal = parseFloat(getComputedStyle(h1).fontSize) / fontAtStart;

      // The "start here" note sits up and to the right of the sentence, its arrow tip on the mark.
      const noteW = note.offsetWidth || 160;
      const tipX = L0.mark.x + L0.mark.w * 0.82;
      const tipY = L0.mark.y - 2;
      const left = Math.min(Math.max(8, tipX - 6), pinBox.w - noteW - 8);
      note.style.left = `${left.toFixed(1)}px`;
      note.style.top = `${Math.max(8, tipY - note.offsetHeight).toFixed(1)}px`;
    };

    const heightAt = (p: number) => h0 * Math.exp(rate * p);

    const camera = (p: number) => {
      const u = smooth(ramp(p, phases.pan));
      const L = L0!;
      return {
        h: heightAt(p),
        cx: lerp(L.cx, pinBox.w * 0.5, u),
        cy: lerp(L.cy, pinBox.h * 0.48, u),
      };
    };

    /** Transform `layer` so its target has the camera's height and centre. Returns its live mark box. */
    const place = (layer: Layer, cam: { h: number; cx: number; cy: number }): Box => {
      const k = cam.h / layer.th;
      // With transform-origin at the layer's top-left (ox, oy): a point P maps to O + k(P - O) + d.
      const dx = cam.cx - layer.ox - k * (layer.cx - layer.ox);
      const dy = cam.cy - layer.oy - k * (layer.cy - layer.oy);
      layer.el.style.transform =
        Math.abs(k - 1) < 1e-4 && Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01
          ? ""
          : `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${k.toFixed(5)})`;
      return {
        x: layer.ox + k * (layer.mark.x - layer.ox) + dx,
        y: layer.oy + k * (layer.mark.y - layer.oy) + dy,
        w: k * layer.mark.w,
        h: k * layer.mark.h,
      };
    };

    const setFlood = (b: Box | null) => {
      if (!b) {
        flood.style.visibility = "hidden";
        return;
      }
      flood.style.visibility = "visible";
      flood.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0)`;
      flood.style.width = `${Math.max(1, b.w).toFixed(1)}px`;
      flood.style.height = `${Math.max(1, b.h).toFixed(1)}px`;
    };

    const render = (raw: number) => {
      if (!L0) return;
      // Scrub settles a hair short of the ends: snap, so p = 1 is exactly the static state.
      const p = raw > 0.996 ? 1 : raw < 0.002 ? 0 : raw;
      const ph = phases;
      const cam = camera(Math.min(p, ph.flood[1]));

      const mark0 = place(L0, cam);
      const mark1 = L1 ? place(L1, cam) : null;

      l0.style.opacity = String(1 - smooth(ramp(p, ph.l0Out)));
      if (L1 && ph.l1In && ph.l1Out) {
        l1.style.opacity = String(smooth(ramp(p, ph.l1In)) * (1 - smooth(ramp(p, ph.l1Out))));
      }
      h1.style.opacity = String(smooth(ramp(p, ph.h1In)));
      const a = String(smooth(ramp(p, ph.after)));
      after.forEach((el) => (el.style.opacity = a));
      hint.style.opacity = String(1 - ramp(p, [0, 0.04]));
      note.style.opacity = String(1 - ramp(p, [0, 0.05]));

      // The flood: grows from the highlight of whichever layer is on top, fills
      // the pin (overshooting so the uneven ends are off-screen), then recedes
      // into the highlight under "big print".
      const full: Box = { x: -pinBox.w * 0.14, y: -pinBox.h * 0.2, w: pinBox.w * 1.28, h: pinBox.h * 1.4 };
      const liveMark = mark1 ?? mark0;
      let floodBox: Box | null = null;
      if (p >= ph.flood[0] && p < 1) {
        floodBox =
          p < ph.recede[0]
            ? lerpBox(liveMark, full, easeInOut(ramp(p, ph.flood)))
            : lerpBox(full, landing, easeIn(ramp(p, ph.recede)));
      }
      setFlood(floodBox);
      // The flood replaces the layer's own mark, so yellow never multiplies over yellow.
      const covered = floodBox ? "0" : "";
      L0.markEl.style.opacity = covered;
      if (L1) L1.markEl.style.opacity = covered;

      section.toggleAttribute("data-landed", p >= 1);
      root.toggleAttribute("data-hero-landed", p >= 1);

      // Readout (pass-3 brief B3): the apparent type size of the target sentence,
      // in points. Its rendered height is the camera's h; the sentence is set at
      // fontAtStart px when it is h0 tall, so its size is h · fontAtStart / h0 px.
      // Through the flood (where the sentence is under the yellow) it eases on
      // to the h1's real size, which it reaches exactly at p = 1.
      let z = heightAt(Math.min(p, ph.flood[0])) / h0;
      if (p > ph.flood[0]) {
        const zf = Math.max(zFinal, z * 1.2);
        z = Math.exp(lerp(Math.log(z), Math.log(zf), ramp(p, [ph.flood[0], 1])));
      }
      const pt = (z * fontAtStart * 72) / 96;
      if (readoutRef.current) readoutRef.current.textContent = `${Math.max(1, Math.round(pt))} PT`;
    };

    (async () => {
      const [{ gsap, ScrollTrigger }] = await Promise.all([import("@/lib/gsap"), document.fonts?.ready]);
      if (cancelled) return;

      const state = { t: 0 };
      measure();

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          // Starts at scroll 0: the section's top sits just under the sticky form header
          // (which itself sits under the preview strip, when there is one).
          start: () => `top ${document.querySelector("header")?.getBoundingClientRect().bottom ?? 56}px`,
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            measure();
            render(self.animation ? self.animation.progress() : 0);
          },
        },
      });
      tl.to(state, { t: 1, duration: 1, onUpdate: () => render(state.t) });
      render(tl.scrollTrigger?.progress ?? 0);

      // The mark: about 600ms after load, the highlighter draws across the
      // sentence; then the pen writes "start here" (CSS, keyed off data-marked).
      markTimer = window.setTimeout(() => section.setAttribute("data-marked", ""), 600);

      refreshRef.current = () => requestAnimationFrame(() => ScrollTrigger.refresh());

      // Keyboard: the headline layer (h1, GET A QUOTE) is invisible until the
      // zoom lands, so tabbing into it jumps to the end of the pin first.
      const content = section.querySelector<HTMLElement>(".zoom-content");
      const onFocusIn = () => {
        const st = tl.scrollTrigger;
        if (st && st.progress < 0.999) window.scrollTo(0, st.end);
      };
      content?.addEventListener("focusin", onFocusIn);

      kill = () => {
        content?.removeEventListener("focusin", onFocusIn);
        tl.scrollTrigger?.kill();
        tl.kill();
        refreshRef.current = () => {};
        [l0Cam, l1, l0, h1, flood, note, hint, ...after].forEach((el) => {
          el.style.transform = "";
          el.style.opacity = "";
          el.style.visibility = "";
        });
        [L0?.markEl, L1?.markEl].forEach((m) => m && (m.style.opacity = ""));
        section.removeAttribute("data-landed");
        root.removeAttribute("data-hero-landed");
      };
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(markTimer);
      kill();
    };
  }, [reduced]);

  // The headline and target sentence change length with the register: re-measure.
  useEffect(() => {
    refreshRef.current();
  }, [register]);

  return (
    <section ref={sectionRef} id="declarations" aria-labelledby="declarations-heading" className="zoom bg-paper-original">
      <div ref={pinRef} className="zoom-pin">
        <div ref={l0Ref} className="zoom-l0">
          <div ref={l0CamRef} className="zoom-l0-cam">
            {sheet}
          </div>
        </div>
        <div ref={l1Ref} className="zoom-l1">
          {wall}
        </div>
        <div className="zoom-content">{children}</div>

        {/* The flood: one highlighter stroke, stretched over the whole pin. */}
        <div ref={floodRef} aria-hidden="true" className="zoom-flood">
          <svg viewBox="0 0 200 24" preserveAspectRatio="none">
            <path d={HL_PATH} />
          </svg>
        </div>

        {/* The mark's pen note. Plain English only, like every annotation. */}
        <div ref={noteRef} aria-hidden="true" className="zoom-note annot">
          <span className="note-text">{notes.hero}</span>
          <PenArrow dir="down-left" className="zoom-note-arrow" />
        </div>

        <p ref={hintRef} aria-hidden="true" className="zoom-hint furniture">
          <Copy k="hero.hint" />
        </p>
        <p aria-hidden="true" className={`zoom-readout furniture ${gutterRight}`}>
          <Copy k="hero.readout" /> <span ref={readoutRef} />

        </p>
      </div>
    </section>
  );
}
