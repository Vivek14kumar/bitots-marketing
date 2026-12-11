"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, FileText, RotateCcw, ScanLine } from "lucide-react";
import { DetailCard, VisualFrame } from "./parts";
import { cn } from "@/lib/ui";

const STATUSES = ["Scanning", "Reported", "Signed"];
const TONE = {
  Scanning: "border-amber-200 bg-amber-50 text-amber-800",
  Reported: "border-ink-200 bg-ink-50 text-ink-800",
  Signed: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

const INITIAL = [
  { id: "XR", modality: "X-Ray", study: "Chest PA", patient: "Ramesh K.", scan: "10:12", tat: 38, status: 1 },
  { id: "CT", modality: "CT Scan", study: "Brain plain", patient: "Fatima S.", scan: "10:40", tat: 0, status: 0 },
  { id: "USG", modality: "USG", study: "Whole abdomen", patient: "Pooja M.", scan: "09:55", tat: 26, status: 2 },
  { id: "MRI", modality: "MRI", study: "L-S spine", patient: "Arvind T.", scan: "11:05", tat: 0, status: 0 },
];
const ADDED_TAT = { XR: 38, CT: 44, USG: 26, MRI: 72 };

/** /products/ris hero: a radiology worklist where each study is clicked from Scanning to Reported to Signed. */
export default function RisWorklistCard() {
  const [rows, setRows] = useState(INITIAL);
  const [toast, setToast] = useState(null);

  const counts = STATUSES.map((_, i) => rows.filter((r) => r.status === i).length);

  const advance = (id) => {
    const row = rows.find((r) => r.id === id);
    if (!row || row.status >= 2) return;
    const next = row.status + 1;
    setRows((list) => list.map((r) => (r.id === id ? { ...r, status: next, tat: ADDED_TAT[id] } : r)));
    setToast(
      next === 2
        ? { id, text: `${row.modality} ${row.study} signed by Dr. R. Iyer · report sent on WhatsApp` }
        : { id, text: `${row.modality} ${row.study} reported from template · waiting for sign-off` },
    );
  };

  const reset = () => {
    setRows(INITIAL);
    setToast(null);
  };

  return (
    <VisualFrame
      label="Radiology worklist"
      footer={
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {STATUSES.map((s) => (
            <span key={s} className="flex items-center gap-1.5">
              <span className={cn("size-2.5 rounded-sm border", TONE[s])} aria-hidden="true" />
              {s}
            </span>
          ))}
          <span className="text-slate-500">Click a status to move the study on.</span>
        </span>
      }
    >
      <dl className="grid grid-cols-3 gap-1.5">
        {STATUSES.map((s, i) => (
          <div key={s} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-2">
            <dt className="text-[10px] font-semibold tracking-wide text-ink-300 uppercase">{s}</dt>
            <dd className="font-display text-lg font-semibold tabular-nums text-white">{counts[i]}</dd>
          </div>
        ))}
      </dl>

      <DetailCard className="mt-2 p-0">
        <ul className="divide-y divide-slate-100">
          {rows.map((r) => {
            const label = STATUSES[r.status];
            const done = r.status === 2;
            return (
              <li key={r.id} className="flex items-center gap-3 px-3 py-2.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[10px] font-bold text-ink-950">
                  {r.id}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-ink-950">{r.study}</span>
                  <span className="block truncate text-[11px] tabular-nums text-slate-500">
                    {r.patient} · {r.status > 0 ? `TAT ${r.tat} min` : `scan ${r.scan}`}
                  </span>
                </span>
                <motion.button
                  type="button"
                  onClick={() => advance(r.id)}
                  disabled={done}
                  whileTap={done ? undefined : { scale: 0.94 }}
                  aria-label={done ? `${r.modality} ${r.study}: signed` : `${r.modality} ${r.study}: ${label}. Mark ${STATUSES[r.status + 1]}`}
                  className={cn(
                    "inline-flex min-h-[44px] min-w-[5.75rem] shrink-0 items-center justify-center gap-1 rounded-md border px-2 text-[11px] font-semibold transition-colors",
                    TONE[label],
                    !done && "hover:border-ink-950",
                  )}
                >
                  {done ? <CircleCheck className="size-3.5" aria-hidden="true" /> : r.status === 0 ? <ScanLine className="size-3.5" aria-hidden="true" /> : <FileText className="size-3.5" aria-hidden="true" />}
                  {label}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </DetailCard>

      <div className="mt-3 flex min-h-[44px] items-center justify-between gap-3">
        <div aria-live="polite" className="min-w-0 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            {toast ? (
              <motion.p
                key={`${toast.id}-${toast.text}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="text-[11px] leading-snug text-ink-200"
              >
                {toast.text}
              </motion.p>
            ) : (
              <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[11px] text-ink-300">
                Scan-to-report time is tracked for every study.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md px-2 text-[12px] font-semibold text-ink-200 hover:text-white focus-visible:outline-brand-400"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" /> Reset
        </button>
      </div>
    </VisualFrame>
  );
}
