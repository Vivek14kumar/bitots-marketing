"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BedDouble, Check, Hospital, Microscope, Stethoscope } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import { requestDemoFor } from "@/lib/demoEvents";
import { iconFor } from "@/lib/moduleIcons";
import { btn, cn } from "@/lib/ui";

/* Module ids are the BookDemoForm / leads.js ids, so the selection can pre-check the form as-is. */
const MODULES = [
  {
    id: "HIMS",
    label: "HIMS",
    sub: "OPD · IPD · billing",
    href: "/products/hims",
    x: 50,
    y: 13,
  },
  {
    id: "LIMS",
    label: "LIMS",
    sub: "Pathology lab",
    href: "/products/lims",
    x: 84,
    y: 32,
  },
  {
    id: "RIS",
    label: "RIS",
    sub: "Radiology",
    href: "/products/ris",
    x: 84,
    y: 69,
  },
  {
    id: "Pharmacy",
    label: "Pharmacy",
    sub: "GST · batches",
    href: "/products/pharmacy",
    x: 50,
    y: 87,
  },
  {
    id: "ABDM/ABHA",
    label: "ABDM / ABHA",
    sub: "M1 · M2 · M3",
    href: "/solutions/abdm-integration",
    x: 16,
    y: 69,
  },
  {
    id: "Ayushman Bharat",
    label: "Ayushman Bharat",
    sub: "PM-JAY · NHCX",
    href: "/solutions/ayushman-bharat",
    x: 16,
    y: 32,
  },
].map((m) => ({ ...m, icon: iconFor(m.href) })); // resolved once, so render never creates components

const FACILITIES = [
  {
    id: "clinic",
    label: "Clinic",
    icon: Stethoscope,
    formValue: "Clinic / polyclinic",
    preset: ["HIMS", "Pharmacy", "ABDM/ABHA"],
  },
  {
    id: "nursing",
    label: "Nursing Home",
    icon: BedDouble,
    formValue: "Nursing home",
    preset: ["HIMS", "LIMS", "Pharmacy", "ABDM/ABHA", "Ayushman Bharat"],
  },
  {
    id: "multi",
    label: "Multi-Speciality Hospital",
    icon: Hospital,
    formValue: "Multi-speciality hospital",
    preset: MODULES.map((m) => m.id),
  },
  {
    id: "diagnostic",
    label: "Diagnostic & Imaging Centre",
    icon: Microscope,
    formValue: "Diagnostic lab / imaging centre",
    preset: ["LIMS", "RIS", "ABDM/ABHA"],
  },
];

/* What flows between two modules when both are switched on. */
const FLOWS = [
  {
    pair: ["HIMS", "LIMS"],
    text: "Lab orders come from OPD and wards; approved results reach the doctor's screen and charges reach the bill.",
  },
  {
    pair: ["HIMS", "RIS"],
    text: "Imaging orders come from OPD and IPD; signed reports land on the patient record and charges on the bill.",
  },
  {
    pair: ["HIMS", "Pharmacy"],
    text: "Prescriptions reach the pharmacy counter; ward issues post straight to the running IPD bill.",
  },
  {
    pair: ["HIMS", "ABDM/ABHA"],
    text: "ABHA is verified or created at registration, and each visit is linked as a care context.",
  },
  {
    pair: ["HIMS", "Ayushman Bharat"],
    text: "PM-JAY cases are prepared from the admission record and the IPD bill, with documents on the case.",
  },
  {
    pair: ["LIMS", "RIS"],
    text: "Lab and imaging share one registration counter, one bill and one report history per patient.",
  },
  {
    pair: ["LIMS", "ABDM/ABHA"],
    text: "Approved lab reports can be linked to the patient's ABHA and shared with consent.",
  },
  {
    pair: ["RIS", "ABDM/ABHA"],
    text: "Signed imaging reports can be linked to the patient's ABHA and shared with consent.",
  },
  {
    pair: ["Pharmacy", "Ayushman Bharat"],
    text: "Medicines issued to a PM-JAY patient stay inside the package on the claim.",
  },
];

