import BookDemoForm from "@/components/booking/BookDemoForm";
import ContactList from "@/components/contact/ContactList";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const DEFAULT_AGENDA = [
  "Your departments, doctors and tariffs set up in OPD, IPD, lab and pharmacy",
  "Your receipt and invoice formats on 80mm thermal and A5 / A4",
  "ABHA registration, Scan & Share and a PM-JAY pre-auth through NHCX",
  "The owner dashboard: collections, dues and beds",
  "Migration plan, onboarding timeline and pricing",
];

/**
 * `#book-demo` section: agenda + direct contacts on the left, the booking form on the right.
 * Product, solution and location pages pass their own copy, agenda and form defaults.
 */
export default function BookDemoSection({
  eyebrow = "Live demo · 30 minutes",
  title = "Book a demo for your hospital",
  lead = "A product specialist walks you through Bitots on a call or at your hospital in Mumbai, Noida or Bihar. No obligation.",
  agenda = DEFAULT_AGENDA,
  defaultModule,
  defaultCity,
}) {
  return (
    <section id="book-demo" aria-labelledby="book-demo-heading" className="section-y scroll-mt-16 border-t border-slate-200 bg-surface">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading id="book-demo-heading" eyebrow={eyebrow} title={title} lead={lead} />

          <Reveal>
            <h3 className="mt-10 font-sans text-[13px] font-semibold tracking-normal text-ink-950">What we cover</h3>
            <ol className="mt-3 border-t border-slate-200">
              {agenda.map((a, i) => (
                <li key={a} className="flex gap-4 border-b border-slate-200 py-3 text-[15px] text-slate-700">
                  <span className="w-5 shrink-0 font-mono text-xs leading-6 tabular-nums text-slate-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {a}
                </li>
              ))}
            </ol>

            <h3 className="mt-10 font-sans text-[13px] font-semibold tracking-normal text-ink-950">Prefer to talk now?</h3>
            <ContactList className="mt-3" />
          </Reveal>
        </div>

        <Reveal className="min-w-0" delay={0.05}>
          <BookDemoForm defaultModule={defaultModule} defaultCity={defaultCity} />
        </Reveal>
      </div>
    </section>
  );
}
