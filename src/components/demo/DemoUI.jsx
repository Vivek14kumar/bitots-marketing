"use client";

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/ui";

/**
 * Presentational primitives for the demo modules — dense, hairline, clinical.
 * Status colours carry meaning only (green = done/paid, amber = waiting, red = urgent).
 */

export function Panel({ title, icon: Icon, action, children, className, bodyClassName, flush = false }) {
  return (
    <div className={cn("min-w-0 rounded-lg border border-slate-200 bg-white", className)}>
      {title ? (
        <div className="flex min-h-[44px] items-center justify-between gap-2 border-b border-slate-200 px-3 py-2 sm:px-4">
          <h4 className="flex min-w-0 items-center gap-2 font-sans text-[13px] font-semibold tracking-normal text-ink-950">
            {Icon ? <Icon className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" /> : null}
            <span className="truncate">{title}</span>
          </h4>
          {action}
        </div>
      ) : null}
      <div className={cn(!flush && "p-3 sm:p-4", bodyClassName)}>{children}</div>
    </div>
  );
}

const tones = {
  green: "bg-emerald-50 text-emerald-800",
  blue: "bg-ink-50 text-ink-700",
  amber: "bg-amber-50 text-amber-800",
  red: "bg-rose-50 text-rose-700",
  slate: "bg-slate-100 text-slate-600",
  violet: "bg-violet-50 text-violet-800",
};

export function Pill({ tone = "slate", children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-semibold sm:text-[11px]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ActionButton({ onClick, disabled, loading, done, children, tone = "primary", className, icon: Icon }) {
  const toneCls = done
    ? "bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-200"
    : tone === "primary"
      ? "bg-ink-950 text-white hover:bg-ink-800"
      : tone === "green"
        ? "bg-emerald-700 text-white hover:bg-emerald-800"
        : "border border-slate-300 bg-white text-ink-950 hover:border-ink-950";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading || done}
      className={cn(
        "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-4 text-[13px] font-semibold transition-colors disabled:cursor-not-allowed",
        !done && "disabled:opacity-60",
        toneCls,
        className,
      )}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : Icon ? (
        <Icon className="h-4 w-4" aria-hidden="true" />
      ) : null}
      {children}
    </button>
  );
}

export function Stat({ label, value, hint }) {
  return (
    <div className="min-w-0 rounded-md border border-slate-200 px-3 py-2">
      <p className="truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="truncate font-display text-base font-semibold tabular-nums text-ink-950 sm:text-lg">{value}</p>
      {hint ? <p className="truncate text-[10px] text-slate-500">{hint}</p> : null}
    </div>
  );
}
