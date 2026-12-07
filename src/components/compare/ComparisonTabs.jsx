"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { StatusLabel } from "./StatusIcon";
import { CRITERIA, SOLUTIONS } from "@/data/comparison";
import { cn } from "@/lib/ui";

/** Mobile/tablet comparison: segmented switcher + one readable spec list. No pinch-zoom tables. */
export default function ComparisonTabs() {
  const [active, setActive] = useState("bitots");
  const sol = SOLUTIONS.find((s) => s.id === active);
  const score = CRITERIA.filter((c) => c[active].s === "yes").length;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose a solution to compare"
        className="grid grid-cols-3 rounded-md border border-slate-300 bg-white p-0.5"
      >
        {SOLUTIONS.map((s) => {
          const selected = s.id === active;
          return (
            <button
              key={s.id}
              role="tab"
              type="button"
              id={`cmp-tab-${s.id}`}
              aria-selected={selected}
              aria-controls="cmp-panel"
              onClick={() => setActive(s.id)}
              className={cn(
                "relative min-h-[44px] rounded-[5px] px-1.5 text-[13px] font-semibold leading-tight transition-colors",
                selected ? "text-white" : "text-slate-600",
              )}
            >
              {selected ? (
                <motion.span
                  layoutId="cmp-tab-pill"
                  className="absolute inset-0 rounded-[5px] bg-ink-950"
                  transition={{ type: "spring", stiffness: 520, damping: 42 }}
                />
              ) : null}
              <span className="relative">{s.short}</span>
            </button>
          );
        })}
      </div>

      <div id="cmp-panel" role="tabpanel" aria-labelledby={`cmp-tab-${active}`} className="mt-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="rounded-lg border border-slate-200 bg-white"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-4 py-4">
              <div>
                {sol.recommended ? (
                  <p className="eyebrow flex items-center gap-1.5 text-ink-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" />
                    Recommended
                  </p>
                ) : null}
                <h3 className="mt-1 text-base font-semibold">{sol.name}</h3>
              </div>
              <p className="shrink-0 text-right">
                <span className="font-display text-2xl font-semibold tabular-nums text-ink-950">
                  {score}/{CRITERIA.length}
                </span>
                <span className="block text-[11px] text-slate-500">fully covered</span>
              </p>
            </div>
            <dl className="divide-y divide-slate-100">
              {CRITERIA.map((c) => (
                <div key={c.title} className="px-4 py-3.5">
                  <dt className="text-sm font-medium text-ink-950">{c.title}</dt>
                  <dd className="mt-1.5">
                    <StatusLabel status={c[active].s} />
                    <p className="mt-1 text-[13px] text-slate-500">{c[active].note}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
