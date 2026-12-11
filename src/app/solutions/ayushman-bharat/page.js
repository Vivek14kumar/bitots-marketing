import KeyTable from "@/components/seo-pages/KeyTable";
import PmjayTrackerCard from "@/components/hero-visuals/PmjayTrackerCard";
import SeoPageLayout from "@/components/seo-pages/SeoPageLayout";
import { ayushmanPage as page } from "@/data/seo-pages/ayushman";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ ...page.meta, path: page.path });

export default function AyushmanBharatPage() {
  return (
    <SeoPageLayout
      page={page}
      section="Solutions"
      heroAside={<PmjayTrackerCard />}
      primaryJsonLd={serviceJsonLd({ ...page.schema, description: page.meta.description, path: page.path })}
    >
      <KeyTable id="readiness-heading" {...page.readiness} theme={page.theme} />
    </SeoPageLayout>
  );
}
