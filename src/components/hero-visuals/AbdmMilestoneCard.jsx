"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  CircleCheck,
  Clock,
  FileText,
  FlaskConical,
  Link2,
  Loader2,
  QrCode,
  RotateCw,
  ShieldCheck,
  Stethoscope,
  Ticket,
} from "lucide-react";
import { DetailCard, VisualFrame } from "./parts";
import { useTimers } from "@/components/demo/useTimers";
import { cn } from "@/lib/ui";

const TABS = [
  {
    id: "m1",
    label: "M1 · ABHA",
    title: "ABHA verification & Scan and Share token",
  },
  {
    id: "m2",
    label: "M2 · HIP",
    title: "Link care contexts as a Health Information Provider",
  },
  {
    id: "m3",
    label: "M3 · HIU",
    title: "Consented record access as a Health Information User",
  },
];

/* Sample patients for the Scan and Share queue. ABHA numbers are masked to the last four digits. */
const PATIENTS = [
  {
    name: "Kavita Rao",
    meta: "F · 34 yrs",
    abha: "91-XXXX-XXXX-4821",
    address: "kavita.rao@abdm",
    doctor: "Dr. A. Verma · General medicine",
  },
  {
    name: "Imran Shaikh",
    meta: "M · 52 yrs",
    abha: "91-XXXX-XXXX-0937",
    address: "imran.s52@abdm",
    doctor: "Dr. S. Iyer · Cardiology",
  },
  {
    name: "Sunita Devi",
    meta: "F · 61 yrs",
    abha: "91-XXXX-XXXX-6154",
    address: "sunitadevi@abdm",
    doctor: "Dr. A. Verma · General medicine",
  },
];
const FIRST_TOKEN = 27;

/* A deterministic QR-style mark (decorative, not a scannable code): three finder squares + seeded modules. */
const N = 21;
function qrModules() {
  const cells = [];
  let seed = 7;
  const finder = (x, y) => (x < 7 && y < 7) || (x >= N - 7 && y < 7) || (x < 7 && y >= N - 7);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (finder(x, y)) continue;
      seed = (seed * 1103515245 + 12345) % 2147483648;
      if (seed % 100 < 46) cells.push([x, y]);
    }
  }
  return cells;
}
const CELLS = qrModules();

function Finder({ x, y }) {
  return (
    <g>
      <rect x={x} y={y} width="7" height="7" className="fill-ink-950" />
      <rect x={x + 1} y={y + 1} width="5" height="5" className="fill-white" />
      <rect x={x + 2} y={y + 2} width="3" height="3" className="fill-ink-950" />
    </g>
  );
}

function DeskQr({ scanning }) {
  return (
    <div className="relative size-[5.5rem] shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white p-1.5">
      <svg viewBox={`0 0 ${N} ${N}`} className="size-full" shapeRendering="crispEdges" aria-hidden="true">
        {CELLS.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" className="fill-ink-950" />
        ))}
        <Finder x={0} y={0} />
        <Finder x={N - 7} y={0} />
        <Finder x={0} y={N - 7} />
      </svg>
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-1 top-1 h-0.5 rounded-full bg-sky-500"
        animate={{ y: [0, 76, 0], opacity: scanning ? 1 : 0.55 }}
        transition={{
          y: {
            duration: scanning ? 0.9 : 2.8,
            ease: "easeInOut",
            repeat: Infinity,
          },
          opacity: { duration: 0.2 },
        }}
      />
    </div>
  );
}

/** The patient's ABHA profile as received at the desk: masked number, address and verification badge. */
function AbhaCard({ patient, verified }) {
  return (
    <div className="overflow-hidden rounded-md border border-teal-200">
      <div className="flex items-center justify-between gap-2 bg-teal-700 px-2.5 py-1.5 text-white">
        <span className="text-[10px] font-semibold tracking-wide uppercase">ABHA profile</span>
        {verified ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
            <BadgeCheck className="size-3" aria-hidden="true" /> Verified
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-teal-50">
            <Loader2 className="size-3 animate-spin" aria-hidden="true" /> Verifying
          </span>
        )}
      </div>
      <div className="px-2.5 py-2">
        <p className="flex flex-wrap items-baseline justify-between gap-x-2 text-[13px] font-semibold text-ink-950">
          {patient.name}
          <span className="text-[11px] font-medium text-slate-500">{patient.meta}</span>
        </p>
        <dl className="mt-1.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-0.5 text-[11px]">
          <dt className="text-slate-500">ABHA no.</dt>
          <dd className="font-mono font-semibold tracking-wide text-ink-950 tabular-nums">{patient.abha}</dd>
          <dt className="text-slate-500">ABHA address</dt>
          <dd className="truncate font-medium text-teal-700">{patient.address}</dd>
        </dl>
      </div>
    </div>
  );
}

