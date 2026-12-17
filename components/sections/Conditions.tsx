import { copy, facts, notes } from "@/content/site";
import { Copy } from "@/components/copy/Copy";
import { Text } from "@/components/copy/Text";
import { Circle, MarginNote } from "@/components/annotate/Marks";
import { FieldBox } from "@/components/form/FieldBox";
import { Clause } from "./Clause";

/** § 4 Conditions: Duties After Loss. Claims in three steps, claims phone at headline size, circled. */
export function Conditions() {
  return (
    <Clause n={4} heading="conditions.heading">
      <Copy as="p" k="conditions.intro" className="max-w-measure" />

      <ol className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
        {copy.conditions.steps.map((step, i) => (
          <li key={i} className="border-t border-ink pt-5">
            <span aria-hidden="true" className="big-print block text-[4.5rem] leading-none">
              {i + 1}
            </span>
            <Copy as="h3" value={step.title} className="big-print mt-4 text-[1.75rem] leading-tight" />
            <Copy as="p" value={step.body} className="mt-3" />
          </li>
        ))}
      </ol>

      <FieldBox className="mt-16 md:mt-20" label={<Copy k="conditions.phoneLabel" />} valueClassName="mt-3">
        <div className="lg:flex lg:items-center lg:gap-10">
          <p className="big-print text-[clamp(2.25rem,7vw,6.5rem)] leading-none">
            <Circle>
              <Text>{facts.claimsPhone}</Text>
            </Circle>
          </p>
          <MarginNote arrow="left" className="mt-6 lg:mt-0 lg:items-center">
            {notes.claims}
          </MarginNote>
        </div>
        <p className="mt-5 text-[15px]">
          <span className="furniture mr-2">
            <Copy k="conditions.hoursLabel" />:
          </span>
          <Text>{facts.claimsHours}</Text>
        </p>
      </FieldBox>
    </Clause>
  );
}
