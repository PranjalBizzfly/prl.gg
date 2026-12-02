import type { CSSProperties, ReactNode } from "react";
import QRCode from "qrcode";
import {
  Activity, ArrowRight, ArrowRightLeft, BarChart3, BookOpen, Building2, Check, CheckCircle2, Clock, Copy, FileText, Folder, Globe, Headphones,
  History, Link2, Lock, Mail, MessageCircle, Monitor, Pencil, QrCode, Send, Server, Share2, ShieldCheck, Smartphone, Tag, Terminal, Ticket, Upload, Users, X,
} from "lucide-react";
import type { PageEntry } from "@/content/types";

/**
 * Premium, page-specific hero visual. The scene is chosen from the page's own topic
 * (slug keywords, category, template); accent colours, light/dark style, numbers and
 * labels are seeded from the page, so no two pages look the same. Always labelled as an
 * illustrative preview, never as real data.
 */

type Scene =
  | "link" | "slug" | "domain" | "redirect" | "chart" | "geo" | "devices" | "sources" | "utm" | "qr" | "secure" | "password" | "expiry"
  | "bulk" | "team" | "health" | "history" | "profile" | "code" | "steps" | "deal" | "doc" | "compare" | "pricing" | "contact"
  | "ecosystem" | "company" | "industry" | "channels" | "organize" | "article";

const has = (s: string, re: RegExp) => re.test(s);

function pick(p: PageEntry): Scene {
  const s = p.slug;
  if (p.template === "guide") return "steps";
  if (p.template === "legal") return "doc";
  if (p.template === "compare" || s.startsWith("compare")) return "compare";
  if (p.template === "contact" || has(s, /^(contact|support|feedback|speak-up|bulk-and-api)/)) return "contact";
  if (has(s, /pricing|plans/)) return "pricing";
  if (p.category === "deals") return "deal";
  if (p.category === "ecosystem") return "ecosystem";
  if (p.template === "developer" || p.category === "developers" || has(s, /\bapi\b|developer|webhook|sdk/)) return "code";
  if (has(s, /profile|link-in-bio/)) return "profile";
  if (p.category === "qr-codes" || has(s, /qr/)) return "qr";
  if (p.category === "utm-campaigns" || has(s, /utm|campaign-tag/)) return "utm";
  if (has(s, /password|passcode|private|gate/)) return "password";
  if (has(s, /expir|schedul|deadline|time-limit|temporary/)) return "expiry";
  if (p.category === "security" || has(s, /secur|encrypt|safe|abuse|malware|phish|privacy|compliance|certif|trust/)) return "secure";
  if (has(s, /countr|geo|location|region|city|map/)) return "geo";
  if (has(s, /device|browser|mobile|desktop|platform-os/)) return "devices";
  if (has(s, /source|referr|traffic|channel-perf|social-media/)) return "sources";
  if (p.category === "bulk" || has(s, /bulk|csv|import|export/)) return "bulk";
  if (has(s, /team|workspace|role|permission|member|employee|admin|offboard|onboard/)) return "team";
  if (has(s, /health|status|uptime|broken|monitor|issue|incident/)) return "health";
  if (has(s, /history|audit|activity|changelog|log\b|timeline/)) return "history";
  if (has(s, /slug/)) return "slug";
  if (has(s, /domain|brand|vanity/)) return "domain";
  if (has(s, /redirect|destination|forward/)) return "redirect";
  if (p.category === "organization" || has(s, /folder|tag|organi[sz]|categor/)) return "organize";
  if (p.category === "analytics" || p.category === "reporting") return "chart";
  if (p.category === "industries") return "industry";
  if (p.category === "use-cases") return "channels";
  if (["company", "about", "corporate", "customers", "business"].includes(p.category)) return "company";
  if (["resources", "library", "support", "pricing-contact"].includes(p.category)) return "article";
  return "link";
}

