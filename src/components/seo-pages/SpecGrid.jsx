import { Check } from "lucide-react";
import StaggerGrid, { StaggerItem } from "@/components/motion/StaggerGrid";
import HeadingAside from "@/components/ui/HeadingAside";
import SectionHeading from "@/components/ui/SectionHeading";
import { themeFor } from "@/lib/themes";
import { cn } from "@/lib/ui";

/**
 * Spec sheet: hairline grid of feature groups, each a short checklist. No icon tiles. Groups stagger in
 * as the grid scrolls into view; `theme` tints the check marks (lib/themes). The split header's figure is the
 * number of items listed (`itemNoun` / `groupNoun` name them, e.g. "checklist items" across "stages").
 * @param {{title: string, items: string[]}[]} groups
 */
export default function SpecGrid({
  id,
  eyebrow,
  title,
  lead,
  groups,
  note,
  theme,
  itemNoun = "features",
  groupNoun = "groups",
  className = "bg-surface border-y border-slate-200",
}) {
  const t = themeFor(theme);
  const itemCount = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <section aria-labelledby={id} className={cn("section-y", className)}>
      <div className="container-page">
        <SectionHeading
          id={id}
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          aside={
            <HeadingAside
              metric={itemCount}
              label={`${itemNoun} across ${groups.length} ${groupNoun}`}
              metricClassName={t.keyText}
              links={[{ href: "/#live-demo", label: "Try it in the interactive product tour" }]}
            />
          }
        />
        <StaggerGrid stagger={0.07} className="mt-12 grid grid-cols-1 border-t border-l border-slate-200 bg-white sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <StaggerItem key={g.title} className="border-r border-b border-slate-200 p-6 sm:p-7">
              <p className="font-mono text-xs tabular-nums text-slate-400" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-semibold leading-snug">{g.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-slate-600">
                    <Check className={cn("mt-0.5 h-4 w-4 shrink-0", t.check)} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </StaggerGrid>
        {note ? <p className="mt-5 max-w-3xl text-sm text-slate-500">{note}</p> : null}
      </div>
    </section>
  );
}
