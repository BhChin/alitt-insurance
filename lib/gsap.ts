"use client";

/**
 * GSAP + ScrollTrigger, registered once. Import this lazily (dynamic import)
 * from effects so the animation code stays out of the first-load bundle.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
if (!registered && typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export { gsap, ScrollTrigger };
