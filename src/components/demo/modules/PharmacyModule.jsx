"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, CheckCircle2, Circle, ClipboardList, Loader2, PackageCheck, Pill as PillIcon, RotateCcw, Send, ShieldCheck, TriangleAlert, Undo2 } from "lucide-react";
import { ActionButton, Panel, Pill } from "../DemoUI";
import { useAutoplay, useTimers } from "../useTimers";
import { cn, formatINR } from "@/lib/ui";

const EXPIRY = [
  { id: "ORS0544", name: "ORS Sachets 21.8g", days: 5, exp: "12 Dec 2026", qty: "120 sachets" },
  { id: "CFX2311", name: "Ceftriaxone 1g Inj.", days: 21, exp: "28 Dec 2026", qty: "40 vials" },
  { id: "INS0912", name: "Insulin Glargine 100IU", days: 39, exp: "15 Jan 2027", qty: "12 pens" },
];

const BILL = [
  { name: "Amoxicillin 500mg Cap", batch: "AMX2408", exp: "08/27", qty: 10, rate: 18 },
  { name: "Paracetamol 650mg Tab", batch: "PCM1192", exp: "03/28", qty: 15, rate: 3 },
  { name: "Pantoprazole 40mg Tab", batch: "PAN0721", exp: "11/27", qty: 10, rate: 9.5 },
];
const GST_RATE = 0.05; // current GST slab for most medicines
const BILL_TOTAL = BILL.reduce((s, i) => s + i.qty * i.rate, 0); // 320
const TAXABLE = BILL_TOTAL / (1 + GST_RATE);
const GST = BILL_TOTAL - TAXABLE;

const CLAIM_STEPS = [
  { label: "Beneficiary e-KYC verified (PM-JAY ID ••8821)", initial: true },
  { label: "Package selected · Laparoscopic Cholecystectomy", initial: true },
  { label: "Documents attached · USG report, consent, clinical notes", initial: true },
  { label: "Pre-auth submitted via NHCX (FHIR claim bundle)", initial: false },
  { label: "Pre-auth approved by insurer / SHA", initial: false },
];
const INITIAL_DONE = CLAIM_STEPS.filter((s) => s.initial).length;

function money(n) {
  return `₹${n.toFixed(2)}`;
}

