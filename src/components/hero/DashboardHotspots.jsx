"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { DASHBOARD_HOTSPOTS as HOTSPOTS } from "@/data/dashboardHotspots";
import { cn } from "@/lib/ui";

const DEFAULT_ID = "dues"; // shown as a label on desktop until the visitor touches any marker

const pop = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
  transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
};

/**
 * Gently pulsing numbered markers over the hero dashboard screenshot. Hover or focus shows a label pill;
 * click (or Enter) pins the full explanation card; Escape or clicking again closes it. On desktop one
 * label is visible from the start so visitors see at once that the screen is interactive.
 */
export default function DashboardHotspots() {
  const [hovered, setHovered] = useState(null);
  const [pinned, setPinned] = useState(null);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!pinned) return;
    const onKey = (e) => e.key === "Escape" && setPinned(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pinned]);

  const touch = () => setTouched(true);

  return (
    <div className="absolute inset-0 hidden sm:block">
      {HOTSPOTS.map((h, i) => {
        const isPinned = pinned === h.id;
        const showLabel = !isPinned && (hovered === h.id || (!touched && !pinned && h.id === DEFAULT_ID));
        const isDefaultLabel = showLabel && hovered !== h.id;
        const flipX = h.x > 55;
        const below = h.y < 45;
        return (
          <div key={h.id} className={cn("absolute size-0", isPinned || showLabel ? "z-20" : "z-10")} style={{ left: `${h.x}%`, top: `${h.y}%` }}>
            <button
              type="button"
              aria-expanded={isPinned}
              aria-describedby={isPinned ? `hotspot-${h.id}` : undefined}
              aria-label={`${i + 1}: ${h.title}`}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                touch();
                setHovered(h.id);
              }}
              onPointerLeave={() => setHovered((o) => (o === h.id ? null : o))}
              onFocus={() => {
                touch();
                setHovered(h.id);
              }}
              onBlur={() => {
                setHovered((o) => (o === h.id ? null : o));
                setPinned((p) => (p === h.id ? null : p));
              }}
              onClick={() => {
                touch();
                setPinned((p) => (p === h.id ? null : h.id));
              }}
              className="absolute -top-5 -left-5 flex size-10 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-600"
            >
              <span className="absolute inset-2 animate-hotspot-pulse rounded-full bg-brand-600/40" aria-hidden="true" />
              <span
                className={cn(
                  "relative flex size-6 items-center justify-center rounded-full text-[11px] font-bold tabular-nums ring-[3px] transition-transform duration-200",
                  (isPinned || showLabel) && "scale-110",
                  isPinned ? "bg-ink-950 text-brand-400 ring-brand-400" : "bg-brand-600 text-white ring-ink-950",
                )}
                aria-hidden="true"
              >
                {i + 1}
              </span>
            </button>

            <AnimatePresence>
              {showLabel ? (
                <motion.span
                  key="label"
                  {...pop}
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -top-[15px] flex items-center gap-1 rounded-full bg-ink-950 py-1.5 text-[12px] font-semibold whitespace-nowrap text-white shadow-[0_8px_20px_-8px_rgb(1_0_42/0.55)]",
                    flipX ? "right-6 flex-row-reverse pr-3 pl-2.5" : "left-6 pr-2.5 pl-3",
                    isDefaultLabel && "max-lg:hidden",
                  )}
                >
                  {h.title}
                  <ChevronRight className={cn("size-3.5 text-brand-400", flipX && "rotate-180")} />
                </motion.span>
              ) : null}

              {isPinned ? (
                <motion.div
                  key="card"
                  id={`hotspot-${h.id}`}
                  role="tooltip"
                  {...pop}
                  className={cn(
                    "pointer-events-none absolute w-64 rounded-lg border border-ink-800 bg-ink-950 p-3.5 text-left shadow-[0_16px_40px_-12px_rgb(1_0_42/0.5)]",
                    flipX ? "right-3" : "left-3",
                    below ? "top-5" : "bottom-5",
                  )}
                >
                  <p className="flex items-center gap-2 text-[13px] font-semibold text-white">
                    <span className="h-3 w-0.5 rounded-full bg-brand-400" aria-hidden="true" />
                    {h.title}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink-200">{h.body}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
