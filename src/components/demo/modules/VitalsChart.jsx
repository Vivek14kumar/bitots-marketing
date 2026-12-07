"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const W = 320;
const H = 168;
const PAD = { l: 34, r: 40, t: 12, b: 24 };

// brand-aligned pair, validated (dataviz validator: CVD ΔE 26.0, normal ΔE 30.9, contrast ≥ 3:1)
export const SERIES_COLORS = ["#4B49B8", "#C2410C"];

/**
 * Single-axis vitals trend chart.
 * series: [{ name, values: number[] }] — 1 or 2 series sharing one unit.
 */
export default function VitalsChart({ times, series, domain, unit, normal, animKey, label }) {
  const [hover, setHover] = useState(null);
  const [min, max] = domain;
  const plotW = W - PAD.l - PAD.r;
  const plotH = H - PAD.t - PAD.b;
  const x = (i) => PAD.l + (i / (times.length - 1)) * plotW;
  const y = (v) => PAD.t + (1 - (v - min) / (max - min)) * plotH;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => min + f * (max - min));
  const step = plotW / (times.length - 1);

  return (
    <figure className="relative">
      <figcaption className="sr-only">{label}</figcaption>
      {series.length > 1 ? (
        <ul className="mb-1 flex gap-4 text-[11px] text-slate-600" aria-label="Legend">
          {series.map((s, si) => (
            <li key={s.name} className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 rounded-full" style={{ background: SERIES_COLORS[si] }} aria-hidden="true" />
              {s.name}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="relative" onMouseLeave={() => setHover(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={label}>
          {/* normal range band */}
          {normal ? (
            <g>
              <rect
                x={PAD.l}
                width={plotW}
                y={y(normal[1])}
                height={Math.max(0, y(normal[0]) - y(normal[1]))}
                fill="#059669"
                opacity="0.07"
              />
              <text x={PAD.l + 4} y={y(normal[1]) + 10} fontSize="8.5" fill="#047857" opacity="0.8">
                normal range
              </text>
            </g>
          ) : null}

          {/* recessive grid + y axis labels */}
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke="#E2E8F0" strokeWidth="1" />
              <text x={PAD.l - 6} y={y(t) + 3} fontSize="9" textAnchor="end" fill="#64748B">
                {Number.isInteger(t) ? t : t.toFixed(1)}
              </text>
            </g>
          ))}
          {times.map((t, i) => (
            <text key={t} x={x(i)} y={H - 6} fontSize="9" textAnchor="middle" fill="#64748B">
              {t}
            </text>
          ))}

          {/* crosshair */}
          {hover !== null ? (
            <line x1={x(hover)} x2={x(hover)} y1={PAD.t} y2={PAD.t + plotH} stroke="#94A3B8" strokeDasharray="3 3" />
          ) : null}

          {series.map((s, si) => {
            const d = s.values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
            const last = s.values.length - 1;
            return (
              <motion.g
                key={`${animKey}-${s.name}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: si * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <path
                  d={d}
                  fill="none"
                  stroke={SERIES_COLORS[si]}
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {s.values.map((v, i) => (
                  <circle
                    key={i}
                    cx={x(i)}
                    cy={y(v)}
                    r={hover === i ? 5 : 4}
                    fill={SERIES_COLORS[si]}
                    stroke="#fff"
                    strokeWidth="2"
                  />
                ))}
                {/* direct label at line end */}
                <text
                  x={x(last) + 8}
                  y={y(s.values[last]) + 3}
                  fontSize="9.5"
                  fontWeight="600"
                  fill="#334155"
                >
                  {s.values[last]}
                </text>
              </motion.g>
            );
          })}

          {/* hit targets larger than the marks */}
          {times.map((t, i) => (
            <rect
              key={`hit-${t}`}
              x={x(i) - step / 2}
              y={PAD.t}
              width={step}
              height={plotH}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onTouchStart={() => setHover(i)}
            />
          ))}
        </svg>

        {hover !== null ? (
          <div
            className="pointer-events-none absolute top-1 z-10 -translate-x-1/2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] shadow-lg"
            style={{ left: `${Math.min(80, Math.max(20, (x(hover) / W) * 100))}%` }}
          >
            <p className="font-semibold text-slate-900">{times[hover]}</p>
            {series.map((s, si) => (
              <p key={s.name} className="flex items-center gap-1.5 whitespace-nowrap text-slate-600">
                <span className="h-2 w-2 rounded-full" style={{ background: SERIES_COLORS[si] }} aria-hidden="true" />
                {s.name}: <span className="font-semibold text-slate-900">{s.values[hover]}</span> {unit}
              </p>
            ))}
          </div>
        ) : null}
      </div>

      {/* table view for screen readers */}
      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Time</th>
            {series.map((s) => (
              <th key={s.name} scope="col">
                {s.name} ({unit})
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {times.map((t, i) => (
            <tr key={t}>
              <th scope="row">{t}</th>
              {series.map((s) => (
                <td key={s.name}>{s.values[i]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