function M1() {
  const [n, setN] = useState(0); // patients scanned so far (index into the queue)
  const [scanning, setScanning] = useState(false);
  const { schedule } = useTimers();
  const patient = PATIENTS[n % PATIENTS.length];
  const token = String(FIRST_TOKEN + n).padStart(3, "0");

  const nextScan = () => {
    if (scanning) return;
    setScanning(true);
    schedule(() => {
      setN((v) => v + 1);
      setScanning(false);
    }, 900);
  };

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={n}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <AbhaCard patient={patient} verified={!scanning} />
        </motion.div>
      </AnimatePresence>

      <div className="mt-2.5 flex items-center gap-3">
        <DeskQr scanning={scanning} />
        <div className="min-w-0 flex-1" aria-live="polite">
          <p className="flex items-center gap-1 text-[10px] font-semibold tracking-wide text-sky-700 uppercase">
            <Ticket className="size-3.5" aria-hidden="true" /> OPD token issued
          </p>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={token}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[1.7rem] leading-tight font-semibold text-ink-950 tabular-nums"
            >
              {scanning ? "···" : `#${token}`}
            </motion.p>
          </AnimatePresence>
          <p className="flex items-center gap-1 truncate text-[11px] text-slate-500">
            <Stethoscope className="size-3.5 shrink-0" aria-hidden="true" /> {patient.doctor}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={nextScan}
        disabled={scanning}
        className="mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-ink-950 px-3 text-[12px] font-semibold text-white transition-colors hover:bg-ink-800 disabled:opacity-60"
      >
        {scanning ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <QrCode className="size-4" aria-hidden="true" />}
        {scanning ? "Receiving ABHA profile" : "Simulate next patient scan"}
      </button>
    </>
  );
}

const CONTEXTS = [
  {
    id: "opd",
    icon: Stethoscope,
    label: "OPD visit · 08 Dec",
    sub: "Prescription",
  },
  {
    id: "lab",
    icon: FlaskConical,
    label: "Lab report · CBC",
    sub: "Diagnostic report",
  },
  {
    id: "xr",
    icon: FileText,
    label: "X-ray chest PA",
    sub: "Diagnostic report",
  },
];

