"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronRight, FileSignature, ListChecks, Loader2, PenLine, QrCode, ScanLine } from "lucide-react";
import { ActionButton, Panel, Pill, Stat } from "../DemoUI";
import { useAutoplay, useTimers } from "../useTimers";
import { cn } from "@/lib/ui";

const MODALITIES = ["All", "X-Ray", "CT", "USG", "MRI"];
const STATUS = ["Waiting", "Scanning", "Completed", "Signed"];
const STATUS_TONE = ["amber", "blue", "slate", "green"];

const INITIAL = [
  {
    id: "RAD-24-0612",
    patient: "Suresh Nair",
    meta: "M / 61 · IPD B-05",
    modality: "CT",
    study: "CT Brain (plain)",
    status: 2,
    findings:
      "No intra- or extra-axial haemorrhage. Grey-white matter differentiation preserved. Ventricles and sulci normal for age. No midline shift.",
    impression: "No acute intracranial abnormality.",
  },
  {
    id: "RAD-24-0613",
    patient: "Meera Iyer",
    meta: "F / 29 · OPD",
    modality: "USG",
    study: "USG Whole abdomen",
    status: 2,
    findings: "Liver normal in size with mildly increased echotexture. Gall bladder, pancreas, spleen and both kidneys normal. No free fluid.",
    impression: "Grade I fatty liver.",
  },
  {
    id: "RAD-24-0614",
    patient: "Vikram Singh",
    meta: "M / 45 · OPD",
    modality: "X-Ray",
    study: "X-Ray Chest PA",
    status: 1,
    findings: "Lung fields clear. Cardiac silhouette normal. Both costophrenic angles clear.",
    impression: "Normal chest radiograph.",
  },
  {
    id: "RAD-24-0615",
    patient: "Asha Kumari",
    meta: "F / 52 · OPD",
    modality: "MRI",
    study: "MRI L-S spine",
    status: 0,
    findings: "",
    impression: "",
  },
];

const SIGN_STEPS = [
  "Report signed by Dr. R. Iyer, MD (Radiology)",
  "Charge confirmed on the patient's bill",
  "Report sent on WhatsApp with QR link",
];

