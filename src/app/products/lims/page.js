import LimsPipelineCard from "@/components/hero-visuals/LimsPipelineCard";
import SeoPageLayout from "@/components/seo-pages/SeoPageLayout";
import { limsPage as page } from "@/data/seo-pages/lims";
import { pageMetadata, softwareJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ ...page.meta, path: page.path });

export default function LimsPage() {
  return (
    <SeoPageLayout
      page={page}
      section="Products"
      heroAside={<LimsPipelineCard />}
      primaryJsonLd={softwareJsonLd({ ...page.schema, description: page.meta.description, path: page.path })}
    />
  );
}
