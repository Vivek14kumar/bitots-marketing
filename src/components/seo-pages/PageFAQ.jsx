import { Plus } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { primaryPhone, whatsappLink } from "@/lib/siteConfig";
import { cn } from "@/lib/ui";

/**
 * FAQ on native <details>/<summary>: every answer is in the server HTML, works without JS, and the
 * shared `name` makes the accordion exclusive. Render the same `faqs` array through faqJsonLd().
 * @param {{q: string, a: string}[]} faqs
 */
export default function PageFAQ({
  faqs,
  id = "faq-heading",
  eyebrow = "FAQ",
  title,
  lead,
  whatsappMessage = "Hi Bitots team, I have a question about Bitots HIMS.",
  className = "border-t border-slate-200 bg-white",
}) {
  return (
    <section id="faq" aria-labelledby={id} className={cn("section-y", className)}>
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading id={id} eyebrow={eyebrow} title={title} lead={lead} />
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a href={`tel:${primaryPhone.e164}`} className="font-semibold tabular-nums text-ink-950 hover:underline">
              {primaryPhone.display}
            </a>
            <a
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-ink-950 underline decoration-brand-400 decoration-2 underline-offset-4"
            >
              <FaWhatsapp className="size-4 shrink-0 text-emerald-700" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </p>
        </div>

        <Reveal className="border-t border-slate-200">
          {faqs.map((f, i) => (
            <details key={f.q} name={`${id}-group`} open={i === 0} className="group border-b border-slate-200">
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-left">
                <h3 className="font-sans text-base font-semibold leading-snug tracking-normal text-ink-950">{f.q}</h3>
                <Plus
                  className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-45 group-open:text-ink-950"
                  aria-hidden="true"
                />
              </summary>
              <p className="animate-faq-in max-w-2xl pb-6 leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
