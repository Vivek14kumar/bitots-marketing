import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedCounter from "@/components/motion/AnimatedCounter";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { BOOK_DEMO_HREF } from "@/lib/siteConfig";

const rows = [
  {
    title: "Billing leakage stops at the counter",
    body: "Every charge from OPD, lab, wards and pharmacy posts to one ledger against the patient's UHID. Discounts and refunds need a reason and an approver, and the day closes with collections reconciled by counter and by user.",
    detail: "Refund −₹100 · X-Ray cancelled · Cashier-02 · approved by Admin · 12:05",
  },
  {
    title: "ABDM and Ayushman Bharat inside the daily workflow",
    body: "ABHA creation and verification at registration, Scan & Share tokens, care-context linking and consent-based record sharing across M1, M2 and M3. PM-JAY package details, pre-auth documents and claim data come from the IPD bill, not a separate register.",
    detail: "ABHA · HFR / HPR · M1 · M2 · M3 · PM-JAY · NHCX",
  },
  {
    title: "One patient record, every department",
    body: "Reception, doctors, nurses, the lab and pharmacy work on the same UHID. A verified lab result shows up in the doctor's view straight away, and a prescription reaches the pharmacy counter without being typed again.",
    detail: "OPD → Lab → IPD → Pharmacy · one UHID, one bill",
  },
  {
    title: "Screens your staff already understand",
    body: "Short forms, keyboard shortcuts and role-based screens modelled on how Indian front desks and nursing stations already work. Each person sees only what their job needs, which keeps training short.",
    detail: "Reception · Nursing · Lab · Pharmacy · Billing · Admin",
  },
  {
    title: "Prints on the printers you already own",
    body: "Receipts on 80mm thermal printers; invoices, lab reports and discharge summaries on A5 or A4. Any document can also go to the patient as a PDF on WhatsApp.",
    detail: "80mm thermal · A5 · A4 · PDF · WhatsApp",
  },
  {
    title: "The owner's view, on your phone",
    body: "Collections by department, pending dues, refunds and bed occupancy, updated as the counters work. No more end-of-day calls to the accounts desk to find out where the day stands.",
    detail: "Collections · Pending dues · Refunds · Bed occupancy",
  },
];

function Stats() {
  const value = "font-display text-3xl font-semibold tracking-tight text-ink-950 tabular-nums";
  return (
    <dl className="mt-10 grid grid-cols-2 border-t border-l border-slate-200">
      <div className="border-r border-b border-slate-200 p-4">
        <dt className="sr-only">Billing and refund traceability</dt>
        <dd>
          <AnimatedCounter value={100} suffix="%" className={value} />
          <p className="mt-1 text-[13px] leading-snug text-slate-600">of refunds traced to a user and a reason</p>
        </dd>
      </div>
      <div className="border-r border-b border-slate-200 p-4">
        <dt className="sr-only">Faster OPD registration</dt>
        <dd>
          <AnimatedCounter value={3} from={1} suffix="×" duration={1.1} className={value} />
          <p className="mt-1 text-[13px] leading-snug text-slate-600">faster OPD registration with ABHA auto-fill</p>
        </dd>
      </div>
      <div className="border-r border-b border-slate-200 p-4">
        <dt className="sr-only">ABDM milestones</dt>
        <dd>
          <span className={value}>M1–M3</span>
          <p className="mt-1 text-[13px] leading-snug text-slate-600">ABDM milestones, plus NHCX claim readiness</p>
        </dd>
      </div>
      <div className="border-r border-b border-slate-200 p-4">
        <dt className="sr-only">Unified platform</dt>
        <dd>
          <AnimatedCounter value={1} from={0} duration={0.8} className={value} />
          <p className="mt-1 text-[13px] leading-snug text-slate-600">database for HIMS, LIMS and pharmacy</p>
        </dd>
      </div>
    </dl>
  );
}

export default function BenefitsSection() {
  return (
    <section id="benefits" aria-labelledby="benefits-heading" className="section-y bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading
            id="benefits-heading"
            eyebrow="What changes"
            title="Built around where hospitals lose time and money"
            lead="Missed charges, re-typed prescriptions, paper claim files and long OPD lines. These are the six problems Bitots is designed to remove."
          />
          <Stats />
          <Link
            href={BOOK_DEMO_HREF}
            className="group mt-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink-950 underline decoration-brand-400 decoration-2 underline-offset-4"
          >
            See it with your hospital&apos;s own data
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <ol className="border-b border-slate-200">
          {rows.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              className="grid gap-x-6 gap-y-2 border-t border-slate-200 py-8 sm:grid-cols-[3rem_minmax(0,1fr)]"
            >
              <span className="font-mono text-sm tabular-nums text-ink-400" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-[19px] font-semibold leading-snug">{r.title}</h3>
                <p className="mt-2.5 leading-relaxed text-slate-600">{r.body}</p>
                <p className="mt-4 inline-block max-w-full rounded-md border border-slate-200 bg-surface px-2.5 py-1.5 font-mono text-[12px] leading-relaxed text-slate-600">
                  {r.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
