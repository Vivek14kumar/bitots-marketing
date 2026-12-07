import Link from "next/link";
import { cn } from "@/lib/ui";

/** Inner-page header: breadcrumb, h1 and lead, with an optional aside. Server component, no motion. */
export default function PageHeader({ crumb, title, lead, aside, className }) {
  return (
    <section className={cn("border-b border-slate-200 bg-white", className)}>
      <div className="container-page grid gap-10 pt-10 pb-14 sm:pt-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:gap-16 lg:pb-20">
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
          <h1 className="mt-6 max-w-[20ch] text-[clamp(2rem,3vw+1rem,3.25rem)] font-semibold leading-[1.08]">{title}</h1>
          {lead ? <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-slate-600">{lead}</p> : null}
        </div>
        {aside ? <div className="min-w-0">{aside}</div> : null}
      </div>
    </section>
  );
}