export default function PharmacyModule({ autoplay }) {
  const { schedule, clearAll } = useTimers();
  const [returned, setReturned] = useState({});
  const [done, setDone] = useState(INITIAL_DONE);
  const [running, setRunning] = useState(false);

  const approved = done >= CLAIM_STEPS.length;
  const pct = Math.round((done / CLAIM_STEPS.length) * 100);

  const submit = () => {
    if (running || approved) return;
    setRunning(true);
    schedule(() => setDone(INITIAL_DONE + 1), 1100);
    schedule(() => {
      setDone(CLAIM_STEPS.length);
      setRunning(false);
    }, 2300);
  };

  const reset = () => {
    clearAll();
    setDone(INITIAL_DONE);
    setRunning(false);
    setReturned({});
  };

  useAutoplay(autoplay, () => {
    setReturned((r) => ({ ...r, ORS0544: true }));
    schedule(submit, 900);
  });

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <div className="grid min-w-0 content-start gap-3">
        <Panel
          title="Near-Expiry Alerts"
          icon={TriangleAlert}
          action={<Pill tone="amber">{EXPIRY.length - Object.keys(returned).length} need action</Pill>}
        >
          <ul className="space-y-2">
            {EXPIRY.map((e) => {
              const isReturned = returned[e.id];
              const urgent = e.days <= 7;
              return (
                <li
                  key={e.id}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg border px-2.5 py-2",
                    isReturned
                      ? "border-emerald-200 bg-emerald-50/50"
                      : urgent
                        ? "border-rose-200 bg-rose-50/50"
                        : "border-amber-200 bg-amber-50/40",
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-semibold text-slate-900">{e.name}</p>
                    <p className="truncate text-[10px] text-slate-500">
                      B: {e.id} · Exp {e.exp} · {e.qty}
                    </p>
                  </div>
                  {isReturned ? (
                    <Pill tone="green">
                      <PackageCheck className="h-3 w-3" aria-hidden="true" /> Return note
                    </Pill>
                  ) : (
                    <>
                      <Pill tone={urgent ? "red" : "amber"}>{e.days}d left</Pill>
                      <button
                        type="button"
                        onClick={() => setReturned((r) => ({ ...r, [e.id]: true }))}
                        aria-label={`Create supplier return for ${e.name}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-slate-600 shadow-sm ring-1 ring-slate-200 hover:text-ink-800"
                      >
                        <Undo2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel title="GST Batch Bill · Counter 1" icon={PillIcon} action={<Pill tone="blue">HSN 3004</Pill>}>
          <ul className="divide-y divide-slate-100">
            {BILL.map((i) => (
              <li key={i.batch} className="flex items-center justify-between gap-2 py-1.5">
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-semibold text-slate-800">{i.name}</p>
                  <p className="truncate text-[10px] text-slate-500">
                    Batch {i.batch} · Exp {i.exp} · {i.qty} × {money(i.rate)}
                  </p>
                </div>
                <span className="shrink-0 text-[12px] font-semibold tabular-nums text-slate-900">
                  {money(i.qty * i.rate)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0.5 rounded-lg bg-slate-50 p-2.5 text-[11px]">
            <dt className="text-slate-500">Taxable value</dt>
            <dd className="text-right tabular-nums">{money(TAXABLE)}</dd>
            <dt className="text-slate-500">CGST 2.5%</dt>
            <dd className="text-right tabular-nums">{money(GST / 2)}</dd>
            <dt className="text-slate-500">SGST 2.5%</dt>
            <dd className="text-right tabular-nums">{money(GST / 2)}</dd>
            <dt className="font-bold text-slate-900">Bill total</dt>
            <dd className="text-right font-bold tabular-nums text-slate-900">{money(BILL_TOTAL)}</dd>
          </dl>
        </Panel>
      </div>

      <Panel
        title="Ayushman Bharat PM-JAY · NHCX Pre-Auth"
        icon={ShieldCheck}
        action={approved ? <Pill tone="green">Approved</Pill> : <Pill tone="amber">In progress</Pill>}
      >
        <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-slate-900">Gita Bai · F, 55</p>
              <p className="truncate text-[11px] text-slate-500">IPD-2291 · General Surgery · Dr. R. Menon</p>
            </div>
            <BadgeCheck className="h-6 w-6 shrink-0 text-emerald-600" aria-label="Eligible beneficiary" />
          </div>
          <div className="mt-3">
            <div className="flex justify-between text-[11px]">
              <span className="font-medium text-slate-600">Claim readiness</span>
              <span className="font-bold text-slate-900">{pct}%</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200">
              <motion.div
                className="h-full w-full origin-left rounded-full bg-emerald-500"
                initial={false}
                animate={{ scaleX: pct / 100 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </div>

        <ol className="mt-3 space-y-2.5" aria-live="polite">
          {CLAIM_STEPS.map((s, i) => {
            const state = i < done ? "done" : running && i === done ? "active" : "todo";
            return (
              <li key={s.label} className="flex items-start gap-2.5 text-[12px]">
                {state === "done" ? (
                  <motion.span initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  </motion.span>
                ) : state === "active" ? (
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin text-ink-700" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                )}
                <span className={state === "todo" ? "text-slate-400" : "text-slate-700"}>{s.label}</span>
              </li>
            );
          })}
        </ol>

        <AnimatePresence>
          {approved ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3"
            >
              <p className="text-[13px] font-bold text-emerald-800">Pre-auth approved · {formatINR(45000)}</p>
              <p className="text-[11px] text-emerald-700">
                Ref PA-NHCX-77120 · package billing locked to approved amount
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="mt-3 flex flex-wrap gap-2">
          <ActionButton
            onClick={submit}
            loading={running}
            done={approved}
            icon={approved ? ClipboardList : Send}
            className="flex-1"
          >
            {approved ? "Ready for final claim" : running ? "Submitting via NHCX…" : "Submit Pre-Auth via NHCX"}
          </ActionButton>
          {approved ? (
            <ActionButton tone="ghost" onClick={reset} icon={RotateCcw}>
              Reset
            </ActionButton>
          ) : null}
        </div>
      </Panel>
    </div>
  );
}
