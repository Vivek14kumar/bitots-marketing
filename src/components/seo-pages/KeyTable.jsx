import FillBar from "@/components/motion/FillBar";
import Reveal from "@/components/motion/Reveal";
import HeadingAside from "@/components/ui/HeadingAside";
import SectionHeading from "@/components/ui/SectionHeading";
import { themeFor } from "@/lib/themes";
import { cn } from "@/lib/ui";

/**
 * Spec-sheet rows keyed by a short code (M1, M2, HFR, NHCX …): what it is, and where it lives in Bitots.
 * A row may carry a `tag` (e.g. M1 · ABHA) and a `progress` ({filled, of}) shown as a segmented line that
 * fills when the row scrolls in. `theme` picks the accent palette (lib/themes). `aside` ({label, text, links})
 * fills the right of the split header; its figure is the row count.
 * @param {{key: string, title: string, body: string, inBitots?: string, tag?: string, progress?: {filled: number, of: number}}[]} rows
 */
export default function KeyTable({ id, eyebrow, title, lead, rows, noteLabel = "In Bitots", footnote, theme, aside, className = "bg-white" }) {
  const t = themeFor(theme);
  return (
    <section aria-labelledby={id} className={cn("section-y", className)}>
      <div className="container-page">
        <SectionHeading
          id={id}
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          aside={
            aside ? (
              <HeadingAside metric={rows.length} label={aside.label} links={aside.links} metricClassName={t.keyText}>
                {aside.text}
              </HeadingAside>
            ) : null
          }
        />
        <dl className="mt-12 border-t border-ink-950">
          {rows.map((r) => (
            <Reveal
              key={r.key}
              className="grid gap-x-10 gap-y-3 border-b border-slate-200 py-7 md:grid-cols-[6.5rem_minmax(0,1.1fr)_minmax(0,0.9fr)]"
            >
              <dt className="flex flex-wrap items-center gap-x-3 gap-y-2 md:block">
                <span className={cn("font-display text-2xl font-semibold tabular-nums", t.keyText)}>{r.key}</span>
                {r.tag ? (
                  <span className={cn("inline-flex rounded px-1.5 py-0.5 text-[11px] font-semibold md:mt-1.5 md:flex md:w-fit", t.keyTag)}>
                    {r.key} · {r.tag}
                  </span>
                ) : null}
                <span className="sr-only"> — {r.title}</span>
                {r.progress ? (
                  <FillBar
                    segments={r.progress.of}
                    filled={r.progress.filled}
                    label={`Milestone ${r.progress.filled} of ${r.progress.of}`}
                    fillClassName={t.barFill}
                    trackClassName={t.barTrack}
                    className="w-24 md:mt-3 md:w-full"
                  />
                ) : null}
              </dt>
              <dd className="min-w-0">
                <p className="text-lg font-semibold leading-snug text-ink-950" aria-hidden="true">
                  {r.title}
                </p>
                <p className="mt-2 leading-relaxed text-slate-600">{r.body}</p>
              </dd>
              {r.inBitots ? (
                <dd className={cn("min-w-0 border-l-2 pl-4 text-[15px] leading-relaxed text-slate-700", t.noteRule)}>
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
