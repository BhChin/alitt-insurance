#!/usr/bin/env node
/**
 * npm run shots: screenshots of the hero zoom, plus the dead-frame test
 * (pass-2 brief §6).
 *
 * For each width it scrolls the hero to p = 0, 0.15, 0.3, 0.45, 0.6, 0.7,
 * 0.85 and 1, saves a frame, and measures how much of the frame is covered
 * by something other than white paper (text or yellow). It fails if any
 * frame from p = 0 to 0.85 is under 55%. It also saves a full-page
 * screenshot per width in each register, and a contact strip per width.
 *
 * Coverage is measured on a grid of 16px cells: a cell counts when it holds
 * any non-white pixel. A literal per-pixel ink count can't be the measure,
 * because black type on white never inks more than about a fifth of its
 * pixels even when it fills the screen edge to edge (a 44px wall of text
 * inks ~14%). The cell measure is what "no dead frames" means: no large
 * empty white areas. The raw per-pixel share is printed alongside.
 *
 * Also checks, per frame: SIGN HERE tabs must not be visible before p = 1.
 *
 * Layout checks (pass-3 brief A4, A5, B7; scripts/checks.mjs), per width:
 * - at p = 0 the hero sheet has no horizontal overflow (whole columns,
 *   equal side margins); at 390 the highlight and "start here" are on
 *   screen and the sheet has two columns;
 * - every pen circle contains its anchor, and a wrapped anchor gets
 *   underlines instead of a circle;
 * - every margin note is inside the viewport width and its own section,
 *   and nothing covers its centre (document.elementFromPoint);
 * - the licence numbers read 0752419 and 0H10320 in both registers;
 * - no horizontal scroll anywhere on the page, in both registers;
 * - at 390: coverage tick targets are 44px, and the SIGN HERE tab covers
 *   no § 6 field and not the § 2 slip;
 * - the three § 2 groups open and close (pass-4 §6), and the preview strip,
 *   when the build has one, sits on top with the header under it (pass-4 §1);
 * - pass-4 §3, in a second browser with real scrollbars, at 390, 768, 1024,
 *   1100, 1440 and 1920, both registers: at p = 0 the rightmost column of the
 *   sheet ends inside the viewport minus the page margin, with no horizontal
 *   overflow.
 *
 *   BASE_URL=http://localhost:3017 npm run shots
 *   npm run shots -- --widths 1440 --no-full
 */
import { chromium } from "playwright";
import { PNG } from "pngjs";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  checkCircles,
  checkGroups,
  checkLicences,
  checkMarginNotes,
  checkNoHScroll,
  checkPhoneHero,
  checkPhoneTargets,
  checkSheet,
  checkSheetEdge,
  checkStrip,
} from "./checks.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "shots");
const BASE = process.env.BASE_URL || "http://localhost:3017";

const args = process.argv.slice(2);
const argVal = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const SIZES = { 390: 844, 768: 1024, 1024: 768, 1100: 800, 1440: 900, 1920: 1080 };
/** Pass-4 §3: widths where the sheet's right edge is asserted, in a browser with real scrollbars. */
const EDGE_WIDTHS = [390, 768, 1024, 1100, 1440, 1920];
const widths = (argVal("--widths") ?? Object.keys(SIZES).join(",")).split(",").map(Number);
const FULL = !args.includes("--no-full");
const PS = [0, 0.15, 0.3, 0.45, 0.6, 0.7, 0.85, 1];
const THRESHOLD = 0.55;
const CELL = 16;

function coverage(buf) {
  const png = PNG.sync.read(buf);
  const { width: w, height: h, data } = png;
  let ink = 0;
  let cells = 0;
  let hit = 0;
  const cw = Math.ceil(w / CELL);
  const chh = Math.ceil(h / CELL);
  const cellHit = new Uint8Array(cw * chh);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (data[i] < 245 || data[i + 1] < 245 || data[i + 2] < 245) {
        ink++;
        cellHit[((y / CELL) | 0) * cw + ((x / CELL) | 0)] = 1;
      }
    }
  }
  for (let i = 0; i < cellHit.length; i++) {
    cells++;
    hit += cellHit[i];
  }
  return { cells: hit / cells, pixels: ink / (w * h) };
}

