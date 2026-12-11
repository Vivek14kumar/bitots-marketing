"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BedDouble, CircleCheck, Clock, HeartPulse, Receipt, RotateCcw, Stethoscope, Users } from "lucide-react";
import { BandButton, DetailCard, StageRail, VisualFrame } from "./parts";
import { cn, formatINR } from "@/lib/ui";

const STAGES = [
  { id: "opd", label: "OPD queue", icon: Users },
  { id: "ipd", label: "IPD ward", icon: BedDouble },
  { id: "bill", label: "Central bill", icon: Receipt },
];
const NEXT_LABEL = ["Admit to IPD ward", "Post to central bill"];

const PATIENT = { name: "Sunil Patil", uhid: "24-08812" };

const QUEUE = [
  { token: "T-011", name: "Rajesh Yadav", status: "seen" },
  { token: "T-012", name: PATIENT.name, status: "consult", flow: true },
  { token: "T-013", name: "Kavita Rao", status: "waiting", wait: "6 min" },
  { token: "T-014", name: "Imran Shaikh", status: "waiting", wait: "11 min" },
];

// o = occupied, v = vacant, c = cleaning; B-05 is where the flow patient is admitted
const BEDS = ["o", "o", "v", "o", "me", "c", "o", "v"];

const BILL = [
  { dept: "OPD", item: "Consultation · Dr. A. Verma", amount: 500 },
  { dept: "Lab", item: "CBC · LFT", amount: 850 },
  { dept: "RIS", item: "X-ray chest PA", amount: 400 },
  { dept: "IPD", item: "Bed charges · 2 days", amount: 3000 },
  { dept: "Pharmacy", item: "Ward issue", amount: 1240 },
];
const TOTAL = BILL.reduce((s, b) => s + b.amount, 0);
const ADVANCE = 3000;

const swap = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
};

function QueueStatus({ row }) {
  if (row.status === "seen")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
        <CircleCheck className="size-3.5" aria-hidden="true" /> Seen
      </span>
    );
  if (row.status === "consult")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-950">
        <Stethoscope className="size-3.5" aria-hidden="true" /> In consult
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold tabular-nums text-amber-700">
      <Clock className="size-3.5" aria-hidden="true" /> {row.wait}
    </span>
  );
}

function OpdPanel() {
  return (
    <>
      <p className="text-[11px] font-medium text-slate-500">Dr. A. Verma · General Medicine · Room 4</p>
      <ul className="mt-2 divide-y divide-slate-100">
        {QUEUE.map((r) => (
          <li key={r.token} className={cn("flex items-center justify-between gap-3 py-2", r.flow && "-mx-2 rounded-md bg-brand-50 px-2")}>
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-500">{r.token}</span>
              <span className="truncate text-[13px] font-medium text-ink-950">{r.name}</span>
            </span>
            <QueueStatus row={r} />
          </li>
        ))}
      </ul>
    </>
  );
}

function IpdPanel() {
  return (
    <>
      <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
        <span>Ward B · General</span>
        <span className="tabular-nums">Occupancy 6 / 8</span>
      </div>
      <ul className="mt-2.5 grid grid-cols-4 gap-1.5" aria-label="Ward B beds">
        {BEDS.map((b, i) => {
          const id = `B-${String(i + 1).padStart(2, "0")}`;
          return (
            <li
              key={id}
              className={cn(
                "flex h-10 flex-col items-center justify-center rounded border text-[10px] font-semibold tabular-nums",
                b === "o" && "border-ink-950 bg-ink-950 text-white",
                b === "v" && "border-slate-200 text-slate-500",
                b === "c" && "border-amber-200 bg-amber-50 text-amber-800",
                b === "me" && "border-brand-500 bg-brand-400 text-ink-950",
              )}
            >
              <BedDouble className="size-3.5" aria-hidden="true" />
              <span>{id}</span>
              <span className="sr-only">
                {b === "o" ? " occupied" : b === "v" ? " vacant" : b === "c" ? " cleaning" : ` ${PATIENT.name}`}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 flex items-center gap-2 rounded-md border border-slate-200 px-2.5 py-2 text-[11px] text-slate-600">
        <HeartPulse className="size-3.5 shrink-0 text-ink-950" aria-hidden="true" />
        <span className="tabular-nums">
          <span className="font-semibold text-ink-950">B-05 vitals</span> · BP 128/84 · Pulse 82 · SpO₂ 98%
        </span>
      </p>
    </>
  );
}

function BillPanel() {
  return (
    <>
      <ul className="space-y-1.5">
        {BILL.map((b, i) => (
          <motion.li
            key={b.item}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.2 }}
            className="flex items-center justify-between gap-3 text-[12px]"
          >
            <span className="flex min-w-0 items-center gap-2">
              <span className="w-[3.75rem] shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-center text-[10px] font-semibold text-slate-600">
                {b.dept}
              </span>
              <span className="truncate text-slate-700">{b.item}</span>
            </span>
            <span className="font-medium tabular-nums text-ink-950">{formatINR(b.amount)}</span>
          </motion.li>
        ))}
      </ul>
      <dl className="mt-2.5 space-y-1 border-t border-slate-200 pt-2.5 text-[12px] tabular-nums">
        <div className="flex justify-between">
          <dt className="text-slate-500">Total</dt>
          <dd className="font-semibold text-ink-950">{formatINR(TOTAL)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-500">Advance received</dt>
          <dd className="text-slate-700">{formatINR(-ADVANCE)}</dd>
        </div>
        <div className="flex justify-between text-[13px]">
          <dt className="font-semibold text-ink-950">Balance due</dt>
          <dd className="font-semibold text-ink-950">{formatINR(TOTAL - ADVANCE)}</dd>
        </div>
      </dl>
    </>
  );
}

const PANELS = [OpdPanel, IpdPanel, BillPanel];

/** /products/hims hero: one patient followed from the OPD token to the ward bed to the central bill. */
export default function HimsFlowCard() {
  const [stage, setStage] = useState(0);
  const Panel = PANELS[stage];
  const last = stage === STAGES.length - 1;

  return (
    <VisualFrame
      label="Patient flow · one UHID"
      footer={
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-brand-400 ring-2 ring-ink-950" aria-hidden="true" />
            {PATIENT.name}&apos;s visit
          </span>
          <span>OPD, lab, radiology, ward and pharmacy charges land on one bill.</span>
        </span>
      }
    >
      <StageRail stages={STAGES} active={stage} onSelect={setStage} label="Patient journey" />

      <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-white/10 bg-white/5 px-3 py-2">
        <span className="min-w-0 truncate text-[12px] font-semibold text-white">{PATIENT.name}</span>
        <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-300">UHID {PATIENT.uhid}</span>
      </div>

      <DetailCard className="mt-2 min-h-[14.5rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={stage} {...swap} aria-live="polite">
            <Panel />
          </motion.div>
        </AnimatePresence>
      </DetailCard>

      <div className="mt-3 flex justify-end">
        {last ? (
          <BandButton tone="ghost" icon={RotateCcw} onClick={() => setStage(0)}>
            Start again
          </BandButton>
        ) : (
          <BandButton icon={ArrowRight} onClick={() => setStage((s) => s + 1)}>
            {NEXT_LABEL[stage]}
          </BandButton>
        )}
      </div>
    </VisualFrame>
  );
}
