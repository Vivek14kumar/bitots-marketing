import DemoVideoPlayer from "@/components/video/DemoVideoPlayer";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";

/**
 * Homepage product walkthrough (`#walkthrough`), placed directly above the interactive product tour.
 * Server section; the player and chapters are the client island. Video settings live in siteConfig.demoVideo.
 */
export default function DemoVideoSection() {
  return (
    <section id="walkthrough" aria-labelledby="walkthrough-heading" className="section-y scroll-mt-16 border-t border-slate-200 bg-white">
      <div className="container-page">
        <SectionHeading
          id="walkthrough-heading"
          align="center"
          eyebrow="Product walkthrough"
          title="Watch Bitots run a hospital day, screen by screen"
          lead="A short recorded walkthrough of Bitots HIMS: the owner dashboard, registration with ABHA, the OPD consultation, IPD wards and discharge, billing and refunds, and the pharmacy. Pick a chapter to jump straight to it."
        />
        <Reveal className="mt-10 sm:mt-12" y={20}>
          <DemoVideoPlayer />
        </Reveal>
      </div>
    </section>
  );
}
