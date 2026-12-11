"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Check, CircleCheck, ClipboardList, FileCheck2, IdCard, ListChecks, Loader2, RotateCcw, Send } from "lucide-react";
import { BandButton, DetailCard, StageRail, VisualFrame } from "./parts";
import { useTimers } from "@/components/demo/useTimers";
import { cn } from "@/lib/ui";

const STAGES = [
  { id: "ecard", label: "E-card verification", icon: IdCard },
  { id: "package", label: "Package selection", icon: ClipboardList },
  { id: "docs", label: "Clinical docs", icon: ListChecks },
  { id: "nhcx", label: "NHCX ready", icon: FileCheck2 },
];

const PACKAGES = [
  {
    id: "lap-chole",
    name: "Laparoscopic cholecystectomy",
    speciality: "General surgery",
    stay: "3 days",
  },
  {
    id: "tkr",
    name: "Total knee replacement",
    speciality: "Orthopaedics",
    stay: "5 days",
  },
  {
    id: "lscs",
    name: "Caesarean delivery (LSCS)",
    speciality: "Obstetrics",
    stay: "4 days",
  },
];

const DOCS = [
  { id: "investigation", label: "Pre-operative investigation reports" },
  { id: "notes", label: "Clinical notes & OT record" },
  { id: "consent", label: "Signed consent form" },
  { id: "discharge", label: "Discharge summary" },
];
const INITIAL_DOCS = { investigation: true, notes: true };

function Row({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-slate-100 py-1.5 text-[12px] last:border-b-0">
      <dt className="shrink-0 text-slate-500">{label}</dt>
      <dd className="min-w-0 text-right font-semibold text-ink-950">{value}</dd>
    </div>
  );
}

function ECard({ status }) {
  return (
    <>
      <div className="overflow-hidden rounded-md border border-orange-200">
        <div className="flex items-center justify-between gap-2 border-l-4 border-orange-600 bg-orange-50 px-2.5 py-1.5">
          <span className="text-[10px] font-semibold tracking-wide text-orange-800 uppercase">Beneficiary e-card</span>
          {status === "verified" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 ring-1 ring-emerald-200 ring-inset">
              <BadgeCheck className="size-3" aria-hidden="true" /> Verified
            </span>
          ) : status === "checking" ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-orange-800">
              <Loader2 className="size-3 animate-spin" aria-hidden="true" /> Checking
            </span>
          ) : (
            <span className="text-[10px] font-semibold text-slate-500">Not verified</span>
          )}
        </div>
        <dl className="px-2.5 py-1">
          <Row label="Beneficiary" value="Ram Prasad · M / 58" />
          <Row label="PM-JAY ID" value={<span className="font-mono tabular-nums">XXXXXX8821</span>} />
          <Row label="Identity" value="Aadhaar e-KYC" />
          <Row label="Admission" value="IPD · Ward B · Bed 05" />
        </dl>
      </div>
      <p aria-live="polite" className="mt-2 min-h-4 text-[11px] text-slate-500">
        {status === "verified"
          ? "Verification is stored on the IPD case before package selection."
          : "Verify the e-card at admission to open the case."}
      </p>
    </>
  );
}

function PackageSelect({ selected, onSelect }) {
  return (
    <>
      <p className="text-[11px] font-medium text-slate-500">Select the package booked for this admission</p>
      <div role="radiogroup" aria-label="PM-JAY package" className="mt-2 space-y-1.5">
        {PACKAGES.map((p) => {
          const on = selected === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onSelect(p.id)}
              className={cn(
                "flex min-h-[44px] w-full items-center gap-2.5 rounded-md border px-2.5 py-1.5 text-left transition-colors",
                on ? "border-orange-600 bg-orange-50/70 ring-1 ring-orange-600 ring-inset" : "border-slate-200 hover:border-orange-300",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded-full border",
                  on ? "border-orange-600 bg-orange-600" : "border-slate-300",
                )}
              >
                {on ? <span className="size-1.5 rounded-full bg-white" /> : null}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] font-semibold text-ink-950">{p.name}</span>
                <span className="block truncate text-[11px] text-slate-500">
                  {p.speciality} · typical stay {p.stay}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] text-slate-500">Rates follow the state HBP tariff; bill items are grouped under the package.</p>
    </>
  );
}

