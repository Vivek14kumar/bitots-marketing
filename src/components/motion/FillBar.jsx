"use client";

import { motion } from "framer-motion";
import { VIEWPORT } from "./Reveal";
import { cn } from "@/lib/ui";

/**
 * Readiness / progress bar that fills when scrolled into view (scaleX, so it is compositor-only).
 * `value` is 0–1. With `segments`, it renders that many cells and fills the first `filled` in sequence.
 */
export default function FillBar({ value = 1, segments, filled = 0, label, className, fillClassName = "bg-brand-600", trackClassName = "bg-slate-200" }) {
  if (segments) {
    return (
      <div role="img" aria-label={label} className={cn("flex gap-1", className)}>
        {Array.from({ length: segments }, (_, i) => (
          <span key={i} className={cn("h-1 flex-1 overflow-hidden rounded-full", trackClassName)}>
            {i < filled ? (
              <motion.span
                className={cn("block h-full origin-left rounded-full", fillClassName)}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.45, delay: 0.15 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              />
            ) : null}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div role="img" aria-label={label} className={cn("h-1 overflow-hidden rounded-full", trackClassName, className)}>
      <motion.span
        className={cn("block h-full origin-left rounded-full", fillClassName)}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: value }}
        viewport={VIEWPORT}
        transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}
