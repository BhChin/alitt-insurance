/**
 * Layout regression checks for `npm run shots` (pass-3 brief A4, A5, B7).
 * Each check runs inside the page and returns a list of failures (strings).
 * Empty list = pass.
 */

/** A1/A5: every pen circle contains what it circles; a wrapped phrase gets underlines, never a circle. */
export function checkCircles(page) {
  return page.evaluate(() => {
    const fails = [];
    const ctx = document.createElement("canvas").getContext("2d");
    const marks = Array.from(document.querySelectorAll(".pen-mark.pen-circle")).filter((el) => el.getClientRects().length);
    for (const el of marks) {
      const label = `circle "${el.textContent.trim().slice(0, 40)}"`;
      if (!el.hasAttribute("data-measured")) {
        fails.push(`${label}: never measured`);
        continue;
      }
      // Line boxes, merged per line (as PenMark does).
      const lines = [];
      for (const r of el.getClientRects()) {
        if (r.width < 1) continue;
        const same = lines.find((l) => Math.abs(l.top - r.top) < 3);
        if (same) {
          same.left = Math.min(same.left, r.left);
          same.right = Math.max(same.right, r.right);
        } else lines.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
      }
      const loops = el.querySelectorAll(".pen-mark-loop");
      const unders = el.querySelectorAll(".pen-mark-line");
      if (lines.length > 1) {
        if (loops.length) fails.push(`${label}: wraps onto ${lines.length} lines but still draws a circle`);
        if (unders.length !== lines.length) fails.push(`${label}: ${lines.length} lines but ${unders.length} underlines`);
        continue;
      }
      if (loops.length !== 1) {
        fails.push(`${label}: one line but ${loops.length} circles`);
        continue;
      }
      // The anchor's box: its line box across, and the ink of its glyphs down (the
      // inline box of Besley is far taller than a line, so it overlaps neighbours).
      const cs = getComputedStyle(el);
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = ctx.measureText(el.textContent);
      const l = lines[0];
      const fontBox = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
      const baseline = l.top + (l.bottom - l.top - fontBox) / 2 + m.fontBoundingBoxAscent;
      const anchor = { left: l.left, right: l.right, top: baseline - m.actualBoundingBoxAscent, bottom: baseline + m.actualBoundingBoxDescent };
      const p = loops[0].querySelector("path").getBoundingClientRect();
      const tol = 1;
      if (p.left > anchor.left + tol || p.right < anchor.right - tol || p.top > anchor.top + tol || p.bottom < anchor.bottom - tol) {
        fails.push(
          `${label}: circle ${[p.left, p.top, p.right, p.bottom].map(Math.round)} does not contain anchor ${[anchor.left, anchor.top, anchor.right, anchor.bottom].map(Math.round)}`,
        );
      }
    }
    return { count: marks.length, fails };
  });
}

/**
 * A2/A5: every margin note sits inside the viewport width and inside its own
 * section below the top padding, and nothing covers its centre. Each note is
 * scrolled to the middle of the screen first (clear of the fixed header).
 */
