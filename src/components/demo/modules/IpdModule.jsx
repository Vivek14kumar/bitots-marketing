"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, BedDouble, FileText, HeartPulse, Printer, ShieldCheck, Thermometer, Wind, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ActionButton, Panel, Pill } from "../DemoUI";
import { useAutoplay, useTimers } from "../useTimers";
import VitalsChart from "./VitalsChart";
import { cn } from "@/lib/ui";

const TIMES = ["06:00", "10:00", "14:00", "18:00", "22:00", "02:00"];
const WIGGLE = [0, 1, -1, 1, -1, 0]; // first & last are 0 so chart endpoints match the discharge summary

/** Deterministic trend between start → end with a small fixed wiggle. */
function trend([start, end], jitter = 1, decimals = 0) {
  return TIMES.map((_, i) => {
    const v = start + ((end - start) * i) / (TIMES.length - 1) + WIGGLE[i] * jitter;
    return Number(v.toFixed(decimals));
  });
}

const PATIENTS = {
  "A-01": { name: "Ravi Shankar", meta: "M, 45", dx: "Acute appendicitis — post laparoscopic appendectomy (Day 2)", admitted: "05 Dec 2026", doctor: "Dr. R. Menon (Surgery)", sys: [128, 122], dia: [84, 80], pulse: [92, 80], spo2: [96, 98], temp: [100.2, 98.8], meds: ["Cefuroxime 500mg BD × 5 days", "Paracetamol 650mg SOS"] },
  "A-03": { name: "Meena Kumari", meta: "F, 52", dx: "Type 2 diabetes mellitus — uncontrolled, started on basal insulin", admitted: "04 Dec 2026", doctor: "Dr. A. Sharma (Medicine)", sys: [146, 134], dia: [92, 86], pulse: [88, 82], spo2: [97, 98], temp: [98.6, 98.4], meds: ["Insulin glargine 14U HS", "Metformin 500mg BD"] },
  "A-04": { name: "Mohan Lal", meta: "M, 64", dx: "Community-acquired pneumonia — responding to IV antibiotics (Day 4)", admitted: "03 Dec 2026", doctor: "Dr. A. Sharma (Medicine)", sys: [142, 126], dia: [92, 82], pulse: [104, 82], spo2: [91, 97], temp: [101.8, 98.8], meds: ["Amoxicillin-Clavulanate 625mg TDS × 5 days", "Paracetamol 650mg SOS", "Salbutamol inhaler 2 puffs SOS"] },
  "A-06": { name: "Arjun Mehta", meta: "M, 29", dx: "Dengue fever (NS1 positive) — platelets recovering", admitted: "05 Dec 2026", doctor: "Dr. A. Sharma (Medicine)", sys: [108, 116], dia: [70, 76], pulse: [96, 84], spo2: [98, 98], temp: [102.4, 99.0], meds: ["Paracetamol 650mg TDS", "ORS & oral fluids 3L/day"] },
  "ICU-01": { name: "Kavita Rao", meta: "F, 61", dx: "Post-CABG monitoring — haemodynamically stable", admitted: "02 Dec 2026", doctor: "Dr. S. Kulkarni (CTVS)", sys: [118, 124], dia: [74, 78], pulse: [88, 80], spo2: [96, 98], temp: [99.2, 98.6], meds: ["Aspirin 75mg OD", "Atorvastatin 40mg HS", "Metoprolol 25mg BD"] },
  "ICU-02": { name: "Iqbal Khan", meta: "M, 70", dx: "COPD acute exacerbation — weaning from oxygen support", admitted: "01 Dec 2026", doctor: "Dr. V. Nair (Pulmonology)", sys: [138, 130], dia: [88, 84], pulse: [102, 90], spo2: [89, 94], temp: [99.4, 98.8], meds: ["Budesonide-Formoterol inhaler BD", "Prednisolone 30mg OD × 5 days"] },
  "ICU-04": { name: "Lakshmi N.", meta: "F, 48", dx: "Sepsis (UTI source) — improving on culture-guided antibiotics", admitted: "02 Dec 2026", doctor: "Dr. V. Nair (Critical Care)", sys: [96, 118], dia: [60, 74], pulse: [112, 88], spo2: [95, 98], temp: [102.0, 99.0], meds: ["Nitrofurantoin 100mg BD × 7 days", "Plenty of oral fluids"] },
};

