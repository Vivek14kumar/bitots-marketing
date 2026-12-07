"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Circle, Fingerprint, Loader2, QrCode, RotateCcw, ScanLine, ShieldCheck, Stethoscope, Ticket, Users } from "lucide-react";
import { ActionButton, Panel, Pill, Stat } from "../DemoUI";
import { useAutoplay, useTimers } from "../useTimers";
import { cn } from "@/lib/ui";

const DEFAULT_ABHA = "91452177883021";

const STEPS = [
  "Validating ABHA number with ABDM gateway",
  "Demographics fetched with patient consent (KYC verified)",
  "Care context linked to Demo Hospital (HFR)",
  "OPD token generated & queue updated",
];

const INITIAL_QUEUE = [
  { token: "OPD-021", name: "Rajesh Verma", doctor: "Dr. A. Sharma", dept: "Gen. Medicine", status: "consult" },
  { token: "OPD-022", name: "Fatima Sheikh", doctor: "Dr. P. Iyer", dept: "Paediatrics", status: "waiting" },
  { token: "OPD-023", name: "Harpreet Singh", doctor: "Dr. A. Sharma", dept: "Gen. Medicine", status: "scan" },
];

const DOCTORS = [
  { name: "Dr. A. Sharma", dept: "General Medicine", room: "3", queue: 6, seen: 18 },
  { name: "Dr. P. Iyer", dept: "Paediatrics", room: "5", queue: 4, seen: 12 },
  { name: "Dr. R. Menon", dept: "Orthopaedics", room: "7", queue: 3, seen: 9 },
  { name: "Dr. S. Khan", dept: "Gynaecology", room: "2", queue: 5, seen: 11 },
];

const NEW_PATIENT = {
  token: "OPD-024",
  name: "Sunita Devi",
  doctor: "Dr. A. Sharma",
  dept: "Gen. Medicine",
  status: "scan",
  isNew: true,
};

function formatAbha(digits) {
  const d = digits.slice(0, 14);
  return [d.slice(0, 2), d.slice(2, 6), d.slice(6, 10), d.slice(10, 14)].filter(Boolean).join("-");
}

function StatusPill({ status }) {
  if (status === "consult") return <Pill tone="blue">In consultation</Pill>;
  if (status === "scan")
    return (
      <Pill tone="green">
        <QrCode className="h-3 w-3" aria-hidden="true" /> Scan &amp; Share
      </Pill>
    );
  return <Pill tone="amber">Waiting</Pill>;
}

