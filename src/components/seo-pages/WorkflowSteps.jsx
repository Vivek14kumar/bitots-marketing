import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/ui";

/**
 * Numbered workflow: sticky heading on the left, one hairline row per step on the right.
 * @param {{title: string, body: string, detail?: string}[]} steps
 */
export default function WorkflowSteps({ id, eyebrow, title, lead, steps, className = "bg-white" }) {
  return (
    <section aria-labelledby={id} className={cn("section-y", className)}>
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading id={id} eyebrow={eyebrow} title={title} lead={lead} />
        </div>
        <ol className="border-t border-slate-200">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-slate-200 py-7">
              <span className="pt-1 font-mono text-sm tabular-nums text-ink-400" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-snug">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{s.body}</p>
                {s.detail ? (
                  <p className="mt-3 inline-block rounded-md border border-slate-200 bg-surface px-2.5 py-1 font-mono text-xs text-slate-600">
                    {s.detail}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
