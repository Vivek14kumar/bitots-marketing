"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

function format(n, decimals) {
  return n.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Counts from `from` to `value` once the number scrolls into view.
 * The final value is always present for screen readers & crawlers (sr-only);
 * the animated digits are aria-hidden and written straight to the DOM (no re-renders).
 */
export default function AnimatedCounter({
  value,
  from = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!inView || !node) return;
    if (reduce) {
      node.textContent = format(value, decimals);
      return;
    }
    const controls = animate(from, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = format(latest, decimals);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, from, decimals, duration]);

  return (
    <span className={className}>
      <span className="sr-only">
        {prefix}
        {format(value, decimals)}
        {suffix}
      </span>
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        <span ref={ref}>{format(from, decimals)}</span>
        {suffix}
      </span>
    </span>
  );
}