const WARDS = [
  {
    name: "General Ward A",
    beds: [
      { id: "A-01", s: "occupied" },
      { id: "A-02", s: "vacant" },
      { id: "A-03", s: "occupied" },
      { id: "A-04", s: "occupied" },
      { id: "A-05", s: "cleaning" },
      { id: "A-06", s: "occupied" },
      { id: "A-07", s: "reserved" },
      { id: "A-08", s: "vacant" },
    ],
  },
  {
    name: "ICU",
    beds: [
      { id: "ICU-01", s: "occupied" },
      { id: "ICU-02", s: "occupied" },
      { id: "ICU-03", s: "vacant" },
      { id: "ICU-04", s: "occupied" },
    ],
  },
];

const BED_STYLE = {
  occupied: "border-ink-200 bg-ink-50 text-ink-900 hover:border-ink-400",
  vacant: "border-emerald-200 bg-white text-emerald-700",
  cleaning: "border-amber-200 bg-amber-50 text-amber-800",
  reserved: "border-slate-200 bg-slate-100 text-slate-500",
};
const LEGEND = [
  { s: "occupied", label: "Occupied" },
  { s: "vacant", label: "Vacant" },
  { s: "cleaning", label: "Cleaning" },
  { s: "reserved", label: "Reserved" },
];

const VITALS = [
  { id: "bp", label: "BP", icon: Activity, unit: "mmHg", domain: [60, 160], normal: [60, 130] },
  { id: "pulse", label: "Pulse", icon: HeartPulse, unit: "bpm", domain: [60, 120], normal: [60, 100] },
  { id: "spo2", label: "SpO₂", icon: Wind, unit: "%", domain: [84, 100], normal: [95, 100] },
  { id: "temp", label: "Temp", icon: Thermometer, unit: "°F", domain: [97, 103], normal: [97, 99.5] },
];

function seriesFor(p, vital) {
  if (vital === "bp")
    return [
      { name: "Systolic", values: trend(p.sys, 2) },
      { name: "Diastolic", values: trend(p.dia, 1) },
    ];
  if (vital === "pulse") return [{ name: "Pulse", values: trend(p.pulse, 2) }];
  if (vital === "spo2") return [{ name: "SpO₂", values: trend(p.spo2, 0.5).map((v) => Math.min(100, Math.round(v))) }];
  return [{ name: "Temp", values: trend(p.temp, 0.2, 1) }];
}

