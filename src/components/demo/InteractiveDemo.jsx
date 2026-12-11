"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { BedDouble, ChevronLeft, ChevronRight, FlaskConical, Fingerprint, Pause, Pill, Play, Receipt, ScanLine, Search } from "lucide-react";
import OpdModule from "./modules/OpdModule";
import BillingModule from "./modules/BillingModule";
import IpdModule from "./modules/IpdModule";
import LabModule from "./modules/LabModule";
import PharmacyModule from "./modules/PharmacyModule";
import RisModule from "./modules/RisModule";
import { BOOK_DEMO_HREF } from "@/lib/siteConfig";
import { btn, cn } from "@/lib/ui";

const STEP_MS = 9000;

const MODULES = [
  {
    id: "opd",
    label: "OPD & ABHA",
    icon: Fingerprint,
    title: "OPD front desk with ABDM / ABHA",
    blurb: "Verify the patient's ABHA number, pull demographics with consent, and add them to the doctor's queue.",
    Component: OpdModule,
  },
  {
    id: "billing",
    label: "Billing",
    icon: Receipt,
    title: "Central billing, receipts and refunds",
    blurb: "OPD, lab and pharmacy charges on one bill. Each advance, part-payment and refund is logged against a user.",
    Component: BillingModule,
  },
  {
    id: "ipd",
    label: "IPD & vitals",
    icon: BedDouble,
    title: "IPD beds, nursing vitals and discharge",
    blurb: "Ward occupancy at a glance, 24-hour vitals charted by nurses, and a discharge summary from the chart.",
    Component: IpdModule,
  },
  {
    id: "lab",
    label: "Pathology lab",
    icon: FlaskConical,
    title: "Pathology lab (LIMS) and report delivery",
    blurb: "Barcoded samples move from collection to verification; reports go out on WhatsApp or as a signed PDF.",
    Component: LabModule,
  },
  {
    id: "ris",
    label: "RIS / Radiology",
    icon: ScanLine,
    title: "Radiology (RIS) worklist and report sign-off",
    blurb: "Studies move through the modality worklist; the radiologist reports from a template and signs, and the report goes out with a QR link.",
    Component: RisModule,
  },
  {
    id: "pharmacy",
    label: "Pharmacy & PM-JAY",
    icon: Pill,
    title: "Pharmacy, GST billing and PM-JAY pre-auth",
    blurb: "Batch-wise GST bills, near-expiry stock, and a PM-JAY pre-authorisation submitted through NHCX.",
    Component: PharmacyModule,
  },
];

