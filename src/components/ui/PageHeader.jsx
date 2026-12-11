import Link from "next/link";
import HeroBackdrop from "@/components/ui/HeroBackdrop";
import { cn } from "@/lib/ui";

/**
 * Inner-page header: breadcrumb, h1 and lead, with an optional aside on the right from `lg`.
 * `asideClassName` styles the aside's grid cell (e.g. "hidden lg:block" to skip it on phones without an empty gap).
 * Server component, no motion.
 */
export default function PageHeader({ crumb, title, lead, aside, asideClassName, className }) {
  return (
    <section className={cn("relative isolate border-b border-slate-200 bg-white", className)}>
      <HeroBackdrop />
      <div className="container-page grid gap-8 pt-6 pb-10 sm:gap-10 sm:pt-10 sm:pb-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:gap-16 lg:pt-12 lg:pb-20">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-[13px] text-slate-500">
              <li>
                <Link href="/" className="hover:text-ink-950">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-ink-950">
                {crumb}
              </li>
            </ol>
          </nav>
          <h1 className="mt-4 max-w-[20ch] text-[28px] leading-[1.15] font-semibold sm:mt-6 sm:text-[clamp(2rem,3vw+1rem,3.25rem)] sm:leading-[1.08]">{title}</h1>
          {lead ? <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-slate-600">{lead}</p> : null}
        </div>
        {aside ? <div className={cn("min-w-0", asideClassName)}>{aside}</div> : null}
      </div>
    </section>
  );
}
