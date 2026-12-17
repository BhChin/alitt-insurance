import type { Metadata, Viewport } from "next";
import { Besley, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";
import { copy } from "@/content/site";
import { RegisterProvider } from "@/components/copy/RegisterProvider";
import { FurnitureDefs } from "@/components/form/Stamp";
import { SmoothScroll } from "@/components/fx/SmoothScroll";
import { DrawObserver } from "@/components/annotate/DrawObserver";
import "./globals.css";

const besley = Besley({
  subsets: ["latin"],
  style: "normal",
  variable: "--font-besley",
  display: "swap",
});

/* Italic is only the typed signature in § 6, far below the fold: not preloaded. */
const besleyItalic = Besley({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-besley-italic",
  display: "swap",
  preload: false,
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

/*
 * Handwriting, for margin notes only (pass-2 brief §2). Nanum Pen Script
 * (SIL OFL), self-hosted: Google serves it as ~90 Korean slices, and fetching
 * them all at build time fails on Vercel. The notes only need its Latin slice.
 */
const hand = localFont({
  src: "./fonts/nanum-pen-script-latin.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-hand",
  display: "swap",
  // Margin notes draw in on scroll (the hero's note ~600ms after load): not worth a preload.
  preload: false,
  fallback: ["cursive"],
});

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

/**
 * Runs before first paint: html.motion means "scripts are on and motion is OK".
 * Every animated first frame in CSS keys off it, so no-JS and reduced-motion
 * visitors get the finished, static page with nothing to flash or undo.
 */
const MOTION_SCRIPT = `(function(){var d=document.documentElement,m=matchMedia("(prefers-reduced-motion: reduce)");function u(){d.classList.toggle("motion",!m.matches)}u();m.addEventListener&&m.addEventListener("change",u)})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-register="plain" suppressHydrationWarning className={`${besley.variable} ${besleyItalic.variable} ${plexSans.variable} ${plexMono.variable} ${hand.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </head>
      <body>
        <FurnitureDefs />
        <DrawObserver />
        <SmoothScroll />
        <RegisterProvider>{children}</RegisterProvider>
      </body>
    </html>
  );
}
