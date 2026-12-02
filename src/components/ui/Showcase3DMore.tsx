"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Tilt3D } from "./Tilt3D";

/* ───────────────────────── Access gate (security) ───────────────────────── */

const GATE = [
  { id: "pw", label: "Visitor enters the wrong password", rule: "Password protection", ok: false, msg: "Access denied. The destination stays hidden." },
  { id: "ex", label: "Visitor arrives after the expiry date", rule: "Link expiration", ok: false, msg: "Link expired. The redirect is switched off." },
  { id: "geo", label: "Visitor is from a blocked country", rule: "Country rules", ok: false, msg: "Blocked by a country rule before the redirect." },
  { id: "cap", label: "Visitor is the 101st on a 100-click link", rule: "Click limit", ok: false, msg: "Click limit reached. The link no longer redirects." },
  { id: "ok", label: "Visitor passes every rule", rule: "All rules", ok: true, msg: "Allowed. The visitor reaches the destination." },
] as const;

/** Pick a visitor scenario and watch the lock decide. */
export function AccessGate() {
  const [i, setI] = useState(0);
  const g = GATE[i];
  return (
    <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-8 lg:grid-cols-2">
      <div role="radiogroup" aria-label="Visitor scenario" className="grid gap-2">
        {GATE.map((s, idx) => (
          <button
            key={s.id}
            role="radio"
            aria-checked={i === idx}
            onClick={() => setI(idx)}
            className={`rounded-xl border px-4 py-3 text-left text-sm transition-all ${i === idx ? "border-emerald-400/60 bg-emerald-400/10 text-white" : "border-white/10 text-mist/70 hover:border-white/25"}`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <Tilt3D max={10}>
        <div className="relative mx-auto grid h-64 w-64 place-items-center" style={{ transformStyle: "preserve-3d" }}>
          {[0, 1, 2].map((r) => (
            <div
              key={r}
              className="absolute rounded-full border"
              style={{
                width: 120 + r * 56,
                height: 120 + r * 56,
                transform: `translateZ(${-r * 30}px)`,
                borderColor: g.ok ? "rgba(52,211,153,.5)" : "rgba(227,199,112,.45)",
                transition: "border-color .5s",
                borderStyle: r === 1 ? "dashed" : "solid",
              }}
            />
          ))}
          <div
            className="relative grid size-28 place-items-center rounded-[2rem] border border-white/20 shadow-2xl transition-colors duration-500"
            style={{ transform: "translateZ(60px)", background: g.ok ? "linear-gradient(145deg,#34d399,#047857)" : "linear-gradient(145deg,#e3c770,#8a6d1f)" }}
          >
            <svg viewBox="0 0 24 24" className="size-14 text-forest-950" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d={g.ok ? "M8 11V8a4 4 0 0 1 7.5-2" : "M8 11V8a4 4 0 0 1 8 0v3"} />
            </svg>
          </div>
          <div className="absolute -bottom-2 w-[120%] rounded-xl border border-white/15 bg-forest-950/95 px-4 py-3 text-center text-sm text-white shadow-xl" style={{ transform: "translateZ(110px)" }} role="status">
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-gold-300">{g.rule}</span>
            {g.msg}
          </div>
        </div>
      </Tilt3D>
    </div>
  );
}

/* ───────────────────────── Campaign intelligence ───────────────────────── */

const CH = [
  { n: "Instagram bio", slug: "summer-ig", c: 4210, a: -90 },
  { n: "WhatsApp broadcast", slug: "summer-wa", c: 3120, a: -18 },
  { n: "Email newsletter", slug: "summer-mail", c: 1960, a: 54 },
  { n: "Printed poster QR", slug: "summer-qr", c: 1480, a: 126 },
  { n: "Paid ad", slug: "summer-ad", c: 2070, a: 198 },
];

/** One campaign, five channels, each with its own link; read them as one number or one by one. */
export function CampaignMap() {
  const [sel, setSel] = useState<number | null>(null);
  const total = CH.reduce((s, c) => s + c.c, 0);
  const R = 118;
  const pos = (a: number) => [150 + R * Math.cos((a * Math.PI) / 180), 150 + R * Math.sin((a * Math.PI) / 180)];
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="relative mx-auto aspect-square w-full max-w-[460px]">
        <svg viewBox="0 0 300 300" className="absolute inset-0 size-full" role="img" aria-label="One campaign connected to five channel links">
          {CH.map((c, idx) => {
            const [x, y] = pos(c.a);
            const on = sel === null || sel === idx;
            return (
              <line key={c.slug} x1="150" y1="150" x2={x} y2={y} stroke="#34d399" strokeWidth={sel === idx ? 2.4 : 1.2} strokeDasharray="4 5" opacity={on ? 0.85 : 0.2} style={{ transition: "all .4s" }}>
                <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1.6s" repeatCount="indefinite" />
              </line>
            );
          })}
          <circle cx="150" cy="150" r="38" fill="#0b2a20" stroke="#34d399" strokeOpacity=".5" />
          <text x="150" y="147" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">SUMMER</text>
          <text x="150" y="159" textAnchor="middle" fill="#6ee7b7" fontSize="8">campaign</text>
        </svg>
        {CH.map((c, idx) => {
          const [x, y] = pos(c.a);
          return (
            <button
              key={c.slug}
              onClick={() => setSel(sel === idx ? null : idx)}
              aria-pressed={sel === idx}
              className={`absolute w-28 -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2.5 py-2 text-left text-[11px] shadow-xl transition-all hover:scale-105 sm:w-32 sm:text-xs ${sel === idx ? "border-emerald-300 bg-emerald-400/20 text-white" : "border-white/15 bg-forest-950/90 text-mist/80"}`}
              style={{ left: `${(x / 300) * 100}%`, top: `${(y / 300) * 100}%` }}
            >
              <span className="block font-semibold text-white">{c.n}</span>
              <span className="font-mono text-emerald-300">prl.gg/{c.slug}</span>
            </button>
          );
        })}
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
        <div className="text-xs font-semibold uppercase tracking-widest text-mist/60">{sel === null ? "Whole campaign" : CH[sel].n}</div>
        <div className="mt-2 text-5xl font-extrabold tabular-nums text-white">{(sel === null ? total : CH[sel].c).toLocaleString("en-US")}</div>
        <div className="mt-1 text-sm text-emerald-300">{sel === null ? "clicks across 5 links" : `${Math.round((CH[sel].c / total) * 100)}% of campaign clicks`}</div>
        <div className="mt-5 space-y-2">
          {CH.map((c, idx) => (
            <div key={c.slug} className={`transition-opacity ${sel === null || sel === idx ? "opacity-100" : "opacity-30"}`}>
              <div className="flex justify-between text-xs text-white/80"><span>{c.n}</span><span>{c.c.toLocaleString("en-US")}</span></div>
              <div className="mt-1 h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-gold-400" style={{ width: `${(c.c / 4210) * 100}%` }} /></div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-mist/50">Illustrative numbers. Select a channel to isolate it.</p>
      </div>
    </div>
  );
}

/* ───────────────────────── Ecosystem orbit ───────────────────────── */

export interface OrbitItem {
  title: string;
  href: string;
  body: string;
}

/** The platform's capabilities orbiting one link. Hover or focus pauses the orbit and reads the item. */
export function EcosystemOrbit({ items }: { items: OrbitItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const n = items.length;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.8fr]">
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <div className="absolute inset-[8%] rounded-full border border-dashed border-white/15" aria-hidden />
        <div className="absolute inset-[26%] rounded-full border border-white/10" aria-hidden />
        <div className="absolute left-1/2 top-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 text-center font-mono text-sm font-bold text-forest-950 shadow-[0_0_80px_-10px_rgba(16,185,129,.6)]">
          prl.gg<br />/you
        </div>
        <ul className="orbit-ring absolute inset-0" style={{ animationPlayState: active === null ? "running" : "paused" }}>
          {items.map((it, k) => {
            const a = (k / n) * 360;
            return (
              <li key={it.title} className="absolute left-1/2 top-1/2 size-0" style={{ transform: `rotate(${a}deg) translateY(-40cqw)` }}>
                <a
                  href={it.href}
                  onMouseEnter={() => setActive(k)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(k)}
                  onBlur={() => setActive(null)}
                  className="orbit-item absolute grid w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl border border-white/15 bg-forest-950/90 px-2 py-2 text-center text-[11px] font-semibold text-white shadow-xl transition-colors hover:border-emerald-300 focus-visible:border-emerald-300 sm:w-28 sm:text-xs"
                  style={{ ["--a" as string]: `${a}deg` }}
                >
                  {it.title}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur" aria-live="polite">
        <div className="text-xs font-semibold uppercase tracking-widest text-mist/60">{active === null ? "One link, everything around it" : "Capability"}</div>
        <h3 className="mt-2 text-2xl font-extrabold text-white">{active === null ? "Each capability works on the same link." : items[active].title}</h3>
        <p className="mt-3 text-mist/75">{active === null ? "Hover or tab to a capability to pause the orbit and read what it does." : items[active].body}</p>
      </div>
    </div>
  );
}

/* ───────────────────────── Final CTA ───────────────────────── */

/** Claim-your-slug closer. The slug is only a preview; sign-up happens in the app. */
export function FinalCta({ signupHref, bookHref }: { signupHref: string; bookHref: string }) {
  const [slug, setSlug] = useState("");
  const clean = slug.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 24) || "yourname";
  return (
    <section aria-labelledby="final-cta" className="relative overflow-hidden bg-forest-950 py-20 text-white sm:py-28">
      <div className="aurora opacity-70" aria-hidden />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Your link, your rules</p>
          <h2 id="final-cta" className="mt-3 text-4xl font-extrabold !text-white sm:text-6xl">Your next link should do more.</h2>
          <p className="mt-5 max-w-xl text-lg text-mist/75">Create smarter links, understand your audience, and take control of every redirect with PRL.gg.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={signupHref} className="btn-gold">Get Started <ArrowRight className="size-4" aria-hidden /></a>
            <a href={bookHref} className="btn-ghost !border-white/25 !text-white">Book A Call</a>
          </div>
        </div>
        <Tilt3D max={10}>
          <div className="relative mx-auto w-full max-w-md" style={{ transformStyle: "preserve-3d" }}>
            <div aria-hidden className="absolute inset-0 rounded-3xl border border-white/10 bg-white/5" style={{ transform: "translateZ(-60px) translate(24px,24px)" }} />
            <div aria-hidden className="absolute inset-0 rounded-3xl border border-white/10 bg-white/5" style={{ transform: "translateZ(-30px) translate(12px,12px)" }} />
            <div className="relative rounded-3xl border border-white/15 bg-[#0b1f18] p-6 shadow-2xl">
              <label htmlFor="cta-slug" className="text-xs font-semibold uppercase tracking-widest text-mist/60">Try a slug</label>
              <div className="mt-2 flex items-center rounded-2xl bg-white px-4 py-3 font-mono text-lg font-bold text-forest-950">
                prl.gg/
                <input id="cta-slug" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="yourname" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-forest-950/30" />
              </div>
              <p className="mt-4 text-sm text-mist/70">Preview</p>
              <p className="mt-1 break-all font-mono text-xl text-emerald-300">prl.gg/{clean}</p>
              <a href={signupHref} className="btn-primary mt-5 w-full justify-center">Create prl.gg/{clean} <ArrowRight className="size-4" aria-hidden /></a>
            </div>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}