function Node({ m, on, onToggle }) {
  const Icon = m.icon;
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-pressed={on}
      aria-label={`${m.label}: ${on ? "included" : "not included"}`}
      initial={false}
      animate={{ scale: on ? 1 : 0.94, opacity: on ? 1 : 0.7 }}
      whileHover={{ scale: on ? 1.04 : 0.98 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      style={{ left: `${m.x}%`, top: `${m.y}%`, x: "-50%", y: "-50%" }}
      className={cn(
        "absolute flex w-[5.5rem] flex-col items-center gap-1 rounded-lg border px-1.5 py-2 text-center sm:w-[7.5rem] sm:px-2",
        on ? "border-ink-950 bg-white shadow-[0_8px_20px_-12px_rgb(1_0_42/0.45)]" : "border-dashed border-slate-300 bg-surface",
      )}
    >
      <span
        className={cn(
          "flex size-8 items-center justify-center rounded-md transition-colors",
          on ? "bg-ink-950 text-brand-400" : "bg-slate-100 text-slate-400",
        )}
      >
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className={cn("text-[11px] leading-tight font-semibold sm:text-[12px]", on ? "text-ink-950" : "text-slate-500")}>{m.label}</span>
      <span className="hidden text-[10px] leading-tight text-slate-500 sm:block">{m.sub}</span>
    </motion.button>
  );
}

/**
 * "Build your hospital suite": pick a facility type (applies a sensible preset), toggle modules, watch the
 * connections to the shared patient record update, then book a demo with exactly that setup pre-checked.
 */
export default function SuiteExplorer() {
  const [facility, setFacility] = useState("nursing");
  const [selected, setSelected] = useState(() => new Set(FACILITIES.find((f) => f.id === "nursing").preset));

  const fac = FACILITIES.find((f) => f.id === facility);
  const has = (id) => selected.has(id);
  const chosen = MODULES.filter((m) => has(m.id));
  const flows = FLOWS.filter((f) => f.pair.every(has));

  const pickFacility = (f) => {
    setFacility(f.id);
    setSelected(new Set(f.preset));
  };
  const toggle = (id) =>
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const book = () =>
    requestDemoFor({
      modules: chosen.map((m) => m.id),
      facilityType: fac.formValue,
    });

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
      {/* ── controls ── */}
      <div className="min-w-0 space-y-8">
        <fieldset>
          <legend className="flex items-center gap-2 text-[13px] font-semibold text-ink-950">
            <span className="flex size-5 items-center justify-center rounded-full bg-ink-950 text-[10px] text-brand-400 tabular-nums">1</span>
            Your facility
          </legend>
          <div role="radiogroup" aria-label="Facility type" className="mt-3 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
            {FACILITIES.map((f) => {
              const Icon = f.icon;
              const on = facility === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => pickFacility(f)}
                  className={cn(
                    "relative flex min-h-[52px] items-center gap-3 rounded-lg border px-3 text-left text-[13px] font-semibold transition-colors",
                    on ? "border-ink-950 text-white" : "border-slate-300 bg-white text-ink-950 hover:border-ink-400",
                  )}
                >
                  {on ? (
                    <motion.span
                      layoutId="suite-facility-pill"
                      className="absolute inset-0 rounded-[7px] bg-ink-950"
                      transition={{
                        type: "spring",
                        stiffness: 480,
                        damping: 40,
                      }}
                    />
                  ) : null}
                  <Icon className={cn("relative size-5 shrink-0", on ? "text-brand-400" : "text-ink-500")} aria-hidden="true" />
                  <span className="relative leading-snug">{f.label}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="flex items-center gap-2 text-[13px] font-semibold text-ink-950">
            <span className="flex size-5 items-center justify-center rounded-full bg-ink-950 text-[10px] text-brand-400 tabular-nums">2</span>
            Modules
            <span className="font-normal text-slate-500">— add or remove</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {MODULES.map((m) => {
              const Icon = m.icon;
              const on = has(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(m.id)}
                  className={cn(
                    "inline-flex min-h-[44px] items-center gap-2 rounded-md border px-3 text-[13px] font-medium transition-colors",
                    on ? "border-ink-950 bg-ink-950 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-slate-400",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-4 shrink-0 items-center justify-center rounded-[3px] border",
                      on ? "border-brand-400 bg-brand-400 text-ink-950" : "border-slate-300",
                    )}
                    aria-hidden="true"
                  >
                    {on ? <Check className="size-3" strokeWidth={4} /> : null}
                  </span>
                  <Icon className={cn("size-4", on ? "text-brand-400" : "text-slate-400")} aria-hidden="true" />
                  {m.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="border-t border-slate-200 pt-6">
          <p className="text-[13px] font-semibold text-ink-950">What connects in this setup</p>
          <ul className="mt-3 space-y-2.5" aria-live="polite">
            <AnimatePresence initial={false}>
              {flows.length ? (
                flows.map((f) => (
                  <motion.li
                    key={f.pair.join("+")}
                    layout="position"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col items-start gap-1 text-[14px] leading-relaxed text-slate-600"
                  >
                    <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold whitespace-nowrap text-ink-950 ring-1 ring-slate-200">
                      {f.pair.map((id) => (id === "Ayushman Bharat" ? "PM-JAY" : id === "ABDM/ABHA" ? "ABHA" : id)).join(" ↔ ")}
                    </span>
                    <span>{f.text}</span>
                  </motion.li>
                ))
              ) : (
                <motion.li key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[14px] text-slate-500">
                  {chosen.length === 1
                    ? `${chosen[0].label} runs on its own, with registration and billing on the same patient record.`
                    : "Pick at least one module to see how it connects."}
                </motion.li>
              )}
            </AnimatePresence>
          </ul>
        </div>
      </div>

      {/* ── live diagram ── */}
      <div className="min-w-0">
        <TiltCard>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
              <p className="min-w-0 truncate text-[13px] font-semibold text-ink-950">Your Bitots setup · {fac.label}</p>
              <p className="shrink-0 text-[12px] font-medium tabular-nums text-slate-500">
                {chosen.length} of {MODULES.length} modules
              </p>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-[34rem] px-2 sm:aspect-[5/4]">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
                {MODULES.map((m) => (
                  <motion.line
                    key={m.id}
                    x1="50"
                    y1="50"
                    x2={m.x}
                    y2={m.y}
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                    initial={false}
                    animate={{ opacity: has(m.id) ? 1 : 0.55 }}
                    transition={{ duration: 0.25 }}
                    strokeWidth={has(m.id) ? 1.75 : 1}
                    strokeDasharray={has(m.id) ? undefined : "3 4"}
                    className={has(m.id) ? "stroke-ink-950" : "stroke-slate-300"}
                  />
                ))}
              </svg>

              {/* hub: the shared record every module writes to */}
              <div className="absolute top-1/2 left-1/2 flex w-[7.25rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-lg bg-ink-950 px-2 py-3 text-center sm:w-[9rem]">
                <span className="h-0.5 w-6 rounded-full bg-brand-400" aria-hidden="true" />
                <span className="mt-2 text-[12px] leading-tight font-semibold text-white sm:text-[13px]">One patient record</span>
                <span className="mt-1 text-[10px] leading-tight text-ink-300 sm:text-[11px]">UHID · central bill · audit trail</span>
              </div>

              {MODULES.map((m) => (
                <Node key={m.id} m={m} on={has(m.id)} onToggle={() => toggle(m.id)} />
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-200 bg-surface px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] leading-snug text-slate-600">
                {chosen.length ? (
                  <>
                    <span className="font-semibold text-ink-950">{chosen.map((m) => m.label).join(", ")}</span> for a {fac.label.toLowerCase()}.
                  </>
                ) : (
                  "No modules selected yet."
                )}
              </p>
              <button type="button" onClick={book} disabled={!chosen.length} className={cn(btn.base, btn.primary, btn.md, "group shrink-0")}>
                Book demo for this setup
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </TiltCard>
        <p className="mt-3 text-[12px] text-slate-500">Click a module in the diagram or in the list to add or remove it.</p>
      </div>
    </div>
  );
}