function DischargeSummary({ bed, p, onClose }) {
  const { schedule } = useTimers();
  const [sent, setSent] = useState("");
  const act = (label) => {
    setSent(label);
    schedule(() => setSent(""), 1800);
  };
  return (
    <motion.div
      className="absolute inset-0 z-20 flex items-start justify-center overflow-y-auto rounded-lg bg-slate-900/30 p-2 backdrop-blur-[2px] sm:items-center sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        role="dialog"
        aria-label="Discharge summary preview"
        className="w-full max-w-lg rounded-lg border border-slate-200 bg-white p-4 shadow-2xl sm:p-5"
        initial={{ y: 24, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 16, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 360, damping: 30 }}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-800">Discharge Summary</p>
            <p className="font-display text-base font-bold text-slate-900">
              {p.name} <span className="text-sm font-medium text-slate-500">· {p.meta}</span>
            </p>
            <p className="text-[11px] text-slate-500">
              Bed {bed} · Admitted {p.admitted} · Discharged today · {p.doctor}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close discharge summary"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <dl className="mt-3 space-y-2.5 text-[12px]">
          <div>
            <dt className="font-semibold text-slate-900">Final diagnosis</dt>
            <dd>{p.dx}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Vitals at discharge</dt>
            <dd>
              BP {p.sys[1]}/{p.dia[1]} mmHg · Pulse {p.pulse[1]} bpm · SpO₂ {p.spo2[1]}% · Temp {p.temp[1]}°F
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Medications on discharge</dt>
            <dd>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4">
                {p.meds.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-900">Advice & follow-up</dt>
            <dd>Review in OPD after 7 days with CBC report. Return immediately if fever or breathlessness recurs.</dd>
          </div>
        </dl>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <ActionButton tone="ghost" icon={Printer} onClick={() => act("print")}>
            {sent === "print" ? "Printing A4…" : "Print A4"}
          </ActionButton>
          <ActionButton tone="ghost" icon={FaWhatsapp} onClick={() => act("wa")}>
            {sent === "wa" ? "Sent ✓" : "WhatsApp"}
          </ActionButton>
          <ActionButton tone="green" icon={ShieldCheck} onClick={() => act("abha")}>
            {sent === "abha" ? "Linked ✓" : "Push to ABHA"}
          </ActionButton>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function IpdModule({ autoplay }) {
  const { schedule } = useTimers();
  const [bed, setBed] = useState("A-04");
  const [vital, setVital] = useState("bp");
  const [showSummary, setShowSummary] = useState(false);

  const p = PATIENTS[bed];
  const v = VITALS.find((x) => x.id === vital);
  const occupied = WARDS.flatMap((w) => w.beds).filter((b) => b.s === "occupied").length;
  const total = WARDS.flatMap((w) => w.beds).length;

  useAutoplay(autoplay, () => {
    setVital("spo2");
    schedule(() => setVital("temp"), 1500);
    schedule(() => setShowSummary(true), 3200);
  });

  return (
    <div className="relative grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <Panel
        title="Bed Occupancy"
        icon={BedDouble}
        action={
          <Pill tone="blue">
            {occupied}/{total} occupied · {Math.round((occupied / total) * 100)}%
          </Pill>
        }
      >
        <div className="space-y-3">
          {WARDS.map((w) => (
            <div key={w.name}>
              <p className="mb-1.5 text-[11px] font-semibold text-slate-500">{w.name}</p>
              <div className="grid grid-cols-4 gap-1.5">
                {w.beds.map((b) => {
                  const isOcc = b.s === "occupied";
                  const selected = bed === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      disabled={!isOcc}
                      onClick={() => {
                        setBed(b.id);
                        setShowSummary(false);
                      }}
                      aria-pressed={selected}
                      aria-label={`Bed ${b.id}, ${b.s}${isOcc ? `, ${PATIENTS[b.id].name}` : ""}`}
                      className={cn(
                        "relative flex min-h-[52px] flex-col items-center justify-center rounded-lg border px-1 text-center transition-[border-color,box-shadow,transform] disabled:cursor-default",
                        BED_STYLE[b.s],
                        selected && "ring-2 ring-ink-500 ring-offset-1",
                        isOcc && "active:scale-[0.97]",
                      )}
                    >
                      <BedDouble className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="mt-0.5 text-[10px] font-bold">{b.id}</span>
                      {isOcc ? (
                        <span className="w-full truncate text-[9px] font-medium opacity-80">
                          {PATIENTS[b.id].name.split(" ")[0]}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
          {LEGEND.map((l) => (
            <li key={l.s} className="inline-flex items-center gap-1.5 text-[10px] text-slate-500">
              <span className={cn("h-2.5 w-2.5 rounded-sm border", BED_STYLE[l.s])} aria-hidden="true" />
              {l.label}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[11px] text-slate-400">Tap any occupied bed to view that patient&apos;s chart.</p>
      </Panel>

      <Panel
        title={`${p.name} · ${p.meta} · Bed ${bed}`}
        icon={HeartPulse}
        action={<Pill tone="green">Nurse charted</Pill>}
      >
        <p className="-mt-1 mb-3 line-clamp-2 text-[11px] text-slate-500">{p.dx}</p>

        <div role="tablist" aria-label="Vital sign" className="mb-2 grid grid-cols-4 gap-1 rounded-lg bg-slate-100 p-1">
          {VITALS.map((x) => {
            const Icon = x.icon;
            const active = vital === x.id;
            return (
              <button
                key={x.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setVital(x.id)}
                className={cn(
                  "relative flex min-h-[40px] items-center justify-center gap-1 rounded-md text-[11px] font-semibold transition-colors",
                  active ? "text-slate-900" : "text-slate-500 hover:text-slate-700",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="vital-tab-pill"
                    className="absolute inset-0 rounded-md bg-white shadow-sm"
                    transition={{ type: "spring", stiffness: 500, damping: 36 }}
                  />
                ) : null}
                <Icon className="relative h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative">{x.label}</span>
              </button>
            );
          })}
        </div>

        <VitalsChart
          times={TIMES}
          series={seriesFor(p, vital)}
          domain={v.domain}
          unit={v.unit}
          normal={v.normal}
          animKey={`${bed}-${vital}`}
          label={`${v.label} trend for ${p.name} over the last 24 hours`}
        />

        <ActionButton onClick={() => setShowSummary(true)} icon={FileText} className="mt-3 w-full">
          Generate Discharge Summary
        </ActionButton>
      </Panel>

      <AnimatePresence>
        {showSummary ? <DischargeSummary key={bed} bed={bed} p={p} onClose={() => setShowSummary(false)} /> : null}
      </AnimatePresence>
    </div>
  );
}
