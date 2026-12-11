import StaggerGrid, { StaggerItem, StaggerLine } from "@/components/motion/StaggerGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import { themeFor } from "@/lib/themes";
import { cn } from "@/lib/ui";

/**
 * Numbered workflow: sticky heading on the left, one hairline row per step on the right. Each row reveals
 * on its own as it scrolls in — icon, text and detail chip one after another, with a progress line
 * growing down to the next step.
 * @param {{title: string, body: string, detail?: string, icon?: React.ComponentType}[]} steps  steps with an
 *   `icon` show it in a tinted badge; others keep the plain step number
 * @param {"default"|"abdm"|"pmjay"} [theme]  accent palette from lib/themes
 */
export default function WorkflowSteps({ id, eyebrow, title, lead, steps, theme, className = "bg-white" }) {
  const t = themeFor(theme);
  return (
    <section aria-labelledby={id} className={cn("section-y", className)}>
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading id={id} eyebrow={eyebrow} title={title} lead={lead} />
        </div>
        <ol className="border-t border-slate-200">
          {steps.map((s, i) => (
            <StaggerGrid
              as="li"
              key={s.title}
              stagger={0.07}
              className="group relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 border-b border-slate-200 py-7"
            >
              {s.icon ? (
                <StaggerItem>
                  <span
                    className={cn("relative z-10 flex size-10 items-center justify-center rounded-md transition-colors duration-200", t.iconBadge)}
                    aria-hidden="true"
                  >
                    <s.icon className="size-[18px]" />
                    <span className={cn("absolute right-2.5 -bottom-px left-2.5 h-0.5 rounded-full", t.iconUnderline)} />
                  </span>
                </StaggerItem>
              ) : (
                <StaggerItem as="span" className="pt-1 font-mono text-sm tabular-nums text-ink-400" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </StaggerItem>
              )}
              {s.icon && i < steps.length - 1 ? (
                <StaggerLine className={cn("absolute top-[4.25rem] -bottom-7 left-[19px] w-0.5 rounded-full opacity-40", t.rule)} />
              ) : null}
              <div className="min-w-0">
                <StaggerItem>
                  {s.icon ? (
                    <p className="font-mono text-xs tabular-nums text-ink-400" aria-hidden="true">
                      Step {String(i + 1).padStart(2, "0")}
                    </p>
                  ) : null}
                  <h3 className={cn("text-lg font-semibold leading-snug", s.icon && "mt-0.5")}>{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{s.body}</p>
                </StaggerItem>
                {s.detail ? (
                  <StaggerItem>
                    <p className="mt-3 inline-block rounded-md border border-slate-200 bg-surface px-2.5 py-1 font-mono text-xs text-slate-600">
                      {s.detail}
                    </p>
                  </StaggerItem>
                ) : null}
              </div>
            </StaggerGrid>
          ))}
        </ol>
      </div>
    </section>
  );
}
