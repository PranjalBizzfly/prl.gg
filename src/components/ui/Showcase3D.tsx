"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Globe2, MousePointerClick, QrCode } from "lucide-react";
import { Tilt3D } from "./Tilt3D";

/** Runs `on` once the element is on screen (and `off` when it leaves). */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ───────────────────────── 1. Link transformation ───────────────────────── */

const PARTS = [
  { t: "https://www.example-store.com", keep: true },
  { t: "/collections/summer-2026/new-arrivals/linen-shirts", keep: false },
  { t: "?product_id=88231&variant=blue-m", keep: false },
  { t: "&utm_source=instagram&utm_medium=social&utm_campaign=summer", keep: false },
];

/** A long URL collapses into a short branded link; the removed parts stay tracked as UTM tags. */
export function LinkTransform() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [slug, setSlug] = useState("summer");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!seen) return;
    if (reduced()) {
      const r = setTimeout(() => setDone(true), 0);
      return () => clearTimeout(r);
    }
    const a = setTimeout(() => setDone(true), 900);
    const loop = setInterval(() => { setDone(false); setTimeout(() => setDone(true), 900); }, 7000);
    return () => { clearTimeout(a); clearInterval(loop); };
  }, [seen]);

  const clean = slug.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 24) || "summer";
  return (
    <div ref={ref} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-8">
      <div className="font-mono text-[13px] leading-7 text-mist/80 sm:text-sm" aria-label="A long URL becoming a short link">
        {PARTS.map((p, i) => (
          <span
            key={i}
            className={`inline-block overflow-hidden align-bottom transition-all duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)] ${p.keep ? "" : done ? "max-w-0 opacity-0" : "max-w-[60ch] opacity-100"} ${i === 3 ? "text-gold-300" : ""} ${p.keep ? "text-white/90" : ""}`}
            style={{ transitionDelay: `${i * 90}ms`, whiteSpace: "nowrap" }}
          >
            {p.t}
          </span>
        ))}
      </div>

      <div className="my-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-emerald-300">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-400/60 to-emerald-400/0" />
        <span className={`transition-transform duration-700 ${done ? "translate-y-0" : "-translate-y-1"}`}>{done ? "Now" : "Paste"}</span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-emerald-400/60 to-emerald-400/0" />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className={`inline-flex items-center gap-1 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 px-5 py-3 font-mono text-lg font-bold text-forest-950 shadow-[0_20px_50px_-12px_rgba(16,185,129,.55)] transition-all duration-700 sm:text-2xl ${done ? "scale-100 opacity-100" : "scale-90 opacity-40"}`}>
          prl.gg/<input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            aria-label="Edit your slug"
            size={Math.max(clean.length, 4)}
            className="min-w-0 border-b-2 border-forest-950/30 bg-transparent font-bold outline-none focus:border-forest-950"
          />
        </div>
        {["Source: instagram", "Medium: social", "Campaign: summer"].map((c, i) => (
          <span key={c} className={`rounded-full border border-gold-400/40 bg-gold-400/10 px-3 py-1 text-xs font-semibold text-gold-300 transition-all duration-700 ${done ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`} style={{ transitionDelay: `${300 + i * 120}ms` }}>
            {c}
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm text-mist/60">Type your own slug. The tracking tags move out of the URL and into the link, so the link stays short and every click is still attributed.</p>
    </div>
  );
}

/* ───────────────────────── 2. Analytics command center ───────────────────────── */

const SOURCES = [["Instagram", 38], ["WhatsApp", 27], ["Email", 19], ["QR scans", 11], ["Direct", 5]] as const;
const GEO = [["India", 46], ["United States", 21], ["United Kingdom", 12], ["UAE", 9]] as const;

export function CommandCenter() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [clicks, setClicks] = useState(12840);
  const [series, setSeries] = useState([22, 30, 26, 38, 34, 46, 41, 55, 50, 62, 58, 71]);
  const [feed, setFeed] = useState<string[]>(["Mumbai · Instagram", "Austin · WhatsApp", "London · Email"]);

  useEffect(() => {
    if (!seen || reduced()) return;
    const cities = ["Delhi · QR scan", "Pune · Instagram", "Dubai · WhatsApp", "Leeds · Email", "Texas · Direct", "Goa · QR scan"];
    let n = 0;
    const id = setInterval(() => {
      setClicks((c) => c + 1 + Math.floor(Math.random() * 4));
      setSeries((s) => [...s.slice(1), Math.max(20, Math.min(90, s[s.length - 1] + (Math.random() * 18 - 8)))]);
      setFeed((f) => [cities[n++ % cities.length], ...f].slice(0, 3));
    }, 1400);
    return () => clearInterval(id);
  }, [seen]);

  const max = Math.max(...series);
  const pts = series.map((v, i) => `${(i / (series.length - 1)) * 300},${100 - (v / max) * 88}`);
  const line = "M" + pts.join(" L");
  const panel = "rounded-2xl border border-white/12 bg-[#0b1f18]/90 shadow-[0_30px_80px_-20px_rgba(0,0,0,.7)] backdrop-blur";

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-5xl py-6 sm:py-10">
      <div className="pointer-events-none absolute inset-x-10 top-1/3 h-1/2 rounded-full bg-emerald-500/20 blur-3xl" aria-hidden />
      <Tilt3D max={9}>
        <div className="relative h-[420px] sm:h-[480px]" style={{ transformStyle: "preserve-3d" }}>
          {/* main panel */}
          <div className={`${panel} absolute left-0 top-6 w-[78%] p-4 sm:p-5`} style={{ transform: "translateZ(0)" }}>
            <div className="flex items-center justify-between text-xs text-mist/70">
              <span className="font-semibold text-white">prl.gg/summer · last 12 hours</span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-300">Live</span>
            </div>
            <div className="mt-3 flex items-end gap-3">
              <div className="font-sans text-4xl font-extrabold tabular-nums text-white sm:text-5xl">{clicks.toLocaleString("en-US")}</div>
              <div className="pb-1.5 text-sm text-emerald-300">clicks ▲ 18%</div>
            </div>
            <svg viewBox="0 0 300 100" className="mt-3 h-36 w-full overflow-visible sm:h-44" preserveAspectRatio="none" role="img" aria-label="Clicks over the last 12 hours">
              <defs>
                <linearGradient id="cc-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#34d399" stopOpacity=".45" /><stop offset="1" stopColor="#34d399" stopOpacity="0" /></linearGradient>
              </defs>
              <path d={`${line} L300,100 L0,100 Z`} fill="url(#cc-fill)" style={{ transition: "d .8s ease" }} />
              <path d={line} fill="none" stroke="#6ee7b7" strokeWidth="2.2" vectorEffect="non-scaling-stroke" style={{ transition: "d .8s ease" }} />
            </svg>
          </div>
          {/* sources */}
          <div className={`${panel} absolute right-0 top-0 w-[46%] p-4 sm:w-[40%]`} style={{ transform: "translateZ(70px)" }}>
            <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-mist/60">Traffic sources</div>
            {SOURCES.map(([n, v]) => (
              <div key={n} className="mb-2 last:mb-0">
                <div className="flex justify-between text-xs text-white/90"><span>{n}</span><span>{v}%</span></div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-gold-400 transition-[width] duration-1000" style={{ width: seen ? `${v * 2.2}%` : "0%" }} /></div>
              </div>
            ))}
          </div>
          {/* geo */}
          <div className={`${panel} absolute bottom-4 left-[6%] w-[52%] p-4 sm:w-[40%]`} style={{ transform: "translateZ(120px)" }}>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-mist/60"><Globe2 className="size-3.5" aria-hidden /> Countries</div>
            {GEO.map(([n, v]) => (
              <div key={n} className="flex items-center justify-between py-0.5 text-sm text-white/90"><span>{n}</span><span className="font-mono text-emerald-300">{v}%</span></div>
            ))}
          </div>
          {/* live feed */}
          <div className={`${panel} absolute bottom-0 right-[2%] w-[48%] p-4 sm:w-[36%]`} style={{ transform: "translateZ(180px)" }}>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-mist/60"><MousePointerClick className="size-3.5" aria-hidden /> Just now</div>
            <ul className="space-y-1.5" aria-live="off">
              {feed.map((f, i) => <li key={f + i} className="text-sm text-white/90" style={{ opacity: 1 - i * 0.3 }}>{f}</li>)}
            </ul>
          </div>
        </div>
      </Tilt3D>
      <p className="mt-6 text-center text-xs text-mist/50">Illustrative data. Move your pointer over the dashboard to tilt it.</p>
    </div>
  );
}

