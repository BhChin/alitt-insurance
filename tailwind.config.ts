import type { Config } from "tailwindcss";

/**
 * Design tokens from the build brief, section 4.
 * Carbonless triplicate: three paper grounds, one ink, one pen,
 * one highlighter, one stamp. Nothing else.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts", "./lib/**/*.ts"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      paper: {
        original: "#FFFFFF", // sections 0-2; must stay pure white (hero knockout)
        canary: "#FFF2A8", // sections 3-4
        pink: "#F7C6CF", // sections 5-6
      },
      ink: {
        DEFAULT: "#101214",
        soft: "#4A4F55", // secondary text on white ONLY
      },
      pen: "#1B3FD6",
      highlighter: "#FFE83D", // never on canary
      stamp: "#C2261C", // at most three uses on the page
    },
    fontFamily: {
      big: ["var(--font-besley)", "Georgia", "serif"],
      sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
      mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      /* Margin notes only. Never body or headings; never under 22px. */
      hand: ["var(--font-hand)", "cursive"],
    },
    extend: {
      screens: {
        /* The SIGN HERE tabs stand out from the edge from here up; below, they fold into one tab. */
        tabs: "1100px",
      },
      fontSize: {
        body: ["17px", { lineHeight: "1.6" }],
        furniture: ["11.5px", { lineHeight: "1.3", letterSpacing: "0.08em" }],
        "big-print": ["clamp(3rem, 9vw, 9rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        clause: ["clamp(2.25rem, 5.5vw, 5rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        lead: ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        page: "1280px",
        measure: "68ch",
      },
    },
  },
  plugins: [],
};

export default config;
