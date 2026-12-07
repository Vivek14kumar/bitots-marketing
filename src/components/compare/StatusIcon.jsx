import { Check, Minus, X } from "lucide-react";
import { STATUS_LABEL } from "@/data/comparison";
import { cn } from "@/lib/ui";

const STYLES = {
  yes: { cls: "bg-ink-950 text-white", Icon: Check },
  partial: { cls: "border border-amber-500 text-amber-700", Icon: Minus },
  no: { cls: "border border-slate-300 text-slate-400", Icon: X },
};

/** Spec-sheet status mark: shape + accessible label, never colour alone. */
export default function StatusIcon({ status, className }) {
  const { cls, Icon } = STYLES[status];
  return (
    <span
      className={cn("inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px]", cls, className)}
      role="img"
      aria-label={STATUS_LABEL[status]}
    >
      <Icon className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
    </span>
  );
}

/** Mark + short word, e.g. "✓ Included". */
export function StatusLabel({ status }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-ink-950">
      <StatusIcon status={status} />
      <span aria-hidden="true">{SHORT[status]}</span>
    </span>
  );
}

const SHORT = { yes: "Included", partial: "Limited", no: "Not available" };
