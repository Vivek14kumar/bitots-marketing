import PharmacyCounterCard from "@/components/hero-visuals/PharmacyCounterCard";
import SeoPageLayout from "@/components/seo-pages/SeoPageLayout";
import { pharmacyPage as page } from "@/data/seo-pages/pharmacy";
import { pageMetadata, softwareJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({ ...page.meta, path: page.path });

export default function PharmacyPage() {
  return (
    <SeoPageLayout
      page={page}
      section="Products"
      heroAside={<PharmacyCounterCard />}
      primaryJsonLd={softwareJsonLd({ ...page.schema, description: page.meta.description, path: page.path })}
    />
  );
}
