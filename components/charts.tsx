"use client";
import { useId, useState } from "react";
import { inr, inrShort } from "@/lib/calculators";

/** values[x] is the figure at the end of year x; x runs from 0 to years. */
export type Series = { name: string; color: string; dash?: string; width?: number; values: number[] };

const W = 420;
const H = 280;
const M = { l: 62, r: 14, t: 14, b: 38 };

function niceMax(max: number) {
  const raw = Math.max(max, 1) / 4;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? 10 * pow;
  return { step, max: step * 4 };
}

function xStep(years: number) {
  for (const s of [1, 2, 5, 10, 20]) if (years / s <= 7) return s;
  return 25;
}

/**
 * Multi-line chart with axes, a legend that doubles as a readout, and a year slider.
 * The same figures are always available in the table beneath each calculator.
 */
export function LineChart({ series, summary }: { series: Series[]; summary: string }) {
  const years = series[0].values.length - 1;
  const [picked, setPicked] = useState<number | null>(null);
  const year = Math.min(picked ?? years, years);
  const sliderId = useId();
  const y = niceMax(Math.max(...series.flatMap((s) => s.values)));
  const px = (x: number) => M.l + (x / years) * (W - M.l - M.r);
  const py = (v: number) => H - M.b - (v / y.max) * (H - M.t - M.b);
  const path = (s: Series) => s.values.map((v, x) => `${x ? "L" : "M"}${px(x).toFixed(1)} ${py(v).toFixed(1)}`).join(" ");
  const yTicks = [0, 1, 2, 3, 4].map((i) => i * y.step);
  const xTicks = Array.from({ length: Math.floor(years / xStep(years)) + 1 }, (_, i) => i * xStep(years));

  return (
    <figure className="mt-6">
      <ul className="mb-3 grid gap-2 sm:grid-cols-2" aria-label={`Figures at the end of year ${year}`}>
        {series.map((s) => (
          <li key={s.name} className="flex items-center gap-3 rounded-lg bg-sand px-3 py-2 text-base">
            <svg width="34" height="10" aria-hidden="true" className="shrink-0">
              <line x1="0" y1="5" x2="34" y2="5" stroke={s.color} strokeWidth={s.width ?? 3} strokeDasharray={s.dash} />
            </svg>
            <span><span className="block">{s.name}</span><strong className="font-serif text-lg text-navy-deep">{inr(s.values[year])}</strong></span>
          </li>
        ))}
      </ul>
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[520px]" role="img" aria-label={summary}>
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={M.l} x2={W - M.r} y1={py(t)} y2={py(t)} stroke="#d9d2c3" strokeWidth="1" />
            <text x={M.l - 8} y={py(t) + 5} textAnchor="end" fontSize="15" fill="#4a4a4a">{inrShort(t)}</text>
          </g>
        ))}
        {xTicks.map((t) => (
          <text key={t} x={px(t)} y={H - 14} textAnchor="middle" fontSize="15" fill="#4a4a4a">{t}</text>
        ))}
        <text x={(M.l + W - M.r) / 2} y={H - 0.5} textAnchor="middle" fontSize="13" fill="#4a4a4a">Years</text>
        {series.map((s) => (
          <path key={s.name} d={path(s)} fill="none" stroke={s.color} strokeWidth={s.width ?? 3} strokeDasharray={s.dash} strokeLinejoin="round" strokeLinecap="round" />
        ))}
        <line x1={px(year)} x2={px(year)} y1={M.t} y2={H - M.b} stroke="#000080" strokeWidth="1.5" strokeDasharray="2 3" />
        {series.map((s) => <circle key={s.name} cx={px(year)} cy={py(s.values[year])} r="4.5" fill="#fff" stroke={s.color} strokeWidth="2.5" />)}
      </svg>
      <div className="mx-auto mt-2 max-w-[520px]">
        <label htmlFor={sliderId} className="font-semibold">Look at year: {year}</label>
        <input id={sliderId} type="range" min={1} max={years} step={1} value={year} className="w-full accent-[#000080]"
          onChange={(e) => setPicked(Number(e.target.value))} aria-valuetext={`Year ${year} of ${years}`} />
      </div>
      <figcaption className="mt-1 text-base text-muted">Lines show illustrations from the assumptions you entered. They are not forecasts, and real results will differ.</figcaption>
    </figure>
  );
}

/** Simple labelled bars for comparing a few amounts. The figures are in the text, so nothing depends on colour. */
export function Bars({ items, caption }: { items: { label: string; value: number; color: string }[]; caption: string }) {
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <figure className="mt-6">
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i.label}>
            <div className="flex flex-wrap justify-between gap-x-4 text-base"><span>{i.label}</span><strong className="font-serif text-lg text-navy-deep">{inr(i.value)}</strong></div>
            <div className="mt-1 h-4 rounded bg-sand" aria-hidden="true"><div className="h-4 rounded" style={{ width: `${Math.max(1, (i.value / max) * 100)}%`, background: i.color }} /></div>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 text-base text-muted">{caption}</figcaption>
    </figure>
  );
}

export const palette = { your: "#000080", lower: "#8a5a00", higher: "#0b6b4a", invested: "#555555" };
