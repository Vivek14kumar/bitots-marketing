import { notFound } from "next/navigation";
import BookDemoSection from "@/components/sections/BookDemoSection";
import BeforeAfter from "@/components/seo-pages/BeforeAfter";
import ModuleRows from "@/components/seo-pages/ModuleRows";
import PageFAQ from "@/components/seo-pages/PageFAQ";
import RelatedLinks from "@/components/seo-pages/RelatedLinks";
import SeoHero from "@/components/seo-pages/SeoHero";
import WorkflowSteps from "@/components/seo-pages/WorkflowSteps";
import JsonLd from "@/components/seo/JsonLd";
import CityServiceMap from "@/components/CityServiceMap";
import { LOCATIONS, getLocation } from "@/data/locations";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { locationLinks, productLinks, solutionLinks } from "@/lib/siteConfig";

// The three cities are prerendered at build time. The page reads `params` at the top level, which
// Partial Prefetching reports as "URL data outside of Suspense"; every known city is fully static,
// so opt this route out of instant-navigation validation instead of splitting it behind Suspense.
export const instant = false;

const COUNT_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];

// Cache Components: `dynamicParams` is unavailable, so unknown slugs fall through to notFound() below.
export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const loc = getLocation(city);
  if (!loc) return {};
  return pageMetadata({ ...loc.meta, path: `/locations/${loc.slug}` });
}

export default async function LocationPage({ params }) {
  const { city } = await params;
  const loc = getLocation(city);
  if (!loc) notFound();

  const path = `/locations/${loc.slug}`;
  const related = [
    ...locationLinks.filter((l) => l.href !== path).map((l) => ({ ...l, label: `Hospital software in ${l.label}` })),
    ...productLinks.map((l) => ({ ...l, label: `Bitots ${l.label}` })),
    ...solutionLinks,
  ];

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: `Bitots hospital management software in ${loc.city}`,
          description: loc.meta.description,
          path,
          serviceType: "Hospital management software implementation, training and support",
          areaServed: loc.areaServed,
          audience: "Hospitals, nursing homes, clinics, diagnostic labs and hospital pharmacies",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: loc.city, path },
        ])}
      />
      <JsonLd data={faqJsonLd(loc.faqs)} />

      <SeoHero
        crumbs={[{ name: "Locations" }, { name: loc.city }]}
        {...loc.hero}
        aside={<CityServiceMap city={loc.slug} />}
      />

      <BeforeAfter
        id="challenges-heading"
        {...loc.challenges}
        beforeLabel="What we hear"
        afterLabel="What Bitots does"
      />

      <ModuleRows
        id="suite-heading"
        eyebrow="The Bitots suite"
        title={`${COUNT_WORDS[loc.modules.length] ?? loc.modules.length} modules for ${loc.city} hospitals, on one patient record`}
        lead="Start with the modules you need; each shares the same UHID and the same bill."
        modules={loc.modules}
      />

      <WorkflowSteps id="onboarding-heading" {...loc.onboarding} />

      <PageFAQ
        faqs={loc.faqs}
        title={`Hospital software in ${loc.city}: common questions`}
        whatsappMessage={`Hi Bitots team, we are a hospital in ${loc.city} and have a question.`}
      />

      <BookDemoSection
        eyebrow={`Live demo · ${loc.city}`}
        title={`Book a demo for your hospital in ${loc.city}`}
        lead={`A product specialist walks you through Bitots at your hospital in ${loc.city} or on a video call. No obligation.`}
        defaultCity={loc.formCity}
        agenda={[
          "Your departments, doctors and tariffs set up in Bitots",
          "Registration, billing and your print formats on 80mm and A5 / A4",
          "ABHA and PM-JAY at the registration and billing desks",
          `On-site onboarding and training plan for ${loc.city}`,
          "Timeline and pricing",
        ]}
      />

      <RelatedLinks id="related-heading" eyebrow="Explore" title="Other locations and Bitots modules" links={related} />
    </>
  );
}
