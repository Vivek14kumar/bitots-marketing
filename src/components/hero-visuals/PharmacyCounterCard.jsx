"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BedDouble, Minus, Plus, Store, TriangleAlert } from "lucide-react";
import { DetailCard, VisualFrame } from "./parts";
import { cn } from "@/lib/ui";

const GST_RATE = 0.05; // 5% slab: CGST 2.5% + SGST 2.5% for an intra-state sale
const ITEM = { name: "Amoxicillin + Clavulanate 625 Tab", pack: "Strip of 10", mrp: 201.6 };
const BATCHES = [
  { id: "AMC2409", exp: "12/2026", stock: 38, nearExpiry: "21 days to expiry" },
  { id: "AMC2502", exp: "05/2027", stock: 120 },
];
const MODES = [
  { id: "counter", label: "Counter sale", icon: Store },
  { id: "ward", label: "Ward indent", icon: BedDouble },
];

const rupees = (n) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** /products/pharmacy hero: batch pick with a near-expiry flag, quantity, and a live 5% GST (CGST/SGST) split. */
export default function PharmacyCounterCard() {
  const [batch, setBatch] = useState(BATCHES[0].id);
  const [qty, setQty] = useState(2);
  const [mode, setMode] = useState("counter");

  const total = ITEM.mrp * qty; // MRP is GST-inclusive
  const taxable = total / (1 + GST_RATE);
  const half = (total - taxable) / 2;

  return (
    <VisualFrame
      label="Pharmacy counter"
      footer={
        <span>
          {mode === "counter"
            ? "Stock is reduced from the batch you sell, so the ledger and the bill always agree."
            : "Ward issues post straight to the patient's running IPD bill — nothing leaves unbilled."}
        </span>
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label="Sale type" className="flex rounded-md border border-white/15 bg-white/5 p-0.5">
          {MODES.map((m) => {
            const Icon = m.icon;
            const on = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={on}
                onClick={() => setMode(m.id)}
                className={cn(
                  "relative inline-flex min-h-10 items-center gap-1.5 rounded-[5px] px-2.5 text-[12px] font-semibold transition-colors focus-visible:outline-brand-400",
                  on ? "text-ink-950" : "text-ink-200 hover:text-white",
                )}
              >
                {on ? <motion.span layoutId="pharmacy-mode" className="absolute inset-0 rounded-[5px] bg-white" transition={{ duration: 0.2 }} /> : null}
                <Icon className="relative size-3.5" aria-hidden="true" />
                <span className="relative">{m.label}</span>
              </button>
            );
          })}
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded bg-amber-400/15 px-2 py-1 text-[11px] font-semibold text-amber-300">
          <TriangleAlert className="size-3.5" aria-hidden="true" />
          <span className="tabular-nums">3</span> near expiry
        </span>
      </div>

      <DetailCard className="mt-3">
        <p className="text-[13px] font-semibold text-ink-950">{ITEM.name}</p>
        <p className="text-[11px] text-slate-500">
          {ITEM.pack} · MRP <span className="tabular-nums">{rupees(ITEM.mrp)}</span> incl. GST
        </p>

        <fieldset className="mt-3">
          <legend className="text-[11px] font-semibold text-slate-500">Batch</legend>
          <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)] gap-1.5">
            {BATCHES.map((b) => {
              const on = batch === b.id;
              return (
                <label
                  key={b.id}
                  className={cn(
                    "flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-md border px-2.5 text-[12px] transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-brand-600/30",
                    on ? "border-ink-950" : "border-slate-200 hover:border-slate-400",
                  )}
                >
                  <input type="radio" name="pharmacy-batch" value={b.id} checked={on} onChange={() => setBatch(b.id)} className="sr-only" />
                  <span className="flex min-w-0 items-center gap-2">
                    <span className={cn("flex size-4 shrink-0 items-center justify-center rounded-full border", on ? "border-ink-950" : "border-slate-300")} aria-hidden="true">
                      {on ? <span className="size-2 rounded-full bg-ink-950" /> : null}
                    </span>
                    <span className="font-mono font-semibold text-ink-950">{b.id}</span>
                    <span className="truncate tabular-nums text-slate-500">
                      Exp {b.exp}
                      <span className="max-[400px]:hidden"> · {b.stock} strips</span>
                    </span>
                  </span>
                  {b.nearExpiry ? (
                    <span className="shrink-0 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">{b.nearExpiry}</span>
                  ) : null}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-[11px] font-semibold text-slate-500">Quantity (strips)</span>
          <div className="flex items-center rounded-md border border-slate-200">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="One strip less"
              className="flex size-11 items-center justify-center text-slate-600 hover:text-ink-950 disabled:opacity-40"
              disabled={qty <= 1}
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <output aria-live="polite" className="w-8 text-center text-[14px] font-semibold tabular-nums text-ink-950">
              {qty}
            </output>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(10, q + 1))}
              aria-label="One strip more"
              className="flex size-11 items-center justify-center text-slate-600 hover:text-ink-950 disabled:opacity-40"
              disabled={qty >= 10}
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <dl className="mt-3 space-y-1 border-t border-slate-200 pt-2.5 text-[12px] tabular-nums">
          <div className="flex justify-between">
            <dt className="text-slate-500">Taxable value</dt>
            <dd className="text-slate-700">{rupees(taxable)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">CGST 2.5%</dt>
            <dd className="text-slate-700">{rupees(half)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">SGST 2.5%</dt>
            <dd className="text-slate-700">{rupees(half)}</dd>
          </div>
          <div className="flex justify-between pt-1 text-[13px]">
            <dt className="font-semibold text-ink-950">{mode === "counter" ? "Amount payable" : "Posted to IPD bill · B-05"}</dt>
            <dd className="font-semibold text-ink-950">{rupees(total)}</dd>
          </div>
        </dl>
      </DetailCard>
    </VisualFrame>
  );
}
