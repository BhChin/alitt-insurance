import { Fragment } from "react";
import { carriers, carriersMarked, circled, facts, notes } from "@/content/site";
import { Copy } from "@/components/copy/Copy";
import { Text } from "@/components/copy/Text";
import { Highlight, WithNote } from "@/components/annotate/Marks";
import { FieldBox } from "@/components/form/FieldBox";
import { Clause } from "./Clause";

/**
 * § 1 Insuring Agreement: who Alitt is, in one large Besley paragraph. The
 * agency-or-carrier answer is circled. Under it, the schedule of carriers,
 * set like the schedule at the back of a policy (pass-3 brief B2).
 */
export function InsuringAgreement() {
  return (
    <Clause n={1} heading="agreement.heading">
      <WithNote note={notes.agreement} arrow="left" noteClassName="lg:mt-24">
        <Copy
          as="p"
          k="agreement.body"
          className="big-print max-w-[34ch] text-lead"
          marks={[{ text: circled.agreement, as: "circle" }]}
        />
      </WithNote>

      <CarrierSchedule />

      <div className="mt-10 grid gap-3 sm:grid-cols-3 md:mt-12">
        <FieldBox className="min-h-[5.5rem]" label={<>1. <Copy k="agreement.fields.founded" /></>}>
          <p className="text-[19px]">
            <Text>{facts.founded}</Text>
          </p>
        </FieldBox>
        <FieldBox className="min-h-[5.5rem]" label={<>2. <Copy k="agreement.fields.carriers" /></>}>
          <p className="text-[19px]">
            <Copy k="agreement.carriersValue" vars={{ n: facts.carrierCount }} />
          </p>
        </FieldBox>
        <FieldBox className="min-h-[5.5rem]" label={<>3. <Copy k="agreement.fields.states" /></>}>
          <p className="text-[19px]">
            <Text>{facts.statesLicensed}</Text>
          </p>
        </FieldBox>
      </div>
    </Clause>
  );
}

/**
 * All 30 names as one justified run of mono small caps between middle dots.
 * In Plain English a highlighter stroke marks the best-known few and a pen
 * note says why the list matters; in Legalese it is plain text.
 */
function CarrierSchedule() {
  return (
    <section aria-labelledby="carrier-schedule-heading" className="mt-12 md:mt-16">
      <Copy
        as="h3"
        id="carrier-schedule-heading"
        k="agreement.scheduleHeading"
        className="furniture border-b border-t border-ink py-2.5"
      />
      <WithNote note={notes.carriers} arrow="up-left" className="mt-5" noteClassName="lg:mt-6">
        <ul className="carrier-run">
          {carriers.map((name, i) => (
            <Fragment key={name}>
              <li>
                {carriersMarked.includes(name) ? (
                  <Highlight className="hl-plain-only">{name}</Highlight>
                ) : (
                  name
                )}
              </li>
              {i < carriers.length - 1 ? " " : null}
            </Fragment>
          ))}
        </ul>
      </WithNote>
    </section>
  );
}
