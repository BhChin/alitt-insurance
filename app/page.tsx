import { CoverageProvider } from "@/components/coverage/CoverageProvider";
import { PaperSheet } from "@/components/form/Perforation";
import { PeelSheets } from "@/components/fx/PeelSheets";
import { Header } from "@/components/nav/Header";
import { SignHereTabs } from "@/components/nav/SignHereTabs";
import { Colophon } from "@/components/sections/Colophon";
import { Conditions } from "@/components/sections/Conditions";
import { Coverages } from "@/components/sections/Coverages";
import { Declarations } from "@/components/sections/Declarations";
import { Exclusions } from "@/components/sections/Exclusions";
import { InsuringAgreement } from "@/components/sections/InsuringAgreement";
import { Parties } from "@/components/sections/Parties";
import { Signatures } from "@/components/sections/Signatures";

/**
 * The policy, as a carbonless triplicate: the company's white original, the
 * insured's canary copy, and the agent's pink copy. Each sheet tears away to
 * show the next; each perforation names the sheet being torn off.
 */
export default function Home() {
  return (
    <>
      <Header />
      <CoverageProvider>
        <main id="main" className="relative isolate">
          <PaperSheet ground="original" label="Company copy · original · detach here" z={3}>
            <Declarations />
            <InsuringAgreement />
            <Coverages />
          </PaperSheet>
          <PaperSheet ground="canary" label="Insured copy · detach here" z={2} peel>
            <Exclusions />
            <Conditions />
          </PaperSheet>
          <PaperSheet ground="pink" label="Agent copy · detach here" z={1} peel>
            <Parties />
            <Signatures />
          </PaperSheet>
        </main>
      </CoverageProvider>
      <Colophon />
      <SignHereTabs />
      <PeelSheets />
    </>
  );
}
