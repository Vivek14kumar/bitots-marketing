import Link from "next/link";
import ComparisonTabs from "@/components/compare/ComparisonTabs";
import { StatusLabel } from "@/components/compare/StatusIcon";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { CRITERIA, SOLUTIONS } from "@/data/comparison";
import { BOOK_DEMO_HREF } from "@/lib/siteConfig";
import { btn, cn } from "@/lib/ui";

/** Desktop spec sheet (lg+) — server-rendered typographic grid. */
function SpecSheet() {
  return (
    <div className="hidden lg:block">
      <table className="w-full table-fixed border-collapse text-left">
        <caption className="sr-only">
          Bitots Unified HIMS compared with legacy desktop software and fragmented multi-vendor tools across 8 criteria
        </caption>
        <colgroup>
          <col className="w-[31%]" />
          <col className="w-[25%]" />
          <col className="w-[22%]" />
          <col className="w-[22%]" />
        </colgroup>
        <thead>
          <tr className="border-b border-ink-950">
            <th scope="col" className="pb-4 align-bottom text-[13px] font-medium text-slate-500">
              Criteria
            </th>
            {SOLUTIONS.map((s) => (
              <th
                key={s.id}
                scope="col"
                className={cn("px-5 pb-4 align-bottom", s.recommended && "bg-white shadow-[inset_0_2px_0_#FFD900]")}
              >
                {s.recommended ? <span className="eyebrow block pt-4 text-ink-500">Recommended</span> : null}
                <span className="mt-1 block font-display text-[15px] font-semibold tracking-tight text-ink-950">
                  {s.name}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CRITERIA.map((c, i) => (
            <tr key={c.title} className="border-b border-slate-200 align-top">
              <th scope="row" className="py-5 pr-6 text-[15px] font-medium leading-snug text-ink-950">
                <span className="mr-3 font-mono text-xs tabular-nums text-slate-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {c.title}
              </th>
              {SOLUTIONS.map((s) => (
                <td key={s.id} className={cn("px-5 py-5", s.recommended && "bg-white")}>
                  <StatusLabel status={c[s.id].s} />
                  <p className="mt-1.5 text-[13px] leading-snug text-slate-500">{c[s.id].note}</p>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ComparisonSection() {
  return (
    <section id="compare" aria-labelledby="compare-heading" className="section-y border-y border-slate-200 bg-surface">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            id="compare-heading"
            eyebrow="Compare"
            title="How Bitots compares with what most hospitals use today"
            lead="If you are evaluating hospital software, these are the eight questions worth asking any vendor — answered for Bitots, legacy desktop software and a mix of separate tools."
          />
          <Reveal>
            <Link href={BOOK_DEMO_HREF} className={cn(btn.base, btn.secondary, btn.md)}>
              Compare live against your current system
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <SpecSheet />
          <div className="mx-auto max-w-xl lg:hidden">
            <ComparisonTabs />
          </div>
        </Reveal>

        <p className="mt-6 text-[13px] text-slate-500">
          Moving from another system? We help bring across patient records, tariffs and outstanding balances during
          onboarding.
        </p>
      </div>
    </section>
  );
}