function Documents({ docs, toggle }) {
  const done = DOCS.filter((d) => docs[d.id]).length;
  return (
    <>
      <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
        <span>Tick each document as it is attached</span>
        <span className="tabular-nums">
          {done} / {DOCS.length}
        </span>
      </div>
      <ul className="mt-2 space-y-1.5">
        {DOCS.map((d) => {
          const on = Boolean(docs[d.id]);
          return (
            <li key={d.id}>
              <label
                className={cn(
                  "flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-md border px-2.5 text-[12px] transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-brand-600/30",
                  on ? "border-emerald-200 bg-emerald-50/60 text-ink-950" : "border-slate-200 text-slate-700 hover:border-slate-400",
                )}
              >
                <input type="checkbox" checked={on} onChange={() => toggle(d.id)} className="sr-only" />
                <span
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center rounded-[3px] border",
                    on ? "border-emerald-700 bg-emerald-700 text-white" : "border-slate-300",
                  )}
                  aria-hidden="true"
                >
                  {on ? <Check className="size-3" strokeWidth={4} /> : null}
                </span>
                {d.label}
              </label>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function NhcxReady({ pkg }) {
  const checks = ["Beneficiary e-card verified", `Package: ${pkg.name}`, "All 4 clinical documents attached", "Claim bundle structured for NHCX"];
  return (
    <>
      <ul className="space-y-2">
        {checks.map((c, i) => (
          <motion.li
            key={c}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.06 * i, duration: 0.2 }}
            className="flex items-start gap-2 text-[12px] font-medium text-ink-950"
          >
            <CircleCheck className="mt-px size-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <span className="min-w-0">{c}</span>
          </motion.li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-2 rounded-md bg-emerald-50 px-2.5 py-2 text-[11px] leading-snug font-semibold text-emerald-800">
        <Send className="size-3.5 shrink-0" aria-hidden="true" />
        Ready for the billing desk to submit. Approved amount and patient bill stay in step.
      </p>
    </>
  );
}

/** /solutions/ayushman-bharat hero: a PM-JAY case from e-card verification to a claim ready for NHCX. */
export default function PmjayTrackerCard() {
  const [stage, setStage] = useState(0);
  const [ecard, setEcard] = useState("idle"); // idle | checking | verified
  const [pkg, setPkg] = useState(PACKAGES[0].id);
  const [docs, setDocs] = useState(INITIAL_DOCS);
  const { schedule, clearAll } = useTimers();

  const verified = ecard === "verified";
  const allDocs = DOCS.every((d) => docs[d.id]);
  // Each step unlocks the next — the point of a readiness check.
  const reachable = !verified ? 0 : !allDocs ? 2 : 3;
  // A step counts once the case has moved past it (the package counts after it is confirmed by moving on).
  const readiness = [verified, stage >= 2, stage >= 2 && allDocs, stage === 3].filter(Boolean).length;
  const last = stage === STAGES.length - 1;
  const selected = PACKAGES.find((p) => p.id === pkg);

  const verify = () => {
    if (ecard !== "idle") return;
    setEcard("checking");
    schedule(() => setEcard("verified"), 900);
  };
  const toggle = (id) => setDocs((d) => ({ ...d, [id]: !d[id] }));
  const select = (i) => setStage(Math.min(i, reachable));
  const reset = () => {
    clearAll();
    setStage(0);
    setEcard("idle");
    setPkg(PACKAGES[0].id);
    setDocs(INITIAL_DOCS);
  };

  const panels = [
    <ECard key="e" status={ecard} />,
    <PackageSelect key="p" selected={pkg} onSelect={setPkg} />,
    <Documents key="d" docs={docs} toggle={toggle} />,
    <NhcxReady key="n" pkg={selected} />,
  ];

  let action;
  if (last) {
    action = (
      <BandButton tone="ghost" icon={RotateCcw} onClick={reset}>
        New case
      </BandButton>
    );
  } else if (stage === 0 && !verified) {
    action = (
      <BandButton icon={BadgeCheck} disabled={ecard === "checking"} onClick={verify}>
        {ecard === "checking" ? "Checking e-card" : "Verify e-card"}
      </BandButton>
    );
  } else {
    action = (
      <BandButton icon={ArrowRight} disabled={stage + 1 > reachable} onClick={() => setStage((s) => s + 1)}>
        {STAGES[stage + 1].label}
      </BandButton>
    );
  }

  return (
    <VisualFrame
      label="PM-JAY claim readiness"
      footer={<span>Every step is recorded on the IPD case, so the billing desk, doctors and owner see the same status.</span>}
    >
      <StageRail stages={STAGES} active={stage} onSelect={select} label="PM-JAY case steps" accent="pmjay" />

      <div className="mt-3.5 flex items-center gap-3">
        <span className="shrink-0 text-[11px] font-semibold text-ink-200">Claim readiness</span>
        <span aria-hidden="true" className="grid flex-1 grid-cols-4 gap-1">
          {STAGES.map((s, i) => (
            <span key={s.id} className="h-1 overflow-hidden rounded-full bg-ink-800">
              <motion.span
                className="block h-full origin-left rounded-full bg-emerald-500"
                initial={false}
                animate={{ scaleX: i < readiness ? 1 : 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          ))}
        </span>
        <span className="shrink-0 text-[11px] font-semibold text-white tabular-nums">{readiness} / 4</span>
      </div>

      <DetailCard className="mt-3 min-h-[15rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
          >
            {panels[stage]}
          </motion.div>
        </AnimatePresence>
      </DetailCard>

      <div className="mt-3 flex items-center justify-end gap-3">
        {stage === 2 && !allDocs ? <p className="text-[11px] text-ink-300">Tick all documents to continue</p> : null}
        {action}
      </div>
    </VisualFrame>
  );
}
