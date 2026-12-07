"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Maximize2 } from "lucide-react";
import { SCREENS } from "@/data/screenshots";
import { cn } from "@/lib/ui";

/** Tabbed viewer for real Bitots HIMS screenshots. Fixed-ratio stage so switching never shifts the page. */
export default function ScreensGallery() {
  const [active, setActive] = useState(SCREENS[0].id);
  const screen = SCREENS.find((s) => s.id === active);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
      <div
        role="tablist"
        aria-label="Bitots HIMS screens"
        className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-slate-200"
      >
        {SCREENS.map((s, i) => {
          const selected = s.id === active;
          return (
            <button
              key={s.id}
              role="tab"
              type="button"
              id={`screen-tab-${s.id}`}
              aria-selected={selected}
              aria-controls="screen-panel"
              onClick={() => setActive(s.id)}
              className={cn(
                "relative flex min-h-[44px] shrink-0 items-center gap-3 rounded-md border px-3 text-left text-sm transition-colors lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-slate-200 lg:py-4 lg:pr-0 lg:pl-4",
                selected
                  ? "border-ink-950 bg-ink-950 font-semibold text-white lg:bg-transparent lg:text-ink-950"
                  : "border-slate-300 bg-white text-slate-600 hover:text-ink-950 lg:bg-transparent",
              )}
            >
              {selected ? (
                <motion.span
                  layoutId="screen-tab-bar"
                  className="absolute top-3 bottom-3 left-0 hidden w-0.5 bg-ink-950 lg:block"
                  transition={{ type: "spring", stiffness: 520, damping: 42 }}
                  aria-hidden="true"
                />
              ) : null}
              <span
                className={cn(
                  "hidden font-mono text-xs tabular-nums lg:inline",
                  selected ? "text-ink-950" : "text-slate-400",
                )}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="whitespace-nowrap">{s.label}</span>
            </button>
          );
        })}
      </div>

      <div id="screen-panel" role="tabpanel" aria-labelledby={`screen-tab-${screen.id}`} className="min-w-0">
        <div className="relative flex aspect-16/10 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-surface p-3 sm:aspect-video sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={screen.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full w-full items-center justify-center"
            >
              <Image
                src={screen.image}
                alt={screen.alt}
                placeholder="blur"
                sizes="(min-width: 1280px) 880px, (min-width: 1024px) 70vw, 100vw"
                className="h-auto max-h-full w-auto max-w-full rounded-md border border-slate-200 shadow-[0_1px_2px_rgba(1,0,42,0.06),0_10px_28px_-14px_rgba(1,0,42,0.25)]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10">
          <div>
            <h3 className="text-xl font-semibold leading-snug">{screen.title}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{screen.body}</p>
            <a
              href={screen.image.src}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink-950 underline decoration-brand-400 decoration-2 underline-offset-4 hover:decoration-ink-950"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
              Open full-size screenshot
            </a>
          </div>
          <ul className="border-t border-slate-200">
            {screen.points.map((p) => (
              <li key={p} className="flex gap-3 border-b border-slate-200 py-3 text-[15px] text-slate-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink-950" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
