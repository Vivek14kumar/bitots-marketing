"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

const SPRING = { stiffness: 220, damping: 24, mass: 0.6 };

/**
 * Subtle 2.5D hover tilt (max `max` degrees) for interactive cards. Transform-only, so it never moves
 * layout. Active only for a fine pointer that can hover (mouse / trackpad) and never with reduced motion.
 * On pointer-down the tilt snaps flat, so clicks — and layout animations inside the card — happen on an
 * untransformed surface.
 */
export default function TiltCard({ children, className, max = 3 }) {
  const ref = useRef(null);
  const rect = useRef(null);
  const enabled = useRef(false);
  const reduce = useReducedMotion();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      enabled.current = mq.matches && !reduce;
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  const flat = (instant) => {
    if (instant) {
      rotateX.jump(0);
      rotateY.jump(0);
    } else {
      rotateX.set(0);
      rotateY.set(0);
    }
  };

  const onPointerEnter = () => {
    rect.current = ref.current?.getBoundingClientRect() ?? null;
  };
  const onPointerMove = (e) => {
    if (!enabled.current || e.pointerType !== "mouse" || e.buttons) return;
    const r = rect.current ?? ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateY.set(Math.max(-1, Math.min(1, px * 2)) * max);
    rotateX.set(Math.max(-1, Math.min(1, -py * 2)) * max);
  };

  return (
    <motion.div
      ref={ref}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={() => flat(false)}
      onPointerDown={() => flat(true)}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
