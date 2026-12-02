"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Copy, Globe2, Lock, Mail, MessageCircle, Share2, Smartphone, Timer } from "lucide-react";
import { BarChart3, FolderKanban, Layers, Link2, Megaphone, QrCode, Repeat, Tags, Upload } from "lucide-react";

const ICONS = [Link2, Tags, Layers, QrCode, FolderKanban, BarChart3, Timer, Lock, Repeat, Megaphone, Upload, Share2];

export interface BentoItem { title: string; label: string; body: string; href: string }

/** One shared clock for every mini demo; it only runs while the grid is on screen. */
function useTick(ref: React.RefObject<HTMLElement | null>, ms = 1100) {
  const [tick, setTick] = useState(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  useEffect(() => {
    if (!on || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setTick((v) => v + 1), ms);
    return () => clearInterval(t);
  }, [on, ms]);
  return tick;
}

const mono = "font-mono text-[11px] sm:text-xs";
const chip = "rounded-lg border border-line bg-offwhite/70 px-2.5 py-1.5";

/* ───────── mini demos (decorative: each is aria-hidden, the card text carries the meaning) ───────── */

function Shorten({ t }: { t: number }) {
  const pills = ["Custom slug", "QR ready", "Click tracking", "Password option"];
  const done = t % 4 >= 1;
  return (
    <div className={`${mono} space-y-3`}>
      <div className={`truncate ${chip} px-4 py-3 text-ink-400 transition-all duration-500 ${done ? "line-through decoration-ink-400/50" : ""}`}>https://example.com/marketing/campaign/summer-sale?utm_source=…</div>
      <div className={`flex items-center justify-between rounded-xl bg-forest-950 px-4 py-3.5 text-white shadow-lg transition-all duration-500 ${done ? "translate-y-0 opacity-100" : "translate-y-2 opacity-40"}`}>
        <span className="font-bold">PRL.gg/<span className="text-gold-400">summer</span></span>
        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-300">{t % 4 === 3 ? <><Check className="size-3.5" /> Copied</> : <Copy className="size-3.5 text-gold-400" />}</span>
      </div>
      <div className="flex flex-wrap gap-2 pt-1 font-sans">
        {pills.map((p, i) => <span key={p} className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all duration-500 ${t % 4 === i ? "border-emerald-500 bg-emerald-500/10 text-emerald-700" : "border-line text-ink-500"}`}>{p}</span>)}
      </div>
      <div className="grid grid-cols-3 gap-2 pt-1 font-sans">
        {[["Redirect", "Instant"], ["Clicks", (1280 + t * 2).toLocaleString("en-US")], ["Status", "Active"]].map(([k, v]) => <div key={k} className="rounded-xl border border-line bg-offwhite/60 px-3 py-2"><p className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">{k}</p><p className="font-display text-sm font-extrabold tabular-nums">{v}</p></div>)}
      </div>
    </div>
  );
}

function Slugs({ t }: { t: number }) {
  const words = ["summer", "launch", "vip-offer", "expo26"];
  const w = words[Math.floor(t / 3) % words.length];
  const typed = w.slice(0, Math.min(w.length, (t % 3) * 3 + 2));
  return <div className={`${mono} ${chip} flex items-center`}>prl.gg/<span className="font-bold text-ink-900">{typed}</span><span className="ml-0.5 h-3.5 w-px animate-pulse bg-emerald-500" /></div>;
}

function ManySlugs({ t }: { t: number }) {
  const slugs = ["ig", "wa", "mail"];
  return (
    <div className="flex items-center gap-2">
      <div className="space-y-1.5">{slugs.map((s, i) => <div key={s} className={`${mono} rounded-md border px-2 py-1 transition-all ${t % 3 === i ? "border-emerald-500 bg-emerald-500/10 text-emerald-700" : "border-line text-ink-500"}`}>/{s}</div>)}</div>
      <div className="h-px flex-1 bg-gradient-to-r from-emerald-500/60 to-gold-500/60" />
      <div className={`${mono} rounded-md bg-forest-950 px-2 py-2 text-white`}>site.com</div>
    </div>
  );
}

function Qr({ t, qrSvg }: { t: number; qrSvg: string }) {
  return (
    <div className="relative mx-auto size-20 overflow-hidden rounded-xl bg-white p-2 shadow-md">
      <div className="size-full [&_svg]:size-full" dangerouslySetInnerHTML={{ __html: qrSvg }} />
      <span className="absolute inset-x-0 h-0.5 bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,.8)] transition-all duration-1000 ease-linear" style={{ top: `${(t % 4) * 28}%` }} />
    </div>
  );
}

function Utm({ t }: { t: number }) {
  const tags = ["source=instagram", "medium=social", "campaign=summer"];
  return <div className="flex flex-wrap gap-1.5">{tags.map((g, i) => <span key={g} className={`${mono} rounded-full border px-2.5 py-1 transition-all ${t % 3 === i ? "border-gold-500 bg-gold-500/15 text-gold-700" : "border-line text-ink-500"}`}>utm_{g}</span>)}</div>;
}

function Analytics({ t }: { t: number }) {
  const base = [38, 52, 44, 66, 58, 82, 70, 90, 76, 96];
  return (
    <div>
      <div className="flex items-end justify-between">
        <div><p className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">Clicks today</p><p className="font-display text-2xl font-extrabold tabular-nums">{(9204 + t * 3).toLocaleString("en-US")}</p></div>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700">▲ 18%</span>
      </div>
      <div className="mt-3 flex h-16 items-end gap-1">
        {base.map((h, i) => <span key={i} className={`flex-1 rounded-t transition-all duration-700 ${i === base.length - 1 ? "bg-gold-500" : "bg-emerald-500/75"}`} style={{ height: `${Math.min(100, h + ((t + i) % 4) * 3)}%` }} />)}
      </div>
    </div>
  );
}

function Expiry({ t }: { t: number }) {
  const left = 2 * 3600 + 14 * 60 + 9 - t;
  const f = (n: number) => String(n).padStart(2, "0");
  return (
    <div className={`${chip}`}>
      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wide text-ink-400"><span>Expires in</span><Timer className="size-3.5" /></div>
      <p className="font-mono text-xl font-bold tabular-nums">{f(Math.floor(left / 3600))}:{f(Math.floor((left % 3600) / 60))}:{f(left % 60)}</p>
      <div className="mt-2 h-1 rounded-full bg-line"><div className="h-full rounded-full bg-gold-500" style={{ width: `${70 - (t % 60) * 0.2}%` }} /></div>
    </div>
  );
}

function Password({ t }: { t: number }) {
  const n = t % 6;
  return (
    <div className={`${chip} flex items-center justify-between`}>
      <span className="flex items-center gap-2 font-mono text-sm tracking-widest"><Lock className="size-3.5 text-ink-400" />{"•".repeat(Math.min(n, 5)).padEnd(5, "·")}</span>
      <span className={`text-[10px] font-bold ${n === 5 ? "text-emerald-600" : "text-ink-400"}`}>{n === 5 ? "Access granted" : "Locked"}</span>
    </div>
  );
}

function Destination({ t }: { t: number }) {
  const b = t % 4 >= 2;
  return (
    <div className={`${mono} space-y-1.5`}>
      <div className="flex items-center justify-between rounded-md bg-forest-950 px-2.5 py-1.5 text-white">prl.gg/summer</div>
      <div className="flex items-center gap-1.5 text-ink-500"><Repeat className="size-3.5 text-emerald-600" /><span className="truncate transition-all">{b ? "shop.com/autumn" : "shop.com/summer"}</span></div>
    </div>
  );
}

function Campaign({ t }: { t: number }) {
  const rows = [["Instagram", 72], ["WhatsApp", 54], ["Email", 33]] as const;
  return <div className="space-y-1.5">{rows.map(([n, v], i) => <div key={n}><div className="flex justify-between text-[10px] text-ink-500"><span>{n}</span><span>{v + ((t + i) % 3)}%</span></div><div className="h-1.5 rounded-full bg-line"><div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-gold-500 transition-all duration-700" style={{ width: `${v + ((t + i) % 3) * 2}%` }} /></div></div>)}</div>;
}

function Bulk({ t }: { t: number }) {
  const n = (t % 6) + 1;
  return (
    <div className={`${mono} space-y-1`}>
      {["summer-ig", "summer-wa", "expo", "launch-qr"].map((r, i) => <div key={r} className={`flex items-center justify-between rounded-md border border-line-soft bg-offwhite px-2 py-1 transition-all duration-500 ${i < n ? "opacity-100" : "opacity-20"}`}><span>PRL.gg/{r}</span>{i < n && <Check className="size-3 text-emerald-600" />}</div>)}
    </div>
  );
}

function Share({ t }: { t: number }) {
  const icons = [MessageCircle, Mail, Smartphone, Globe2];
  return <div className="flex gap-2">{icons.map((I, i) => <span key={i} className={`grid size-9 place-items-center rounded-xl border transition-all duration-500 ${t % 4 === i ? "-translate-y-1 border-emerald-500 bg-emerald-500/10 text-emerald-700" : "border-line text-ink-400"}`}><I className="size-4" /></span>)}</div>;
}

const DEMOS: ((p: { t: number; qrSvg: string }) => ReactNode)[] = [Shorten, Slugs, ManySlugs, Qr, Utm, Analytics, Expiry, Password, Destination, Campaign, Bulk, Share];

/**
 * Bento grid of capabilities. Every card carries a small live demo of the thing it describes.
 * The whole card is one link (the title link covers it); the demos are decoration.
 */
export function CapabilityBento({ items, qrSvg }: { items: BentoItem[]; qrSvg: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const t = useTick(ref);
  return (
    <div ref={ref} className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((c, i) => {
        const hero = i === 0;
        const wide = i === 5 || i === 10 || i === 11; // with the 2-wide hero, every row of 4 columns fills exactly
        const Icon = ICONS[i] ?? Link2;
        const Demo = DEMOS[i];
        return (
          <div
            key={c.href}
            className={`card bento group relative flex flex-col p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:shadow-[var(--shadow-lift)] ${hero ? "lg:col-span-2 lg:flex-row lg:gap-6 lg:p-5" : ""} ${wide ? "lg:col-span-2" : ""}`}
          >
            <div className={hero ? "lg:flex-1" : ""}>
            <div className="flex items-start justify-between">
              <span className={`flex items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition duration-300 group-hover:scale-110 group-hover:-rotate-6 ${hero ? "size-10" : "size-9"}`}><Icon className={hero ? "size-5" : "size-4"} aria-hidden /></span>
              <ArrowUpRight className="size-5 text-ink-400 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600" aria-hidden />
            </div>
            <h3 className={`mt-3 font-bold group-hover:text-emerald-700 ${hero ? "text-2xl" : "text-base"}`}>
              <Link href={c.href} className="after:absolute after:inset-0 after:content-['']">{c.label}</Link>
            </h3>
            <p className={`mt-1.5 leading-snug text-ink-500 ${hero ? "max-w-md text-[15px]" : "text-[13px]"}`}>{c.body}</p>
            </div>
            <div className={hero ? "pt-4 lg:flex-1 lg:self-center lg:pt-0" : "mt-auto pt-3"} aria-hidden>
              <Demo t={t} qrSvg={qrSvg} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export { ArrowRight };
