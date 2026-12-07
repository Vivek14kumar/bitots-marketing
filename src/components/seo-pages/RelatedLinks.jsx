import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/ui";

/**
 * Cross-links to other Bitots pages as a hairline index, not a card grid.
 * @param {{href: string, label: string, description: string}[]} links
 */
export default function RelatedLinks({ id, eyebrow = "Related", title, links, className = "bg-surface border-t border-slate-200" }) {
  return (
    <section aria-labelledby={id} className={cn("py-14 sm:py-16", className)}>
      <div className="container-page">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} />
        <ul className="mt-10 grid grid-cols-1 gap-x-10 border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href} className="border-b border-slate-200">
              <Link href={l.href} className="group flex min-h-[72px] items-start justify-between gap-4 py-5">
                <span className="min-w-0">
                  <span className="block font-semibold text-ink-950 group-hover:underline group-hover:decoration-brand-400 group-hover:decoration-2 group-hover:underline-offset-4">
                    {l.label}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-500">{l.description}</span>
                </span>
                <ArrowRight
                  className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-ink-950"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