/* ───────────────────────── 3. QR studio ───────────────────────── */

const DESTS = [
  { label: "Summer sale page", url: "shop.example.com/summer" },
  { label: "Autumn collection", url: "shop.example.com/autumn" },
  { label: "Store locator", url: "example.com/stores" },
];

/** One printed QR, three destinations: the code never changes, the link behind it does. */
export function QrStudio({ qrSvg }: { qrSvg: string }) {
  const [i, setI] = useState(0);
  const [ref] = useInView<HTMLDivElement>();
  const layers = [0, 1, 2, 3];
  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-2">
      <Tilt3D max={14}>
        <div className="relative mx-auto grid h-[320px] w-[320px] place-items-center" style={{ transformStyle: "preserve-3d" }}>
          {layers.map((l) => (
            <div
              key={l}
              className="absolute size-56 overflow-hidden rounded-3xl bg-white p-3 [&_svg]:size-full"
              style={{ transform: `translateZ(${l * 22}px)`, opacity: l === 3 ? 1 : 0.25, boxShadow: l === 3 ? "0 30px 70px -20px rgba(0,0,0,.7)" : "none" }}
              {...(l === 3 ? { dangerouslySetInnerHTML: { __html: qrSvg }, role: "img", "aria-label": "QR code for prl.gg/summer" } : {})}
            />
          ))}
          <div className="absolute -right-2 bottom-2 flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-forest-950/95 px-3 py-2 text-xs text-white shadow-xl" style={{ transform: "translateZ(110px)" }}>
            <QrCode className="size-4 text-emerald-300" aria-hidden /> <span key={i}>→ {DESTS[i].url}</span>
          </div>
        </div>
      </Tilt3D>
      <div>
        <div role="tablist" aria-label="Choose where the QR code points" className="grid gap-2">
          {DESTS.map((d, k) => (
            <button
              key={d.label}
              role="tab"
              aria-selected={i === k}
              onClick={() => setI(k)}
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${i === k ? "border-emerald-400/60 bg-emerald-400/10 text-white" : "border-white/10 text-mist/70 hover:border-white/25"}`}
            >
              <span><span className="block text-sm font-semibold">{d.label}</span><span className="font-mono text-xs opacity-70">{d.url}</span></span>
              <ArrowRight className={`size-4 transition-transform ${i === k ? "translate-x-0 text-emerald-300" : "-translate-x-1 opacity-0"}`} aria-hidden />
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-mist/70">The printed code stays exactly the same. Change the destination and every scan follows, with no reprint.</p>
      </div>
    </div>
  );
}
