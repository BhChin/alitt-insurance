import Image from "next/image";

type PortraitProps = {
  src: string;
  width: number;
  height: number;
  /** The person's name and role, nothing more (pass-5 brief §3). */
  alt: string;
};

/**
 * A photograph attached to the form (pass-5 brief §3): the one-ink print of
 * the agency's own photo, multiplied over the pink sheet so the paper shows
 * through like a photocopy, a fine dot screen over it, a 1px ink border, a
 * 1px contact line, a drawn staple at the top, and a 1.5° tilt. In Legalese
 * the tilt and the staple go and it sits square (CSS: .portrait in globals.css).
 *
 * Shown at the file's own pixel size: the agency's photos are small (under
 * 150px wide) and are never enlarged.
 */
export function Portrait({ src, width, height, alt }: PortraitProps) {
  return (
    <figure className="portrait" style={{ width }}>
      <svg aria-hidden="true" className="portrait-staple" width="20" height="8" viewBox="0 0 20 8">
        <path d="M1.5 8V3A1.8 1.8 0 0 1 3.3 1.2h13.4A1.8 1.8 0 0 1 18.5 3v5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      </svg>
      <Image src={src} width={width} height={height} alt={alt} unoptimized className="portrait-img" />
    </figure>
  );
}
