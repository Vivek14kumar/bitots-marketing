import SuiteExplorer from "@/components/suite/SuiteExplorer";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** Homepage "Build your hospital suite" section (`#suite`). Server section; SuiteExplorer is the client island. */
export default function SuiteSection() {
  return (
    <section id="suite" aria-labelledby="suite-heading" className="section-y scroll-mt-16 border-t border-slate-200 bg-surface">
      <div className="container-page">
        <SectionHeading
          id="suite-heading"
          align="center"
          eyebrow="Build your hospital suite"
          title="Pick your facility and see how the modules connect"
          lead="Start with what you run today. Every module writes to the same patient record and the same bill, so adding the lab, radiology or pharmacy later doesn't mean a second system."
        />
        <Reveal className="mt-10 sm:mt-12" y={20}>
          <SuiteExplorer />
        </Reveal>
      </div>
    </section>
  );
}