async function heroGeometry(page) {
  return page.evaluate(() => {
    const s = document.querySelector("section.zoom");
    const pin = s.querySelector(".zoom-pin");
    const header = document.querySelector("header");
    // The pin starts under the sticky header, which sits under the preview strip when there is one.
    const top = s.getBoundingClientRect().top + window.scrollY - (header?.getBoundingClientRect().bottom ?? 56);
    return { top, distance: s.offsetHeight - pin.offsetHeight };
  });
}

async function scrollToP(page, geo, p) {
  await page.evaluate((y) => window.scrollTo(0, y), Math.round(geo.top + p * geo.distance));
  // ScrollTrigger scrubs with a 0.5s lag; let it settle fully.
  await page.waitForTimeout(1300);
}

async function frameFacts(page) {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const target = Array.from(document.querySelectorAll(".zoom-l0 [data-zoom-target]")).find((e) => e.getClientRects().length);
    const t = target?.getBoundingClientRect();
    const readout = document.querySelector(".zoom-readout");
    const tabsVisible = Array.from(document.querySelectorAll(".sign-tab")).some((el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return cs.visibility !== "hidden" && cs.display !== "none" && r.width > 0 && r.left < vw - 2;
    });
    return {
      target: t ? { x: (t.left + t.width / 2) / vw, y: (t.top + t.height / 2) / vh } : null,
      readout: readout?.textContent?.trim() ?? "",
      tabsVisible,
    };
  });
}

async function strip(browser, files, w, h, dest) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 400 } });
  const cols = 4;
  const tw = Math.floor((1600 - 20 * (cols + 1)) / cols);
  const th = Math.round((tw * h) / w);
  const cells = files
    .map(
      (f) =>
        `<figure><img src="data:image/png;base64,${f.buf.toString("base64")}" style="width:${tw}px;height:${th}px"><figcaption>p = ${f.p} · ${f.readout} · ${(f.cov.cells * 100).toFixed(0)}%</figcaption></figure>`,
    )
    .join("");
  await page.setContent(
    `<style>body{margin:0;padding:20px;background:#ddd;font:13px ui-monospace,monospace;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:20px}figure{margin:0}img{display:block;border:1px solid #888;background:#fff}figcaption{margin-top:6px}</style>${cells}`,
  );
  await page.screenshot({ path: dest, fullPage: true });
  await page.close();
}

const browser = await chromium.launch();
let failed = false;
const summary = [];
const checks = [];
const record = (w, name, fails, extra = "") => {
  if (fails.length) failed = true;
  checks.push(`${String(w).padStart(4)}  ${fails.length ? "FAIL" : "ok  "}  ${name}${extra ? `  (${extra})` : ""}` + fails.map((f) => `\n          - ${f}`).join(""));
};

