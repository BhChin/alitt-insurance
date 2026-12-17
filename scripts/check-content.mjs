#!/usr/bin/env node
/**
 * Fails while any PLACEHOLDER() call remains in content/.
 *
 *   npm run check:content          always strict: exits 1 if any remain.
 *   build (--production-only)      strict only for production builds
 *                                  (VERCEL_ENV=production, or CONTENT_STRICT=1).
 *                                  Preview and local builds print a count and continue.
 *   ALLOW_PLACEHOLDERS=1            explicit, per-deploy opt-out for a production
 *                                  build the owner has asked to ship with
 *                                  placeholders showing (e.g. a client review link):
 *                                  `vercel deploy --prod --build-env ALLOW_PLACEHOLDERS=1`
 */
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const contentDir = join(root, "content");
const productionOnly = process.argv.includes("--production-only");
const isProduction = process.env.VERCEL_ENV === "production" || process.env.CONTENT_STRICT === "1";
const allowed = productionOnly && process.env.ALLOW_PLACEHOLDERS === "1";
const strict = (!productionOnly || isProduction) && !allowed;

const CALL = /PLACEHOLDER\(\s*(["'`])((?:\\.|(?!\1).)*)\1\s*\)/g;

const found = [];
for (const name of readdirSync(contentDir)) {
  if (!name.endsWith(".ts") || name === "placeholder.ts") continue;
  const file = join(contentDir, name);
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const m of line.matchAll(CALL)) {
      found.push({ file: relative(root, file), line: i + 1, label: m[2] });
    }
  });
}

if (found.length === 0) {
  console.log("check:content  no placeholders remain.");
  process.exit(0);
}

const unique = new Set(found.map((f) => f.label));
if (!strict) {
  console.log(
    `check:content  ${found.length} placeholders (${unique.size} distinct) remain. ` +
      (allowed ? "Allowed by ALLOW_PLACEHOLDERS=1: they will show on this build. " : "Allowed outside production; ") +
      "run `npm run check:content` for the list.",
  );
  process.exit(0);
}

console.error(`check:content  ${found.length} placeholders remain:\n`);
for (const f of found) console.error(`  ${f.file}:${f.line}  ${f.label}`);
console.error("\nReplace each with client-supplied copy before a production build.");
process.exit(1);
