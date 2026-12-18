"use client";

import { Fragment, useEffect, useState, type FormEvent } from "react";
import { copy, facts, notes } from "@/content/site";
import { MarginNote } from "@/components/annotate/Marks";
import { Copy } from "@/components/copy/Copy";
import { Text } from "@/components/copy/Text";
import { FieldBox } from "@/components/form/FieldBox";
import { useCoverage } from "@/components/coverage/CoverageProvider";
import { QUOTE_FORM_ID } from "@/components/coverage/CoverageTable";

/* Solid pink fill: the faint guilloche behind § 6 never runs through what people type. */
const box = "bg-paper-pink";

const input =
  "w-full bg-transparent font-sans text-[19px] leading-snug text-ink placeholder:text-ink/50 focus:outline-none";

/**
 * § 6 contact form, styled as the signature block. The § 2 ticks show here,
 * grouped as they are in § 2, and the typed name appears on the signature line.
 *
 * Not connected (pass-4 brief §1.3): the agency has not said where requests
 * should go (facts.formDelivery). Until it has, "Sign and send" shows an
 * inline notice and nothing leaves the page: the form has no action, submit
 * is intercepted, and the button is disabled until scripts run so a no-JS
 * visitor cannot post it anywhere either.
 */
export function SignatureForm() {
  const { ticked } = useCoverage();
  const [name, setName] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [notice, setNotice] = useState(false);
  useEffect(() => setHydrated(true), []);

  const c = copy.coverages;
  const main = c.lines.filter((l) => ticked.has(l.id));
  const groups = c.groups.map((g) => ({ ...g, on: g.lines.filter((l) => ticked.has(l.id)) })).filter((g) => g.on.length > 0);
  const any = main.length + groups.length > 0;
  const s = copy.signatures;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice(true);
  };

  return (
    <form id={QUOTE_FORM_ID} method="post" onSubmit={onSubmit} className="grid gap-3">
      <FieldBox reveal={false} className={box} htmlFor="sig-name" label={<Copy value={s.fields.name} />}>
        <input
          id="sig-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className={input}
          onInput={(e) => setName(e.currentTarget.value)}
        />
      </FieldBox>

      <div className="grid gap-3 md:grid-cols-2">
        <FieldBox reveal={false} className={box} htmlFor="sig-email" label={<Copy value={s.fields.email} />}>
          <input id="sig-email" name="email" type="email" autoComplete="email" required className={input} />
        </FieldBox>
        <FieldBox reveal={false} className={box} htmlFor="sig-phone" label={<Copy value={s.fields.phone} />}>
          <input id="sig-phone" name="phone" type="tel" autoComplete="tel" className={input} />
        </FieldBox>
      </div>

      <FieldBox reveal={false} className={box} label={<Copy value={s.fields.coverages} />}>
        {hydrated ? (
          any ? (
            <div className="grid gap-3">
              {main.length > 0 ? <TickedList lines={main} /> : null}
              {groups.map((g) => (
                <div key={g.id}>
                  <Copy as="p" value={g.name} className="furniture mb-1" />
                  <TickedList lines={g.on} />
                </div>
              ))}
            </div>
          ) : (
            <Copy as="p" value={s.coveragesNone} />
          )
        ) : (
          <Copy as="p" value={s.coveragesNoScript} />
        )}
        <a href="#coverages" className="furniture mt-2 inline-block">
          <Copy value={s.changeLink} /> ↑
        </a>
      </FieldBox>

      <FieldBox reveal={false} className={box} htmlFor="sig-remarks" label={<Copy value={s.fields.remarks} />}>
        <textarea id="sig-remarks" name="remarks" rows={4} className={`${input} resize-y`} />
      </FieldBox>

      {/* Signature line, with the annotator's arrow to it. */}
      <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end lg:mt-24">
        <div className="relative">
          <MarginNote arrow="down-left" className="mb-2 lg:absolute lg:-top-14 lg:left-24 lg:mb-0 lg:items-end">
            {notes.signatures}
          </MarginNote>
          <div aria-hidden="true" className="flex min-h-[4.5rem] items-end gap-3 border-b-2 border-ink pb-1">
            <span className="big-print pb-1 text-[1.75rem] leading-none">✕</span>
            <span className="pen-note truncate pb-0.5 text-[clamp(1.75rem,4vw,2.75rem)] leading-none">{name}</span>
          </div>
          <p className="mt-2 flex flex-wrap justify-between gap-x-6 gap-y-1">
            <span className="furniture">
              <Copy value={s.signatureLine} />
            </span>
            <Copy value={s.signatureHint} className="text-[14px]" />
          </p>
        </div>
        <div className="grid justify-items-start gap-3 md:justify-items-end">
          <button
            type="submit"
            disabled={!hydrated}
            className="furniture inline-flex items-center justify-center gap-3 border border-ink bg-ink px-7 py-4 text-[12.5px] text-paper-original hover:bg-paper-original hover:text-ink"
          >
            <Copy value={s.submit} />
            <span aria-hidden="true">→</span>
          </button>
          {/* Live region: the notice is announced when the button is pressed. */}
          <p role="status" aria-live="polite" className="text-[15px] md:text-right" data-preview-notice={notice ? "" : undefined}>
            {notice ? <Copy value={s.previewNotice} /> : null}
          </p>
          <noscript>
            <p className="text-[15px] md:text-right">{s.previewNotice.plain}</p>
          </noscript>
        </div>
      </div>

      <div className="mt-8 grid gap-2 text-[15px]">
        <Copy as="p" value={s.notBinding} className="font-medium" />
        <p>
          <Text>{facts.privacyNotice}</Text>
        </p>
      </div>
    </form>
  );
}

/** Ticked lines by name, with the pen X in front of each. */
function TickedList({ lines }: { lines: readonly { id: string; name: { legal: string; plain: string } }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1">
      {lines.map((l) => (
        <Fragment key={l.id}>
          <li className="flex items-baseline gap-2">
            <span aria-hidden="true" className="font-medium text-pen">
              ✕
            </span>
            <Copy value={l.name} />
          </li>
        </Fragment>
      ))}
    </ul>
  );
}
