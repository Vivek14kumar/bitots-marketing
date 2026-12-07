import PageFAQ from "@/components/seo-pages/PageFAQ";
import { FAQS } from "@/data/faqs";

/** Homepage FAQ. The same FAQS array feeds the FAQPage JSON-LD in src/app/page.js. */
export default function FAQSection() {
  return (
    <PageFAQ
      faqs={FAQS}
      title="Questions hospital owners ask us"
      lead="ABDM, PM-JAY claims, printing, go-live and support. If yours isn't here, ask us directly."
    />
  );
}
