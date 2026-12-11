"use client";

import { motion } from "framer-motion";

export const VIEWPORT = { once: true, amount: 0.15 };
export const EASE_OUT = [0.22, 1, 0.36, 1];

const TAGS = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  article: motion.article,
  tr: motion.tr,
  span: motion.span,
  figure: motion.figure,
};

/**
 * Fades + slides children in once when 15% visible.
 * Only opacity and transform are animated (GPU-friendly, no layout shift).
 */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 18,
  x = 0,
  duration = 0.5,
  className,
  ...rest
}) {
  const Tag = TAGS[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
