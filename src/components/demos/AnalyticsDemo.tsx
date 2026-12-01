"use client";

import { useMemo, useState } from "react";
import { DemoFrame } from "./shared";

const RANGES = [7, 30, 90] as const;

/** Deterministic pseudo-random series so the sample looks the same on every render. */
function series(days: number) {
  let seed = days * 9301 + 49297;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: days }, (_, i) => {
    const base = 120 + (i / days) * 160 + Math.sin(i / 2.3) * 30;
    const clicks = Math.round(base + rnd() * 40);
    return { clicks, unique: Math.round(clicks * (0.62 + rnd() * 0.08)) };
  });
}

const SOURCES = [
  { name: "Instagram", share: 0.36 },
  { name: "WhatsApp", share: 0.24 },
  { name: "Email", share: 0.17 },
  { name: "LinkedIn", share: 0.12 },
  { name: "Direct & QR scans", share: 0.11 },
];
const DEVICES = [
  { name: "Mobile", share: 0.62, color: "var(--c-emerald-600)" },
  { name: "Desktop", share: 0.24, color: "var(--c-gold-500)" },
  { name: "Tablet", share: 0.14, color: "var(--c-ink-400)" },
];
const COUNTRIES = [
  { name: "Country A", share: 0.42 },
  { name: "Country B", share: 0.21 },
  { name: "Country C", share: 0.14 },
  { name: "Country D", share: 0.09 },
];

export function AnalyticsDemo() {
  const [range, setRange] = useState<(typeof RANGES)[number]>(30);
  const data = useMemo(() => series(range), [range]);
  const total = data.reduce((a, d) => a + d.clicks, 0);
  const unique = data.reduce((a, d) => a + d.unique, 0);
  const max = Math.max(...data.map((d) => d.clicks));
  const W = 600, H = 180;
  const pt = (v: number, i: number) => `${(i / (data.length - 1)) * W},${H - (v / max) * (H - 12)}`;
  const line = (k: "clicks" | "unique") => data.map((d, i) => pt(d[k], i)).join(" ");

  const arcs = DEVICES.map((d, i) => {
    const start = DEVICES.slice(0, i).reduce((a, x) => a + x.share, 0);
    return { ...d, dash: `${d.share * 100} ${100 - d.share * 100}`, offset: 25 - start * 100 };
  });

  return (
    <DemoFrame title="Analytics dashboard preview" note="Illustrative sample data, generated in your browser for demonstration. These are not PRL.gg results or real customer numbers.">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink-900">Sample link · PRL.gg/summer</p>
        <div className="inline-flex rounded-full border border-line bg-offwhite p-1" role="group" aria-label="Date range">
          {RANGES.map((r) => (
            <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)} className={`rounded-full px-3 py-1 text-xs font-semibold ${range === r ? "bg-forest-900 text-white" : "text-ink-500"}`}>
              {r} Days
            </button>
          ))}
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Total clicks", total.toLocaleString("en")],
          ["Unique visitors", unique.toLocaleString("en")],
          ["Top source", "Instagram"],
          ["Top device", "Mobile"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-line bg-offwhite p-3">
            <dt className="text-xs text-ink-500">{k}</dt>
            <dd className="mt-1 font-display text-lg font-extrabold text-ink-900">{v}</dd>
          </div>
        ))}
      </dl>

      <figure className="mt-5">
        <figcaption className="mb-2 flex flex-wrap gap-4 text-xs text-ink-500">
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-emerald-600" /> Clicks</span>
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-gold-500" /> Unique visitors</span>
        </figcaption>
        <svg viewBox={`0 0 ${W} ${H}`} className="h-44 w-full" preserveAspectRatio="none" role="img" aria-label={`Sample click timeline over ${range} days`}>
          <polygon points={`0,${H} ${line("clicks")} ${W},${H}`} style={{ fill: "var(--c-emerald-500)" }} opacity="0.14" />
          <polyline points={line("clicks")} fill="none" style={{ stroke: "var(--c-emerald-600)" }} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          <polyline points={line("unique")} fill="none" style={{ stroke: "var(--c-gold-500)" }} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </figure>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div>
          <h4 className="mb-3 text-sm font-bold">Traffic Sources</h4>
          <ul className="space-y-2.5">
            {SOURCES.map((s) => (
              <li key={s.name}>
                <div className="flex justify-between text-xs"><span>{s.name}</span><span className="font-semibold">{Math.round(s.share * 100)}%</span></div>
                <div className="mt-1 h-2 rounded-full bg-line-soft"><div className="h-2 rounded-full bg-emerald-600" style={{ width: `${s.share * 100}%` }} /></div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">Devices</h4>
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 42 42" className="size-28 shrink-0" role="img" aria-label="Sample device split: 62% mobile, 24% desktop, 14% tablet">
              {arcs.map((a) => (
                <circle key={a.name} cx="21" cy="21" r="15.915" fill="none" style={{ stroke: a.color }} strokeWidth="6" strokeDasharray={a.dash} strokeDashoffset={a.offset} />
              ))}
            </svg>
            <ul className="space-y-1.5 text-xs">
              {DEVICES.map((d) => (
                <li key={d.name} className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: d.color }} />{d.name} {Math.round(d.share * 100)}%</li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">Top Countries</h4>
          <ul className="space-y-2 text-sm">
            {COUNTRIES.map((c) => (
              <li key={c.name} className="flex justify-between border-b border-line-soft pb-2"><span>{c.name}</span><span className="font-semibold">{Math.round(c.share * 100)}%</span></li>
            ))}
          </ul>
        </div>
      </div>
    </DemoFrame>
  );
}
