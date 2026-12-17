import { notes } from "@/content/site";
import { Copy } from "@/components/copy/Copy";
import { WithNote } from "@/components/annotate/Marks";
import { CoverageTable } from "@/components/coverage/CoverageTable";
import { Clause } from "./Clause";

/** § 2 Coverages: a form table of lines; ticks build a summary, a sticky slip, and carry into § 6. */
export function Coverages() {
  return (
    <Clause n={2} heading="coverages.heading">
      <WithNote note={notes.coverages} arrow="down" className="mb-10 md:mb-14">
        <Copy as="p" k="coverages.intro" className="max-w-measure text-ink-soft" />
      </WithNote>
      <CoverageTable />
    </Clause>
  );
}
