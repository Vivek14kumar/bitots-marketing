"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";

const SETTLE_PX = 260;
const TILT_DEG = 6;
const START_SCALE = 0.985;

/**
 * Wraps the hero dashboard screenshot: it starts slightly tilted back (perspective 1200px, rotateX 6°,
 * scale 0.985) and settles flat over the first 260px of page scroll. Transform-only, so the screenshot
 * (the LCP image, rendered by the server inside `children`) paints immediately and nothing shifts.
 * With reduced motion it is flat from the start; `settled` flips after hydration, so the server and the
 * first client render agree.
 */
export default function HeroPerspectiveFrame({ children, className, style }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, [0, SETTLE_PX], [0, 1]);
  const settled = useMotionValue(0);

  useEffect(() => {
    settled.set(reduce ? 1 : 0);
  }, [reduce, settled]);

  const rotateX = useTransform([progress, settled], ([p, s]) => TILT_DEG * (1 - Math.max(p, s)));
  const scale = useTransform([progress, settled], ([p, s]) => START_SCALE + (1 - START_SCALE) * Math.max(p, s));

  return (
    <motion.div style={{ ...style, rotateX, scale, transformPerspective: 1200 }} className={className}>
      {children}
    </motion.div>
  );
}