export async function checkMarginNotes(page) {
  const count = await page.evaluate(() => {
    const notes = Array.from(document.querySelectorAll(".margin-note")).filter((n) => n.getClientRects().length);
    notes.forEach((n, i) => n.setAttribute("data-check-note", String(i)));
    return notes.length;
  });
  // Notes ignore the pointer on purpose; let elementFromPoint see them for the check.
  const style = await page.addStyleTag({ content: ".margin-note, .margin-note * { pointer-events: auto !important; }" });
  const fails = [];
  for (let i = 0; i < count; i++) {
    // Twice: measured from mid-peel, a sheet's transform shifts the note; once it settles, aim again.
    for (let pass = 0; pass < 2; pass++) {
      await page.evaluate((i) => {
        const n = document.querySelector(`[data-check-note="${i}"]`);
        const r = n.getBoundingClientRect();
        window.scrollTo(0, Math.max(0, r.top + window.scrollY - window.innerHeight / 2 + r.height / 2));
      }, i);
      await page.waitForTimeout(500);
    }
    const f = await page.evaluate((i) => {
      const n = document.querySelector(`[data-check-note="${i}"]`);
      const text = n.querySelector(".note-text");
      const label = `note "${text.textContent.trim()}"`;
      const out = [];
      const r = text.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      if (r.left < 0 || r.right > vw) out.push(`${label}: outside the viewport width (${Math.round(r.left)}–${Math.round(r.right)} of ${vw})`);
      // Its clause: the § section (they carry ids), not an inner <section> such as the carrier schedule.
      const section = n.closest("section[id]");
      if (section) {
        const s = section.getBoundingClientRect();
        const padTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
        if (r.top < s.top + padTop - 1 || r.bottom > s.bottom || r.left < s.left || r.right > s.right) {
          out.push(`${label}: not inside its section below the top padding`);
        }
      }
      const header = document.querySelector("header")?.getBoundingClientRect();
      if (header && r.top < header.bottom) out.push(`${label}: under the fixed header`);
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const hit = document.elementFromPoint(cx, cy);
      if (!hit || !n.contains(hit)) {
        const who = hit ? `${hit.tagName.toLowerCase()}.${String(hit.className).split(" ").slice(0, 2).join(".")}` : "nothing";
        out.push(`${label}: covered at its centre (${Math.round(cx)}, ${Math.round(cy)}; scrollY ${Math.round(window.scrollY)}) by ${who}`);
      }
      return out;
    }, i);
    fails.push(...f);
  }
  await style.evaluate((el) => el.remove());
  return { count, fails };
}

/** A3/A5: at p = 0 the hero sheet has no horizontal overflow: whole columns, equal side margins. */
export function checkSheet(page) {
  return page.evaluate(() => {
    const fails = [];
    const vw = document.documentElement.clientWidth;
    const sheet = document.querySelector(".zoom-l0 .sheet").getBoundingClientRect();
    if (sheet.left < -0.5 || sheet.right > vw + 0.5) fails.push(`sheet runs off the side: ${Math.round(sheet.left)}–${Math.round(sheet.right)} of ${vw}`);
    const body = document.querySelector(".zoom-l0 .sheet-body");
    const b = body.getBoundingClientRect();
    if (getComputedStyle(body).overflowX === "visible") fails.push("sheet body does not clip overflow columns");
    // Visible text: line boxes whose left edge is inside the body box.
    let minL = Infinity;
    let maxR = -Infinity;
    const cols = new Set();
    for (const p of body.querySelectorAll("p")) {
      for (const r of p.getClientRects()) {
        if (r.width < 1 || r.left >= b.right - 1 || r.top >= b.bottom) continue;
        minL = Math.min(minL, r.left);
        maxR = Math.max(maxR, r.right);
        cols.add(Math.round(r.left));
      }
    }
    if (maxR > b.right + 1) fails.push(`a visible column ends past the sheet body (${Math.round(maxR)} > ${Math.round(b.right)})`);
    if (maxR > vw) fails.push(`text runs past the viewport (${Math.round(maxR)} > ${vw})`);
    const left = minL - sheet.left;
    const right = sheet.right - maxR;
    if (Math.abs(left - right) > 6) fails.push(`unequal side margins: ${left.toFixed(1)}px left, ${right.toFixed(1)}px right`);
    return { fails, columns: cols.size, margins: [left.toFixed(1), right.toFixed(1)] };
  });
}

/** A4: the licence numbers, character for character, wherever they appear. */
export function checkLicences(page) {
  return page.evaluate(() => {
    const want = { "party-1": "0752419", "party-2": "0H10320" };
    const fails = [];
    for (const [id, value] of Object.entries(want)) {
      for (const sel of [`[data-licence="${id}"]`, `[data-licence-footer="${id}"]`]) {
        const el = document.querySelector(sel);
        const got = el?.textContent?.trim();
        if (got !== value) fails.push(`${sel}: "${got}" should be "${value}"`);
      }
    }
    return fails;
  });
}

