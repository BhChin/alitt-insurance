import { Fragment } from "react";
import { PLACEHOLDER_PATTERN } from "@/content/placeholder";

/**
 * Renders a content string, marking any unfilled PLACEHOLDER() visibly.
 * No hooks, so it works in server and client components alike.
 */
export function Text({ children }: { children: string }) {
  const parts = children.split(PLACEHOLDER_PATTERN);
  if (parts.length === 1) return <>{children}</>;
  // split() with a capture group alternates: text, label, text, label, ...
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="placeholder" data-placeholder>
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Plain-text version for places that can't hold markup (aria labels, the fine-print texture). */
export function stripPlaceholders(value: string): string {
  return value.replace(PLACEHOLDER_PATTERN, (_, label: string) => `[${label}]`);
}
