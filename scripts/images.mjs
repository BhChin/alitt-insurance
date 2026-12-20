/**
 * Build-time image step (pass-5 brief §2, §3, §6). Run by hand: node scripts/images.mjs
 *
 * Reads the untouched originals in assets-source/alitt (gathered from the
 * agency's own site, see MANIFEST.md there) and writes what the site serves:
 *
 *   public/images/logo.png        the full lockup, downscaled (hero masthead)
 *   public/images/logo-mark.png   the wave mark alone, downscaled (header)
 *   app/icon.png, app/apple-icon.png, public/icons/icon-512.png
 *                                 the wave mark as site icons
 *   public/images/portrait-<id>.jpg          crop only (the untreated copy)
 *   public/images/portrait-<id>-print.png    the same crop in one ink: greyscale,
 *                                            contrast lifted a little, normalised
 *   content/images.json                      pixel sizes, for next/image
 *
 * Photos of real people are cropped, levelled and colour-treated, never
 * enlarged, sharpened, retouched or generated (brief §0.2). The crops stay
 * at the source's own pixel size.
 */
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";

const SRC = "assets-source/alitt";
mkdirSync("public/images", { recursive: true });
mkdirSync("public/icons", { recursive: true });
const sizes = {};

async function record(key, file) {
  const m = await sharp(file).metadata();
  sizes[key] = { src: file.replace(/^public/, ""), width: m.width, height: m.height };
}

/* ---------------------------------------------------------------- logo */

const logo = sharp(`${SRC}/logo-png.png`);
const { width: LW, height: LH } = await logo.metadata();

// Find the transparent gap between the mark and the wordmark: rows with no ink.
const alpha = await logo.clone().extractChannel("alpha").raw().toBuffer();
const rowInk = Array.from({ length: LH }, (_, y) => {
  let n = 0;
  for (let x = 0; x < LW; x++) if (alpha[y * LW + x] > 40) n++;
  return n;
});
let markBottom = -1;
for (let y = Math.round(LH * 0.5); y < LH; y++) {
  if (rowInk[y] === 0) {
    markBottom = y;
    break;
  }
}
if (markBottom < 0) throw new Error("no gap between mark and wordmark found");
// Two steps: in one pipeline sharp trims before it extracts, and the trimmed width no longer matches.
const markArea = await logo.clone().extract({ left: 0, top: 0, width: LW, height: markBottom }).toBuffer();
const mark = await sharp(markArea).trim().toBuffer();
const mm = await sharp(mark).metadata();
console.log(`logo ${LW}x${LH}; mark ${mm.width}x${mm.height} (wordmark starts below y=${markBottom})`);

await sharp(`${SRC}/logo-png.png`).trim().resize({ width: 480 }).png({ compressionLevel: 9, palette: true }).toFile("public/images/logo.png");
await sharp(mark).resize({ height: 120 }).png({ compressionLevel: 9, palette: true }).toFile("public/images/logo-mark.png");
await record("logo", "public/images/logo.png");
await record("logoMark", "public/images/logo-mark.png");

async function squareIcon(size, pad, background, out) {
  const inner = size - pad * 2;
  const buf = await sharp(mark).resize({ width: inner, height: inner, fit: "inside" }).toBuffer();
  const m = await sharp(buf).metadata();
  await sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: buf, left: Math.round((size - m.width) / 2), top: Math.round((size - m.height) / 2) }])
    .png({ compressionLevel: 9, palette: true })
    .toFile(out);
}
await squareIcon(64, 4, { r: 0, g: 0, b: 0, alpha: 0 }, "app/icon.png");
await squareIcon(180, 22, "#FFFFFF", "app/apple-icon.png");
await squareIcon(512, 64, "#FFFFFF", "public/icons/icon-512.png");

/* ----------------------------------------------------------- portraits */

/**
 * Each source is a 226×293 JPEG with a sky-blue picture frame and a
 * handwritten name baked in, and the whole thing (frame and photo together)
 * is tilted a degree or two. The crop is the photograph inside the frame:
 * the frame's inner edge is measured, the image is levelled by that angle,
 * the inner rectangle is measured again, and a 4:5 window is cut from it,
 * centred, biased slightly upward where the faces are. No scaling.
 */
const PORTRAITS = [
  { id: "party-1", file: "profile_beth.jpg" },
  { id: "party-2", file: "profile_andrew.jpg" },
];

