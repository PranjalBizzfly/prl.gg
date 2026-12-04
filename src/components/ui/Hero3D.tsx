"use client";

import { useEffect, useState } from "react";
import { BarChart3, Check, Copy, Globe2, Lock, MousePointerClick, Repeat, Smartphone, Timer } from "lucide-react";
import { Tilt3D } from "./Tilt3D";

const RANGES = {
  "7D": { bars: [38, 52, 44, 66, 58, 82, 100], total: 4280, label: "last 7 days" },
  "14D": { bars: [32, 44, 38, 56, 50, 68, 62, 74, 70, 86, 80, 92, 88, 100], total: 9140, label: "last 14 days" },
  "30D": { bars: [20, 26, 24, 34, 30, 42, 38, 46, 44, 52, 48, 58, 54, 62, 60, 68, 64, 72, 70, 78, 74, 82, 80, 88, 84, 92, 90, 96, 94, 100], total: 21650, label: "last 30 days" },
} as const;
type Range = keyof typeof RANGES;

const CLICKS = [
  ["Mumbai, IN", "Instagram"],
  ["London, UK", "Email"],
  ["Dubai, AE", "QR scan"],
  ["Austin, US", "WhatsApp"],
  ["Sydney, AU", "LinkedIn"],
  ["Berlin, DE", "Newsletter"],
];

/** z-depth + horizontal parallax: layers further forward drift more against the tilt. */
const layer = (z: number, drift = 10) => ({ transform: `translateZ(${z}px) translateX(calc(var(--tx, 0) * -${drift}px)) translateY(calc(var(--ty, 0) * ${drift * 0.6}px))` });