/** B7: no horizontal scroll anywhere on the page. Sampled down the whole page. */
export async function checkNoHScroll(page) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = await page.evaluate(() => window.innerHeight);
  const fails = [];
  for (let y = 0; y < total; y += vh) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(60);
    const over = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const sw = document.documentElement.scrollWidth;
      if (sw <= vw) return null;
      // Name the widest offender in view.
      let worst = null;
      for (const el of document.body.querySelectorAll("*")) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight || r.right <= vw + 0.5) continue;
        if (getComputedStyle(el).position === "fixed") continue;
        if (!worst || r.right > worst.r) worst = { r: r.right, what: `${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 3).join(".")}` };
      }
      return `scrollWidth ${sw} > ${vw}${worst ? ` (${worst.what} to ${Math.round(worst.r)})` : ""}`;
    });
    if (over) fails.push(`at y=${y}: ${over}`);
  }
  return [...new Set(fails)];
}

/**
 * B7, phones: the hero's highlight and "start here" are on screen at p = 0
 * without scrolling, and the sheet shows two columns.
 */
export function checkPhoneHero(page) {
  return page.evaluate(() => {
    const fails = [];
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const inView = (r) => r.left >= 0 && r.right <= vw && r.top >= 0 && r.bottom <= vh;
    const target = Array.from(document.querySelectorAll(".zoom-l0 [data-zoom-target]")).find((e) => e.getClientRects().length);
    if (!target || !inView(target.getBoundingClientRect())) fails.push("the highlighted sentence is not fully on screen at p = 0");
    const note = document.querySelector(".zoom-note .note-text");
    if (!note || !inView(note.getBoundingClientRect())) fails.push('"start here" is not fully on screen at p = 0');
    const body = document.querySelector(".zoom-l0 .sheet-body");
    const b = body.getBoundingClientRect();
    const cols = new Set();
    for (const p of body.querySelectorAll("p"))
      for (const r of p.getClientRects()) if (r.width > 1 && r.left < b.right - 1 && r.top < b.bottom) cols.add(Math.round(r.left));
    if (cols.size !== 2) fails.push(`the sheet shows ${cols.size} columns, not 2`);
    return fails;
  });
}

/**
 * B7, phones: the folded SIGN HERE tab covers no form field and not the § 2
 * slip; every coverage tick target is at least 44px square.
 */
