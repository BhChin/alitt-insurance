import type { InputHTMLAttributes } from "react";

/**
 * Square ink checkbox ticked with a hand-drawn pen X. A real
 * <input type="checkbox">, visually replaced, so it works without JavaScript.
 * The two strokes draw in with stroke-dashoffset (CSS: .pen-tick in globals.css);
 * reduced-motion visitors get the finished X immediately.
 */
export function Checkbox(props: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const { className = "", ...rest } = props;
  return (
    <span className={`relative inline-grid h-7 w-7 shrink-0 place-items-center ${className}`}>
      {/* The hit area reaches 8px past the 28px box on every side: a 44px target. */}
      <input type="checkbox" className="peer absolute -inset-2 z-[1] h-11 w-11 cursor-pointer opacity-0" {...rest} />
      <span
        aria-hidden="true"
        className="pointer-events-none h-6 w-6 border border-ink bg-paper-original peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pen"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pen-tick pointer-events-none absolute -inset-0.5 h-8 w-8 text-pen"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        {/* Slightly uneven strokes, the second overshooting, like a quick hand. */}
        <path pathLength={1} d="M4.2 5.4c3.1 2.6 6.6 6.4 9.4 9.6 1.9 2.2 3.6 3.9 5.6 5.1" />
        <path pathLength={1} d="M19.6 3.8c-2.8 2.4-5.9 6-8.6 9.4-2.2 2.8-4.1 5.3-6.3 7.4" />
      </svg>
    </span>
  );
}
