"use client";

import { useCallback, useEffect, useEffectEvent, useRef } from "react";

/**
 * Schedules simulation steps with setTimeout and clears every pending timer
 * when the module unmounts (e.g. the visitor switches tabs mid-animation).
 */
export function useTimers() {
  const timers = useRef([]);

  useEffect(() => {
    const list = timers.current;
    return () => {
      list.forEach(clearTimeout);
      list.length = 0;
    };
  }, []);

  const schedule = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  }, []);

  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current.length = 0;
  }, []);

  return { schedule, clearAll };
}

/**
 * During the guided tour, runs the module's primary action automatically
 * after `delay` ms so the product "presents itself".
 */
export function useAutoplay(autoplay, action, delay = 1400) {
  const run = useEffectEvent(action);
  useEffect(() => {
    if (!autoplay) return;
    const id = setTimeout(() => run(), delay);
    return () => clearTimeout(id);
  }, [autoplay, delay]);
}
