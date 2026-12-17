"use client";

import { createElement, Fragment, type ReactNode } from "react";
import { Circle, Highlight, Underline } from "@/components/annotate/Marks";
import { copy, type Reg, type Register } from "@/content/site";
import { useRegister } from "./RegisterProvider";
import { Text } from "./Text";

/* Dot-paths to every Register pair in `copy` (arrays excluded: pass those via `value`). */
type Paths<T, P extends string = ""> = T extends Reg
  ? P
  : T extends readonly unknown[]
    ? never
    : T extends object
      ? { [K in keyof T & string]: Paths<T[K], P extends "" ? K : `${P}.${K}`> }[keyof T & string]
      : never;

export type CopyKey = Paths<typeof copy>;

export function getReg(k: CopyKey): Reg {
  const value = k.split(".").reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], copy);
  return value as Reg;
}

export function fill(s: string, vars?: Record<string, string | number>) {
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (m, name: string) => (name in vars ? String(vars[name]) : m));
}

export function pick(reg: Reg, register: Register, vars?: Record<string, string | number>) {
  return fill(reg[register], vars);
}

/** Read a string in the current register, for attributes and labels. */
export function useCopy() {
  const { register } = useRegister();
  return (k: CopyKey | Reg, vars?: Record<string, string | number>) =>
    pick(typeof k === "string" ? getReg(k) : k, register, vars);
}

/** A phrase to annotate inside a block of copy. Serializable, so server components can pass it. */
export type CopyMark = { text: string; as: "highlight" | "circle" | "underline" };

const MARK = {
  highlight: (n: ReactNode) => <Highlight>{n}</Highlight>,
  circle: (n: ReactNode) => <Circle>{n}</Circle>,
  underline: (n: ReactNode) => <Underline>{n}</Underline>,
};

/** Splits a string at each mark's first occurrence and wraps it; the rest renders as plain <Text>. */
function withMarks(s: string, marks: CopyMark[]): ReactNode {
  const hits = marks
    .map((m) => ({ m, at: s.indexOf(m.text) }))
    .filter((h) => h.m.text !== "" && h.at >= 0)
    .sort((a, b) => a.at - b.at);
  if (hits.length === 0) return <Text>{s}</Text>;
  const out: ReactNode[] = [];
  let i = 0;
  hits.forEach(({ m, at }, k) => {
    if (at < i) return;
    if (at > i) out.push(<Text key={`t${k}`}>{s.slice(i, at)}</Text>);
    // Keep trailing punctuation glued to the mark, so a full stop never wraps onto a line of its own.
    const end = at + m.text.length;
    const punct = /^[.,;:!?)]+/.exec(s.slice(end))?.[0] ?? "";
    // A pen circle takes the punctuation inside it, so the loop never cuts through a full stop.
    out.push(
      <span key={`m${k}`} className="mark-glue">
        {m.as === "circle" ? (
          MARK.circle(<Text>{m.text + punct}</Text>)
        ) : (
          <>
            {MARK[m.as](<Text>{m.text}</Text>)}
            {punct}
          </>
        )}
      </span>,
    );
    i = end + punct.length;
  });
  if (i < s.length) out.push(<Text key="end">{s.slice(i)}</Text>);
  return out;
}

type CopyProps = {
  /** A key into content/site.ts, e.g. "coverages.intro". */
  k?: CopyKey;
  /** Or a Register pair directly (for items inside arrays). */
  value?: Reg;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  id?: string;
  vars?: Record<string, string | number>;
  /** Phrases to highlight or circle. A phrase not present in the current register is simply skipped. */
  marks?: CopyMark[];
};

/**
 * Renders one block of copy in the current register.
 * The swap animation (brief §6) arrives in build step 5; for now it is instant.
 */
export function Copy({ k, value, as = "span", className, id, vars, marks }: CopyProps) {
  const { register } = useRegister();
  const reg = value ?? (k ? getReg(k) : undefined);
  if (!reg) throw new Error("<Copy> needs either k or value");
  return createElement(
    as,
    { className, id, "data-copy": k ?? "" },
    marks?.length ? withMarks(pick(reg, register, vars), marks) : <Text>{pick(reg, register, vars)}</Text>,
  );
}
