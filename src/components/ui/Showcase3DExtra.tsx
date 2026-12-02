"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Copy, FileSpreadsheet } from "lucide-react";
import { Tilt3D } from "./Tilt3D";

export interface UseCaseItem { title: string; body: string; href: string }

/** Use cases as a 3D coverflow: the selected one faces you, the rest recede on an arc. */
export function UseCaseCoverflow({ items }: { items: UseCaseItem[] }) {
  const [i, setI] = useState(0);
  const n = items.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  return (
    <div
      className="relative mt-10 outline-none"
      role="group"
      aria-roledescription="carousel"
      aria-label="Use cases"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
    >
      <div className="relative mx-auto h-[300px] max-w-5xl overflow-x-clip sm:h-[330px]" style={{ perspective: "1300px" }}>
        {items.map((u, k) => {
          let off = k - i;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          const hidden = abs > 2;
          return (
            <div
              key={u.title}
              aria-hidden={off !== 0}
              className="absolute left-1/2 top-0 w-[78%] max-w-sm transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] sm:w-80"
              style={{
                transform: `translateX(calc(-50% + ${off * 62}%)) translateZ(${-abs * 150}px) rotateY(${off * -32}deg)`,
                opacity: hidden ? 0 : 1 - abs * 0.28,
                zIndex: 10 - abs,
                pointerEvents: hidden ? "none" : "auto",
              }}
            >
              {off === 0 ? (
                <Link href={u.href} className="block h-[290px] rounded-3xl border border-forest-800 bg-forest-950 p-7 text-white shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] transition hover:border-emerald-400 sm:h-[310px]">
                  <span className="font-mono text-xs font-bold text-gold-400">{String(k + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
                  <span className="mt-3 block text-3xl font-extrabold">{u.title}</span>
                  <span className="mt-3 block text-mist/80">{u.body}</span>
                  <span className="mt-6 inline-flex items-center gap-1 font-semibold text-emerald-300">Explore <ArrowRight className="size-4" aria-hidden /></span>
                </Link>
              ) : (
                <button onClick={() => setI(k)} tabIndex={-1} className="block h-[290px] w-full rounded-3xl border border-line bg-surface p-7 text-left shadow-xl sm:h-[310px]">
                  <span className="font-mono text-xs font-bold text-gold-600">{String(k + 1).padStart(2, "0")}</span>
                  <span className="mt-3 block text-2xl font-extrabold text-ink-900">{u.title}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous use case" className="grid size-11 place-items-center rounded-full border border-line bg-surface transition hover:border-emerald-500 hover:text-emerald-700"><ArrowLeft className="size-4" aria-hidden /></button>
        <span className="text-sm font-semibold text-ink-500" aria-live="polite">{items[i].title}</span>
        <button onClick={() => go(1)} aria-label="Next use case" className="grid size-11 place-items-center rounded-full border border-line bg-surface transition hover:border-emerald-500 hover:text-emerald-700"><ArrowRight className="size-4" aria-hidden /></button>
      </div>
    </div>
  );
}

const ROWS = [
  ["summer-ig", "Summer", "instagram"],
  ["summer-wa", "Summer", "whatsapp"],
  ["expo", "Expo", "email"],
  ["launch-qr", "Launch", "qr"],
];

/** One spreadsheet plane tilted back, and the links it produces floating in front of it. */
export function BulkStack() {
  return (
    <Tilt3D max={10}>
      <div className="relative mx-auto h-[380px] w-full max-w-lg" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute left-0 top-4 w-[72%] overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl" style={{ transform: "translateZ(-40px) rotateY(10deg)" }}>
          <div className="flex items-center gap-2 border-b border-line bg-offwhite px-4 py-2.5 text-xs font-semibold text-ink-500"><FileSpreadsheet className="size-4 text-emerald-600" aria-hidden /> links.csv</div>
          <table className="w-full text-left font-mono text-[11px] text-ink-900 sm:text-xs">
            <thead className="text-ink-400"><tr><th className="px-4 py-2 font-medium">slug</th><th className="px-2 py-2 font-medium">campaign</th><th className="px-2 py-2 font-medium">source</th></tr></thead>
            <tbody>
              {ROWS.map((r) => <tr key={r[0]} className="border-t border-line-soft">{r.map((c, k) => <td key={c} className={`py-2 ${k === 0 ? "px-4" : "px-2"}`}>{c}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
        <div className="absolute right-0 top-16 w-[62%] space-y-3" style={{ transform: "translateZ(80px) rotateY(-8deg)" }}>
          {ROWS.map((r, k) => (
            <div key={r[0]} className="flex items-center justify-between gap-2 rounded-xl border border-forest-800 bg-forest-950 px-4 py-3 font-mono text-xs text-white shadow-xl sm:text-sm" style={{ transform: `translateX(${k * -10}px)` }}>
              <span className="truncate">PRL.gg/<span className="text-gold-400">{r[0]}</span></span>
              <Copy className="size-4 shrink-0 text-emerald-300" aria-hidden />
            </div>
          ))}
        </div>
        <p className="absolute -bottom-2 left-0 font-sans text-xs text-ink-500">Illustrative rows</p>
      </div>
    </Tilt3D>
  );
}