function Meter({ value, className }) {
  return (
    <span aria-hidden="true" className={cn("block h-1 overflow-hidden rounded-full bg-slate-200", className)}>
      <motion.span
        className="block h-full origin-left rounded-full bg-teal-600"
        initial={false}
        animate={{ scaleX: value }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </span>
  );
}

function M2() {
  const [linked, setLinked] = useState({ opd: true });
  const count = Object.values(linked).filter(Boolean).length;
  return (
    <>
      <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
        <span>Care contexts · Kavita Rao</span>
        <span className="tabular-nums">
          {count} / {CONTEXTS.length} linked
        </span>
      </div>
      <Meter value={count / CONTEXTS.length} className="mt-1.5" />
      <ul className="mt-2.5 space-y-1.5">
        {CONTEXTS.map((c) => {
          const Icon = c.icon;
          const on = Boolean(linked[c.id]);
          return (
            <li key={c.id} className="flex items-center justify-between gap-3 rounded-md border border-slate-200 px-2.5 py-1.5">
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-teal-50 text-teal-700">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[12px] font-semibold text-ink-950">{c.label}</span>
                  <span className="block truncate text-[11px] text-slate-500">{c.sub}</span>
                </span>
              </span>
              <button
                type="button"
                aria-pressed={on}
                aria-label={`${on ? "Unlink" : "Link"} ${c.label}`}
                onClick={() => setLinked((l) => ({ ...l, [c.id]: !l[c.id] }))}
                className={cn(
                  "inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-md px-2.5 text-[11px] font-semibold transition-colors",
                  on ? "bg-emerald-50 text-emerald-800" : "border border-slate-300 text-ink-950 hover:border-teal-600",
                )}
              >
                {on ? <CircleCheck className="size-3.5" aria-hidden="true" /> : <Link2 className="size-3.5" aria-hidden="true" />}
                {on ? "Linked" : "Link"}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-[11px] text-slate-500">Linked records appear in the patient&apos;s ABHA app.</p>
    </>
  );
}

const CONSENT_STEPS = ["Consent requested", "Patient approved in ABHA app", "Records received & decrypted"];

function M3() {
  const [step, setStep] = useState(0);
  const { schedule } = useTimers();

  const run = () => {
    if (step >= 2) return setStep(0);
    setStep(1);
    schedule(() => setStep(2), 900);
  };

  return (
    <>
      <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 rounded-md border border-sky-200 bg-sky-50/60 px-2.5 py-2 text-[11px]">
        <div>
          <dt className="text-slate-500">Purpose</dt>
          <dd className="font-semibold text-ink-950">Care management</dd>
        </div>
        <div>
          <dt className="text-slate-500">Period</dt>
          <dd className="font-semibold text-ink-950">Last 12 months</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-slate-500">Record types</dt>
          <dd className="font-semibold text-ink-950">Prescriptions · Diagnostic reports</dd>
        </div>
      </dl>
      <ol className="mt-3 space-y-1.5" aria-live="polite">
        {CONSENT_STEPS.map((s, i) => (
          <li key={s} className="flex items-center gap-2 text-[12px]">
            {i <= step ? (
              <CircleCheck className="size-4 shrink-0 text-emerald-700" aria-hidden="true" />
            ) : (
              <Clock className="size-4 shrink-0 text-amber-600" aria-hidden="true" />
            )}
            <span className={i <= step ? "font-medium text-ink-950" : "text-slate-500"}>{s}</span>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={run}
        className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-ink-950 px-3 text-[12px] font-semibold text-white hover:bg-ink-800"
      >
        {step >= 2 ? <RotateCw className="size-4" aria-hidden="true" /> : <ShieldCheck className="size-4" aria-hidden="true" />}
        {step >= 2 ? "Reset request" : "Simulate patient consent"}
      </button>
    </>
  );
}

const PANELS = { m1: M1, m2: M2, m3: M3 };

/** /solutions/abdm-integration hero: M1 · M2 · M3 switcher with an ABHA profile, Scan and Share token, linking and consent. */
export default function AbdmMilestoneCard() {
  const [tab, setTab] = useState("m1");
  const Panel = PANELS[tab];
  const index = TABS.findIndex((t) => t.id === tab);

  return (
    <VisualFrame
      label="ABDM at the registration desk"
      footer={
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-medium text-ink-950">Facility on HFR · doctors on HPR</span>
          <span>Patient data moves only with the patient&apos;s consent.</span>
        </span>
      }
    >
      <div role="tablist" aria-label="ABDM milestones" className="grid grid-cols-3 rounded-md border border-white/15 bg-white/5 p-0.5">
        {TABS.map((t) => {
          const on = tab === t.id;
          return (
            <button
              key={t.id}
              id={`abdm-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="abdm-panel"
              onClick={() => setTab(t.id)}
              className={cn(
                "relative min-h-[44px] rounded-[5px] px-1 text-[12px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-teal-400 sm:text-[13px]",
                on ? "text-teal-800" : "text-ink-200 hover:text-white",
              )}
            >
              {on ? (
                <motion.span
                  layoutId="abdm-tab-pill"
                  className="absolute inset-0 rounded-[5px] bg-white"
                  transition={{ type: "spring", stiffness: 520, damping: 42 }}
                />
              ) : null}
              <span className="relative">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Milestone progress: M1 → M3 build on each other, drawn as a teal → sky line under the tabs. */}
      <div aria-hidden="true" className="mt-2 grid grid-cols-3 gap-1">
        {TABS.map((t, i) => (
          <span key={t.id} className="h-0.5 overflow-hidden rounded-full bg-ink-800">
            <motion.span
              className={cn("block h-full origin-left rounded-full", i === 2 ? "bg-sky-500" : "bg-teal-500")}
              initial={false}
              animate={{ scaleX: i <= index ? 1 : 0 }}
              transition={{
                duration: 0.35,
                delay: i <= index ? i * 0.08 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </span>
        ))}
      </div>
      <p className="mt-2.5 text-[12px] leading-snug font-semibold text-white">{TABS[index].title}</p>

      <DetailCard className="mt-2 min-h-[17rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            id="abdm-panel"
            role="tabpanel"
            aria-labelledby={`abdm-tab-${tab}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Panel />
          </motion.div>
        </AnimatePresence>
      </DetailCard>
    </VisualFrame>
  );
}