const isBlue = (d, i) => d[i] < 110 && d[i + 1] > 140 && d[i + 2] > 190;

/** Inner edges of the frame, per row (x) and per column (y), on an RGBA buffer. */
function innerEdges(data, W, H, C) {
  const rows = [];
  for (let y = 0; y < H; y++) {
    let x = 0;
    while (x < W && !isBlue(data, (y * W + x) * C)) x++;
    if (x >= W) continue;
    while (x < W && isBlue(data, (y * W + x) * C)) x++;
    const left = x;
    x = W - 1;
    while (x >= 0 && !isBlue(data, (y * W + x) * C)) x--;
    while (x >= 0 && isBlue(data, (y * W + x) * C)) x--;
    const right = x;
    if (right - left > W * 0.3) rows.push({ y, left, right });
  }
  const cols = [];
  for (let x = 0; x < W; x++) {
    let y = 0;
    while (y < H && !isBlue(data, (y * W + x) * C)) y++;
    if (y >= H) continue;
    while (y < H && isBlue(data, (y * W + x) * C)) y++;
    const top = y;
    y = H - 1;
    while (y >= 0 && !isBlue(data, (y * W + x) * C)) y--;
    while (y >= 0 && isBlue(data, (y * W + x) * C)) y--;
    const bottom = y;
    if (bottom - top > H * 0.3) cols.push({ x, top, bottom });
  }
  return { rows, cols };
}

for (const p of PORTRAITS) {
  const file = `${SRC}/${p.file}`;
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;
  const { rows } = innerEdges(data, W, H, C);
  // Tilt from the inner left edge, least squares over the middle of the frame.
  const mid = rows.slice(Math.round(rows.length * 0.2), Math.round(rows.length * 0.8));
  const n = mid.length;
  const my = mid.reduce((a, r) => a + r.y, 0) / n;
  const mx = mid.reduce((a, r) => a + r.left, 0) / n;
  const slope = mid.reduce((a, r) => a + (r.y - my) * (r.left - mx), 0) / mid.reduce((a, r) => a + (r.y - my) ** 2, 0);
  const deg = (Math.atan(slope) * 180) / Math.PI;

  const level = await sharp(file).rotate(deg, { background: { r: 255, g: 255, b: 255, alpha: 0 } }).png().toBuffer();
  const lv = await sharp(level).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const e2 = innerEdges(lv.data, lv.info.width, lv.info.height, lv.info.channels);
  // Once level, the inner edges are constant along the middle of each side; the
  // rows and columns near the corners (short chords, the baked-in name) are left out.
  const middle = (list) => list.slice(Math.round(list.length * 0.25), Math.round(list.length * 0.75));
  const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
  const inset = 3;
  const box = {
    left: median(middle(e2.rows).map((r) => r.left)) + inset,
    right: median(middle(e2.rows).map((r) => r.right)) - inset,
    top: median(middle(e2.cols).map((c) => c.top)) + inset,
    bottom: median(middle(e2.cols).map((c) => c.bottom)) - inset,
  };
  const bw = box.right - box.left;
  const bh = box.bottom - box.top;
  const cw = Math.min(bw, Math.floor(bh * 0.8));
  const ch = Math.floor(cw * 1.25);
  const crop = {
    left: box.left + Math.floor((bw - cw) / 2),
    top: box.top + Math.floor((bh - ch) * 0.35),
    width: cw,
    height: ch,
  };
  console.log(`portrait ${p.id}: tilt ${deg.toFixed(2)}°, inner ${bw}x${bh}, crop ${cw}x${ch} at ${crop.left},${crop.top}`);

  const plain = sharp(level).extract(crop).flatten({ background: "#ffffff" });
  await plain.clone().jpeg({ quality: 88, mozjpeg: true }).toFile(`public/images/portrait-${p.id}.jpg`);
  await plain
    .clone()
    .greyscale()
    .normalise({ lower: 2, upper: 99 })
    .linear(1.12, -(128 * 0.12))
    .png({ compressionLevel: 9, palette: true, colours: 64 })
    .toFile(`public/images/portrait-${p.id}-print.png`);
  await record(p.id, `public/images/portrait-${p.id}-print.png`);
}

writeFileSync("content/images.json", JSON.stringify(sizes, null, 2) + "\n");
console.log("wrote content/images.json");
