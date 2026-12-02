import type { ReactNode } from "react";
import type { PageEntry, Template } from "@/content/types";

/**
 * A visual map of the page's own sections, drawn differently per page type so the templates
 * do not look alike. It uses only the page's real section headings (nothing is invented), and
 * every node links to that section's anchor.
 *
 *   guide              → a winding step path
 *   feature, topic     → a hub with spokes
 *   use-case, industry → a fanned stack of overlapping cards
 *   everything else    → a contents ledger
 */

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const short = (h: string, n = 44) => (h.length > n ? h.slice(0, n - 1).trimEnd() + "…" : h);

type Kind = "path" | "hub" | "fan" | "ledger";
const KIND: Partial<Record<Template, Kind>> = { guide: "path", feature: "hub", topic: "hub", "use-case": "fan", industry: "fan" };

export function PageJourney({ page }: { page: PageEntry }) {
  const items = page.sections.map((s) => ({ id: anchor(s.heading), label: s.heading })).slice(0, page.template === "guide" ? 8 : 6);
  if (items.length < 3 || ["hub", "legal", "contact"].includes(page.template)) return null;
  const kind = KIND[page.template] ?? "ledger";
  const titles: Record<Kind, string> = { path: "The path", hub: "What this page covers", fan: "How it fits", ledger: "In this page" };

  let body: ReactNode;
  if (kind === "path") {
    body = (
      <ol className="relative grid gap-4 sm:grid-cols-2 lg:flex lg:items-start lg:gap-0" style={{ perspective: "1400px" }}>
        <div aria-hidden className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent lg:block" />
        {items.map((it, i) => (
          <li key={it.id} className="relative flex-1 lg:px-2" style={{ transform: i % 2 ? "translateY(14px)" : undefined }}>
            <a href={`#${it.id}`} className="group flex items-center gap-3 lg:flex-col lg:text-center">
              <span className="relative grid size-[72px] shrink-0 place-items-center rounded-full border border-emerald-500/40 bg-surface font-mono text-lg font-bold text-emerald-700 shadow-[0_18px_40px_-18px_rgba(4,120,87,.6)] transition duration-300 [transform:rotateX(14deg)] group-hover:[transform:rotateX(0deg)_translateY(-4px)] group-hover:border-emerald-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-semibold leading-snug text-ink-900 group-hover:text-emerald-700 lg:mt-3">{short(it.label, 40)}</span>
            </a>
          </li>
        ))}
      </ol>
    );
  } else if (kind === "hub") {
    const R = 40;
    body = (
      <div className="relative mx-auto hidden aspect-[2/1] w-full max-w-4xl sm:block">
        <svg viewBox="0 0 200 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          {items.map((it, i) => {
            const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
            return <line key={it.id} x1="100" y1="50" x2={100 + Math.cos(a) * R * 1.9} y2={50 + Math.sin(a) * R * 0.95} stroke="currentColor" className="text-emerald-500/40" strokeWidth="0.4" strokeDasharray="1.4 1.4" vectorEffect="non-scaling-stroke" />;
          })}
        </svg>
        <div className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-800 p-3 text-center text-[11px] font-bold leading-tight text-white shadow-[0_20px_50px_-15px_rgba(4,120,87,.7)]">
          {short(page.eyebrow, 22)}
        </div>
        {items.map((it, i) => {
          const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <a key={it.id} href={`#${it.id}`} className="absolute w-44 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-line bg-surface px-3 py-2 text-center text-xs font-semibold text-ink-900 shadow-lg transition hover:-translate-y-[55%] hover:border-emerald-500 hover:text-emerald-700"
              style={{ left: `${50 + Math.cos(a) * R * 0.95}%`, top: `${50 + Math.sin(a) * R * 1.0}%` }}>
              {short(it.label, 40)}
            </a>
          );
        })}
      </div>
    );
  } else if (kind === "fan") {
    body = (
      <ol className="flex gap-0 overflow-x-auto pb-6 pt-2 [perspective:1200px] [scrollbar-width:none]">
        {items.map((it, i) => (
          <li key={it.id} className="-ml-6 shrink-0 first:ml-0">
            <a href={`#${it.id}`} className="block h-44 w-56 rounded-2xl border border-line bg-surface p-4 shadow-[0_24px_50px_-24px_rgba(0,0,0,.45)] transition duration-300 [transform:rotateY(-14deg)] hover:z-10 hover:[transform:rotateY(0deg)_translateY(-8px)] hover:border-emerald-500"
              style={{ zIndex: items.length - i }}>
              <span className="font-mono text-xs font-bold text-gold-600">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-3 block text-base font-bold leading-snug text-ink-900">{short(it.label, 54)}</span>
            </a>
          </li>
        ))}
      </ol>
    );
  } else {
    body = (
      <ol className="grid gap-x-10 sm:grid-cols-2">
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="group flex items-baseline gap-3 border-b border-dashed border-line py-3 transition hover:border-emerald-500">
              <span className="font-mono text-xs font-bold text-gold-600">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-sm font-semibold text-ink-900 group-hover:text-emerald-700">{short(it.label, 60)}</span>
            </a>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <section aria-label={titles[kind]} className="border-b border-line bg-surface/60 py-8 sm:py-12">
      <div className="container-x">
        <p className="mb-5 text-xs font-bold uppercase tracking-widest text-ink-500">{titles[kind]}</p>
        {body}
      </div>
    </section>
  );
}
