"use client";

import { useRegister } from "./RegisterProvider";
import { useCopy } from "./Copy";

/**
 * LEGALESE | PLAIN ENGLISH. A real switch: role="switch", aria-checked = Plain English on.
 */
export function RegisterSwitch() {
  const { register, toggle } = useRegister();
  const t = useCopy();
  const plain = register === "plain";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={plain}
      aria-label="Plain English"
      onClick={toggle}
      className="furniture group inline-flex items-stretch whitespace-nowrap border border-ink text-ink"
    >
      <span
        aria-hidden="true"
        className={`px-1.5 py-1.5 sm:px-3 ${plain ? "" : "bg-ink text-paper-original"}`}
      >
        {t("header.legalLabel")}
      </span>
      <span aria-hidden="true" className={`px-1.5 py-1.5 sm:px-3 ${plain ? "bg-ink text-paper-original" : ""}`}>
        {t("header.plainLabel")}
      </span>
    </button>
  );
}
