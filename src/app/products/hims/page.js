import HimsFlowCard from "@/components/hero-visuals/HimsFlowCard";
import SeoPageLayout from "@/components/seo-pages/SeoPageLayout";
import { himsPage as page } from "@/data/seo-pages/hims";
import { pageMetadata, softwareJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ ...page.meta, path: page.path });

export default function HimsPage() {
  return (
    <SeoPageLayout
      page={page}
      section="Products"
      heroAside={<HimsFlowCard />}
      primaryJsonLd={softwareJsonLd({
        ...page.schema,
        description: page.meta.description,
        path: page.path,
        screenshots: page.shots,
      })}
    />
  );
}
