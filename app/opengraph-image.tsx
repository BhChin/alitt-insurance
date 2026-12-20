import { ImageResponse } from "next/og";
import { copy, facts } from "@/content/site";

/**
 * Open Graph and Twitter share image (pass-5 brief §6): white ground, the
 * plain-English headline in Besley with the highlighter under "big print",
 * and the agency name in mono at the bottom left. The font files in
 * app/fonts are loaded explicitly: next/og renders with its own engine and
 * never sees the page's web fonts.
 *
 * Edge runtime on purpose: it is where next/og's `fetch(new URL(font,
 * import.meta.url))` pattern works, and the node build of @vercel/og fails
 * to load on Windows (fileURLToPath on a relative URL) during `next build`.
 */
export const runtime = "edge";
export const alt = copy.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#101214";
const HIGHLIGHTER = "#FFE83D";

export default async function OpenGraphImage() {
  const [besley, mono] = await Promise.all([
    fetch(new URL("./fonts/besley-400.ttf", import.meta.url)).then((r) => r.arrayBuffer()),
    fetch(new URL("./fonts/plex-mono-500.ttf", import.meta.url)).then((r) => r.arrayBuffer()),
  ]);

  // Words, so the renderer can wrap them; the knockout words carry the stroke,
  // and trailing punctuation stays outside it, as on the page.
  const text = copy.hero.headline.plain;
  const k = copy.hero.knockout;
  const at = text.indexOf(k);
  const words = text.split(" ").map((raw, i, all) => {
    const start = all.slice(0, i).join(" ").length + (i ? 1 : 0);
    const hl = at >= 0 && start >= at && start < at + k.length;
    const m = hl ? raw.match(/^(.*?)([.,;:!?]*)$/) : null;
    return { w: m ? m[1] : raw, tail: m ? m[2] : "", hl };
  });
  const stroke = `linear-gradient(to bottom, transparent 54%, ${HIGHLIGHTER} 54%, ${HIGHLIGHTER} 92%, transparent 92%)`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          color: INK,
          padding: "76px 84px 68px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontFamily: "Besley",
            fontSize: 96,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            maxWidth: 1000,
          }}
        >
          {words.map(({ w, tail, hl }, i) => (
            <span key={i} style={{ display: "flex", marginRight: 26 }}>
              {/* Only set when used: the renderer rejects an undefined style value. */}
              <span style={hl ? { backgroundImage: stroke } : {}}>{w}</span>
              {tail ? <span>{tail}</span> : null}
            </span>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: "IBM Plex Mono",
            fontSize: 26,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          <span>{facts.agencyName}</span>
          <span style={{ borderTop: `2px solid ${INK}`, width: 520 }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Besley", data: besley, weight: 400, style: "normal" },
        { name: "IBM Plex Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
