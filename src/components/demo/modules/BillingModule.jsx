"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, History, IndianRupee, Printer, Receipt, RotateCcw, Undo2, Wallet } from "lucide-react";
import { ActionButton, Panel, Pill } from "../DemoUI";
import { useAutoplay, useTimers } from "../useTimers";
import { cn, formatINR } from "@/lib/ui";

const ITEMS = [
  { desc: "OPD Consultation — Dr. A. Sharma", dept: "OPD", amount: 500 },
  { desc: "CBC (Complete Blood Count)", dept: "Lab", amount: 350 },
  { desc: "Lipid Profile", dept: "Lab", amount: 600 },
  { desc: "Amoxicillin 500mg × 10 (B: AMX2408)", dept: "Pharmacy", amount: 180 },
  { desc: "Paracetamol 650mg × 15 (B: PCM1192)", dept: "Pharmacy", amount: 45 },
];
const SUBTOTAL = ITEMS.reduce((s, i) => s + i.amount, 0); // 1675
const DISCOUNT = 75;
const NET = SUBTOTAL - DISCOUNT; // 1600

const INITIAL_LEDGER = [
  { time: "09:42", type: "Advance", mode: "UPI ••4471", amount: 1000, by: "Reception-01" },
  { time: "11:15", type: "Part payment", mode: "Cash", amount: 400, by: "Reception-01" },
  { time: "12:05", type: "Refund · X-Ray cancelled", mode: "Cash", amount: -100, by: "Cashier-02 · Admin approved" },
];
const SETTLEMENT = { time: "12:31", type: "Final settlement", mode: "UPI ••9031", amount: 300, by: "Cashier-02" };

/** Neutral mark for the fictional "Demo Hospital" on the sample invoice. */
function HospitalMark() {
  return (
    <svg viewBox="0 0 28 28" className="h-7 w-7" aria-hidden="true">
      <rect width="28" height="28" rx="6" fill="#2A2957" />
      <path d="M11.5 7h5v4.5H21v5h-4.5V21h-5v-4.5H7v-5h4.5z" fill="#fff" />
    </svg>
  );
}

const deptTone = { OPD: "blue", Lab: "violet", Pharmacy: "green" };

