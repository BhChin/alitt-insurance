import type { ReactNode } from "react";

type FieldBoxProps = {
  label: ReactNode;
  children: ReactNode;
  /** When set, the label becomes a real <label for>. */
  htmlFor?: string;
  className?: string;
  valueClassName?: string;
  /**
   * The value writes itself in, left to right, the first time the box comes
   * into view (pass-3 brief B4), as if someone were completing the form.
   * Off for boxes holding inputs. Placeholders never animate (CSS skips any
   * value that contains one), and nothing does under reduced motion.
   */
  reveal?: boolean;
};

/**
 * Field box: 1px ink border, tiny mono label pinned top-left inside, value below.
 * Wraps form inputs too; the whole box shows the focus ring.
 */
export function FieldBox({ label, children, htmlFor, className = "", valueClassName = "", reveal = true }: FieldBoxProps) {
  const Label = htmlFor ? "label" : "span";
  return (
    <div
      className={`relative flex flex-col border border-ink px-3 pb-2.5 pt-2 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-pen ${className}`}
    >
      <Label htmlFor={htmlFor} className="furniture block">
        {label}
      </Label>
      <div className={`mt-1.5 ${reveal ? "field-value" : ""} ${valueClassName}`} data-draw={reveal ? "" : undefined}>
        {children}
      </div>
    </div>
  );
}
