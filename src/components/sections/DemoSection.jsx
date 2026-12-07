import InteractiveDemo from "@/components/demo/InteractiveDemo";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";

/** The one deep-ink band on the page. */
export default function DemoSection() {
  return (
    <section id="live-demo" aria-labelledby="live-demo-heading" className="section-y bg-ink-950">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            id="live-demo-heading"
            tone="dark"
            eyebrow="Product tour"
            title="Try the screens your staff will use"
            lead="Five working modules from Bitots HIMS — reception, billing, wards, lab and pharmacy. Click through them yourself, or start the guided tour and watch each one run."
          />
          <p className="text-sm text-ink-300 lg:max-w-[16rem] lg:text-right">
            Sample data only. Patients, ABHA numbers and amounts are fictional.
          </p>
        </div>
        <Reveal className="mt-10 sm:mt-12" y={24}>
          <InteractiveDemo />
        </Reveal>
      </div>
    </section>
  );
}
