import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/ui";

/**
 * Editorial section heading: small label, tight h2, measured lead.
 * Left-aligned by default — centred headings everywhere read as template.
 */
export default function SectionHeading({ eyebrow, title, lead, id, align = "left", tone = "light", className, as = "h2" }) {
  const Heading = as;
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className={cn("eyebrow flex items-center gap-2", align === "center" && "justify-center", dark ? "text-ink-200" : "text-ink-500")}>
          <span className="h-px w-5 bg-brand-400" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={id}
        className={cn(
          "mt-4 text-[clamp(1.75rem,2.2vw+1rem,2.6rem)] font-semibold leading-[1.12]",
          dark && "text-white",
        )}
      >
        {title}
      </Heading>
      {lead ? (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-[17px]", dark ? "text-ink-200" : "text-slate-600")}>
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}