for (const w of widths) {
  const h = SIZES[w] ?? 900;
  const dir = join(out, String(w));
  mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "no-preference", deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector("section.zoom[data-marked]", { timeout: 15000 });
  await page.waitForTimeout(2400); // the mark and its note finish drawing

  const geo = await heroGeometry(page);
  const frames = [];
  for (const p of PS) {
    await scrollToP(page, geo, p);
    const buf = await page.screenshot();
    const file = join(dir, `p${String(Math.round(p * 100)).padStart(3, "0")}.png`);
    writeFileSync(file, buf);
    const cov = coverage(buf);
    const facts = await frameFacts(page);
    if (p === 0) {
      const sheet = await checkSheet(page);
      record(w, "hero sheet: no horizontal overflow at p = 0", sheet.fails, `${sheet.columns} columns, margins ${sheet.margins.join(" / ")}px`);
      if (w <= 480) record(w, "phone hero: highlight, start here, two columns", await checkPhoneHero(page));
    }
    const dead = p <= 0.85 && cov.cells < THRESHOLD;
    const tabsEarly = p < 1 && facts.tabsVisible;
    if (dead || tabsEarly) failed = true;
    frames.push({ p, buf, cov, readout: facts.readout });
    summary.push(
      `${String(w).padStart(4)}  p=${p.toFixed(2)}  cells ${(cov.cells * 100).toFixed(1).padStart(5)}%  pixels ${(cov.pixels * 100).toFixed(1).padStart(5)}%  ${facts.readout.padEnd(10)}` +
        (p === 0 && facts.target ? `  target at ${(facts.target.x * 100).toFixed(0)}% across, ${(facts.target.y * 100).toFixed(0)}% down` : "") +
        (dead ? "  << DEAD FRAME" : "") +
        (tabsEarly ? "  << TABS VISIBLE BEFORE p=1" : ""),
    );
  }
  await strip(browser, frames, w, h, join(dir, "strip.png"));

  {
    for (const reg of ["plain", "legal"]) {
      const p2 = await ctx.newPage();
      await p2.addInitScript((r) => localStorage.setItem("alitt:register", r), reg);
      await p2.goto(BASE, { waitUntil: "networkidle" });
      await p2.evaluate(() => document.fonts.ready);
      // Walk the page so in-view effects (marks, bars) run, then come back up.
      const total = await p2.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += Math.round(h * 0.7)) {
        await p2.evaluate((yy) => window.scrollTo(0, yy), y);
        await p2.waitForTimeout(120);
      }
      await p2.waitForTimeout(1200);
      if (FULL) await p2.screenshot({ path: join(dir, `full-${reg}.png`), fullPage: true });

      record(w, `licence numbers (${reg})`, await checkLicences(p2));
      if (reg === "plain") {
        const circles = await checkCircles(p2);
        record(w, "pen circles contain their anchors", circles.fails, `${circles.count} circles`);
        const notes = await checkMarginNotes(p2);
        record(w, "margin notes: in view, in section, uncovered", notes.fails, `${notes.count} notes`);
        if (w <= 480) record(w, "phone: tick targets, SIGN HERE tab clear", await checkPhoneTargets(p2));
      }
      record(w, `no horizontal scroll (${reg})`, await checkNoHScroll(p2));
      if (reg === "plain") {
        const strip = await checkStrip(p2);
        record(w, "preview strip on top, header under it", strip.fails, strip.present ? "strip present" : "no strip in this build");
        record(w, "§ 2 groups open and close", await checkGroups(p2));
      }
      await p2.close();
    }
  }
  await ctx.close();
}

await browser.close();

// Pass-4 §3: the sheet's right edge, measured with the scrollbar a visitor's browser has.
{
  const sb = await chromium.launch({ ignoreDefaultArgs: ["--hide-scrollbars"] });
  for (const w of EDGE_WIDTHS.filter((w) => widths.includes(w))) {
    for (const reg of ["plain", "legal"]) {
      const ctx = await sb.newContext({ viewport: { width: w, height: SIZES[w] ?? 900 }, reducedMotion: "no-preference", deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      await page.addInitScript((r) => localStorage.setItem("alitt:register", r), reg);
      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForSelector("section.zoom[data-marked]", { timeout: 15000 });
      await page.waitForTimeout(800);
      const edge = await checkSheetEdge(page);
      record(w, `hero sheet right edge inside the page margin at p = 0 (${reg}, scrollbar ${edge.scrollbar}px)`, edge.fails, `${edge.columns} columns, right ${edge.right} ≤ ${edge.limit}`);
      await ctx.close();
    }
  }
  await sb.close();
}

console.log(summary.join("\n"));
console.log("\nlayout checks\n" + checks.join("\n"));
console.log(`\nframes in ${out}`);
if (failed) {
  console.error("\nshots: FAILED (a dead frame under 55% between p = 0 and 0.85, tabs visible before p = 1, or a layout check above)");
  process.exit(1);
}
console.log("shots: passed");
