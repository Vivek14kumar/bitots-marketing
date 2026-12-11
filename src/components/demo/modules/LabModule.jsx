"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCheck, CheckCircle2, ChevronRight, Download, FileText, FlaskConical, Loader2, Microscope, TestTube } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { ActionButton, Panel, Pill, Stat } from "../DemoUI";
import { useAutoplay, useTimers } from "../useTimers";
import { cn } from "@/lib/ui";

const STAGES = ["Collected", "Processing", "Verified"];

const INITIAL = [
  {
    id: "LAB-24-1182",
    patient: "Ramesh Kumar",
    tests: "CBC, Lipid Profile",
    stage: 2,
    phone: "+91 98XXX XX210",
    results: [
      { name: "Haemoglobin", value: "13.8 g/dL", ref: "13.0–17.0", flag: "" },
      { name: "Total WBC", value: "7,800 /µL", ref: "4,000–11,000", flag: "" },
      { name: "Platelets", value: "2.4 lakh/µL", ref: "1.5–4.5", flag: "" },
      { name: "Total Cholesterol", value: "212 mg/dL", ref: "< 200", flag: "H" },
      { name: "LDL Cholesterol", value: "138 mg/dL", ref: "< 130", flag: "H" },
    ],
  },
  {
    id: "LAB-24-1183",
    patient: "Sunita Devi",
    tests: "Thyroid Profile (T3, T4, TSH)",
    stage: 1,
    phone: "+91 97XXX XX588",
    results: [
      { name: "T3", value: "1.12 ng/mL", ref: "0.8–2.0", flag: "" },
      { name: "T4", value: "8.4 µg/dL", ref: "5.1–14.1", flag: "" },
      { name: "TSH", value: "6.8 µIU/mL", ref: "0.27–4.2", flag: "H" },
    ],
  },
  {
    id: "LAB-24-1184",
    patient: "Arjun Mehta",
    tests: "Dengue NS1, Platelet Count",
    stage: 0,
    phone: "+91 99XXX XX034",
    results: [
      { name: "Dengue NS1 Antigen", value: "Positive", ref: "Negative", flag: "A" },
      { name: "Platelets", value: "1.1 lakh/µL", ref: "1.5–4.5", flag: "L" },
    ],
  },
];

const SEND_STEPS = {
  whatsapp: ["Generating PDF with pathologist e-signature", "Creating secure report link", "Delivered on WhatsApp"],
  pdf: ["Generating PDF with pathologist e-signature", "Applying hospital letterhead", "PDF ready to download"],
};

function Barcode({ id }) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`Barcode ${id}`}>
      <span
        aria-hidden="true"
        className="h-4 w-12 bg-[repeating-linear-gradient(90deg,#0f172a_0_1px,transparent_1px_3px,#0f172a_3px_5px,transparent_5px_6px)]"
      />
      <span className="font-mono text-[10px] text-slate-500">{id}</span>
    </span>
  );
}

