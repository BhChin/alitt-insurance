import { carriers, carriersMarked, circled, facts, notes } from "@/content/site";
import { digits } from "@/lib/layout";
import { Copy } from "@/components/copy/Copy";
import { Text } from "@/components/copy/Text";
import { Highlight, WithNote } from "@/components/annotate/Marks";
import { FieldBox } from "@/components/form/FieldBox";
import { Clause } from "./Clause";

/**
 * § 1 Insuring Agreement: who Alitt is, in one large Besley paragraph. The
 * agency-or-carrier answer is circled. Under it, three field boxes (founded,
 * carriers, states), then the schedule of carriers closes the section, set
 * like the schedule at the back of a policy (pass-3 brief B2, pass-4 §5).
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

      <div className="mt-12 grid gap-3 sm:grid-cols-3 md:mt-16">
        <FieldBox className="min-h-[5.5rem]" label={<>1. <Copy k="agreement.fields.founded" /></>}>
          <p className={`text-[19px] ${digits}`}>
            <Text>{facts.founded}</Text>
          </p>
        </FieldBox>
        <FieldBox className="min-h-[5.5rem]" label={<>2. <Copy k="agreement.fields.carriers" /></>}>
          <p className="text-[19px]">
            {/* The count comes from the array, so it can never disagree with the schedule below. */}
            <Copy k="agreement.carriersValue" vars={{ n: carriers.length }} />
          </p>
        </FieldBox>
        <FieldBox className="min-h-[5.5rem]" label={<>3. <Copy k="agreement.fields.states" /></>}>
          <p className="text-[19px]">
            <Text>{facts.statesLicensed}</Text>
          </p>
        </FieldBox>
      </div>

      <CarrierSchedule />
    </Clause>
  );
}

/**
 * All the names as one left-aligned, wrapping run of mono small caps between
 * middle dots, with a fixed gap so spacing is even on every line (pass-4 §5:
 * justification left holes). In Plain English a highlighter stroke marks the
 * best-known few and a pen note says why the list matters; in Legalese it is
 * plain text.
 */
function CarrierSchedule() {
  return (
    <section aria-labelledby="carrier-schedule-heading" className="mt-10 md:mt-12">
      <Copy
        as="h3"
        id="carrier-schedule-heading"
        k="agreement.scheduleHeading"
        className="furniture border-b border-t border-ink py-2.5"
      />
      <WithNote note={notes.carriers} arrow="up-left" className="mt-5" noteClassName="lg:mt-6">
        <ul className="carrier-run">
          {carriers.map((name) => (
            <li key={name}>{carriersMarked.includes(name) ? <Highlight className="hl-plain-only">{name}</Highlight> : name}</li>
          ))}
        </ul>
      </WithNote>
    </section>
  );
}
