"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { cn } from "@/lib/ui";

/**
 * Interactive half of CityServiceMap: the Area map / India view toggle, service-area pins, the docked
 * area card and the quick-select chips. The geography arrives pre-rendered from the server
 * (`baseMap`, `indiaView`), so the only client JS here is the selection state.
 */

// Puts the pin's dot exactly on its coordinate whichever side the name sits on:
// button padding + half the 10px dot = 11px across (px-1.5), 7px / 9px down (py-0.5 / sm:py-1).
const PIN_PLACEMENT = {
  right: "-left-[11px] top-0 -translate-y-1/2 flex-row",
  left: "-right-[11px] top-0 -translate-y-1/2 flex-row-reverse",
  top: "-bottom-[7px] left-0 -translate-x-1/2 flex-col-reverse sm:-bottom-[9px]",
  bottom: "-top-[7px] left-0 -translate-x-1/2 flex-col sm:-top-[9px]",
};

const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.2 } };

export default function CityMapExplorer({
  cityName,
  areas,
  hubId,
  connectors,
  geoLabels,
  legend,
  attribution,
  services,
  support,
  baseMap,
  indiaView,
  indiaCard,
  viewBox,
}) {
  const [view, setView] = useState("area");
  const [selectedId, setSelectedId] = useState(hubId);
  const selected = areas.find((a) => a.id === selectedId) ?? areas[0];

  const pick = (id) => setSelectedId(id);
  const pickFromChip = (id) => {
    setSelectedId(id);
    setView("area");
  };

  return (
    <MotionConfig reducedMotion="user">
      <figure className="mx-auto w-full max-w-[30rem] overflow-hidden rounded-xl border border-slate-200 bg-white lg:max-w-none">
        <div className="bg-ink-950 bg-[radial-gradient(circle,var(--color-ink-800)_1.1px,transparent_1.4px)] bg-size-[14px_14px] pt-3 pb-4">
          <div className="flex items-center justify-between gap-3 px-4">
            <p className="eyebrow min-w-0 truncate text-ink-300">
              {view === "area" ? `${cityName} service areas` : "Service coverage"}
            </p>
            <div role="group" aria-label="Map view" className="flex shrink-0 rounded-md border border-white/15 bg-white/5 p-0.5">
              {[
                ["area", "Area map"],
                ["india", "India view"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={view === id}
                  onClick={() => setView(id)}
                  className={cn(
                    "relative min-h-10 rounded-[5px] px-3 text-xs font-semibold transition-colors focus-visible:outline-brand-400",
                    view === id ? "text-ink-950" : "text-ink-200 hover:text-white",
                  )}
                >
                  {view === id ? (
                    <motion.span layoutId={`${cityName}-map-view`} className="absolute inset-0 rounded-[5px] bg-white" transition={{ duration: 0.2 }} />
                  ) : null}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Edge-to-edge, fixed-aspect stage: both views share the 600 × 673 viewBox, so switching never shifts the page. */}
          <div className="relative mt-3 aspect-[600/673] w-full overflow-hidden">
            <AnimatePresence initial={false} mode="wait">
              {view === "area" ? (
                <motion.div key="area" {...fade} className="absolute inset-0">
                  {baseMap}

                  <svg viewBox={`0 0 ${viewBox.width} ${viewBox.height}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                    {connectors.map((c) => (
                      <path
                        key={c.id}
                        d={c.d}
                        fill="none"
                        strokeWidth="1.25"
                        strokeDasharray="3 5"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        className={cn("transition-colors", c.id === selected.id ? "stroke-brand-400/80" : "stroke-ink-400/45")}
                      />
                    ))}
                  </svg>

                  {geoLabels.map((l) => (
                    <span
                      key={l.text}
                      aria-hidden="true"
                      style={{ left: l.left, top: l.top }}
                      className={cn(
                        "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-center leading-tight whitespace-pre",
                        l.vertical && "-rotate-90",
                        l.tone === "water" ? "text-[10px] italic tracking-wide text-ink-400" : "text-[10px] font-semibold tracking-[0.14em] text-ink-500 uppercase",
                      )}
                    >
                      {l.text}
                    </span>
                  ))}

                  {areas.map((a) => {
                    const isSelected = a.id === selected.id;
                    return (
                      <div key={a.id} className={cn("absolute size-0", isSelected ? "z-20" : "z-10 hover:z-30")} style={{ left: a.left, top: a.top }}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={a.name}
                          onClick={() => pick(a.id)}
                          onMouseEnter={() => pick(a.id)}
                          onFocus={() => pick(a.id)}
                          className={cn(
                            "group absolute flex items-center gap-1.5 rounded-md px-1.5 py-0.5 whitespace-nowrap focus-visible:outline-brand-400 sm:py-1",
                            PIN_PLACEMENT[a.label] ?? PIN_PLACEMENT.right,
                            (a.label === "top" || a.label === "bottom") && "gap-1",
                          )}
                        >
                          <span className="relative size-2.5 shrink-0" aria-hidden="true">
                            {isSelected ? <span className="absolute inset-0 animate-map-pulse rounded-full border-2 border-brand-400" /> : null}
                            <span
                              className={cn(
                                "absolute inset-0 rounded-full ring-[3px] ring-ink-950 transition-colors",
                                isSelected ? "bg-brand-400" : "bg-white group-hover:bg-brand-300",
                              )}
                            />
                          </span>
                          <span
                            className={cn(
                              "text-[10px] leading-none font-semibold transition-colors sm:text-[11px]",
                              isSelected ? "text-white" : "text-ink-200 group-hover:text-white",
                            )}
                          >
                            {a.short ?? a.name}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div key="india" {...fade} className="absolute inset-0">
                  {indiaView}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Docked under the map, so it can never cover a pin. Fixed height keeps the card from jumping. */}
          <div aria-live="polite" className="mx-4 mt-4 min-h-[8.25rem] rounded-md bg-white px-3.5 py-3">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={view === "area" ? selected.id : "india"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {view === "area" ? (
                  <AreaCard name={selected.name} tag={selected.tag} localities={selected.localities} services={services} support={support} />
                ) : (
                  <AreaCard
                    name={indiaCard.name}
                    tag="This page"
                    localities={indiaCard.localities}
                    services="Choose another city on the map to see its service areas."
                    support={support}
                    servicesMuted
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <figcaption className="border-t border-slate-200 px-4 py-3.5">
          <div role="group" aria-label={`Service areas in ${cityName}`} className="flex flex-wrap gap-2">
            {areas.map((a) => {
              const isSelected = view === "area" && a.id === selected.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => pickFromChip(a.id)}
                  className={cn(
                    "inline-flex min-h-[44px] items-center gap-1.5 rounded-md border px-3 text-[13px] font-medium transition-colors sm:min-h-9",
                    isSelected ? "border-ink-950 bg-ink-950 text-white" : "border-slate-200 bg-white text-ink-900 hover:border-ink-300",
                  )}
                >
                  {isSelected ? <span className="size-1.5 rounded-full bg-brand-400" aria-hidden="true" /> : null}
                  {a.name}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-brand-400 ring-2 ring-ink-950" aria-hidden="true" />
              Selected area
            </span>
            {legend.map((item) => (
              <span key={item.text} className="flex items-center gap-2">
                <svg width="18" height="4" viewBox="0 0 18 4" aria-hidden="true" className={item.kind === "river" ? "stroke-ink-400" : "stroke-ink-600"}>
                  <path d="M1 2h16" strokeWidth={item.kind === "river" ? 2 : 1.5} strokeLinecap="round" />
                </svg>
                {item.text}
              </span>
            ))}
            <span className="text-slate-400">{attribution}</span>
          </div>
        </figcaption>
      </figure>
    </MotionConfig>
  );
}

function AreaCard({ name, tag, localities, services, support, servicesMuted = false }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-ink-950">{name}</p>
        {tag ? (
          <span className="shrink-0 rounded-md border border-slate-200 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-ink-700 uppercase">
            {tag}
          </span>
        ) : null}
      </div>
      <p className="mt-0.5 text-xs leading-snug text-slate-500">{localities}</p>
      <p className={cn("mt-2 text-xs leading-snug", servicesMuted ? "text-slate-500" : "font-medium text-ink-950")}>{services}</p>
      <p className="mt-2 flex items-center gap-1.5 border-t border-slate-200 pt-2 text-[11px] font-medium text-slate-700">
        <span className="size-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
        {support}
      </p>
    </>
  );
}
