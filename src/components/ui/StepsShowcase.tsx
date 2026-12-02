"use client";

import { useEffect, useState } from "react";
import { Check, Link2, QrCode, Share2 } from "lucide-react";
import { Tilt3D } from "./Tilt3D";

const DURATION = 5500;

/** Interactive "how it works": pick a step (or let it autoplay) and a 3D card shows it. */
export function StepsShowcase({ steps }: { steps: { title: string; body: string }[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % steps.length), DURATION);
    return () => clearTimeout(id);
  }, [active, paused, steps.length]);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} data-no-motion="">
      <ol className="min-w-0 space-y-3">
        {steps.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={on ? "step" : undefined}
                className={`group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition duration-300 ${on ? "border-emerald-500 bg-surface shadow-[var(--shadow-lift)]" : "border-line bg-offwhite/50 hover:border-emerald-500/50"}`}
              >
                <span className="flex items-start gap-4">
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold transition ${on ? "bg-primary text-primary-fg" : "bg-surface-2 text-ink-500"}`}>{i < active ? <Check className="size-4" aria-hidden /> : i + 1}</span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-bold text-ink-900">{s.title}</span>
                    <span className={`grid transition-all duration-300 ${on ? "mt-1.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <span className="overflow-hidden text-sm leading-relaxed text-ink-500">{s.body}</span>
                    </span>
                  </span>
                </span>
                {on && !paused && <span key={active} className="step-progress absolute bottom-0 left-0 h-0.5 bg-brand" style={{ animationDuration: `${DURATION}ms` }} aria-hidden />}
              </button>
            </li>
          );
        })}
      </ol>

      <Tilt3D max={9} className="relative mx-auto w-full min-w-0 max-w-[520px] pr-6 pb-6 sm:pr-8">
        <div aria-hidden className="absolute inset-0 rounded-[26px] border border-line bg-surface/60" style={{ transform: "translateZ(-50px) translate(22px,22px)" }} />
        <div className="glass relative min-h-[330px] rounded-[26px] p-6" style={{ transform: "translateZ(0)" }}>
          <div key={active} className="step-in">
            <StepVisual index={active} />
          </div>
        </div>
        <span className="glass-dark absolute -top-5 -right-3 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold text-white sm:-right-6" style={{ transform: "translateZ(80px)" }}>
          Step {active + 1} / {steps.length}
        </span>
      </Tilt3D>
    </div>
  );
}

function StepVisual({ index }: { index: number }) {
  const [slug, setSlug] = useState("summer");
  const [opts, setOpts] = useState({ qr: true, utm: true, expiry: true, password: false });

  if (index === 0)
    return (
      <div>
        <p className="text-[11px] font-semibold tracking-wide text-ink-400 uppercase">Destination URL</p>
        <div className="mt-2 rounded-xl border border-line bg-offwhite/70 p-3 font-mono text-xs break-all text-ink-700">https://example.com/marketing/campaign/summer-sale/product?ref=newsletter&id=48213</div>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-forest-950 p-4 text-white">
          <span className="font-mono text-lg font-bold">PRL.gg/<span className="text-gold-400">x7k2</span></span>
          <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-[#06110d]">Shorten</span>
        </div>
        <p className="mt-3 text-xs text-ink-500">Any long link becomes a short one in a click.</p>
      </div>
    );

  if (index === 1)
    return (
      <div>
        <p className="text-[11px] font-semibold tracking-wide text-ink-400 uppercase">Choose your slug</p>
        <label className="mt-2 flex items-center rounded-xl border border-emerald-500 bg-offwhite/70 px-3 py-3 font-mono text-lg font-bold text-ink-900 focus-within:ring-2 focus-within:ring-emerald-100">
          <span className="text-ink-400">PRL.gg/</span>
          <input value={slug} onChange={(e) => setSlug(e.target.value.replace(/[^a-z0-9-]/gi, "").slice(0, 24))} aria-label="Custom slug" className="min-w-0 flex-1 bg-transparent text-emerald-700 outline-none" />
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          {["summer", "offer", "launch", "expo"].map((s) => (
            <button key={s} type="button" onClick={() => setSlug(s)} className={`rounded-full border px-3 py-1 font-mono text-xs transition ${slug === s ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-line text-ink-500 hover:border-emerald-500"}`}>{s}</button>
          ))}
        </div>
        <p className="mt-4 flex items-center gap-2 text-xs text-ink-500"><Link2 className="size-3.5 text-emerald-600" aria-hidden /> Your link: <span className="font-mono font-bold text-ink-900">PRL.gg/{slug || "…"}</span></p>
      </div>
    );

  if (index === 2)
    return (
      <ul className="space-y-2.5">
        {([["qr", "QR code", "Download-ready"], ["utm", "UTM parameters", "source · medium · campaign"], ["expiry", "Expiry date", "Ends 31 Dec"], ["password", "Password", "Gate the destination"]] as const).map(([k, t, d]) => (
          <li key={k}>
            <button type="button" role="switch" aria-checked={opts[k]} onClick={() => setOpts((o) => ({ ...o, [k]: !o[k] }))} className="flex w-full items-center justify-between rounded-xl border border-line bg-offwhite/70 px-4 py-3 text-left transition hover:border-emerald-500">
              <span><span className="block text-sm font-bold text-ink-900">{t}</span><span className="block text-xs text-ink-500">{d}</span></span>
              <span className={`relative h-6 w-11 rounded-full transition ${opts[k] ? "bg-emerald-500" : "bg-ink-400/40"}`}>
                <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-all ${opts[k] ? "left-[22px]" : "left-0.5"}`} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    );

  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-semibold text-ink-500"><Share2 className="size-4 text-emerald-600" aria-hidden /> Share anywhere</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {["WhatsApp", "Instagram", "LinkedIn", "Email", "SMS"].map((c) => <span key={c} className="rounded-full border border-line bg-offwhite/70 px-3 py-1 text-xs font-semibold text-ink-700">{c}</span>)}
      </div>
      <div className="mt-5 flex h-24 items-end gap-1.5" aria-hidden>
        {[30, 46, 40, 62, 56, 78, 70, 92].map((h, i) => <span key={i} className="bar-grow flex-1 origin-bottom rounded-t-md bg-emerald-500/75" style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} />)}
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs text-ink-500"><QrCode className="size-3.5 text-emerald-600" aria-hidden /> Clicks, sources, devices and countries arrive as they happen.</p>
    </div>
  );
}
