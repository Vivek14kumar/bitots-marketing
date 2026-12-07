import KeyTable from "@/components/seo-pages/KeyTable";
import SeoPageLayout from "@/components/seo-pages/SeoPageLayout";
import { ayushmanPage as page } from "@/data/seo-pages/ayushman";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ ...page.meta, path: page.path });

export default function AyushmanBharatPage() {
  return (
    <SeoPageLayout
      page={page}
      section="Solutions"
      primaryJsonLd={serviceJsonLd({ ...page.schema, description: page.meta.description, path: page.path })}
    >
      <KeyTable id="readiness-heading" {...page.readiness} />
    </SeoPageLayout>
  );
}
