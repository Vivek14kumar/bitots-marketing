"use client";

import { motion } from "framer-motion";
import { EASE_OUT, VIEWPORT } from "./Reveal";

const container = (stagger, delay) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

/**
 * Grid/list wrapper that staggers its <StaggerItem> children into view once. Also used per row
 * (`as="li"`) so each data row triggers as it scrolls in and its cells appear one after another.
 */
export default function StaggerGrid({
  children,
  className,
  as = "div",
  stagger = 0.08,
  delay = 0,
  ...rest
}) {
  const Tag = { ul: motion.ul, ol: motion.ol, li: motion.li, dl: motion.dl }[as] ?? motion.div;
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
  const Tag = { li: motion.li, article: motion.article, span: motion.span, p: motion.p }[as] ?? motion.div;
  return (
    <Tag className={className} variants={item} {...rest}>
      {children}
    </Tag>
  );
}

const line = {
  hidden: { scaleY: 0 },
  show: { scaleY: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};

/** A connector that grows downward (scaleY) when its StaggerGrid parent reveals — e.g. workflow progress lines. */
export function StaggerLine({ className }) {
  return <motion.span aria-hidden="true" className={className} style={{ originY: 0 }} variants={line} />;
}
