import ScreensGallery from "@/components/screens/ScreensGallery";
import SectionHeading from "@/components/ui/SectionHeading";

/** Real screenshots of Bitots HIMS, placed before the interactive simulator. */
export default function ProductScreens() {
  return (
    <section id="screens" aria-labelledby="screens-heading" className="section-y bg-white">
      <div className="container-page">
        <SectionHeading
          id="screens-heading"
          align="center"
          eyebrow="Real screens"
          title="The registration desk, as your staff will see it"
          lead="Screenshots from Bitots HIMS. Patient registration, ABHA creation and Scan & Share all start from the same desk."
        />
        <div className="mt-12">
          <ScreensGallery />
        </div>
      </div>
    </section>
  );
}