export function Hero3D({ qrSvg }: { qrSvg: string }) {
  const [range, setRange] = useState<Range>("14D");
  const [copied, setCopied] = useState(false);
  const [live, setLive] = useState(0);
  const [toast, setToast] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = setInterval(() => setLive((n) => n + 1 + Math.floor(Math.random() * 3)), 1600);
    const b = setInterval(() => setToast((n) => (n + 1) % CLICKS.length), 3200);
    return () => { clearInterval(a); clearInterval(b); };
  }, []);

  const r = RANGES[range];
  const copy = async () => {
    try { await navigator.clipboard.writeText("https://prl.gg/summer"); } catch { /* clipboard may be blocked */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <figure className="relative mx-auto w-full max-w-[640px] overflow-x-clip px-4 pb-2 sm:px-6 lg:max-w-none lg:px-10">
      {/* Depth glow */}
      <div className="pointer-events-none absolute inset-x-6 top-10 bottom-6 rounded-[48px] bg-gradient-to-br from-gold-400/30 via-emerald-500/20 to-transparent blur-3xl" aria-hidden />

      <Tilt3D max={13} className="relative">
        {/* Stacked ghost panels behind (real depth) */}
        <div aria-hidden className="absolute inset-0 rounded-[26px] border border-line bg-surface/50" style={{ ...layer(-90, 18), marginTop: 34, marginLeft: 34, marginRight: -34, marginBottom: -34 }} />
        <div aria-hidden className="absolute inset-0 rounded-[26px] border border-line bg-surface/70" style={{ ...layer(-45, 12), marginTop: 17, marginLeft: 17, marginRight: -17, marginBottom: -17 }} />

        {/* Main dashboard */}
        <div className="glass relative overflow-hidden rounded-[26px]" style={layer(0, 0)}>
          <div aria-hidden className="hero-sheen pointer-events-none absolute inset-0 z-10" />
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-[#f87171]" /><span className="size-2.5 rounded-full bg-[#fbbf24]" /><span className="size-2.5 rounded-full bg-[#34d399]" />
            </span>
            <span className="truncate font-mono text-[11px] text-ink-500">prl.gg / dashboard / summer</span>
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700"><span className="size-2 animate-pulse rounded-full bg-emerald-500" /> Live</span>
          </div>

          <div className="space-y-5 p-5 pt-20 sm:p-6 sm:pt-16">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-ink-400 uppercase">Destination URL</p>
                <p className="mt-1 truncate font-mono text-xs text-ink-500">https://example.com/marketing/campaign/summer-sale/product</p>
              </div>
              <div className="flex rounded-full border border-line bg-offwhite/70 p-0.5" role="tablist" aria-label="Date range">
                {(Object.keys(RANGES) as Range[]).map((k) => (
                  <button key={k} role="tab" aria-selected={range === k} onClick={() => setRange(k)} className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${range === k ? "bg-primary text-primary-fg shadow" : "text-ink-500 hover:text-ink-900"}`}>{k}</button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                ["Clicks", (r.total + live).toLocaleString("en-US"), "text-ink-900"],
                ["Unique", Math.round((r.total + live) * 0.71).toLocaleString("en-US"), "text-ink-900"],
                ["Top source", "Instagram", "text-emerald-700"],
              ].map(([k, v, c]) => (
                <div key={k} className="rounded-2xl border border-line bg-offwhite/60 p-3">
                  <p className="text-[10px] font-semibold tracking-wide text-ink-400 uppercase">{k}</p>
                  <p className={`mt-1 truncate font-display text-lg font-extrabold tabular-nums ${c}`}>{v}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold tracking-wide text-ink-400 uppercase"><BarChart3 className="size-3.5" aria-hidden /> Clicks · {r.label}</p>
              <div className="relative mt-3 flex h-28 items-end gap-[3px]" onPointerLeave={() => setHovered(null)}>
                {r.bars.map((h, i) => (
                  <span
                    key={`${range}-${i}`}
                    onPointerEnter={() => setHovered(i)}
                    className={`bar-grow relative flex-1 origin-bottom rounded-t-md transition-colors ${hovered === i ? "bg-gold-500" : i === r.bars.length - 1 ? "bg-gold-500/90" : "bg-emerald-500/75"}`}
                    style={{ height: `${Math.min(100, h + (i === r.bars.length - 1 ? (live % 6) * 2 : 0))}%`, animationDelay: `${i * 22}ms` }}
                  >
                    {hovered === i && (
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-md bg-forest-950 px-1.5 py-0.5 font-mono text-[10px] font-bold whitespace-nowrap text-white">{Math.round((h / 100) * (r.total / r.bars.length) * 1.9)}</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Floating: the short link (interactive) */}
        <div className="glass-dark absolute -top-6 -right-2 w-[236px] rounded-2xl p-4 sm:-right-8" style={layer(95, 16)}>
          <p className="text-[10px] font-semibold tracking-wide text-mist/70 uppercase">Your Personal Redirect Link</p>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <p className="font-mono text-lg font-bold text-white">PRL.gg/<span className="text-gold-400">summer</span></p>
            <button type="button" onClick={copy} aria-label="Copy short link" className="inline-flex size-8 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20">
              {copied ? <Check className="size-4 text-emerald-400" aria-hidden /> : <Copy className="size-4" aria-hidden />}
            </button>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-semibold text-mist">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5"><Lock className="size-3" aria-hidden /> Password</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5"><Timer className="size-3" aria-hidden /> Expires 31 Dec</span>
          </div>
          <p aria-live="polite" className="sr-only">{copied ? "Copied" : ""}</p>
        </div>

        {/* Floating: QR card */}
        <div className="glass absolute -right-1 -bottom-8 hidden w-[124px] rounded-2xl p-2.5 text-center sm:block sm:-right-9" style={layer(130, 22)}>
          <div className="rounded-xl bg-white p-1.5 [&_svg]:h-auto [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: qrSvg }} aria-hidden />
          <p className="mt-1.5 text-[9px] font-bold tracking-[0.18em] text-ink-500 uppercase">Scan me</p>
        </div>

        {/* Floating: device split */}
        <div className="glass absolute -bottom-9 -left-2 hidden w-[200px] items-center gap-3 rounded-2xl p-3.5 sm:flex sm:-left-8" style={layer(70, 14)}>
          <span className="donut size-14 shrink-0 rounded-full" aria-hidden />
          <div className="min-w-0 text-[11px]">
            <p className="font-bold text-ink-900">Devices</p>
            <p className="flex items-center gap-1.5 text-ink-500"><Smartphone className="size-3 text-emerald-600" aria-hidden /> Mobile 62%</p>
            <p className="flex items-center gap-1.5 text-ink-700"><span className="size-2 rounded-full bg-gold-500" /> Desktop 31%</p>
          </div>
        </div>

        {/* Floating: the destination changes, the link does not */}
        <div className="glass-dark absolute -top-10 left-6 hidden w-[230px] rounded-2xl p-3 sm:block" style={layer(60, 12)}>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wide text-mist/70 uppercase"><Repeat className="size-3" aria-hidden /> Destination updated</p>
          <p className="mt-1.5 truncate font-mono text-[11px] text-white/70 line-through">/summer-sale</p>
          <p key={toast} className="toast-in truncate font-mono text-[11px] font-bold text-emerald-300">/{["autumn-sale", "winter-drop", "new-year"][toast % 3]} <span className="text-mist/60">· same link</span></p>
        </div>

        {/* Floating: live click toast */}
        <div key={toast} className="toast-in glass absolute top-16 -left-3 hidden max-w-[220px] items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex sm:-left-10" style={layer(115, 20)}>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600"><MousePointerClick className="size-4" aria-hidden /></span>
          <div className="min-w-0 text-[11px] leading-tight">
            <p className="font-bold text-ink-900">New click</p>
            <p className="truncate text-ink-500"><Globe2 className="mr-1 inline size-3" aria-hidden />{CLICKS[toast][0]} · {CLICKS[toast][1]}</p>
          </div>
        </div>
      </Tilt3D>

      <figcaption className="mt-12 text-center text-xs text-ink-700">Illustrative dashboard preview, not real data. Move your pointer over it.</figcaption>
    </figure>
  );
}
