import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/ui";

/**
 * Editorial section heading: small label, tight h2, measured lead. Three layouts:
 * - default: left-aligned block, for headings that sit in a column beside their content
 *   (sticky two-column sections such as Benefits, Workflow and FAQ).
 * - `align="center"`: centred `max-w-3xl` header for full-width interactive/showcase sections
 *   (walkthrough, product tour, suite explorer, screens, comparison), so no blank block sits top-right.
 * - `aside`: 12-column split header for stacked list sections, the heading on 7 columns and a short
 *   supporting callout (usually a `HeadingAside`) on 5, bottom-aligned. It stacks under the lead on phones.
 * `children` render under the lead (e.g. a note or a CTA under a centred heading).
 */
export default function SectionHeading({ eyebrow, title, lead, id, align = "left", tone = "light", className, as = "h2", aside, children }) {
  const Heading = as;
  const dark = tone === "dark";
  const centered = align === "center" && !aside;

  const body = (
    <>
      {eyebrow ? (
        <p className={cn("eyebrow flex items-center gap-2", centered && "justify-center", dark ? "text-ink-200" : "text-ink-500")}>
          <span className="h-px w-5 bg-brand-400" aria-hidden="true" />
          {eyebrow}
          {centered ? <span className="h-px w-5 bg-brand-400" aria-hidden="true" /> : null}
        </p>
      ) : null}
      <Heading
        id={id}
        className={cn("mt-4 text-[clamp(1.75rem,2.2vw+1rem,2.6rem)] font-semibold leading-[1.12]", centered && "text-balance", dark && "text-white")}
      >
        {title}
      </Heading>
      {lead ? (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-[17px]", centered && "mx-auto max-w-2xl text-pretty", dark ? "text-ink-200" : "text-slate-600")}>
          {lead}
        </p>
      ) : null}
      {children}
    </>
  );

  if (aside) {
    return (
      <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10", className)}>
        <Reveal className="max-w-2xl min-w-0 lg:col-span-7">{body}</Reveal>
        <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
          {aside}
        </Reveal>
      </div>
    );
  }

  return <Reveal className={cn(centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>{body}</Reveal>;
}