export default function OpdModule({ autoplay }) {
  const { schedule, clearAll } = useTimers();
  const [abha, setAbha] = useState(DEFAULT_ABHA);
  const [phase, setPhase] = useState("idle"); // idle | verifying | done
  const [step, setStep] = useState(-1);
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [error, setError] = useState("");

  const valid = abha.length === 14;

  const verify = () => {
    if (phase !== "idle") return;
    if (!valid) {
      setError("Enter a 14-digit ABHA number");
      return;
    }
    setError("");
    setPhase("verifying");
    setStep(0);
    STEPS.forEach((_, i) => {
      schedule(() => setStep(i + 1), 650 * (i + 1));
    });
    schedule(() => {
      setPhase("done");
      setQueue((q) => [...q, NEW_PATIENT]);
    }, 650 * STEPS.length + 250);
  };

  const reset = () => {
    clearAll();
    setPhase("idle");
    setStep(-1);
    setQueue(INITIAL_QUEUE);
    setAbha(DEFAULT_ABHA);
    setError("");
  };

  useAutoplay(autoplay, verify);

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <Panel title="ABHA Registration Desk" icon={Fingerprint}>
        <label htmlFor="demo-abha" className="text-[11px] font-medium text-slate-500">
          ABHA Number (14 digits)
        </label>
        <div className="mt-1 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 focus-within:border-ink-400 focus-within:ring-2 focus-within:ring-ink-100">
          <ScanLine className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <input
            id="demo-abha"
            inputMode="numeric"
            autoComplete="off"
            value={formatAbha(abha)}
            onChange={(e) => {
              setAbha(e.target.value.replace(/\D/g, "").slice(0, 14));
              setError("");
            }}
            disabled={phase !== "idle"}
            aria-invalid={Boolean(error)}
            aria-describedby="demo-abha-hint"
            className="min-h-[44px] w-full min-w-0 bg-transparent font-mono text-sm tracking-wider text-slate-900 outline-none disabled:opacity-70"
          />
          {valid ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-label="Valid format" /> : null}
        </div>
        <p id="demo-abha-hint" className={cn("mt-1 text-[11px]", error ? "text-rose-600" : "text-slate-400")}>
          {error || "Demo ABHA pre-filled — or patient scans the hospital's Scan & Share QR."}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <ActionButton
            onClick={verify}
            loading={phase === "verifying"}
            done={phase === "done"}
            icon={phase === "done" ? CheckCircle2 : ShieldCheck}
            className="flex-1"
          >
            {phase === "verifying" ? "Verifying with ABDM…" : phase === "done" ? "Token Issued" : "Verify ABHA & Issue Token"}
          </ActionButton>
          {phase === "done" ? (
            <ActionButton tone="ghost" onClick={reset} icon={RotateCcw}>
              Reset
            </ActionButton>
          ) : null}
        </div>

        <ol className="mt-4 space-y-2" aria-live="polite">
          {STEPS.map((label, i) => {
            const state = step > i ? "done" : step === i ? "active" : "todo";
            return (
              <li key={label} className="flex items-start gap-2 text-[12px]">
                {state === "done" ? (
                  <CheckCircle2 className="mt-px h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                ) : state === "active" ? (
                  <Loader2 className="mt-px h-4 w-4 shrink-0 animate-spin text-ink-700" aria-hidden="true" />
                ) : (
                  <Circle className="mt-px h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                )}
                <span className={state === "todo" ? "text-slate-400" : "text-slate-700"}>{label}</span>
              </li>
            );
          })}
        </ol>

        <AnimatePresence>
          {phase === "done" ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900">Sunita Devi · F, 42</p>
                  <p className="truncate font-mono text-[11px] text-slate-600">sunita.devi@abdm</p>
                </div>
                <div className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-center shadow-sm">
                  <p className="text-[9px] font-semibold uppercase text-slate-500">Token</p>
                  <p className="font-display text-base font-extrabold text-ink-800">024</p>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Pill tone="green">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" /> ABHA Linked
                </Pill>
                <Pill tone="blue">UHID BIT-10482</Pill>
                <Pill tone="slate">Dr. A. Sharma · Room 3</Pill>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Panel>

      <Panel
        title="Live OPD Queue"
        icon={Users}
        action={
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Live
          </span>
        }
      >
        <div className="mb-3 grid grid-cols-3 gap-2">
          <Stat label="Today's OPD" value={phase === "done" ? 86 : 85} />
          <Stat label="ABHA linked" value={phase === "done" ? 55 : 54} />
          <Stat label="Avg wait" value="7 min" />
        </div>
        <ul className="space-y-2">
          <AnimatePresence initial={false}>
            {queue.map((p) => (
              <motion.li
                key={p.token}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className={cn(
                  "flex items-center gap-3 rounded-lg border px-3 py-2",
                  p.isNew ? "border-emerald-300 bg-emerald-50/60" : "border-slate-100 bg-slate-50/60",
                )}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-ink-800 shadow-sm">
                  <Ticket className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-slate-900">
                    {p.name}
                    {p.isNew ? <span className="ml-1.5 text-[10px] font-bold text-emerald-600">NEW</span> : null}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {p.token} · {p.doctor} · {p.dept}
                  </p>
                </div>
                <StatusPill status={p.status} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Panel>

      <Panel title="Doctors on duty" icon={Stethoscope} className="lg:col-span-2" flush>
        <table className="w-full text-left text-[12px]">
          <thead>
            <tr className="border-b border-slate-200 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              <th scope="col" className="px-3 py-2 font-semibold sm:px-4">Doctor</th>
              <th scope="col" className="hidden px-3 py-2 font-semibold sm:table-cell">Department</th>
              <th scope="col" className="hidden px-3 py-2 text-right font-semibold sm:table-cell">Room</th>
              <th scope="col" className="px-3 py-2 text-right font-semibold">In queue</th>
              <th scope="col" className="px-3 py-2 text-right font-semibold sm:px-4">Seen today</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {DOCTORS.map((d, i) => {
              const bumped = phase === "done" && i === 0;
              return (
                <tr key={d.name} className="border-b border-slate-100 last:border-0">
                  <td className="px-3 py-2.5 font-medium text-slate-900 sm:px-4">{d.name}</td>
                  <td className="hidden px-3 py-2.5 text-slate-600 sm:table-cell">{d.dept}</td>
                  <td className="hidden px-3 py-2.5 text-right text-slate-600 sm:table-cell">{d.room}</td>
                  <td className={cn("px-3 py-2.5 text-right", bumped ? "font-semibold text-emerald-700" : "text-slate-900")}>
                    {bumped ? d.queue + 1 : d.queue}
                  </td>
                  <td className="px-3 py-2.5 text-right text-slate-600 sm:px-4">{d.seen}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
