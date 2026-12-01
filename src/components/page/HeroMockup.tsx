import QRCode from "qrcode";
import { BarChart3, CheckCircle2, Clock, FileText, Globe, Link2, Lock, QrCode, ShieldCheck, Upload, Users } from "lucide-react";
import type { PageEntry } from "@/content/types";

/**
 * Premium, page-specific hero visual. Every mockup is built from the page's own
 * topic and content (its URL segment, section headings or guide steps) and is
 * labelled as an illustrative preview, never as real data.
 */
export async function HeroMockup({ page }: { page: PageEntry }) {
  const seg = page.slug.split("/").pop()!;
  const short = `PRL.gg/${seg.length > 22 ? seg.slice(0, 22) : seg}`;
  const kind = pick(page);
  return (
    <figure className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none" aria-label={`Illustrative preview for ${page.title}`}>
      <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-br from-gold-100 via-transparent to-emerald-100 blur-2xl" aria-hidden />
      <div className="card relative overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#f87171]" />
            <span className="size-2.5 rounded-full bg-[#fbbf24]" />
            <span className="size-2.5 rounded-full bg-[#34d399]" />
          </span>
          <span className="truncate font-mono text-[11px] text-ink-500">{kind === "ecosystem" ? `${seg}.prl.gg` : `prl.gg/${page.slug}`}</span>
          <span className="shrink-0 rounded-full bg-gold-100 px-2 py-0.5 text-[10px] font-semibold text-gold-700">Preview</span>
        </div>
        <div className="p-5">{await body(kind, page, short, seg)}</div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-400">Illustrative preview, not real data</figcaption>
    </figure>
  );
}

type Kind = "link" | "analytics" | "utm" | "qr" | "secure" | "campaign" | "bulk" | "channels" | "steps" | "contents" | "ecosystem" | "profile";

function pick(p: PageEntry): Kind {
  if (p.template === "guide") return "steps";
  if (p.category === "ecosystem") return "ecosystem";
  if (p.slug.startsWith("profiles/") || p.slug === "platform/profiles") return "profile";
  switch (p.category) {
    case "analytics": return "analytics";
    case "utm-campaigns": return "utm";
    case "qr-codes": return "qr";
    case "security": case "trust": case "reporting": return "secure";
    case "organization": case "deals": return "campaign";
    case "bulk": return "bulk";
    case "use-cases": case "industries": return "channels";
    case "url-shortening": case "slugs-destinations": case "platform": case "additional": return "link";
    default: return "contents";
  }
}

const bars = (seed: string) => {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) % 9973;
  return Array.from({ length: 12 }, (_, i) => 30 + ((h * (i + 3)) % 60) + i * 2);
};