/* ───────── seeded helpers ───────── */
function hash(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}
function seeded(seed: string) {
  let a = hash(seed) || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const PALETTES = [
  { a: "#10b981", b: "#f5c542" }, // emerald + gold
  { a: "#14b8a6", b: "#a78bfa" }, // teal + violet
  { a: "#22c55e", b: "#38bdf8" }, // green + sky
  { a: "#34d399", b: "#fb7185" }, // mint + rose
  { a: "#84cc16", b: "#f59e0b" }, // lime + amber
  { a: "#06b6d4", b: "#f5c542" }, // cyan + gold
];

interface Ctx {
  page: PageEntry; seg: string; short: string; dk: boolean; rnd: () => number;
  mute: string; chip: string; line: string; heads: string[];
}

const Tag2 = ({ c, children }: { c: Ctx; children: ReactNode }) => (
  <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${c.chip}`}>{children}</span>
);
const Title = ({ c, icon, children }: { c: Ctx; icon: ReactNode; children: ReactNode }) => (
  <div className="flex items-center gap-2.5">
    <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[var(--a)]/15 text-[var(--a)]">{icon}</span>
    <p className="min-w-0 truncate text-sm font-bold">{children}</p>
    <span className={`ml-auto flex items-center gap-1 text-[10px] ${c.mute}`}><span className="size-1.5 animate-pulse rounded-full bg-[var(--a)]" />Live</span>
  </div>
);
const Bar = ({ v, i = 0, tall = false }: { v: number; i?: number; tall?: boolean }) => (
  <span className="mock-bar block w-full rounded-t-md bg-gradient-to-t from-[var(--a)] to-[var(--a)]/55" style={{ height: `${v}%`, ["--i" as string]: `${i * 60}ms`, minHeight: tall ? 6 : 4 } as CSSProperties} />
);
const Toggle = ({ on }: { on: boolean }) => (
  <span className={`relative h-4 w-7 rounded-full ${on ? "bg-[var(--a)]" : "bg-current/20"}`}><span className={`absolute top-0.5 size-3 rounded-full bg-white transition ${on ? "left-3.5" : "left-0.5"}`} /></span>
);

export async function HeroMockup({ page }: { page: PageEntry }) {
  const scene = pick(page);
  const seg = page.slug.split("/").pop()!;
  const hs = hash(page.slug);
  const pal = PALETTES[hs % PALETTES.length];
  const forceDark: Scene[] = ["code", "secure", "password", "deal", "health"];
  const dk = forceDark.includes(scene) ? true : (hs >> 3) % 3 === 0;
  const c: Ctx = {
    page, seg, short: `prl.gg/${seg.length > 20 ? seg.slice(0, 20) : seg}`, dk, rnd: seeded(page.slug),
    mute: dk ? "text-white/55" : "text-ink-400",
    chip: dk ? "border-white/10 bg-white/5 text-white/80" : "border-line bg-offwhite text-ink-700",
    line: dk ? "border-white/10" : "border-line",
    heads: page.sections.map((s) => s.heading),
  };
  const vars = { "--a": pal.a, "--b": pal.b } as CSSProperties;
  const host = scene === "ecosystem" ? `${seg}.prl.gg` : `prl.gg/${page.slug}`;

  return (
    <figure data-scene={scene} className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none" style={vars} aria-label={`Illustrative preview for ${page.title}`}>
      <div className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-60 blur-2xl" style={{ background: `radial-gradient(60% 60% at 20% 10%, ${pal.b}55, transparent), radial-gradient(60% 60% at 90% 90%, ${pal.a}55, transparent)` }} aria-hidden />
      <div className={`relative overflow-hidden rounded-[var(--radius-card)] border shadow-[0_30px_70px_-30px_rgb(0_0_0/0.45)] ${dk ? "border-white/10 bg-gradient-to-br from-forest-900 to-forest-950 text-white" : "border-line bg-surface text-ink-900"}`}>
        <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[var(--a)]/20 blur-3xl" aria-hidden />
        <div className={`relative flex items-center justify-between gap-3 border-b px-4 py-2.5 ${c.line} ${dk ? "bg-white/[0.03]" : "bg-surface-2"}`}>
          <span className="flex gap-1.5" aria-hidden><i className="size-2.5 rounded-full bg-[#f87171]" /><i className="size-2.5 rounded-full bg-[#fbbf24]" /><i className="size-2.5 rounded-full bg-[#34d399]" /></span>
          <span className={`flex min-w-0 items-center gap-1.5 truncate rounded-full px-3 py-0.5 font-mono text-[11px] ${dk ? "bg-white/5 text-white/60" : "bg-white text-ink-500 ring-1 ring-line"}`}><Lock className="size-2.5 shrink-0" aria-hidden /><span className="truncate">{host}</span></span>
          <span className="shrink-0 rounded-full bg-[var(--b)]/20 px-2 py-0.5 text-[10px] font-semibold text-[var(--b)]">Preview</span>
        </div>
        <div className="relative p-5">{await body(scene, c)}</div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-400">Illustrative preview, not real data</figcaption>
    </figure>
  );
}

const countries = ["India", "United States", "United Kingdom", "Germany", "UAE", "Canada"];
const sources = ["Instagram", "Email", "WhatsApp", "QR Scan", "Direct", "LinkedIn"];

async function body(scene: Scene, c: Ctx): Promise<ReactNode> {
  const { page, seg, short, dk, rnd, mute, chip, line, heads } = c;
  const n = (min: number, max: number) => Math.round(min + rnd() * (max - min));
  const series = Array.from({ length: 14 }, (_, i) => 28 + rnd() * 50 + i * 1.6);
  const row = `flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-xs ${chip}`;

  switch (scene) {
    case "chart": {
      const W = 300, H = 110;
      const pts = series.map((v, i) => [(i / (series.length - 1)) * W, H - (v / 100) * H] as const);
      const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
      return (
        <div>
          <Title c={c} icon={<BarChart3 className="size-4" aria-hidden />}>{page.title}</Title>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[["Clicks", `${n(12, 98)}.${n(1, 9)}k`], ["Unique", `${n(6, 60)}.${n(1, 9)}k`], ["CTR", `${n(2, 9)}.${n(1, 9)}%`]].map(([k, v]) => (
              <div key={k} className={`rounded-xl border p-2.5 ${chip}`}><p className={`text-[10px] uppercase ${mute}`}>{k}</p><p className="mt-0.5 text-base font-extrabold">{v}</p><p className="text-[10px] font-semibold text-[var(--a)]">▲ {n(3, 28)}%</p></div>
            ))}
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 h-28 w-full overflow-visible" aria-hidden>
            <defs><linearGradient id={`g-${seg}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--a)" stopOpacity=".45" /><stop offset="1" stopColor="var(--a)" stopOpacity="0" /></linearGradient></defs>
            {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="currentColor" strokeOpacity=".08" />)}
            <path d={`${d} L${W},${H} L0,${H}Z`} fill={`url(#g-${seg})`} />
            <path d={d} fill="none" stroke="var(--a)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mock-draw" />
            <circle cx={pts.at(-1)![0]} cy={pts.at(-1)![1]} r="4.5" fill="var(--b)" stroke="#fff" strokeWidth="2" />
          </svg>
        </div>
      );
    }
    case "geo":
      return (
        <div>
          <Title c={c} icon={<Globe className="size-4" aria-hidden />}>{page.title}</Title>
          <div className="relative mt-4 h-24 overflow-hidden rounded-xl border border-dashed border-current/15" style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)", backgroundSize: "10px 10px", color: dk ? "#ffffff30" : "#00000020" }} aria-hidden>
            {Array.from({ length: 6 }, (_, i) => <span key={i} className="absolute size-2.5 animate-ping rounded-full bg-[var(--a)]" style={{ left: `${8 + rnd() * 84}%`, top: `${12 + rnd() * 70}%`, animationDelay: `${i * 300}ms` }} />)}
          </div>
          <ul className="mt-3 space-y-2">
            {countries.slice(0, 4).map((k, i) => { const v = 90 - i * 17 - n(0, 6); return (
              <li key={k} className="flex items-center gap-3 text-xs"><span className="w-24 truncate font-medium">{k}</span><span className="h-2 flex-1 rounded-full bg-current/10"><span className="mock-fill block h-2 rounded-full bg-gradient-to-r from-[var(--a)] to-[var(--b)]" style={{ width: `${v}%`, ["--i" as string]: `${i * 120}ms` } as CSSProperties} /></span><span className={`w-8 text-right ${mute}`}>{v}%</span></li>); })}
          </ul>
        </div>
      );
    case "devices": {
      const parts = [n(45, 62), n(22, 32)]; parts.push(100 - parts[0] - parts[1]);
      const R = 38, C = 2 * Math.PI * R; let off = 0;
      const cols = ["var(--a)", "var(--b)", "currentColor"];
      return (
        <div>
          <Title c={c} icon={<Smartphone className="size-4" aria-hidden />}>{page.title}</Title>
          <div className="mt-4 flex items-center gap-5">
            <svg viewBox="0 0 100 100" className="size-32 shrink-0 -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeOpacity=".1" strokeWidth="12" />
              {parts.map((p, i) => { const len = (p / 100) * C; const el = <circle key={i} cx="50" cy="50" r={R} fill="none" stroke={cols[i]} strokeOpacity={i === 2 ? 0.35 : 1} strokeWidth="12" strokeDasharray={`${len - 2} ${C}`} strokeDashoffset={-off} strokeLinecap="round" />; off += len; return el; })}
            </svg>
            <ul className="min-w-0 flex-1 space-y-2.5 text-xs">
              {[[Smartphone, "Mobile"], [Monitor, "Desktop"], [FileText, "Tablet"]].map(([I, k], i) => { const Ic = I as typeof Monitor; return (
                <li key={k as string} className="flex items-center gap-2"><Ic className="size-3.5 text-[var(--a)]" aria-hidden /><span className="flex-1 font-medium">{k as string}</span><span className={mute}>{parts[i]}%</span></li>); })}
            </ul>
          </div>
        </div>
      );
    }
    case "sources":
      return (
        <div>
          <Title c={c} icon={<Share2 className="size-4" aria-hidden />}>{page.title}</Title>
          <ul className="mt-4 space-y-2.5">
            {sources.slice(0, 5).map((k, i) => { const v = 92 - i * 15 - n(0, 5); return (
              <li key={k} className="text-xs"><div className="mb-1 flex justify-between"><span className="font-medium">{k}</span><span className={mute}>{n(1, 9)}.{n(1, 9)}k</span></div><span className="block h-2 rounded-full bg-current/10"><span className="mock-fill block h-2 rounded-full bg-gradient-to-r from-[var(--a)] to-[var(--b)]" style={{ width: `${v}%`, ["--i" as string]: `${i * 110}ms` } as CSSProperties} /></span></li>); })}
          </ul>
        </div>
      );
    case "utm":
      return (
        <div className="font-mono text-xs">
          <Title c={c} icon={<Tag className="size-4" aria-hidden />}>{page.title}</Title>
          <div className="mt-4 space-y-2">
            {[["utm_source", sources[n(0, 4)].toLowerCase()], ["utm_medium", ["email", "social", "cpc", "qr"][n(0, 3)]], ["utm_campaign", seg.slice(0, 16)], ["utm_content", "hero-link"]].map(([k, v]) => (
              <div key={k} className={row}><span className={mute}>{k}</span><span className="font-semibold text-[var(--a)]">{v}</span></div>))}
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-[var(--a)] px-3.5 py-3 text-forest-950"><span className="truncate font-bold">{short}</span><Copy className="size-4 shrink-0" aria-hidden /></div>
        </div>
      );
    case "qr": {
      const svg = await QRCode.toString(`https://prl.gg/${seg}`, { type: "svg", margin: 1, color: { dark: dk ? "#04150f" : "#07231a", light: "#ffffff" } });
      return (
        <div className="flex items-center gap-5">
          <div className="relative w-36 shrink-0 rounded-3xl bg-gradient-to-br from-[var(--a)] to-[var(--b)] p-[3px]">
            <div className="rounded-[21px] bg-white p-2.5 text-center">
              <div dangerouslySetInnerHTML={{ __html: svg }} />
              <p className="mt-1 text-[9px] font-extrabold tracking-[0.2em] text-forest-900 uppercase">Scan Me</p>
            </div>
            <span className="absolute inset-x-3 top-3 h-0.5 animate-[mock-scan_2.4s_ease-in-out_infinite] bg-[var(--a)] shadow-[0_0_12px_var(--a)]" aria-hidden />
          </div>
          <div className="min-w-0 space-y-2.5 text-xs">
            <p className="flex items-center gap-1.5 font-bold"><QrCode className="size-4 text-[var(--a)]" aria-hidden />{page.title}</p>
            <p className={`truncate font-mono ${mute}`}>{short}</p>
            <div className="flex flex-wrap gap-1.5">{["PNG", "SVG", "Frame", "Logo"].map((t) => <Tag2 key={t} c={c}>{t}</Tag2>)}</div>
            <p className="flex items-center gap-1 font-semibold text-[var(--a)]"><Activity className="size-3.5" aria-hidden />{n(120, 940)} scans</p>
          </div>
        </div>
      );
    }
    case "secure":
      return (
        <div>
          <div className="flex items-center gap-4">
            <span className="relative flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--a)]/15 text-[var(--a)]"><ShieldCheck className="size-9" aria-hidden /><span className="absolute inset-0 animate-ping rounded-2xl bg-[var(--a)]/10" /></span>
            <div className="min-w-0"><p className="truncate text-sm font-bold">{page.title}</p><p className={`truncate font-mono text-xs ${mute}`}>{short}</p><Tag2 c={c}><Check className="size-3 text-[var(--a)]" aria-hidden /> Protected</Tag2></div>
          </div>
          <ul className="mt-4 space-y-2">
            {[[Lock, "Password protection", true], [Clock, "Expiry date", true], [Users, "Role-based access", true], [Globe, "Country rules", n(0, 1) === 1]].map(([I, k, on]) => { const Ic = I as typeof Lock; return (
              <li key={k as string} className={row}><span className="flex items-center gap-2"><Ic className="size-3.5 text-[var(--a)]" aria-hidden />{k as string}</span><Toggle on={on as boolean} /></li>); })}
          </ul>
        </div>
      );
    case "password":
      return (
        <div className="mx-auto max-w-[260px] text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[var(--a)]/15 text-[var(--a)]"><Lock className="size-7" aria-hidden /></span>
          <p className="mt-3 text-sm font-bold">This link is protected</p>
          <p className={`mt-0.5 text-xs ${mute}`}>Enter the password to continue</p>
          <div className={`mt-4 flex items-center justify-between rounded-xl border px-3 py-2.5 ${chip}`}><span className="flex gap-1.5">{Array.from({ length: 8 }, (_, i) => <i key={i} className="size-1.5 rounded-full bg-current" />)}<i className="h-4 w-px animate-pulse bg-[var(--a)]" /></span><Lock className="size-3.5 text-[var(--a)]" aria-hidden /></div>
          <span className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[var(--a)] py-2.5 text-xs font-bold text-forest-950">Unlock <ArrowRight className="size-3.5" aria-hidden /></span>
          <p className={`mt-3 truncate font-mono text-[10px] ${mute}`}>{short}</p>
        </div>
      );
    case "expiry": {
      const left = n(18, 86);
      return (
        <div className="flex items-center gap-5">
          <div className="relative size-28 shrink-0">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeOpacity=".1" strokeWidth="9" /><circle cx="50" cy="50" r="42" fill="none" stroke="var(--a)" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(left / 100) * 264} 264`} /></svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-xl font-extrabold">{n(2, 29)}d</span><span className={`text-[10px] ${mute}`}>remaining</span></span>
          </div>
          <div className="min-w-0 flex-1 space-y-2 text-xs">
            <p className="truncate font-bold">{page.title}</p>
            {[[Clock, "Expires", "Dec 31"], [Check, "Click limit", `${n(100, 900)}`], [ArrowRightLeft, "Then redirect", "/offer-ended"]].map(([I, k, v]) => { const Ic = I as typeof Clock; return (
              <div key={k as string} className={row}><span className="flex items-center gap-1.5"><Ic className="size-3.5 text-[var(--a)]" aria-hidden />{k as string}</span><b>{v as string}</b></div>); })}
          </div>
        </div>
      );
    }
    case "bulk":
      return (
        <div>
          <Title c={c} icon={<Upload className="size-4" aria-hidden />}>{seg}.csv</Title>
          <div className={`mt-4 overflow-hidden rounded-xl border text-[11px] ${line}`}>
            {["launch", "promo", "event", "webinar", "guide"].map((r, i) => (
              <div key={r} className={`flex items-center justify-between gap-3 px-3 py-2 ${i % 2 ? (dk ? "bg-white/[0.03]" : "bg-offwhite") : ""}`}>
                <span className="font-mono">prl.gg/{r}-{n(1, 9)}</span>
                <span className={`flex items-center gap-1 font-semibold ${i === 4 ? "text-[var(--b)]" : "text-[var(--a)]"}`}><CheckCircle2 className="size-3" aria-hidden />{i === 4 ? "Check" : "Ready"}</span>
              </div>))}
          </div>
          <div className="mt-3"><div className={`mb-1 flex justify-between text-[10px] ${mute}`}><span>Creating links…</span><span>{n(64, 96)}%</span></div><span className="block h-2 rounded-full bg-current/10"><span className="mock-fill block h-2 w-4/5 rounded-full bg-gradient-to-r from-[var(--a)] to-[var(--b)]" /></span></div>
        </div>
      );
    case "team":
      return (
        <div>
          <Title c={c} icon={<Users className="size-4" aria-hidden />}>{page.title}</Title>
          <div className="mt-4 flex -space-x-2.5" aria-hidden>
            {["#10b981", "#f5c542", "#38bdf8", "#fb7185", "#a78bfa"].map((col, i) => <span key={i} className="flex size-9 items-center justify-center rounded-full text-xs font-bold text-forest-950 ring-2 ring-[var(--ring,transparent)]" style={{ background: col, ["--ring" as string]: dk ? "#04150f" : "#fff" } as CSSProperties}>{"ABCDE"[i]}</span>)}
          </div>
          <ul className="mt-4 space-y-2">
            {[["Owner", "Full access"], ["Admin", "Manage links"], ["Member", "Create & view"]].map(([r, d], i) => (
              <li key={r} className={row}><span className="flex items-center gap-2"><span className="size-5 rounded-full bg-[var(--a)]/20" /><b>{r}</b></span><span className={mute}>{d}</span><Tag2 c={c}>{n(1, 4) + i}</Tag2></li>))}
          </ul>
        </div>
      );
    case "health":
      return (
        <div>
          <div className="flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-2xl bg-[var(--a)]/15 text-[var(--a)]"><Activity className="size-6" aria-hidden /></span><div><p className="text-sm font-bold">{page.title}</p><p className="flex items-center gap-1.5 text-xs text-[var(--a)]"><span className="size-1.5 animate-pulse rounded-full bg-[var(--a)]" />All links healthy</p></div></div>
          <div className="mt-4 grid grid-cols-[repeat(30,minmax(0,1fr))] gap-0.5" aria-hidden>
            {Array.from({ length: 30 }, (_, i) => <span key={i} className={`h-8 rounded-sm ${i === n(8, 28) ? "bg-[var(--b)]" : "bg-[var(--a)]"}`} style={{ opacity: 0.55 + rnd() * 0.45 }} />)}
          </div>
          <ul className="mt-3 space-y-1.5">{["Destination reachable", "HTTPS valid", "Redirect speed"].map((k) => <li key={k} className={row}><span>{k}</span><CheckCircle2 className="size-3.5 text-[var(--a)]" aria-hidden /></li>)}</ul>
        </div>
      );
    case "history":
      return (
        <div>
          <Title c={c} icon={<History className="size-4" aria-hidden />}>{page.title}</Title>
          <ol className="relative mt-4 space-y-3 border-l border-dashed border-current/20 pl-5">
            {[[Link2, "Link created", "2d ago"], [Pencil, "Destination updated", "1d ago"], [Lock, "Password added", "5h ago"], [Users, "Shared with team", "just now"]].map(([I, k, t]) => { const Ic = I as typeof Link2; return (
              <li key={k as string} className="relative text-xs"><span className="absolute -left-[31px] flex size-5 items-center justify-center rounded-full bg-[var(--a)] text-forest-950"><Ic className="size-3" aria-hidden /></span><p className="font-semibold">{k as string}</p><p className={mute}>{t as string}</p></li>); })}
          </ol>
        </div>
      );
    case "profile":
      return (
        <div className="mx-auto w-52 rounded-[32px] border-[5px] border-forest-900 bg-gradient-to-b from-[var(--a)]/25 to-offwhite p-3.5 text-center text-ink-900 shadow-xl">
          <span className="mx-auto mt-1 block size-14 rounded-full bg-gradient-to-br from-[var(--a)] to-[var(--b)] ring-4 ring-white" aria-hidden />
          <p className="mt-2 text-xs font-extrabold">{page.title}</p><p className="text-[10px] text-ink-500">@{seg.slice(0, 14)}</p>
          {["Website", "Latest offer", "Book a call"].map((l, i) => <span key={l} className={`mt-2 block rounded-full py-2 text-[10px] font-bold ${i === 0 ? "bg-forest-900 text-white" : "bg-white text-forest-900 ring-1 ring-line"}`}>{l}</span>)}
          <div className="mt-3 flex justify-center gap-2" aria-hidden>{[0, 1, 2].map((i) => <i key={i} className="size-5 rounded-full bg-forest-900/80" />)}</div>
        </div>
      );
    case "code":
      return (
        <div className="font-mono text-[11px] leading-relaxed">
          <div className="mb-3 flex items-center gap-2 text-xs"><Terminal className="size-4 text-[var(--a)]" aria-hidden /><b className="font-sans">{page.title}</b><Tag2 c={c}>Concept</Tag2></div>
          <pre className="overflow-hidden rounded-xl bg-black/40 p-3.5 text-white/80"><code>{`POST /v1/links\n{\n  `}<span className="text-[var(--b)]">&quot;url&quot;</span>{`: `}<span className="text-[var(--a)]">&quot;https://example.com/{seg.slice(0, 12)}&quot;</span>{`,\n  `}<span className="text-[var(--b)]">&quot;slug&quot;</span>{`: `}<span className="text-[var(--a)]">&quot;{seg.slice(0, 14)}&quot;</span>{`\n}\n\n`}<span className="text-white/40">{`// → `}</span><span className="text-[var(--a)]">201 Created</span></code></pre>
          <p className="mt-2 flex items-center gap-1.5 text-white/55"><Server className="size-3.5" aria-hidden />Future developer direction, illustrative only</p>
        </div>
      );
    case "steps": {
      const steps = page.sections.flatMap((s) => s.steps ?? []).map((s) => s.title);
      const items = (steps.length ? steps : heads).slice(0, 4);
      return (
        <div>
          <Title c={c} icon={<CheckCircle2 className="size-4" aria-hidden />}>{page.title}</Title>
          <span className="mt-4 block h-1.5 rounded-full bg-current/10"><span className="mock-fill block h-1.5 w-1/4 rounded-full bg-gradient-to-r from-[var(--a)] to-[var(--b)]" /></span>
          <ol className="mt-4 space-y-2">
            {items.map((t, i) => (
              <li key={i} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-xs ${i === 0 ? "border-[var(--a)] bg-[var(--a)]/10" : chip}`}>
                <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${i === 0 ? "bg-[var(--a)] text-forest-950" : "bg-current/10"}`}>{i === 0 ? <Check className="size-3.5" aria-hidden /> : i + 1}</span>
                <span className="line-clamp-1 font-semibold">{t}</span>
              </li>))}
          </ol>
        </div>
      );
    }
    case "deal":
      return (
        <div>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--a)] to-[var(--b)] p-5 text-forest-950">
            <Ticket className="absolute -top-3 -right-3 size-24 rotate-12 opacity-15" aria-hidden />
            <p className="text-[10px] font-extrabold tracking-[0.22em] uppercase">Limited time</p>
            <p className="mt-1 font-display text-2xl leading-tight font-extrabold">{page.title}</p>
            <div className="mt-3 flex gap-2">{[["02", "Days"], ["14", "Hrs"], ["36", "Min"]].map(([v, k]) => <span key={k} className="rounded-lg bg-forest-950/85 px-2.5 py-1.5 text-center text-white"><b className="block text-base tabular-nums">{v}</b><i className="text-[9px] not-italic opacity-70">{k}</i></span>)}</div>
          </div>
          <div className="relative mt-3 flex items-center justify-between rounded-xl border border-dashed border-white/25 px-3 py-2.5 text-xs"><span className="font-mono font-bold tracking-widest">{seg.replace(/-/g, "").slice(0, 10).toUpperCase()}</span><span className="flex items-center gap-1 font-semibold text-[var(--a)]"><Copy className="size-3.5" aria-hidden />Copy code</span></div>
        </div>
      );
    case "doc":
      return (
        <div className="flex gap-4">
          <div className="w-32 shrink-0 rounded-xl bg-white p-3 text-forest-900 shadow-lg ring-1 ring-black/5">
            <div className="h-2 w-2/3 rounded bg-forest-900" />{Array.from({ length: 8 }, (_, i) => <div key={i} className={`mt-1.5 h-1 rounded bg-forest-900/15 ${i % 4 === 3 ? "w-1/2" : "w-full"}`} />)}
            <span className="mt-3 flex items-center gap-1 text-[9px] font-bold text-[var(--a)]"><ShieldCheck className="size-3" aria-hidden />Reviewed</span>
          </div>
          <ul className="min-w-0 flex-1 space-y-2 text-xs">{(heads.length ? heads : ["Overview"]).slice(0, 4).map((h, i) => <li key={i} className={row}><span className="line-clamp-1 font-semibold">{h}</span><Check className="size-3.5 shrink-0 text-[var(--a)]" aria-hidden /></li>)}</ul>
        </div>
      );
    case "compare":
      return (
        <div>
          <div className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 gap-y-2 text-xs">
            <span className={`text-[10px] uppercase ${mute}`}>Feature</span><b className="text-[var(--a)]">PRL.gg</b><span className={mute}>Basic</span>
            {["Custom slugs", "Click analytics", "QR codes", "Link protection", "Team workspaces"].map((k, i) => (
              <div key={k} className="contents"><span className={`border-t py-2 font-medium ${line}`}>{k}</span><span className={`border-t py-2 ${line}`}><Check className="size-4 text-[var(--a)]" aria-hidden /></span><span className={`border-t py-2 ${line}`}>{i < 2 ? <Check className="size-4 opacity-40" aria-hidden /> : <X className="size-4 opacity-40" aria-hidden />}</span></div>))}
          </div>
        </div>
      );
    case "pricing":
      return (
        <div className="grid grid-cols-3 gap-2.5">
          {["Starter", "Growth", "Scale"].map((k, i) => (
            <div key={k} className={`rounded-2xl border p-3 text-xs ${i === 1 ? "border-[var(--a)] bg-[var(--a)]/10 shadow-lg" : chip}`}>
              {i === 1 && <span className="mb-1 inline-block rounded-full bg-[var(--a)] px-1.5 py-0.5 text-[9px] font-bold text-forest-950">Popular</span>}
              <p className="font-bold">{k}</p><div className="mt-2 h-4 w-3/4 rounded bg-current/15" />
              <ul className="mt-3 space-y-1.5">{[0, 1, 2].map((j) => <li key={j} className="flex items-center gap-1.5"><Check className="size-3 text-[var(--a)]" aria-hidden /><span className="h-1.5 flex-1 rounded bg-current/15" /></li>)}</ul>
            </div>))}
        </div>
      );
    case "contact":
      return (
        <div>
          <Title c={c} icon={<Headphones className="size-4" aria-hidden />}>{page.title}</Title>
          <div className="mt-4 space-y-2.5 text-xs">
            <p className={`max-w-[85%] rounded-2xl rounded-bl-sm border px-3 py-2 ${chip}`}>Hi! How can we help with your links today?</p>
            <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-[var(--a)] px-3 py-2 font-medium text-forest-950">I&apos;d like to talk about {seg.replace(/-/g, " ").slice(0, 22)}</p>
            <p className={`flex max-w-[60%] items-center gap-1 rounded-2xl rounded-bl-sm border px-3 py-2 ${chip}`}><i className="size-1.5 animate-bounce rounded-full bg-current" /><i className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:150ms]" /><i className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:300ms]" /></p>
          </div>
          <div className={`mt-3 flex items-center justify-between rounded-xl border px-3 py-2 text-xs ${chip}`}><span className="flex items-center gap-2"><Mail className="size-3.5 text-[var(--a)]" aria-hidden />Reply within one business day</span><Send className="size-3.5 text-[var(--a)]" aria-hidden /></div>
        </div>
      );
    case "ecosystem": {
      const nodes = [["Customer", 14, 18], ["Business", 82, 18], ["Tech", 14, 78], ["Corporate", 82, 78]] as const;
      return (
        <div>
          <Title c={c} icon={<Globe className="size-4" aria-hidden />}>{seg}.prl.gg</Title>
          <div className="relative mt-3 h-44">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>{nodes.map(([, x, y]) => <line key={x + "" + y} x1="50" y1="48" x2={x} y2={y} stroke="var(--a)" strokeOpacity=".5" strokeWidth=".6" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" className="mock-dash" />)}</svg>
            <span className="absolute top-[48%] left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--a)] to-[var(--b)] text-xs font-extrabold text-forest-950 shadow-lg">prl.gg</span>
            {nodes.map(([k, x, y]) => <span key={k} className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2.5 py-1.5 text-[10px] font-bold ${chip}`} style={{ left: `${x}%`, top: `${y}%` }}>{k}</span>)}
          </div>
        </div>
      );
    }
    case "company":
      return (
        <div>
          <Title c={c} icon={<Building2 className="size-4" aria-hidden />}>{page.title}</Title>
          <div className="mt-4 grid grid-cols-3 gap-2">{["Mission", "Values", "People"].map((k) => <div key={k} className={`rounded-xl border p-3 text-center ${chip}`}><span className="mx-auto mb-1.5 block size-7 rounded-lg bg-[var(--a)]/20" /><p className="text-[11px] font-bold">{k}</p></div>)}</div>
          <ul className="mt-3 space-y-2">{(heads.length ? heads : ["Overview"]).slice(0, 3).map((h, i) => <li key={i} className={row}><span className="line-clamp-1 font-semibold"><span className="mr-2 font-mono text-[var(--b)]">{String(i + 1).padStart(2, "0")}</span>{h}</span><ArrowRight className="size-3.5 shrink-0 text-[var(--a)]" aria-hidden /></li>)}</ul>
        </div>
      );
    case "industry":
      return (
        <div>
          <Title c={c} icon={<Building2 className="size-4" aria-hidden />}>{page.title}</Title>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {[[QrCode, "Print QR"], [MessageCircle, "WhatsApp"], [Mail, "Email"], [Share2, "Social"]].map(([I, k], i) => { const Ic = I as typeof QrCode; return (
              <div key={k as string} className={`rounded-xl border p-3 ${chip}`}><div className="flex items-center justify-between"><Ic className="size-4 text-[var(--a)]" aria-hidden /><span className="text-[10px] font-bold text-[var(--a)]">▲ {n(3, 30)}%</span></div><p className="mt-2 text-[11px] font-bold">{k as string}</p><div className="mt-2 flex h-6 items-end gap-0.5" aria-hidden>{series.slice(i, i + 8).map((v, j) => <Bar key={j} v={v} i={j} />)}</div></div>); })}
          </div>
        </div>
      );
    case "channels":
      return (
        <div>
          <Title c={c} icon={<Share2 className="size-4" aria-hidden />}>{page.title}</Title>
          <div className="mt-5 flex items-center gap-2 text-[11px]">
            <div className="space-y-1.5">{["Instagram", "Email", "Print"].map((k) => <span key={k} className={`block rounded-lg border px-2.5 py-1.5 font-semibold ${chip}`}>{k}</span>)}</div>
            <div className="mock-dash relative h-px flex-1 border-t border-dashed border-[var(--a)]" aria-hidden />
            <span className="rounded-xl bg-gradient-to-br from-[var(--a)] to-[var(--b)] px-3 py-3 text-center font-extrabold text-forest-950">PRL.gg<br /><span className="text-[9px] font-semibold">smart link</span></span>
            <div className="mock-dash relative h-px flex-1 border-t border-dashed border-[var(--a)]" aria-hidden />
            <span className={`rounded-xl border px-2.5 py-3 text-center font-semibold ${chip}`}>Your<br />page</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-1.5">{["Tracked", "Branded", "QR ready"].map((t) => <Tag2 key={t} c={c}><Check className="size-3 text-[var(--a)]" aria-hidden />{t}</Tag2>)}</div>
        </div>
      );
    case "organize":
      return (
        <div>
          <Title c={c} icon={<Folder className="size-4" aria-hidden />}>{page.title}</Title>
          <ul className="mt-4 space-y-2 text-xs">
            {[["Campaigns", 0], ["Spring launch", 1], ["Newsletter", 1], ["Events", 0]].map(([k, d], i) => (
              <li key={i} className={row} style={{ marginLeft: (d as number) * 18 }}><span className="flex items-center gap-2"><Folder className="size-3.5 text-[var(--b)]" aria-hidden /><b>{k}</b></span><span className="flex gap-1">{["#promo", "#qr"].slice(0, 1 + (i % 2)).map((t) => <Tag2 key={t} c={c}>{t}</Tag2>)}</span></li>))}
          </ul>
        </div>
      );
    case "article":
      return (
        <div>
          <Title c={c} icon={<BookOpen className="size-4" aria-hidden />}>{page.eyebrow}</Title>
          <p className="mt-3 font-display text-lg leading-snug font-extrabold">{page.title}</p>
          <div className="mt-3 space-y-1.5" aria-hidden>{[100, 92, 70].map((w) => <div key={w} className="h-1.5 rounded bg-current/12" style={{ width: `${w}%` }} />)}</div>
          <ul className="mt-4 space-y-1.5">{(heads.length ? heads : ["Overview"]).slice(0, 3).map((h, i) => <li key={i} className={row}><span className="line-clamp-1 font-semibold"><span className="mr-2 font-mono text-[var(--b)]">{String(i + 1).padStart(2, "0")}</span>{h}</span></li>)}</ul>
          <p className={`mt-3 flex items-center gap-1.5 text-[10px] ${mute}`}><Clock className="size-3" aria-hidden />{n(3, 8)} min read</p>
        </div>
      );
    case "slug":
      return (
        <div>
          <Title c={c} icon={<Pencil className="size-4" aria-hidden />}>{page.title}</Title>
          <p className={`mt-4 text-[10px] font-semibold uppercase ${mute}`}>Custom slug</p>
          <div className={`mt-1.5 flex items-center rounded-xl border px-3 py-3 font-mono text-sm ${chip}`}><span className={mute}>prl.gg/</span><b className="text-[var(--a)]">{seg.slice(0, 16)}</b><i className="ml-0.5 h-4 w-px animate-pulse bg-[var(--a)]" /><span className="ml-auto flex items-center gap-1 font-sans text-[10px] font-bold text-[var(--a)]"><CheckCircle2 className="size-3.5" aria-hidden />Available</span></div>
          <div className="mt-3 flex flex-wrap gap-1.5">{["summer-sale", "my-offer", "launch-day"].map((t) => <Tag2 key={t} c={c}>{t}</Tag2>)}</div>
        </div>
      );
    case "domain":
      return (
        <div>
          <Title c={c} icon={<Globe className="size-4" aria-hidden />}>{page.title}</Title>
          <div className={`mt-4 rounded-xl border p-3 text-xs ${chip}`}><p className={`text-[10px] uppercase ${mute}`}>Branded short link</p><p className="mt-1 flex items-center gap-2 font-mono text-base font-bold"><span className="text-[var(--a)]">go.yourbrand.com</span>/{seg.slice(0, 10)}</p></div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">{[[ShieldCheck, "SSL active"], [CheckCircle2, "DNS verified"]].map(([I, k]) => { const Ic = I as typeof Lock; return <span key={k as string} className={row}><span className="flex items-center gap-1.5"><Ic className="size-3.5 text-[var(--a)]" aria-hidden />{k as string}</span></span>; })}</div>
        </div>
      );
    case "redirect":
      return (
        <div>
          <Title c={c} icon={<ArrowRightLeft className="size-4" aria-hidden />}>{page.title}</Title>
          <div className="mt-5 flex items-center gap-3 text-xs">
            <span className="min-w-0 flex-1 rounded-xl bg-gradient-to-br from-[var(--a)] to-[var(--b)] px-3 py-3 font-mono font-bold text-forest-950"><span className="block truncate">{short}</span></span>
            <span className="flex flex-col items-center text-[var(--a)]"><ArrowRight className="size-5 animate-pulse" aria-hidden /><b className="text-[9px]">302</b></span>
            <span className={`min-w-0 flex-1 rounded-xl border px-3 py-3 font-mono ${chip}`}><span className="block truncate">example.com/{seg.slice(0, 8)}</span></span>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">{["Editable destination", "Tracked", "Same short link"].map((t) => <Tag2 key={t} c={c}><Check className="size-3 text-[var(--a)]" aria-hidden />{t}</Tag2>)}</div>
        </div>
      );
    default:
      return (
        <div>
          <Title c={c} icon={<Link2 className="size-4" aria-hidden />}>{page.title}</Title>
          <p className={`mt-4 text-[10px] font-semibold uppercase ${mute}`}>Destination URL</p>
          <p className={`mt-1 truncate rounded-xl border px-3 py-2 font-mono text-xs ${chip}`}>https://example.com/{seg}/campaign/landing-page</p>
          <div className="mt-3 rounded-2xl bg-gradient-to-br from-[var(--a)] to-[var(--b)] p-4 text-forest-950">
            <p className="text-[11px] font-semibold opacity-70">Your Personal Redirect Link</p>
            <p className="mt-1 flex items-center justify-between gap-2 font-mono text-lg font-extrabold"><span className="truncate">{short}</span><Copy className="size-4 shrink-0" aria-hidden /></p>
            <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-bold">{["QR ready", "UTM enabled", "HTTPS"].map((t) => <span key={t} className="rounded-full bg-forest-950/15 px-2 py-0.5">{t}</span>)}</div>
          </div>
        </div>
      );
  }
}
