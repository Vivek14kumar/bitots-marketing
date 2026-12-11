import RisWorklistCard from "@/components/hero-visuals/RisWorklistCard";
import SeoPageLayout from "@/components/seo-pages/SeoPageLayout";
import { risPage as page } from "@/data/seo-pages/ris";
import { pageMetadata, softwareJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ ...page.meta, path: page.path });

/** Radiology (RIS): SoftwareApplication + BreadcrumbList + FAQPage JSON-LD via SeoPageLayout; the demo form pre-selects RIS. */
export default function RisPage() {
  return (
    <SeoPageLayout
      page={page}
      section="Products"
      heroAside={<RisWorklistCard />}
      primaryJsonLd={softwareJsonLd({ ...page.schema, description: page.meta.description, path: page.path })}
    />
  );
}