async function body(kind: Kind, page: PageEntry, short: string, seg: string) {
  switch (kind) {
    case "analytics": {
      const b = bars(seg);
      return (
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-ink-500"><BarChart3 className="size-4 text-emerald-600" aria-hidden /> {page.title}</div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {["Clicks", "Unique", "Sources"].map((k) => (
              <div key={k} className="rounded-xl border border-line bg-offwhite p-2.5">
                <p className="text-[10px] text-ink-400 uppercase">{k}</p>
                <div className="mt-1 h-2.5 w-3/4 rounded bg-ink-400/30" />
              </div>
            ))}
          </div>
          <div className="mt-4 flex h-28 items-end gap-1.5" aria-hidden>
            {b.map((v, i) => <span key={i} className={`flex-1 rounded-t ${i === b.length - 1 ? "bg-gold-500" : "bg-emerald-500/80"}`} style={{ height: `${v}%` }} />)}
          </div>
          <p className="mt-2 font-mono text-[11px] text-ink-400">{short}</p>
        </div>
      );
    }
    case "utm":
      return (
        <div className="space-y-2.5 font-mono text-xs">
          {[["utm_source", "newsletter"], ["utm_medium", "email"], ["utm_campaign", seg.slice(0, 18)], ["utm_content", "header-link"]].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between rounded-xl border border-line bg-offwhite px-3 py-2">
              <span className="text-ink-500">{k}</span>
              <span className="font-semibold text-emerald-700">{v}</span>
            </div>
          ))}
          <div className="rounded-xl bg-forest-950 p-3 text-mist">
            <p className="text-[10px] text-mist/60">Short link</p>
            <p className="mt-0.5 font-semibold text-white">{short}</p>
          </div>
        </div>
      );
    case "qr": {
      const svg = await QRCode.toString(`https://prl.gg/${seg}`, { type: "svg", margin: 1, color: { dark: "#07231a", light: "#ffffff" } });
      return (
        <div className="flex items-center gap-5">
          <div className="w-36 shrink-0 rounded-2xl bg-forest-900 p-3 text-center">
            <div className="rounded-lg bg-white p-1" dangerouslySetInnerHTML={{ __html: svg }} />
            <p className="mt-2 text-[10px] font-bold tracking-widest text-gold-400 uppercase">Scan Me</p>
          </div>
          <div className="min-w-0 space-y-2 text-xs">
            <p className="flex items-center gap-1.5 font-semibold text-ink-900"><QrCode className="size-4 text-emerald-600" aria-hidden /> {page.title}</p>
            <p className="truncate font-mono text-ink-500">{short}</p>
            {["PNG", "SVG", "Branded frame"].map((t) => <span key={t} className="mr-1.5 inline-block rounded-full border border-line px-2 py-0.5 text-[10px] text-ink-700">{t}</span>)}
          </div>
        </div>
      );
    }
    case "secure":
      return (
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><ShieldCheck className="size-6" aria-hidden /></span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink-900">{page.title}</p>
              <p className="truncate font-mono text-xs text-ink-500">{short}</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-xs">
            {[[Lock, "Password", "On"], [Clock, "Expiry", "Set"], [Users, "Access", "By role"], [Globe, "Countries", "Rules"]].map(([I, k, v]) => {
              const Icon = I as typeof Lock;
              return (
                <li key={k as string} className="flex items-center justify-between rounded-xl border border-line bg-offwhite px-3 py-2">
                  <span className="flex items-center gap-2 text-ink-700"><Icon className="size-3.5 text-emerald-600" aria-hidden />{k as string}</span>
                  <span className="font-semibold text-emerald-700">{v as string}</span>
                </li>
              );
            })}
          </ul>
        </div>
      );
    case "campaign": {
      const b = bars(seg);
      return (
        <div>
          <p className="text-xs font-semibold text-ink-500">Campaign · {page.title}</p>
          <ul className="mt-3 space-y-2">
            {["ig", "mail", "wa", "qr"].map((c, i) => (
              <li key={c} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-offwhite px-3 py-2 text-xs">
                <span className="truncate font-mono text-ink-900">PRL.gg/{seg.slice(0, 14)}-{c}</span>
                <span className="h-1.5 w-16 shrink-0 rounded-full bg-line-soft"><span className="block h-1.5 rounded-full bg-emerald-500" style={{ width: `${b[i]}%` }} /></span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-forest-950 px-3 py-2.5 text-xs text-mist"><span>All channels, one report</span><BarChart3 className="size-4 text-gold-400" aria-hidden /></div>
        </div>
      );
    }
    case "bulk":
      return (
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold text-ink-500"><Upload className="size-4 text-emerald-600" aria-hidden /> {seg}.csv</p>
          <table className="mt-3 w-full text-left text-[11px]">
            <tbody>
              {["launch", "promo", "event", "guide"].map((r, i) => (
                <tr key={r} className="border-t border-line-soft">
                  <td className="py-2 font-mono text-ink-700">PRL.gg/{r}-{i + 1}</td>
                  <td className="py-2 text-right"><span className={`inline-flex items-center gap-1 ${i === 3 ? "text-gold-700" : "text-emerald-700"}`}><CheckCircle2 className="size-3" aria-hidden />{i === 3 ? "Warning" : "Ready"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "channels": {
      const b = bars(seg);
      return (
        <div>
          <p className="text-sm font-bold text-ink-900">{page.title}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {["Social", "Email", "Print QR", "Messaging"].map((c, i) => (
              <div key={c} className="rounded-xl border border-line bg-offwhite p-3">
                <p className="text-[10px] text-ink-400 uppercase">{c}</p>
                <p className="mt-1 truncate font-mono text-[11px] text-ink-900">/{seg.slice(0, 10)}-{i + 1}</p>
                <div className="mt-2 flex h-6 items-end gap-0.5" aria-hidden>{b.slice(i, i + 6).map((v, j) => <span key={j} className="flex-1 rounded-sm bg-emerald-500/70" style={{ height: `${v}%` }} />)}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "steps": {
      const steps = page.sections.flatMap((s) => s.steps ?? []).slice(0, 4);
      const items = steps.length ? steps.map((s) => s.title) : page.sections.slice(0, 4).map((s) => s.heading);
      return (
        <ol className="space-y-2.5">
          {items.map((t, i) => (
            <li key={i} className="flex items-center gap-3 rounded-xl border border-line bg-offwhite px-3 py-2.5 text-xs">
              <span className={`flex size-6 shrink-0 items-center justify-center rounded-full font-bold ${i === 0 ? "bg-emerald-600 text-white" : "bg-surface text-ink-500 ring-1 ring-line"}`}>{i === 0 ? <CheckCircle2 className="size-3.5" aria-hidden /> : i + 1}</span>
              <span className="line-clamp-1 font-medium text-ink-900">{t}</span>
            </li>
          ))}
        </ol>
      );
    }
    case "ecosystem":
    case "contents":
      return (
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold text-ink-500">
            {kind === "ecosystem" ? <Globe className="size-4 text-emerald-600" aria-hidden /> : <FileText className="size-4 text-emerald-600" aria-hidden />}
            {kind === "ecosystem" ? `${seg}.prl.gg` : "On This Page"}
          </p>
          <ul className="mt-3 space-y-2">
            {page.sections.slice(0, 4).map((s, i) => (
              <li key={i} className="flex items-center gap-3 rounded-xl border border-line bg-offwhite px-3 py-2.5 text-xs">
                <span className="font-mono text-[10px] font-bold text-gold-600">{String(i + 1).padStart(2, "0")}</span>
                <span className="line-clamp-1 font-medium text-ink-900">{s.heading}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "profile":
      return (
        <div className="mx-auto w-48 rounded-[28px] border-4 border-forest-900 bg-offwhite p-3 text-center">
          <span className="mx-auto block size-12 rounded-full bg-brand" aria-hidden />
          <p className="mt-2 text-xs font-bold text-ink-900">{page.title}</p>
          {["Website", "Latest offer", "Book a call"].map((l) => <span key={l} className="mt-2 block rounded-full bg-forest-900 py-1.5 text-[10px] font-semibold text-white">{l}</span>)}
        </div>
      );
    default:
      return (
        <div>
          <p className="text-[10px] font-semibold tracking-wide text-ink-400 uppercase">Destination URL</p>
          <p className="mt-1 truncate font-mono text-xs text-ink-500">https://example.com/{seg}/campaign/landing-page</p>
          <div className="mt-3 rounded-2xl bg-forest-950 p-4">
            <p className="text-[11px] text-mist/70">Your Personal Redirect Link</p>
            <p className="mt-1 flex items-center gap-2 font-mono text-lg font-bold text-white"><Link2 className="size-4 text-gold-400" aria-hidden />{short}</p>
            <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-semibold">
              {["QR Ready", "UTM Enabled", "HTTPS"].map((t) => <span key={t} className="rounded-full bg-white/10 px-2 py-0.5 text-mist">{t}</span>)}
            </div>
          </div>
        </div>
      );
  }
}
