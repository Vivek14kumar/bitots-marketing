"use client";

import { motion } from "framer-motion";
import { EASE_OUT, VIEWPORT } from "./Reveal";

const container = (stagger, delay) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

/** Grid/list wrapper that staggers its <StaggerItem> children into view once. */
export default function StaggerGrid({
  children,
  className,
  as = "div",
  stagger = 0.08,
  delay = 0,
  ...rest
}) {
  const Tag = as === "ul" ? motion.ul : as === "ol" ? motion.ol : motion.div;
  return (
    <Tag
      className={className}
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className, as = "div", ...rest }) {
  const Tag = as === "li" ? motion.li : as === "article" ? motion.article : motion.div;
  return (
    <Tag className={className} variants={item} {...rest}>
      {children}
    </Tag>
  );
}
