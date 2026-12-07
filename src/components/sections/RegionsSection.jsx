import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { primaryPhone, siteConfig } from "@/lib/siteConfig";

/** Where the team works on the ground. Plain typographic grid — no maps, no pins. */
export default function RegionsSection({
  headingLevel = "h2",
  showLink = true,
  eyebrow = "Where we work",
  title = "On the ground in Mumbai, Noida and Bihar",
  lead = "Our team installs Bitots, trains your staff at the hospital and stays reachable after go-live. Outside these regions, we onboard remotely.",
  className = "bg-white",
}) {
  return (
    <section id="regions" aria-labelledby="regions-heading" className={`section-y ${className}`}>
      <div className="container-page">
        <SectionHeading
          id="regions-heading"
          as={headingLevel}
          eyebrow={eyebrow}
          title={title}
          lead={lead}
        />

        <ul className="mt-12 grid border-t border-slate-200 md:grid-cols-3">
          {siteConfig.regions.map((r, i) => (
            <Reveal
              as="li"
              key={r.id}
              delay={i * 0.06}
              className="border-b border-slate-200 py-7 md:border-b-0 md:px-8 md:py-8 md:first:pl-0 md:not-first:border-l"
            >
              <p className="font-mono text-xs tabular-nums text-slate-400">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-2xl font-semibold">{r.city}</h3>
              <p className="mt-1 text-sm text-slate-500">{r.state}</p>
              <p className="mt-5 text-[15px] leading-relaxed text-slate-600">{r.note}</p>
              <Link
                href={r.href}
                className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-ink-950 underline decoration-brand-400 decoration-2 underline-offset-4 hover:decoration-ink-950"
              >
                Hospital software in {r.city}
              </Link>
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-600">
            Hospital elsewhere in India? Implementation and training run remotely, with the same support team.
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={`tel:${primaryPhone.e164}`} className="font-semibold tabular-nums text-ink-950 hover:underline">
              {primaryPhone.display}
            </a>
            {showLink ? (
              <Link
                href="/contact"
                className="font-semibold text-ink-950 underline decoration-brand-400 decoration-2 underline-offset-4"
              >
                Contact the team
              </Link>
            ) : null}
          </p>
        </div>
      </div>
    </section>
  );
}
