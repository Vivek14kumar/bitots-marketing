import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { primaryPhone } from "@/lib/siteConfig";
import { btn, cn } from "@/lib/ui";

/**
 * Hero for product, solution and location pages: breadcrumb trail, the page's single <h1>,
 * a lead, two CTAs and a hairline fact list. Server component with no entrance motion (LCP).
 * @param {{name: string, href?: string}[]} crumbs  last item is the current page
 * @param {{label: string, value: string}[]} facts
 * @param {React.ReactNode} [aside]  optional visual for the right column (e.g. CityServiceMap); the facts then
 *   move under the CTAs as a compact row so the two columns stay balanced
 */
export default function SeoHero({ crumbs, eyebrow, title, lead, facts = [], aside = null }) {
  const factList = facts.length ? (
    <dl
      className={cn(
        "min-w-0 divide-y divide-slate-200 border-y border-slate-200",
        aside && "mt-10 sm:grid sm:grid-cols-3 sm:divide-x sm:divide-y-0",
      )}
    >
      {facts.map((f) => (
        <div key={f.label} className={cn("flex flex-col gap-0.5", aside ? "py-3 sm:px-4 sm:first:pl-0 sm:last:pr-0" : "py-3.5")}>
          <dt className="text-[13px] text-slate-500">{f.label}</dt>
          <dd className="font-medium text-ink-950">{f.value}</dd>
        </div>
      ))}
    </dl>
  ) : null;

  return (
    <section className="border-b border-slate-200 bg-white">
      <div
        className={cn(
          "container-page grid gap-10 pt-10 pb-14 sm:pt-14 lg:gap-16 lg:pb-20",
          aside
            ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:items-start xl:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]"
            : "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end",
        )}
      >
        <div className="min-w-0">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate-500">
              <li>
                <Link href="/" className="hover:text-ink-950">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.name} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {c.href && i < crumbs.length - 1 ? (
                    <Link href={c.href} className="hover:text-ink-950">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current={i === crumbs.length - 1 ? "page" : undefined} className={cn(i === crumbs.length - 1 && "font-medium text-ink-950")}>
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {eyebrow ? (
            <p className="eyebrow mt-8 flex items-center gap-2 text-ink-500">
              <span className="h-px w-5 bg-brand-400" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-4 max-w-[22ch] text-[clamp(2rem,2.8vw+1rem,3.2rem)] font-semibold leading-[1.08]">{title}</h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-slate-600">{lead}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#book-demo" className={cn(btn.base, btn.primary, btn.lg, "group")}>
              Book a live demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a href={`tel:${primaryPhone.e164}`} className={cn(btn.base, btn.secondary, btn.lg, "tabular-nums")}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {primaryPhone.display}
            </a>
          </div>

          {aside ? factList : null}
        </div>

        {aside ? <div className="min-w-0">{aside}</div> : factList}
      </div>
    </section>
  );
}
