import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { BOOK_DEMO_HREF, siteConfig } from "@/lib/siteConfig";
import { btn, cn } from "@/lib/ui";

/** Closing call to action — light, typographic. The demo band stays the page's only dark section. */
export default function FinalCTA({
  title = "See Bitots set up around your hospital",
  lead = "A 30-minute walkthrough with your departments, tariffs and print formats — on a call, or in person in Mumbai, Noida or Bihar.",
  headingId = "final-cta-heading",
}) {
  return (
    <section aria-labelledby={headingId} className="border-t border-slate-200 bg-surface">
      <Reveal className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <div>
          <span className="block h-1 w-10 bg-brand-400" aria-hidden="true" />
          <h2 id={headingId} className="mt-6 max-w-2xl text-[clamp(1.75rem,2.4vw+1rem,2.75rem)] font-semibold leading-[1.1]">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-slate-600">{lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={BOOK_DEMO_HREF} className={cn(btn.base, btn.primary, btn.lg, "group")}>
              Book a live demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="/contact" className={cn(btn.base, btn.secondary, btn.lg)}>
              Contact the team
            </Link>
          </div>
        </div>

        <dl className="grid gap-4 border-t border-slate-200 pt-6 text-sm lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          {siteConfig.phones.map((p) => (
            <div key={p.e164}>
              <dt className="text-slate-500">{p.label} phone</dt>
              <dd>
                <a href={`tel:${p.e164}`} className="text-lg font-semibold tabular-nums text-ink-950 hover:underline">
                  {p.display}
                </a>
              </dd>
            </div>
          ))}
          <div>
            <dt className="text-slate-500">Email</dt>
            <dd>
              <a href={`mailto:${siteConfig.email}`} className="text-lg font-semibold text-ink-950 hover:underline">
                {siteConfig.email}
              </a>
            </dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}
