import { formCode } from "@/content/site";

/** Bottom-left of every section: FORM AL-003 (12/26). */
export function FormCode({ n, className = "" }: { n: number; className?: string }) {
  return <p className={`furniture ${className}`}>{formCode(n)}</p>;
}
