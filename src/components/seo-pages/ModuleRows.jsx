import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/ui";

/**
 * The Bitots suite as numbered rows: module, what it does for this audience, and a link to its page.
 * @param {{href: string, name: string, body: string}[]} modules
 */
export default function ModuleRows({ id, eyebrow, title, lead, modules, className = "bg-surface border-y border-slate-200" }) {
  return (
    <section aria-labelledby={id} className={cn("section-y", className)}>
      <div className="container-page">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} lead={lead} />
        <ol className="mt-12 border-t border-slate-200">
          {modules.map((m, i) => (
            <Reveal
              as="li"
              key={m.href}
              className="grid gap-x-8 gap-y-2 border-b border-slate-200 py-6 md:grid-cols-[3rem_13rem_minmax(0,1fr)_auto] md:items-baseline"
            >
              <span className="font-mono text-sm tabular-nums text-ink-400" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold">{m.name}</h3>
              <p className="leading-relaxed text-slate-600">{m.body}</p>
              <Link
                href={m.href}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink-950 underline decoration-brand-400 decoration-2 underline-offset-4 hover:decoration-ink-950 md:min-h-0"
              >
                {m.name} details
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
