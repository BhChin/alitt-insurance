import { targetNotice } from "@/content/fineprint";
import { HeroTarget } from "./HeroTarget";
import { sheetParagraphs, TARGET_SLOTS } from "./FineSheet";

/**
 * Zoom Layer 1 (desktop and tablet only): the text around the target
 * sentence at 44px, as a wall of lines wider and taller than the screen,
 * cropped on all four sides. The target row is built so the sentence sits
 * dead centre of the wall, so there is always text on every side of it
 * however far the camera has panned.
 *
 * Reading order is kept: rows above run backwards from the sentence, rows
 * below run forwards, using the same text the sheet has around the notice.
 */

const ROWS_EACH_SIDE = 17;
/** Characters per full row; the wall is 110em wide, so rows overflow it slightly on both sides. */
const ROW = 240;
const HALF = 130;

const flat = (i: number) => {
  const p = sheetParagraphs[i];
  return (p.heading ? `${p.heading.toUpperCase()} ` : "") + p.text;
};

const slot = TARGET_SLOTS.desktop;
const beforeText = [
  ...sheetParagraphs.slice(0, slot).map((_, i) => flat(i)),
  `${targetNotice.heading.toUpperCase()} ${targetNotice.before}`,
].join(" ");
const afterText = [targetNotice.after, ...sheetParagraphs.slice(slot).map((_, i) => flat(slot + i))].join(" ");

/** Cut `text` into word-aligned pieces of about `size` chars, from the end backwards. */
function chunksBackward(text: string, first: number, size: number, count: number) {
  const out: string[] = [];
  let end = text.length;
  for (let n = 0; n < count && end > 0; n++) {
    const want = n === 0 ? first : size;
    let start = Math.max(0, end - want);
    const sp = text.indexOf(" ", start);
    if (start > 0 && sp > 0 && sp < end) start = sp + 1;
    out.push(text.slice(start, end).trim());
    end = start;
  }
  return out;
}

function chunksForward(text: string, first: number, size: number, count: number) {
  const out: string[] = [];
  let start = 0;
  for (let n = 0; n < count && start < text.length; n++) {
    const want = n === 0 ? first : size;
    let end = Math.min(text.length, start + want);
    const sp = text.lastIndexOf(" ", end);
    if (end < text.length && sp > start) end = sp;
    out.push(text.slice(start, end).trim());
    start = end + 1;
  }
  return out;
}

const above = chunksBackward(beforeText, HALF, ROW, ROWS_EACH_SIDE + 1); // [0] is the target row's left half
const below = chunksForward(afterText, HALF, ROW, ROWS_EACH_SIDE + 1); // [0] is the target row's right half

export function TextWall() {
  const rowsAbove = above.slice(1).reverse();
  const rowsBelow = below.slice(1);
  return (
    <div aria-hidden="true" className="wall">
      {rowsAbove.map((t, i) => (
        <p key={`a${i}`} className="wall-row">
          <span>{t}</span>
        </p>
      ))}
      <p className="wall-row wall-target">
        <span className="wall-left">
          <span>{above[0]}</span>
        </span>
        <span className="wall-mid">
          &nbsp;
          <HeroTarget />
          &nbsp;
        </span>
        <span className="wall-right">
          <span>{below[0]}</span>
        </span>
      </p>
      {rowsBelow.map((t, i) => (
        <p key={`b${i}`} className="wall-row">
          <span>{t}</span>
        </p>
      ))}
    </div>
  );
}