function StageTracker({ stage }) {
  return (
    <div className="relative mt-2" aria-label={`Status: ${STAGES[stage]}`}>
      <div className="absolute top-[9px] right-[16%] left-[16%] h-0.5 rounded-full bg-slate-200" aria-hidden="true">
        <motion.div
          className="h-full origin-left rounded-full bg-emerald-500"
          initial={false}
          animate={{ scaleX: stage / (STAGES.length - 1) }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <ol className="relative grid grid-cols-3">
        {STAGES.map((s, i) => (
          <li key={s} className="flex flex-col items-center gap-1">
            <motion.span
              initial={false}
              animate={{ scale: i === stage ? 1.15 : 1 }}
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full border-2 bg-white",
                i <= stage ? "border-emerald-500 text-emerald-600" : "border-slate-300 text-slate-300",
              )}
            >
              {i <= stage ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> : null}
            </motion.span>
            <span className={cn("text-[10px] font-semibold", i <= stage ? "text-slate-800" : "text-slate-400")}>
              {s}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function LabModule({ autoplay }) {
  const { schedule, clearAll } = useTimers();
  const [samples, setSamples] = useState(INITIAL);
  const [selected, setSelected] = useState("LAB-24-1182");
  const [advancing, setAdvancing] = useState(null);
  const [send, setSend] = useState({ channel: null, step: -1 }); // channel: whatsapp | pdf
  const [sentCount, setSentCount] = useState(118);

  const sample = samples.find((s) => s.id === selected);
  const sending = send.channel && send.step < 3;
  const delivered = send.channel && send.step >= 3;

  const advance = (id) => {
    if (advancing) return;
    setAdvancing(id);
    schedule(() => {
      setSamples((list) => list.map((s) => (s.id === id ? { ...s, stage: Math.min(2, s.stage + 1) } : s)));
      setAdvancing(null);
    }, 800);
  };

  const sendReport = (channel) => {
    if (sending || !sample || sample.stage < 2) return;
    clearAll();
    setSend({ channel, step: 0 });
    [1, 2, 3].forEach((n) => schedule(() => setSend({ channel, step: n }), 700 * n));
    if (channel === "whatsapp") schedule(() => setSentCount((c) => c + 1), 2100);
  };

  const select = (id) => {
    clearAll();
    setAdvancing(null);
    setSelected(id);
    setSend({ channel: null, step: -1 });
  };

  useAutoplay(autoplay, () => {
    sendReport("whatsapp");
    schedule(() => advance("LAB-24-1184"), 3000);
  });

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <div className="grid min-w-0 content-start gap-3">
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Samples today" value="142" />
          <Stat label="Avg TAT" value="3h 20m" />
          <Stat label="WhatsApp sent" value={sentCount} />
        </div>
        <Panel title="Sample Tracking" icon={TestTube}>
          <ul className="space-y-2">
            {samples.map((s) => (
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
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-semibold text-slate-900">{s.patient}</span>
                      <span className="block truncate text-[11px] text-slate-500">{s.tests}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <Barcode id={s.id} />
                    {s.stage < 2 ? (
                      <button
                        type="button"
                        onClick={() => advance(s.id)}
                        disabled={Boolean(advancing)}
                        className="inline-flex min-h-[32px] items-center gap-1 rounded-md bg-white px-2 text-[11px] font-semibold text-ink-800 shadow-sm ring-1 ring-slate-200 hover:bg-ink-50 disabled:opacity-60"
                      >
                        {advancing === s.id ? <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" /> : null}
                        Mark {STAGES[s.stage + 1]}
                      </button>
                    ) : (
                      <Pill tone="green">Ready</Pill>
                    )}
                  </div>
                  <StageTracker stage={s.stage} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title={`Report · ${sample.patient}`} icon={Microscope} action={<Barcode id={sample.id} />}>
        {sample.stage < 2 ? (
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-center">
            <FlaskConical className="h-8 w-8 text-slate-300" aria-hidden="true" />
            <p className="mt-2 text-[13px] font-semibold text-slate-700">Report not verified yet</p>
            <p className="mt-1 text-[11px] text-slate-500">
              Current status: {STAGES[sample.stage]}. Advance the sample to “Verified” to release the report.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-hidden rounded-lg border border-slate-100">
              <table className="w-full table-fixed text-[11px]">
                <thead className="bg-slate-50 text-left text-[10px] uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-2 py-1.5 font-semibold">Test</th>
                    <th className="w-[30%] px-2 py-1.5 font-semibold">Result</th>
                    <th className="w-[26%] px-2 py-1.5 font-semibold">Ref.</th>
                  </tr>
                </thead>
                <tbody>
                  {sample.results.map((r) => (
                    <tr key={r.name} className="border-t border-slate-100">
                      <td className="truncate px-2 py-1.5 text-slate-700">{r.name}</td>
                      <td
                        className={cn(
                          "px-2 py-1.5 font-semibold",
                          r.flag ? "text-rose-600" : "text-slate-900",
                        )}
                      >
                        {r.value}
                        {r.flag ? <span className="ml-1 text-[9px]">({r.flag})</span> : null}
                      </td>
                      <td className="truncate px-2 py-1.5 text-slate-500">{r.ref}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-1.5 text-[10px] text-slate-400">Verified by Dr. N. Gupta, MD (Pathology) · e-signed</p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <ActionButton
                tone="green"
                icon={FaWhatsapp}
                onClick={() => sendReport("whatsapp")}
                loading={sending && send.channel === "whatsapp"}
                disabled={sending}
              >
                WhatsApp
              </ActionButton>
              <ActionButton
                tone="ghost"
                icon={FileText}
                onClick={() => sendReport("pdf")}
                loading={sending && send.channel === "pdf"}
                disabled={sending}
              >
                PDF
              </ActionButton>
            </div>

            <AnimatePresence mode="wait">
              {send.channel ? (
                <motion.div
                  key={send.channel}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3"
                >
                  <ol className="space-y-1.5" aria-live="polite">
                    {SEND_STEPS[send.channel].map((label, i) => (
                      <li key={label} className="flex items-center gap-2 text-[11px]">
                        {send.step > i ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        ) : send.step === i ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-ink-700" aria-hidden="true" />
                        ) : (
                          <span className="h-3.5 w-3.5 rounded-full border border-slate-300" aria-hidden="true" />
                        )}
                        <span className={send.step >= i ? "text-slate-700" : "text-slate-400"}>{label}</span>
                      </li>
                    ))}
                  </ol>

                  <AnimatePresence>
                    {delivered ? (
                      send.channel === "whatsapp" ? (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          className="mt-3 rounded-lg bg-[#e7f6ee] p-3"
                        >
                          <p className="text-[10px] font-semibold text-emerald-800">
                            WhatsApp · to {sample.phone}
                          </p>
                          <div className="mt-1.5 ml-auto max-w-[260px] rounded-lg rounded-tr-none bg-white p-2 shadow-sm">
                            <div className="flex items-center gap-2 rounded-md bg-slate-50 p-2">
                              <FileText className="h-6 w-6 shrink-0 text-rose-500" aria-hidden="true" />
                              <div className="min-w-0">
                                <p className="truncate text-[11px] font-semibold text-slate-800">{sample.id}.pdf</p>
                                <p className="text-[10px] text-slate-500">2 pages · 184 KB</p>
                              </div>
                            </div>
                            <p className="mt-1.5 text-[11px] text-slate-700">
                              Dear {sample.patient.split(" ")[0]}, your {sample.tests} report from Demo Hospital is ready.
                            </p>
                            <p className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-slate-400">
                              12:41 <CheckCheck className="h-3 w-3 text-ink-500" aria-label="Read" />
                            </p>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          className="mt-3 flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3"
                        >
                          <FileText className="h-8 w-8 shrink-0 text-rose-500" aria-hidden="true" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[12px] font-semibold text-slate-800">{sample.id}.pdf</p>
                            <p className="text-[10px] text-slate-500">Letterhead · QR verification · e-signature</p>
                          </div>
                          <Download className="h-4 w-4 shrink-0 text-ink-700" aria-hidden="true" />
                        </motion.div>
                      )
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </>
        )}
      </Panel>
    </div>
  );
}
