import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/ui";

/**
 * Spec-sheet rows keyed by a short code (M1, M2, HFR, NHCX …): what it is, and where it lives in Bitots.
 * @param {{key: string, title: string, body: string, inBitots?: string}[]} rows
 */
export default function KeyTable({ id, eyebrow, title, lead, rows, noteLabel = "In Bitots", footnote, className = "bg-white" }) {
  return (
    <section aria-labelledby={id} className={cn("section-y", className)}>
      <div className="container-page">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} lead={lead} />
        <dl className="mt-12 border-t border-ink-950">
          {rows.map((r) => (
            <Reveal
              key={r.key}
              className="grid gap-x-10 gap-y-3 border-b border-slate-200 py-7 md:grid-cols-[6.5rem_minmax(0,1.1fr)_minmax(0,0.9fr)]"
            >
              <dt className="font-display text-2xl font-semibold tabular-nums text-ink-950">
                {r.key}
                <span className="sr-only"> — {r.title}</span>
              </dt>
              <dd className="min-w-0">
                <p className="text-lg font-semibold leading-snug text-ink-950" aria-hidden="true">
                  {r.title}
                </p>
                <p className="mt-2 leading-relaxed text-slate-600">{r.body}</p>
              </dd>
              {r.inBitots ? (
                <dd className="min-w-0 border-l-2 border-brand-400 pl-4 text-[15px] leading-relaxed text-slate-700">
                  <span className="block text-xs font-semibold text-ink-500">{noteLabel}</span>
                  {r.inBitots}
                </dd>
              ) : null}
            </Reveal>
          ))}
        </dl>
        {footnote ? <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-500">{footnote}</p> : null}
      </div>
    </section>
  );
}
