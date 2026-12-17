/**
 * A fact the client has not supplied yet.
 *
 * Every business fact on the site goes through this function until the
 * client confirms it. `npm run check:content` fails while any call remains
 * in content/site.ts, and production builds run that check.
 *
 * The returned string is wrapped in ⟦ ⟧ so <Text> can render it as a
 * visibly unfinished field instead of passing it off as real copy.
 */
export const PLACEHOLDER_OPEN = "⟦";
export const PLACEHOLDER_CLOSE = "⟧";
export const PLACEHOLDER_PATTERN = /⟦([^⟧]+)⟧/g;

export function PLACEHOLDER(label: string): string {
  return `${PLACEHOLDER_OPEN}${label}${PLACEHOLDER_CLOSE}`;
}

export function isPlaceholder(value: string): boolean {
  return value.startsWith(PLACEHOLDER_OPEN) && value.endsWith(PLACEHOLDER_CLOSE);
}
