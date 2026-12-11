"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import { cn } from "@/lib/ui";

/**
 * Shared pieces of the hero preview cards on product and solution pages. The frame matches the
 * location map card: a dark ink band with a dot matrix on top, a hairline white caption below.
 */
export function VisualFrame({ label, children, footer, className }) {
  return (
    <TiltCard className="mx-auto w-full max-w-[30rem] lg:max-w-none">
      <figure
        className={cn(
          "w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgb(1_0_42/0.05),0_24px_48px_-28px_rgb(1_0_42/0.35)]",
          className,
        )}
      >
        <div className="ink-dots px-3.5 pt-3 pb-4 sm:px-4">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow min-w-0 truncate text-ink-300">{label}</p>
            <span className="shrink-0 rounded border border-white/15 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-ink-300 uppercase">
              Sample data
            </span>
          </div>
          <div className="mt-3.5">{children}</div>
        </div>
        {footer ? <figcaption className="border-t border-slate-200 px-4 py-3.5 text-xs text-slate-600">{footer}</figcaption> : null}
      </figure>
    </TiltCard>
  );
}

const COLS = { 3: "grid-cols-3", 4: "grid-cols-4" };

/** Accent sets for StageRail on the ink band (solution pages bring their programme colours). */
export const RAIL_ACCENTS = {
  brand: {
    done: "bg-brand-400 text-ink-950",
    ring: "ring-brand-400/35",
    line: "bg-brand-400",
  },
  abdm: {
    done: "bg-teal-600 text-white",
    ring: "ring-sky-500/45",
    line: "bg-teal-500",
  },
  pmjay: {
    done: "bg-emerald-600 text-white",
    ring: "ring-orange-500/50",
    line: "bg-orange-500",
  },
};

/**
 * Clickable stage rail: done stages fill yellow, the current one is white, later ones stay dim.
 * The connecting line is a scaleX transform, so progress animates on the compositor only.
 * @param {{id: string, label: string, icon: React.ComponentType}[]} stages
 */
export function StageRail({ stages, active, onSelect, label, accent = "brand" }) {
  const a = RAIL_ACCENTS[accent] ?? RAIL_ACCENTS.brand;
  const n = stages.length;
  const inset = `${100 / (n * 2)}%`;
  return (
    <ol aria-label={label} className={cn("relative grid", COLS[n])}>
      <span aria-hidden="true" className="absolute top-[17px] h-0.5 rounded-full bg-ink-800" style={{ left: inset, right: inset }}>
        <motion.span
          className={cn("block h-full origin-left rounded-full", a.line)}
          initial={false}
          animate={{ scaleX: active / (n - 1) }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </span>
      {stages.map((s, i) => {
        const Icon = s.icon;
        const done = i < active;
        const current = i === active;
        return (
          <li key={s.id} className="relative flex justify-center">
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-current={current ? "step" : undefined}
              className="group flex min-h-[44px] flex-col items-center gap-1.5 rounded-md px-1 text-center focus-visible:outline-brand-400"
            >
              <motion.span
                initial={false}
                animate={{ scale: current ? 1.08 : 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
                className={cn(
                  "flex size-9 items-center justify-center rounded-full transition-colors",
                  done && a.done,
                  current && cn("bg-white text-ink-950 ring-4", a.ring),
                  !done && !current && "border border-ink-700 bg-ink-900 text-ink-400 group-hover:text-ink-200",
                )}
              >
                {done ? <Check className="size-4" strokeWidth={3} aria-hidden="true" /> : <Icon className="size-4" aria-hidden="true" />}
              </motion.span>
              <span
                className={cn(
                  "text-[10px] leading-tight font-semibold sm:text-[11px]",
                  current ? "text-white" : done ? "text-ink-200" : "text-ink-400 group-hover:text-ink-200",
                )}
              >
                {s.label}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/** White detail panel inside the ink band. A fixed min-height keeps the card from jumping between stages. */
export function DetailCard({ children, className }) {
  return <div className={cn("rounded-md bg-white p-3.5", className)}>{children}</div>;
}

/** Small primary action on the dark band (logo yellow is reserved for actions on ink). */
export function BandButton({ onClick, children, disabled, icon: Icon, tone = "accent", className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md px-3.5 text-[13px] font-semibold transition-colors focus-visible:outline-brand-400 disabled:cursor-not-allowed disabled:opacity-50",
        tone === "accent" ? "bg-brand-400 text-ink-950 hover:bg-brand-300" : "border border-white/20 text-white hover:border-white/50",
        className,
      )}
    >
      {children}
      {Icon ? <Icon className="size-4" aria-hidden="true" /> : null}
    </button>
  );
}

/** Deterministic barcode bars from an id, so server and client render the same pattern. */
export function Barcode({ value, className }) {
  const bars = [];
  let x = 0;
  for (let i = 0; i < value.length * 2; i++) {
    const code = value.charCodeAt(i % value.length) + i * 7;
    const w = (code % 3) + 1;
    if (i % 2 === 0) bars.push(<rect key={i} x={x} y="0" width={w} height="28" />);
    x += w + 1;
  }
  return (
    <svg viewBox={`0 0 ${x} 28`} preserveAspectRatio="none" className={cn("fill-ink-950", className)} aria-hidden="true">
      {bars}
    </svg>
  );
}