export default function RisModule({ autoplay }) {
  const { schedule, clearAll } = useTimers();
  const [studies, setStudies] = useState(INITIAL);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(INITIAL[0].id);
  const [advancing, setAdvancing] = useState(null);
  const [signStep, setSignStep] = useState(-1);
  const [signedToday, setSignedToday] = useState(37);

  const study = studies.find((s) => s.id === selected);
  const visible = studies.filter((s) => filter === "All" || s.modality === filter);
  const signing = signStep >= 0 && signStep < SIGN_STEPS.length;

  const advance = (id) => {
    if (advancing) return;
    setAdvancing(id);
    schedule(() => {
      setStudies((list) => list.map((s) => (s.id === id ? { ...s, status: Math.min(2, s.status + 1) } : s)));
      setAdvancing(null);
    }, 700);
  };

  const sign = () => {
    if (!study || study.status !== 2 || signing) return;
    clearAll();
    setSignStep(0);
    SIGN_STEPS.forEach((_, i) => schedule(() => setSignStep(i + 1), 650 * (i + 1)));
    schedule(() => {
      setStudies((list) => list.map((s) => (s.id === study.id ? { ...s, status: 3 } : s)));
      setSignedToday((n) => n + 1);
    }, 650 * SIGN_STEPS.length);
  };

  const select = (id) => {
    clearAll();
    setAdvancing(null);
    setSignStep(-1);
    setSelected(id);
  };

  useAutoplay(autoplay, () => {
    sign();
    schedule(() => advance("RAD-24-0614"), 2800);
  });

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <div className="grid min-w-0 content-start gap-3">
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Studies today" value="64" />
          <Stat label="Scan → report" value="42 min" hint="median TAT" />
          <Stat label="Signed today" value={signedToday} />
        </div>
        <Panel title="Modality Worklist" icon={ListChecks}>
          <div role="group" aria-label="Filter by modality" className="scrollbar-none -mx-1 flex gap-1 overflow-x-auto px-1 pb-2">
            {MODALITIES.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={filter === m}
                onClick={() => setFilter(m)}
                className={cn(
                  "min-h-[36px] shrink-0 rounded-md border px-2.5 text-[11px] font-semibold transition-colors",
                  filter === m ? "border-ink-950 bg-ink-950 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-slate-400",
                )}
              >
                {m}
              </button>
            ))}
          </div>
          <ul className="space-y-2">
            {visible.map((s) => (
              <li key={s.id}>
                <div
                  className={cn(
                    "rounded-lg border p-2.5 transition-colors",
                    selected === s.id ? "border-ink-300 bg-ink-50/60" : "border-slate-100 bg-slate-50/60",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => select(s.id)}
                    aria-pressed={selected === s.id}
                    className="flex min-h-[40px] w-full items-center justify-between gap-2 text-left"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-9 shrink-0 items-center justify-center rounded-md bg-white text-[10px] font-bold text-ink-950 ring-1 ring-slate-200">
                        {s.modality === "X-Ray" ? "XR" : s.modality}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-semibold text-slate-900">{s.study}</span>
                        <span className="block truncate text-[11px] text-slate-500">
                          {s.patient} · {s.meta}
                        </span>
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-slate-500">{s.id}</span>
                    {s.status < 2 ? (
                      <button
                        type="button"
                        onClick={() => advance(s.id)}
                        disabled={Boolean(advancing)}
                        className="inline-flex min-h-[32px] items-center gap-1 rounded-md bg-white px-2 text-[11px] font-semibold text-ink-800 shadow-sm ring-1 ring-slate-200 hover:bg-ink-50 disabled:opacity-60"
                      >
                        {advancing === s.id ? <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" /> : <ScanLine className="h-3 w-3" aria-hidden="true" />}
                        {s.status === 0 ? "Start scan" : "Scan complete"}
                      </button>
                    ) : (
                      <Pill tone={STATUS_TONE[s.status]}>{STATUS[s.status]}</Pill>
                    )}
                  </div>
                </div>
              </li>
            ))}
            {visible.length === 0 ? <li className="py-6 text-center text-[12px] text-slate-500">No {filter} studies booked right now.</li> : null}
          </ul>
        </Panel>
      </div>

      <Panel
        title={`Report · ${study.study}`}
        icon={FileSignature}
        action={<Pill tone={STATUS_TONE[study.status]}>{STATUS[study.status]}</Pill>}
      >
        {study.status < 2 ? (
          <div className="flex min-h-[260px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-center">
            <ScanLine className="h-8 w-8 text-slate-300" aria-hidden="true" />
            <p className="mt-2 text-[13px] font-semibold text-slate-700">Waiting for the scan</p>
            <p className="mt-1 text-[11px] text-slate-500">
              Current status: {STATUS[study.status]}. Mark the scan complete to open the report template.
            </p>
          </div>
        ) : (
          <>
            <p className="text-[11px] text-slate-500">
              {study.patient} · {study.meta} · template: <span className="font-semibold text-slate-700">{study.study}</span>
            </p>
            <div className="mt-2 space-y-2">
              <div className="rounded-md border border-slate-200 p-2.5">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                  <PenLine className="h-3 w-3" aria-hidden="true" /> Findings
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-800">{study.findings}</p>
              </div>
              <div className="rounded-md border border-slate-200 p-2.5">
                <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">Impression</p>
                <p className="mt-1 text-[12px] font-semibold text-slate-900">{study.impression}</p>
              </div>
            </div>

            <ActionButton
              className="mt-3 w-full"
              icon={FileSignature}
              onClick={sign}
              loading={signing}
              done={study.status === 3}
            >
              {study.status === 3 ? "Signed & released" : "Sign off report"}
            </ActionButton>

            <AnimatePresence>
              {signStep >= 0 ? (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3">
                  <ol className="space-y-1.5" aria-live="polite">
                    {SIGN_STEPS.map((label, i) => (
                      <li key={label} className="flex items-center gap-2 text-[11px]">
                        {signStep > i ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        ) : signStep === i ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-ink-700" aria-hidden="true" />
                        ) : (
                          <span className="h-3.5 w-3.5 rounded-full border border-slate-300" aria-hidden="true" />
                        )}
                        <span className={signStep >= i ? "text-slate-700" : "text-slate-400"}>{label}</span>
                      </li>
                    ))}
                  </ol>
                  {signStep >= SIGN_STEPS.length ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="mt-3 flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3"
                    >
                      <QrCode className="h-9 w-9 shrink-0 text-ink-950" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="truncate text-[12px] font-semibold text-slate-800">{study.id}.pdf</p>
                        <p className="text-[10px] text-slate-500">Letterhead · e-signature · QR opens the digital report</p>
                      </div>
                    </motion.div>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </>
        )}
      </Panel>
    </div>
  );
}
