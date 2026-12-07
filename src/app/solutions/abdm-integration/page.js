import KeyTable from "@/components/seo-pages/KeyTable";
import SeoPageLayout from "@/components/seo-pages/SeoPageLayout";
import { abdmPage as page } from "@/data/seo-pages/abdm";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ ...page.meta, path: page.path });

export default function AbdmIntegrationPage() {
  return (
    <SeoPageLayout
      page={page}
      section="Solutions"
      primaryJsonLd={serviceJsonLd({ ...page.schema, description: page.meta.description, path: page.path })}
    >
      <KeyTable id="milestones-heading" {...page.milestones} />
    </SeoPageLayout>
  );
}
