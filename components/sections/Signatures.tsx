import { Copy } from "@/components/copy/Copy";
import { Guilloche } from "@/components/form/Guilloche";
import { Clause } from "./Clause";
import { SignatureForm } from "./SignatureForm";

/** § 6 Signatures: the contact form, styled as the signature block, over a faint guilloche. */
export function Signatures() {
  return (
    <Clause
      n={6}
      heading="signatures.heading"
      backdrop={
        <Guilloche
          id="seal-signatures"
          className="absolute -right-[18vw] top-1/2 h-[min(110vw,64rem)] w-[min(110vw,64rem)] -translate-y-1/2 text-ink opacity-[0.11] lg:right-[-6rem]"
        />
      }
    >
      <Copy as="p" k="signatures.intro" className="mb-10 max-w-measure md:mb-14" />
      <SignatureForm />
    </Clause>
  );
}