export default function InteractiveDemo() {
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(false);
  const frameRef = useRef(null);
  const tabsRef = useRef(null);
  const tabRefs = useRef([]);
  const inView = useInView(frameRef, { amount: 0.25 });
  const playing = touring && inView;

  // Guided tour: advance one module every STEP_MS while the demo is on screen
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % MODULES.length), STEP_MS);
    return () => clearTimeout(id);
  }, [playing, active]);

  // Keep the active tab visible in the horizontally-scrolling mobile strip (scrolls the strip, never the page)
  useEffect(() => {
    const strip = tabsRef.current;
    const tab = tabRefs.current[active];
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({ left: tab.offsetLeft - strip.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const go = (i, { stopTour = true } = {}) => {
    if (stopTour) setTouring(false);
    setActive((i + MODULES.length) % MODULES.length);
  };

  const onTabKey = (e) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (e.key in keys) {
      e.preventDefault();
      const next = (active + keys[e.key] + MODULES.length) % MODULES.length;
      go(next);
      tabRefs.current[next]?.focus();
    }
  };

  const mod = MODULES[active];
  const Active = mod.Component;

  return (
    <div
      ref={frameRef}
      className="overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_40px_80px_-40px_rgb(0_0_0/0.6)]"
    >
      {/* ── app bar ── */}
      <div className="flex h-11 items-center justify-between gap-3 border-b border-slate-200 px-3 text-[12px] sm:px-4">
        <p className="min-w-0 truncate">
          <span className="font-semibold text-ink-950">Bitots HIMS</span>
          <span className="text-slate-400"> / </span>
          <span className="text-slate-600">Demo Hospital</span>
        </p>
        <div className="flex shrink-0 items-center gap-3 text-slate-500">
          <span className="hidden tabular-nums sm:inline">Tue, 08 Dec</span>
          <span
            className="flex h-6 w-6 items-center justify-center rounded-full bg-ink-950 text-[10px] font-semibold text-white"
            aria-label="Signed in as reception user"
          >
            RK
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[208px_minmax(0,1fr)]">
        {/* ── sidebar / tab strip ── */}
        <div className="min-w-0 border-b border-slate-200 bg-surface lg:border-r lg:border-b-0">
          <div className="hidden px-3 pt-3 lg:block">
            <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[12px] text-slate-400">
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Patient, UHID or ABHA</span>
            </div>
          </div>
          <p className="eyebrow hidden px-4 pt-5 pb-1.5 text-[10px] text-slate-400 lg:block">Modules</p>
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Bitots modules"
            onKeyDown={onTabKey}
            className="scrollbar-none flex gap-0.5 overflow-x-auto p-1.5 lg:flex-col lg:overflow-visible lg:px-2 lg:pt-0"
          >
            {MODULES.map((m, i) => {
              const Icon = m.icon;
              const selected = i === active;
              return (
                <button
                  key={m.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`demo-tab-${m.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="demo-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => go(i)}
                  className={cn(
                    "relative flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-md px-3 text-left text-[13px] transition-colors lg:min-h-[38px]",
                    selected ? "font-semibold text-white lg:text-ink-950" : "font-medium text-slate-600 hover:text-ink-950",
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="demo-active-tab"
                      className="absolute inset-0 rounded-md bg-ink-950 lg:bg-white lg:shadow-[0_0_0_1px_rgb(226_232_240)]"
                      transition={{ type: "spring", stiffness: 520, damping: 42 }}
                    >
                      <span className="absolute inset-y-2 left-0 hidden w-0.5 rounded-full bg-brand-600 lg:block" />
                    </motion.span>
                  ) : null}
                  <Icon className={cn("relative h-4 w-4 shrink-0", selected ? "text-brand-400 lg:text-brand-600" : "text-slate-400")} aria-hidden="true" />
                  <span className="relative whitespace-nowrap">{m.label}</span>
                </button>
              );
            })}
          </div>
          <div className="mx-4 my-5 hidden border-t border-slate-200 pt-4 text-[11px] leading-relaxed text-slate-500 lg:block">
            <p className="flex items-center gap-1.5 font-medium text-ink-950">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
              ABDM gateway connected
            </p>
            <p className="mt-0.5">HFR linked · M1, M2, M3 enabled</p>
          </div>
        </div>

        {/* ── main panel ── */}
        <div className="min-w-0 bg-surface/60">
          <div className="flex flex-col gap-3 border-b border-slate-200 bg-white px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="min-w-0">
              <p className="text-[11px] font-medium tabular-nums text-slate-500">
                Step {active + 1} of {MODULES.length}
              </p>
              <h3 className="truncate text-[17px] font-semibold">{mod.title}</h3>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Previous module"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:border-slate-400"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setTouring((t) => !t)}
                aria-pressed={touring}
                className={cn(btn.base, btn.md, touring ? btn.secondary : btn.primary)}
              >
                {touring ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                {touring ? "Pause tour" : "Start guided tour"}
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Next module"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:border-slate-400"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* tour progress */}
          <div className="h-0.5 bg-slate-100" aria-hidden="true">
            {playing ? (
              <motion.div
                key={active}
                className="h-full origin-left bg-brand-600"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: STEP_MS / 1000, ease: "linear" }}
              />
            ) : null}
          </div>

          <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${mod.id}`} className="p-2.5 sm:p-4 lg:min-h-[640px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mb-3 px-0.5 text-[13px] leading-relaxed text-slate-600">{mod.blurb}</p>
                <Active autoplay={playing} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ── in-frame CTA ── */}
      <div className="flex flex-col gap-3 border-t border-slate-200 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="text-[13px] text-slate-600">
          <span className="font-semibold text-ink-950">Want to see it with your tariffs and print formats?</span> We set
          up the demo around your departments.
        </p>
        <Link href={BOOK_DEMO_HREF} className={cn(btn.base, btn.primary, btn.md, "w-full shrink-0 sm:w-auto")}>
          Book live 1-on-1 demo for your hospital
        </Link>
      </div>
    </div>
  );
}