export async function checkPhoneTargets(page) {
  const fails = [];
  // Tick one line so the slip shows, then check it against the tab while § 2 is in view.
  await page.evaluate(() => document.querySelector("#coverages table")?.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(500);
  await page.locator('input[name="coverage"]').first().check();
  await page.waitForTimeout(500);
  const r1 = await page.evaluate(() => {
    const out = [];
    const tab = document.querySelector("summary.sign-tab")?.getBoundingClientRect();
    const hit = (a, b) => a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    const slip = document.querySelector(".cov-slip")?.getBoundingClientRect();
    if (hit(tab, slip)) out.push("the SIGN HERE tab overlaps the § 2 slip");
    for (const input of document.querySelectorAll('input[name="coverage"]')) {
      if (!input.getClientRects().length) continue;
      const r = input.getBoundingClientRect();
      if (r.width < 44 || r.height < 44) out.push(`tick target ${input.value} is ${Math.round(r.width)}×${Math.round(r.height)}, under 44px`);
    }
    return out;
  });
  fails.push(...r1);
  await page.locator('input[name="coverage"]').first().uncheck();

  // The § 6 fields, each scrolled into view: the fixed tab must not sit over any of them.
  const n = await page.evaluate(() => document.querySelectorAll("#signatures form .relative.flex.flex-col").length);
  for (let i = 0; i < n; i++) {
    const f = await page.evaluate((i) => {
      const box = document.querySelectorAll("#signatures form .relative.flex.flex-col")[i];
      box.scrollIntoView({ block: "center" });
      const a = box.getBoundingClientRect();
      const t = document.querySelector("summary.sign-tab")?.getBoundingClientRect();
      const overlap = t && a.left < t.right && t.left < a.right && a.top < t.bottom && t.top < a.bottom;
      return overlap ? `the SIGN HERE tab covers § 6 field ${i + 1}` : null;
    }, i);
    if (f) fails.push(f);
  }
  return fails;
}

/**
 * Pass-4 §3: at p = 0 the rightmost visible column of the hero sheet ends
 * inside the viewport minus the page margin (the sheet's own side padding),
 * so only whole columns show. Run in a browser with real scrollbars, so the
 * viewport is what a visitor's is.
 */
export function checkSheetEdge(page) {
  return page.evaluate(() => {
    const fails = [];
    const vw = document.documentElement.clientWidth;
    const sheet = document.querySelector(".zoom-l0 .sheet").getBoundingClientRect();
    const body = document.querySelector(".zoom-l0 .sheet-body");
    const b = body.getBoundingClientRect();
    const margin = b.left - sheet.left;
    let maxR = -Infinity;
    const cols = new Set();
    for (const p of body.querySelectorAll("p")) {
      for (const r of p.getClientRects()) {
        if (r.width < 1 || r.left >= b.right - 1 || r.top >= b.bottom) continue;
        maxR = Math.max(maxR, r.right);
        cols.add(Math.round(r.left));
      }
    }
    const limit = vw - margin;
    if (maxR > limit + 0.5) fails.push(`rightmost column ends at ${maxR.toFixed(1)}, past the viewport minus the page margin (${vw} − ${margin.toFixed(1)} = ${limit.toFixed(1)})`);
    if (document.documentElement.scrollWidth > vw) fails.push(`horizontal overflow: scrollWidth ${document.documentElement.scrollWidth} > ${vw}`);
    return { fails, columns: cols.size, right: maxR.toFixed(1), limit: limit.toFixed(1), scrollbar: window.innerWidth - vw };
  });
}

/** Pass-4 §6: the three § 2 groups open and close, and show their rows when open. */
export async function checkGroups(page) {
  const fails = [];
  const n = await page.evaluate(() => document.querySelectorAll("details.cov-group").length);
  if (n !== 3) fails.push(`${n} coverage groups, not 3`);
  for (let i = 0; i < n; i++) {
    const summary = page.locator("details.cov-group summary").nth(i);
    await summary.scrollIntoViewIfNeeded();
    await summary.click();
    await page.waitForTimeout(250);
    const open = await page.evaluate((i) => {
      const d = document.querySelectorAll("details.cov-group")[i];
      const rows = Array.from(d.querySelectorAll("tr.cov-row")).filter((r) => r.getClientRects().length);
      const count = d.querySelector(".cov-group-count");
      return { open: d.open, rows: rows.length, expected: d.querySelectorAll("tr.cov-row").length, countHidden: !count || getComputedStyle(count).display === "none" };
    }, i);
    if (!open.open) fails.push(`group ${i + 1} did not open`);
    if (open.rows !== open.expected || open.rows === 0) fails.push(`group ${i + 1} open shows ${open.rows} of ${open.expected} rows`);
    await summary.click();
    await page.waitForTimeout(250);
    const closed = await page.evaluate((i) => document.querySelectorAll("details.cov-group")[i].open, i);
    if (closed) fails.push(`group ${i + 1} did not close`);
  }
  return fails;
}

/** Pass-4 §1/§6: the preview strip, when present, is on top and the SIGN HERE tab stays clear of it. */
export function checkStrip(page) {
  return page.evaluate(() => {
    const fails = [];
    const strip = document.querySelector(".preview-strip");
    if (!strip) return { present: false, fails };
    const r = strip.getBoundingClientRect();
    if (r.top !== 0 || r.height < 18) fails.push(`strip at top ${r.top}, height ${r.height}`);
    const hit = document.elementFromPoint(window.innerWidth / 2, r.height / 2);
    if (!hit || !strip.contains(hit)) fails.push(`strip covered at its centre by ${hit ? hit.tagName.toLowerCase() : "nothing"}`);
    const header = document.querySelector("header")?.getBoundingClientRect();
    if (header && header.top < r.bottom - 0.5) fails.push(`header (top ${header.top}) sits under the strip (bottom ${r.bottom})`);
    const tab = document.querySelector("summary.sign-tab")?.getBoundingClientRect();
    if (tab && tab.getClientRects && tab.top < r.bottom) fails.push("the SIGN HERE tab reaches into the strip");
    return { present: true, fails };
  });
}
