import { copy, marked, notes } from "@/content/site";
import { Copy } from "@/components/copy/Copy";
import { MarginNote } from "@/components/annotate/Marks";
import { Stamp } from "@/components/form/Stamp";
import { Clause } from "./Clause";
import { ExclusionList } from "./ExclusionList";

/**
 * § 3 Exclusions, on canary. Each line arrives as a redaction bar and lifts;
 * when the last one lifts, the NOTHING REDACTED stamp lands.
 *
 * The margin note sits in the right-hand column under the stamp (pass-3
 * brief A2): it used to hang in the left gutter, where the torn edge of the
 * white sheet above could cover its first word. On phones it is inline,
 * under the paragraph. The stroke multiplies, so on canary the highlight
 * reads as the deeper yellow a real marker leaves on yellow paper.
 */
export function Exclusions() {
  return (
    <Clause n={3} heading="exclusions.heading">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-12">
        <Copy as="p" k="exclusions.intro" className="max-w-measure" />
        <div className="flex shrink-0 flex-col items-start gap-5 md:mr-2 md:mt-1 md:items-end">
          <span className="stamp-land order-2 md:order-1">
            <Stamp>{copy.exclusions.stamp}</Stamp>
          </span>
          <MarginNote arrow="up-left" className="order-1 md:order-2 md:mr-4">
            {notes.exclusions}
          </MarginNote>
        </div>
      </div>
      <Copy as="p" k="exclusions.barHint" id="exclusions-bars" className="sr-only" />

      <ExclusionList />

      <Copy
        as="p"
        k="exclusions.caveat"
        className="mt-8 max-w-measure text-[17px] font-medium"
        marks={[{ text: marked.exclusions, as: "highlight" }]}
      />
    </Clause>
  );
}
