"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Barcode as BarcodeIcon, CheckCheck, FileText, Microscope, RotateCcw, TestTube } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { BandButton, Barcode, DetailCard, StageRail, VisualFrame } from "./parts";
import { cn } from "@/lib/ui";

const STAGES = [
  { id: "collected", label: "Collected", icon: TestTube },
  { id: "barcoded", label: "Barcoded", icon: BarcodeIcon },
  { id: "verified", label: "Pathologist verified", icon: Microscope },
  { id: "sent", label: "Sent on WhatsApp", icon: FaWhatsapp },
];

const SAMPLE = { id: "LB-24-30418", patient: "Anita Sharma", age: "F / 42", tests: "CBC · HbA1c · Lipid profile" };
const TIMES = ["09:42", "09:44", "12:58", "13:06"];

const RESULTS = [
  { name: "Haemoglobin", value: "12.6 g/dL", ref: "12.0–15.5", flag: "" },
  { name: "HbA1c", value: "7.2 %", ref: "< 5.7", flag: "H" },
  { name: "LDL cholesterol", value: "142 mg/dL", ref: "< 130", flag: "H" },
];

const swap = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
};

function Collected() {
  return (
    <>
      <p className="text-[13px] font-semibold text-ink-950">Sample collected at the counter</p>
      <p className="mt-1 text-[12px] text-slate-500">09:42 · by Pooja (phlebotomy) · walk-in</p>
      <ul className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[11px] font-semibold text-slate-700">
        {["EDTA", "Fluoride", "Plain"].map((c) => (
          <li key={c} className="flex flex-col items-center gap-1 rounded-md border border-slate-200 py-2">
            <TestTube className="size-4 text-ink-950" aria-hidden="true" />
            {c}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-slate-500">Order and bill were created together at registration.</p>
    </>
  );
}

function Barcoded() {
  return (
    <>
      <p className="text-[13px] font-semibold text-ink-950">Labels printed for 3 containers</p>
      <div className="mt-3 rounded-md border border-dashed border-slate-300 px-3 py-2.5">
        <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500">
          <span>{SAMPLE.patient} · {SAMPLE.age}</span>
          <span>EDTA</span>
        </div>
        <Barcode value={SAMPLE.id} className="mt-1.5 h-9 w-full" />
        <p className="mt-1 text-center font-mono text-[11px] tracking-[0.2em] text-ink-950">{SAMPLE.id}</p>
      </div>
      <p className="mt-3 text-[11px] text-slate-500">Routed to haematology and biochemistry worklists.</p>
    </>
  );
}

function Verified() {
  return (
    <>
      <table className="w-full table-fixed text-[11px]">
        <thead className="text-left text-[10px] tracking-wide text-slate-500 uppercase">
          <tr>
            <th className="pb-1 font-semibold">Test</th>
            <th className="w-[34%] pb-1 font-semibold">Result</th>
            <th className="w-[26%] pb-1 font-semibold">Ref.</th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {RESULTS.map((r) => (
            <tr key={r.name} className="border-t border-slate-100">
              <td className="truncate py-1.5 text-slate-700">{r.name}</td>
              <td className={cn("py-1.5 font-semibold", r.flag ? "text-rose-700" : "text-ink-950")}>
                {r.value}
                {r.flag ? <span className="ml-1 text-[9px]">({r.flag})</span> : null}
              </td>
              <td className="truncate py-1.5 text-slate-500">{r.ref}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800">
        <CheckCheck className="size-3.5" aria-hidden="true" /> Approved by Dr. N. Gupta, MD (Pathology) · 12:58
      </p>
    </>
  );
}

function Sent() {
  return (
    <div className="rounded-md bg-[#e7f6ee] p-2.5">
      <p className="text-[10px] font-semibold text-emerald-800">WhatsApp · to +91 98XXX XX210</p>
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="mt-1.5 ml-auto max-w-[17rem] rounded-lg rounded-tr-none bg-white p-2 shadow-sm"
      >
        <div className="flex items-center gap-2 rounded-md bg-slate-50 p-2">
          <FileText className="size-6 shrink-0 text-rose-600" aria-hidden="true" />
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-slate-800">{SAMPLE.id}.pdf</p>
            <p className="text-[10px] text-slate-500">2 pages · lab letterhead</p>
          </div>
        </div>
        <p className="mt-1.5 text-[11px] text-slate-700">Dear Anita, your {SAMPLE.tests} report is ready.</p>
        <p className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-slate-400">
          13:06 <CheckCheck className="size-3 text-ink-500" aria-label="Delivered" />
        </p>
      </motion.div>
      <p className="mt-2 text-[11px] font-medium text-emerald-900">Turnaround: 3 h 24 min from collection</p>
    </div>
  );
}

const PANELS = [Collected, Barcoded, Verified, Sent];

/** /products/lims hero: one barcoded sample moved through the lab with a "Next stage" button. */
export default function LimsPipelineCard() {
  const [stage, setStage] = useState(0);
  const Panel = PANELS[stage];
  const last = stage === STAGES.length - 1;

  return (
    <VisualFrame
      label="Sample pipeline"
      footer={
        <span className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <span>Each step is stamped against the barcode with a name and a time.</span>
          <span className="font-mono tabular-nums text-ink-950">{TIMES[stage]}</span>
        </span>
      }
    >
      <StageRail stages={STAGES} active={stage} onSelect={setStage} label="Sample stages" />

      <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-white/10 bg-white/5 px-3 py-2">
        <span className="min-w-0">
          <span className="block truncate text-[12px] font-semibold text-white">
            {SAMPLE.patient} <span className="font-normal text-ink-300">· {SAMPLE.age}</span>
          </span>
          <span className="block truncate text-[11px] text-ink-300">{SAMPLE.tests}</span>
        </span>
        <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-300">{SAMPLE.id}</span>
      </div>

      <DetailCard className="mt-2 min-h-[12.5rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={stage} {...swap} aria-live="polite">
            <Panel />
          </motion.div>
        </AnimatePresence>
      </DetailCard>

      <div className="mt-3 flex justify-end">
        {last ? (
          <BandButton tone="ghost" icon={RotateCcw} onClick={() => setStage(0)}>
            Run another sample
          </BandButton>
        ) : (
          <BandButton icon={ArrowRight} onClick={() => setStage((s) => s + 1)}>
            Next stage: {STAGES[stage + 1].label}
          </BandButton>
        )}
      </div>
    </VisualFrame>
  );
}
