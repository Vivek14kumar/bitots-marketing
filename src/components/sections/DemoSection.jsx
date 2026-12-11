import InteractiveDemo from "@/components/demo/InteractiveDemo";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";

/** The one deep-ink band on the page. */
export default function DemoSection() {
  return (
    <section id="live-demo" aria-labelledby="live-demo-heading" className="section-y bg-ink-950">
      <div className="container-page">
        <SectionHeading
          id="live-demo-heading"
          tone="dark"
          align="center"
          eyebrow="Product tour"
          title="Try the screens your staff will use"
          lead="Six working modules from Bitots — reception, billing, wards, lab, radiology and pharmacy. Click through them yourself, or start the guided tour and watch each one run."
        >
          <p className="mt-3 text-sm text-ink-300">Sample data only. Patients, ABHA numbers and amounts are fictional.</p>
        </SectionHeading>
        <Reveal className="mt-10 sm:mt-12" y={24}>
          <InteractiveDemo />
        </Reveal>
      </div>
    </section>
  );
}
