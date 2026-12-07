import BookDemoSection from "@/components/sections/BookDemoSection";
import JsonLd from "@/components/seo/JsonLd";
import BeforeAfter from "./BeforeAfter";
import PageFAQ from "./PageFAQ";
import ProductShots from "./ProductShots";
import RelatedLinks from "./RelatedLinks";
import SeoHero from "./SeoHero";
import SpecGrid from "./SpecGrid";
import WorkflowSteps from "./WorkflowSteps";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { locationLinks, productLinks, solutionLinks } from "@/lib/siteConfig";

const ALL_LINKS = [...productLinks, ...solutionLinks, ...locationLinks];

/**
 * Shared layout for product and solution pages. Section order:
 * hero → screenshots → workflow → spec sheet → page-specific `children` → before/after → FAQ → demo form → related.
 * Each page passes its own data module, so the copy (and the FAQ JSON-LD) stays unique per URL.
 */
export default function SeoPageLayout({ page, section, primaryJsonLd, children }) {
  const related = page.related.map((href) => ALL_LINKS.find((l) => l.href === href)).filter(Boolean);

  return (
    <>
      <JsonLd data={primaryJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: page.crumb, path: page.path },
        ])}
      />
      <JsonLd data={faqJsonLd(page.faqs)} />

      <SeoHero crumbs={[{ name: section }, { name: page.crumb }]} {...page.hero} />

      {page.shots?.length ? <ProductShots shots={page.shots} /> : null}

      <WorkflowSteps id="workflow-heading" {...page.workflow} />

      <SpecGrid id="specs-heading" {...page.specs} />

      {children}

      {/* Keep the white / surface rhythm: after an extra white section, this one switches to surface. */}
      <BeforeAfter
        id="changes-heading"
        {...page.beforeAfter}
        className={children ? "bg-surface border-y border-slate-200" : "bg-white"}
      />

      <PageFAQ
        faqs={page.faqs}
        title={page.faqTitle ?? `${page.crumb}: common questions`}
        lead={page.faqLead}
        whatsappMessage={`Hi Bitots team, I have a question about ${page.crumb}.`}
      />

      <BookDemoSection
        eyebrow="Live demo · 30 minutes"
        title={page.demo.title}
        lead={page.demo.lead}
        agenda={page.demo.agenda}
        defaultModule={page.demo.module}
      />

      <RelatedLinks id="related-heading" title="Related Bitots modules" links={related} />
    </>
  );
}