function ThermalReceipt({ ledger, paid, balance }) {
  return (
    <div className="mx-auto w-full max-w-[272px] bg-white px-4 py-5 font-mono text-[10.5px] leading-relaxed text-slate-800 shadow-[0_10px_30px_-12px_rgb(15_23_42/0.35)] [mask-image:linear-gradient(#000_96%,transparent)]">
      <div className="text-center">
        <p className="text-[12px] font-bold">DEMO HOSPITAL</p>
        <p>Sector 21, New Delhi</p>
        <p>GSTIN: 07ABCDE1234F1Z5</p>
        <p className="mt-1 font-bold">*** OPD RECEIPT ***</p>
      </div>
      <p className="my-2 border-t border-dashed border-slate-400" />
      <p>Bill: BIT/24/08812 &nbsp; UHID: BIT-10482</p>
      <p>Patient: Ramesh Kumar (M/58)</p>
      <p className="my-2 border-t border-dashed border-slate-400" />
      {ITEMS.map((i) => (
        <div key={i.desc} className="flex justify-between gap-2">
          <span className="truncate">{i.desc.split(" — ")[0].split(" (")[0]}</span>
          <span className="shrink-0">{i.amount.toFixed(2)}</span>
        </div>
      ))}
      <p className="my-2 border-t border-dashed border-slate-400" />
      <div className="flex justify-between">
        <span>Sub Total</span>
        <span>{SUBTOTAL.toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span>Discount</span>
        <span>-{DISCOUNT.toFixed(2)}</span>
      </div>
      <div className="flex justify-between font-bold">
        <span>NET AMOUNT</span>
        <span>{NET.toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span>Paid ({ledger.length} txns)</span>
        <span>{paid.toFixed(2)}</span>
      </div>
      <div className="flex justify-between font-bold">
        <span>BALANCE</span>
        <span>{balance.toFixed(2)}</span>
      </div>
      <p className="my-2 border-t border-dashed border-slate-400" />
      <p className="text-center">{balance === 0 ? "** PAID IN FULL **" : "** BALANCE DUE **"}</p>
      <p className="text-center">Get well soon · Thank you</p>
    </div>
  );
}

function A5Invoice({ ledger, paid, balance }) {
  return (
    <div className="relative mx-auto w-full max-w-[420px] overflow-hidden rounded-sm bg-white p-4 text-[10px] text-slate-700 shadow-[0_10px_30px_-12px_rgb(15_23_42/0.35)] sm:p-5 sm:text-[11px]">
      <div className="flex items-start justify-between gap-3 border-b-2 border-ink-700 pb-3">
        <div className="flex items-center gap-2">
          <HospitalMark />
          <div>
            <p className="font-display text-[13px] font-bold text-slate-900">Demo Hospital</p>
            <p className="text-[9px] text-slate-500">Sector 21, New Delhi · GSTIN 07ABCDE1234F1Z5</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-display text-[12px] font-bold text-ink-800">TAX INVOICE</p>
          <p className="text-[9px] text-slate-500">A5 · BIT/24/08812</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 py-3 text-[9.5px] sm:text-[10.5px]">
        <p>
          <span className="text-slate-400">Patient:</span> Ramesh Kumar
        </p>
        <p>
          <span className="text-slate-400">UHID:</span> BIT-10482
        </p>
        <p>
          <span className="text-slate-400">Age/Sex:</span> 58 / M
        </p>
        <p>
          <span className="text-slate-400">Consultant:</span> Dr. A. Sharma
        </p>
      </div>
      <table className="w-full table-fixed border-collapse">
        <thead>
          <tr className="bg-slate-50 text-left text-[9px] uppercase tracking-wide text-slate-500">
            <th className="w-6 px-1.5 py-1.5 font-semibold">#</th>
            <th className="px-1.5 py-1.5 font-semibold">Description</th>
            <th className="hidden w-16 px-1.5 py-1.5 font-semibold sm:table-cell">Dept</th>
            <th className="w-16 px-1.5 py-1.5 text-right font-semibold">Amount</th>
          </tr>
        </thead>
        <tbody>
          {ITEMS.map((i, idx) => (
            <tr key={i.desc} className="border-b border-slate-100">
              <td className="px-1.5 py-1.5">{idx + 1}</td>
              <td className="truncate px-1.5 py-1.5">{i.desc}</td>
              <td className="hidden px-1.5 py-1.5 sm:table-cell">{i.dept}</td>
              <td className="px-1.5 py-1.5 text-right tabular-nums">{formatINR(i.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 flex justify-end">
        <dl className="w-44 space-y-0.5">
          <div className="flex justify-between">
            <dt>Sub total</dt>
            <dd className="tabular-nums">{formatINR(SUBTOTAL)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Discount</dt>
            <dd className="tabular-nums">−{formatINR(DISCOUNT)}</dd>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-0.5 font-bold text-slate-900">
            <dt>Net payable</dt>
            <dd className="tabular-nums">{formatINR(NET)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Received ({ledger.length})</dt>
            <dd className="tabular-nums">{formatINR(paid)}</dd>
          </div>
          <div className="flex justify-between font-bold text-slate-900">
            <dt>Balance</dt>
            <dd className="tabular-nums">{formatINR(balance)}</dd>
          </div>
        </dl>
      </div>
      <div className="mt-5 flex items-end justify-between text-[9px] text-slate-400">
        <p>Computer-generated invoice · Bitots HIMS</p>
        <p className="border-t border-slate-300 pt-1">Authorised Signatory</p>
      </div>
      <AnimatePresence>
        {balance === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 1.6, rotate: -18 }}
            animate={{ opacity: 1, scale: 1, rotate: -14 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="pointer-events-none absolute bottom-20 left-6 rounded-md border-[3px] border-emerald-600 px-3 py-1 font-display text-lg font-extrabold tracking-widest text-emerald-600/90"
          >
            PAID
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const FORMATS = [
  { id: "thermal", label: "80mm Thermal", short: "80mm" },
  { id: "a5", label: "A5 Invoice", short: "A5" },
];

export default function BillingModule({ autoplay }) {
  const { schedule, clearAll } = useTimers();
  const [ledger, setLedger] = useState(INITIAL_LEDGER);
  const [format, setFormat] = useState("thermal");
  const [collecting, setCollecting] = useState(false);
  const [printed, setPrinted] = useState(false);

  const paid = ledger.reduce((s, l) => s + l.amount, 0);
  const balance = NET - paid;

  const collect = () => {
    if (balance === 0 || collecting) return;
    setCollecting(true);
    schedule(() => {
      setLedger((l) => [...l, SETTLEMENT]);
      setCollecting(false);
    }, 900);
  };

  const print = () => {
    setPrinted(true);
    schedule(() => setPrinted(false), 1800);
  };

  const reset = () => {
    clearAll();
    setLedger(INITIAL_LEDGER);
    setCollecting(false);
    setPrinted(false);
    setFormat("thermal");
  };

  useAutoplay(autoplay, () => {
    collect();
    schedule(() => setFormat("a5"), 2200);
  });

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="grid min-w-0 gap-3">
        <Panel
          title="Central Bill · Ramesh Kumar (UHID BIT-10482)"
          icon={Receipt}
          action={balance === 0 ? <Pill tone="green">Paid</Pill> : <Pill tone="amber">Due {formatINR(balance)}</Pill>}
        >
          <ul className="divide-y divide-slate-100">
            {ITEMS.map((i) => (
              <li key={i.desc} className="flex items-center gap-2 py-2">
                <Pill tone={deptTone[i.dept]} className="w-[68px] justify-center">
                  {i.dept}
                </Pill>
                <span className="min-w-0 flex-1 truncate text-[12px] text-slate-700">{i.desc}</span>
                <span className="shrink-0 text-[12px] font-semibold tabular-nums text-slate-900">
                  {formatINR(i.amount)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-2 space-y-1 border-t border-slate-200 pt-2 text-[12px]">
            <div className="flex justify-between text-slate-500">
              <span>Discount (Admin approved)</span>
              <span className="tabular-nums">−{formatINR(DISCOUNT)}</span>
            </div>
            <div className="flex justify-between font-bold text-slate-900">
              <span>Net payable</span>
              <span className="tabular-nums">{formatINR(NET)}</span>
            </div>
          </div>
        </Panel>

        <Panel title="Payment & Refund Ledger" icon={History} action={<Pill tone="blue">Audit trail</Pill>}>
          <ul className="space-y-1.5">
            <AnimatePresence initial={false}>
              {ledger.map((l) => (
                <motion.li
                  key={l.time + l.type}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5 rounded-lg bg-slate-50 px-2.5 py-2"
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-md",
                      l.amount < 0 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600",
                    )}
                  >
                    {l.amount < 0 ? (
                      <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-semibold text-slate-800">
                      {l.type} · {l.mode}
                    </p>
                    <p className="truncate text-[10px] text-slate-500">
                      {l.time} · {l.by}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 text-[12px] font-bold tabular-nums",
                      l.amount < 0 ? "text-rose-600" : "text-emerald-700",
                    )}
                  >
                    {l.amount < 0 ? "" : "+"}
                    {formatINR(l.amount)}
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <ActionButton
              onClick={collect}
              loading={collecting}
              done={balance === 0}
              tone="green"
              icon={balance === 0 ? Check : Wallet}
              className="flex-1"
            >
              {balance === 0 ? "Settled — no leakage" : `Collect ${formatINR(balance)} via UPI`}
            </ActionButton>
            {balance === 0 ? (
              <ActionButton tone="ghost" onClick={reset} icon={RotateCcw}>
                Reset
              </ActionButton>
            ) : null}
          </div>
        </Panel>
      </div>

      <Panel
        title="Print Preview"
        icon={Printer}
        className="flex flex-col"
        bodyClassName="flex flex-1 flex-col"
        action={
          <div role="tablist" aria-label="Receipt format" className="flex rounded-lg bg-slate-200/70 p-0.5">
            {FORMATS.map((f) => (
              <button
                key={f.id}
                role="tab"
                type="button"
                aria-selected={format === f.id}
                onClick={() => setFormat(f.id)}
                className={cn(
                  "relative min-h-[36px] rounded-md px-2.5 text-[11px] font-semibold transition-colors sm:px-3",
                  format === f.id ? "text-slate-900" : "text-slate-500 hover:text-slate-700",
                )}
              >
                {format === f.id ? (
                  <motion.span
                    layoutId="receipt-format-pill"
                    className="absolute inset-0 rounded-md bg-white shadow-sm"
                    transition={{ type: "spring", stiffness: 500, damping: 36 }}
                  />
                ) : null}
                <span className="relative whitespace-nowrap">
                  <span className="sm:hidden">{f.short}</span>
                  <span className="hidden sm:inline">{f.label}</span>
                </span>
              </button>
            ))}
          </div>
        }
      >
        <div className="relative flex min-h-[380px] flex-1 items-start justify-center rounded-md bg-surface p-3 sm:p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={format}
              className="w-full"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.28 }}
            >
              {format === "thermal" ? (
                <ThermalReceipt ledger={ledger} paid={paid} balance={balance} />
              ) : (
                <A5Invoice ledger={ledger} paid={paid} balance={balance} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <ActionButton tone="ghost" onClick={print} icon={printed ? Check : Printer} className="mt-3 w-full">
          {printed
            ? `Sent to ${format === "thermal" ? "80mm thermal" : "A5 laser"} printer`
            : `Print ${format === "thermal" ? "Thermal Receipt" : "A5 Invoice"}`}
        </ActionButton>
      </Panel>
    </div>
  );
}
