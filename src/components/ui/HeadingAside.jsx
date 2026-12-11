import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BookDemoLink from "@/components/booking/BookDemoLink";
import { BOOK_DEMO_HREF } from "@/lib/siteConfig";
import { cn } from "@/lib/ui";

const LINK =
  "group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink-950 underline decoration-brand-600 decoration-2 underline-offset-4 hover:decoration-ink-950";

function AsideLink({ href, label, numeric }) {
  const content = (
    <>
      <span className={cn(numeric && "tabular-nums")}>{label}</span>
      <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </>
  );
  if (href === BOOK_DEMO_HREF) return <BookDemoLink className={LINK}>{content}</BookDemoLink>;
  if (!href.startsWith("/")) {
    return (
      <a href={href} className={LINK}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={LINK}>
      {content}
    </Link>
  );
}

/**
 * Right-hand callout for a split `SectionHeading` (`aside` prop): an optional key figure with its label,
 * one supporting sentence, and quick links. Hairline rule on the left from `lg`, on top when stacked.
 * Only state figures that are true by construction (counted from the data the section renders).
 * A link to BOOK_DEMO_HREF goes through BookDemoLink, so pages with their own #book-demo form keep the lead.
 * @param {{metric?: string|number, label?: string, metricClassName?: string, links?: {href: string, label: string, numeric?: boolean}[]}} props
 */
export default function HeadingAside({ metric, label, children, links = [], metricClassName = "text-ink-950", className }) {
  const hasMetric = metric !== undefined && metric !== null;
  return (
    <div className={cn("border-t border-slate-200 pt-5 lg:border-t-0 lg:border-l lg:pt-1 lg:pb-1 lg:pl-8", className)}>
      {hasMetric ? (
        <p className="flex items-baseline gap-3">
          <span className={cn("font-display text-4xl font-semibold tracking-tight tabular-nums", metricClassName)}>{metric}</span>
          <span className="text-sm leading-snug text-slate-600">{label}</span>
        </p>
      ) : null}
      {children ? <p className={cn("text-[15px] leading-relaxed text-slate-600", hasMetric && "mt-3")}>{children}</p> : null}
      {links.length ? (
        <p className={cn("flex flex-wrap gap-x-6", (hasMetric || children) && "mt-2")}>
          {links.map((l) => (
            <AsideLink key={l.href} {...l} />
          ))}
        </p>
      ) : null}
    </div>
  );
}
