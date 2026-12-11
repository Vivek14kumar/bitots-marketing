import { Check, Minus } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import HeadingAside from "@/components/ui/HeadingAside";
import SectionHeading from "@/components/ui/SectionHeading";
import { BOOK_DEMO_HREF } from "@/lib/siteConfig";
import { cn } from "@/lib/ui";

const DEFAULT_ASIDE = "Tell us how your desks work today and we'll show you the same work in Bitots, set up with your departments and tariffs.";

/**
 * "What changes" table: the problem as it is today beside what Bitots does about it.
 * Two columns from md up; stacked with inline labels on phones.
 * @param {{before: string, after: string}[]} rows
 */
export default function BeforeAfter({
  id,
  eyebrow,
  title,
  lead,
  rows,
  beforeLabel = "Today",
  afterLabel = "With Bitots",
  asideText = DEFAULT_ASIDE,
  className = "bg-white",
}) {
  return (
    <section aria-labelledby={id} className={cn("section-y", className)}>
      <div className="container-page">
        <SectionHeading
          id={id}
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          aside={<HeadingAside links={[{ href: BOOK_DEMO_HREF, label: "Book a live demo" }]}>{asideText}</HeadingAside>}
        />

        <div className="mt-12">
          <div className="hidden grid-cols-2 gap-10 border-b border-ink-950 pb-3 text-[13px] font-semibold md:grid">
            <span className="text-slate-500">{beforeLabel}</span>
            <span className="text-ink-950">{afterLabel}</span>
          </div>
          <ul className="max-md:border-t max-md:border-slate-200">
            {rows.map((r) => (
              <Reveal as="li" key={r.before} className="grid gap-3 border-b border-slate-200 py-5 md:grid-cols-2 md:gap-10">
                <p className="flex gap-3 text-[15px] leading-relaxed text-slate-500">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                  <span>
                    <span className="mb-0.5 block text-xs font-semibold text-slate-400 md:hidden" aria-hidden="true">
                      {beforeLabel}
                    </span>
                    <span className="sr-only">{beforeLabel}: </span>
                    {r.before}
                  </span>
                </p>
                <p className="flex gap-3 text-[15px] leading-relaxed text-ink-950">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-ink-950" aria-hidden="true" />
                  <span>
                    <span className="mb-0.5 block text-xs font-semibold text-ink-500 md:hidden" aria-hidden="true">
                      {afterLabel}
                    </span>
                    <span className="sr-only">{afterLabel}: </span>
                    {r.after}
                  </span>
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
