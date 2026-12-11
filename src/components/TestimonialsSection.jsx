import { ArrowRight, MapPin, Star } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import HeadingAside from "@/components/ui/HeadingAside";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import { publishedTestimonials } from "@/data/testimonials";
import { moduleTone } from "@/lib/moduleTones";
import { regionNames, siteConfig, whatsappLink } from "@/lib/siteConfig";
import { btn, cn } from "@/lib/ui";

/**
 * Homepage social proof. Server-rendered, no client JavaScript.
 * - No published testimonials (the default): a Founding Hospital Onboarding Programme banner — no quotes,
 *   no stars, nothing that implies reviews we do not have.
 * - SHOW_TESTIMONIALS = true with at least one entry in src/data/testimonials.js: a testimonial grid plus
 *   Review JSON-LD built from the same entries.
 */

// Module badges carry icon components, so resolve them once here rather than during render.
const ENTRIES = publishedTestimonials.map((t) => ({ ...t, modules: (t.modulesUsed ?? []).map((id) => ({ id, ...moduleTone(id) })) }));

const FOUNDING_POINTS = [
  {
    title: "Founder-led setup",
    body: "The founding team configures your departments, tariffs, bill heads and print formats (80mm thermal or A5) together with your staff.",
  },
  {
    title: "Workflows tailored to your hospital",
    body: "Registration, IPD, lab, radiology and pharmacy steps are set up around how your desks already work, not a generic template.",
  },
  {
    title: "Priority through go-live",
    body: "Your desks get priority attention from the founding team while they switch over from paper or an older system.",
  },
];

export default function TestimonialsSection() {
  return ENTRIES.length > 0 ? <TestimonialGrid entries={ENTRIES} /> : <FoundingProgramme />;
}

function FoundingProgramme() {
  const cities = regionNames.join(", ").replace(/, ([^,]*)$/, " and $1"); // "Mumbai, Noida and Bihar"
  return (
    <section id="founding-hospitals" aria-labelledby="founding-heading" className="border-t border-slate-200 bg-white py-14 sm:py-16">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-xl border border-slate-200 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="border-b border-slate-200 bg-brand-50/60 p-6 sm:p-8 lg:border-r lg:border-b-0">
            <p className="eyebrow flex items-center gap-2 text-ink-500">
              <span className="h-0.5 w-5 rounded-full bg-brand-600" aria-hidden="true" />
              Founding Hospital Onboarding Programme
            </p>
            <h2 id="founding-heading" className="mt-4 text-2xl font-semibold tracking-tight text-balance sm:text-[1.75rem]">
              Join as a founding hospital in {cities}
            </h2>
            <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-slate-600">
              Hospitals, nursing homes and diagnostic centres that come on board now get founder-led setup and workflows tailored to them.
              Tell us how your hospital runs today and we will show you Bitots configured the same way.
            </p>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Programme cities">
              {regionNames.map((c) => (
                <li
                  key={c}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-2.5 text-[12px] font-semibold text-ink-950 ring-1 ring-slate-200 ring-inset"
                >
                  <MapPin className="size-3.5 text-ink-500" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#book-demo" className={cn(btn.base, btn.primary, btn.md, "group")}>
                Apply for founding onboarding
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a
                href={whatsappLink("Hi Bitots, we would like to join the Founding Hospital Onboarding Programme.")}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(btn.base, btn.secondary, btn.md)}
              >
                <FaWhatsapp className="size-5 text-emerald-700" aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </div>

          <ol className="divide-y divide-slate-200">
            {FOUNDING_POINTS.map((p, i) => (
              <li key={p.title} className="flex gap-4 p-6 sm:px-8">
                <span className="font-display text-sm font-semibold text-ink-400 tabular-nums" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold text-ink-950">{p.title}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-slate-600">{p.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Stars({ rating }) {
  return (
    <p className="flex items-center gap-0.5">
      <span className="sr-only">Rated {rating} out of 5</span>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={cn("size-4", n <= rating ? "fill-brand-600 text-brand-700" : "text-slate-300")} aria-hidden="true" />
      ))}
    </p>
  );
}

function TestimonialGrid({ entries }) {
  const reviewJsonLd = {
    "@context": "https://schema.org",
    "@graph": entries.map((t) => ({
      "@type": "Review",
      "@id": `${siteConfig.siteUrl}/#review-${t.id}`,
      itemReviewed: { "@type": "SoftwareApplication", "@id": `${siteConfig.siteUrl}/#software`, name: siteConfig.productName },
      reviewBody: t.quote,
      author: { "@type": "Person", name: t.authorName, jobTitle: t.role, worksFor: { "@type": "Organization", name: t.hospitalName } },
      ...(t.rating ? { reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5, worstRating: 1 } } : {}),
    })),
  };

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="section-y border-t border-slate-200 bg-white">
      <JsonLd data={reviewJsonLd} />
      <div className="container-page">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="From our hospitals"
          title="What hospital teams say after switching to Bitots"
          aside={
            <HeadingAside
              metric={entries.length}
              label={entries.length === 1 ? "review from a hospital team using Bitots" : "reviews from hospital teams using Bitots"}
              links={[{ href: "#book-demo", label: "See the same setup for your hospital" }]}
            />
          }
        />

        <ul className={cn("mt-10 grid gap-5 md:grid-cols-2", entries.length >= 3 && "lg:grid-cols-3")}>
          {entries.map((t) => (
            <li key={t.id} className="min-w-0">
              <figure className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6">
                {t.rating ? <Stars rating={t.rating} /> : null}
                <blockquote className={cn("flex-1 text-[15px] leading-relaxed text-ink-950", t.rating && "mt-4")}>
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption className="mt-6 border-t border-slate-200 pt-4">
                  <p className="text-sm font-semibold text-ink-950">{t.authorName}</p>
                  <p className="text-[13px] text-slate-600">
                    {t.role}, {t.hospitalName}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="City and modules used">
                    <li className="inline-flex h-7 items-center gap-1 rounded-full bg-slate-50 px-2 text-[11px] font-semibold text-ink-950 ring-1 ring-slate-200 ring-inset">
                      <MapPin className="size-3 text-ink-500" aria-hidden="true" />
                      {t.city}
                    </li>
                    {t.modules.map((m) => {
                      const Icon = m.Icon;
                      return (
                        <li key={m.id} className={cn("inline-flex h-7 items-center gap-1 rounded-full px-2 text-[11px] font-semibold ring-1 ring-inset", m.badge)}>
                          <Icon className={cn("size-3", m.icon)} aria-hidden="true" />
                          {m.short}
                        </li>
                      );
                    })}
                  </ul>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
