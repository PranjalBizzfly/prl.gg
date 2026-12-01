"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, LayoutGrid, Search } from "lucide-react";
import type { SearchGroup, SearchPage } from "@/lib/search-index";

function rank(pages: SearchPage[], q: string) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  return pages
    .map((p) => {
      const t = p.title.toLowerCase();
      const hay = `${t} ${p.section.toLowerCase()} ${p.href}`;
      if (!terms.every((x) => hay.includes(x))) return null;
      const score = (t.startsWith(terms[0]) ? 0 : t.includes(terms[0]) ? 1 : 2) * 1000 + t.length;
      return { p, score };
    })
    .filter((r): r is { p: SearchPage; score: number } => !!r)
    .sort((a, b) => a.score - b.score)
    .slice(0, 8)
    .map((r) => r.p);
}

export function SearchDialog({ onClose, groups, startHere }: { onClose: () => void; groups: SearchGroup[]; startHere: SearchPage[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const all = useMemo(() => groups.flatMap((g) => g.pages), [groups]);
  const results = q.trim() ? rank(all, q.trim()) : startHere;

  useEffect(() => {
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = "";
    };
  }, []);

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].href);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search the site">
      <button type="button" tabIndex={-1} aria-label="Close Search" className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative w-full max-w-[670px] overflow-hidden rounded-2xl border border-emerald-500/60 bg-surface shadow-[var(--shadow-lift)]" onKeyDown={onKeyDown}>
        <div className="flex items-center gap-3 border-b border-emerald-500/60 px-4 py-3.5">
          <Search className="size-5 shrink-0 text-ink-500" aria-hidden />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            placeholder="Search features, solutions, guides..."
            aria-label="Search"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
            className="min-w-0 flex-1 bg-transparent text-lg text-ink-900 outline-none placeholder:text-ink-400"
          />
          <button type="button" onClick={onClose} className="rounded-md border border-line bg-surface-2 px-2 py-1 text-[11px] font-semibold text-ink-700">Esc</button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-3">
          <p className="px-3 pt-2 pb-2 text-[11px] font-bold tracking-[0.16em] text-emerald-500 uppercase">{q.trim() ? `Results` : "Start Here"}</p>
          {results.length ? (
            <ul id="search-results" role="listbox">
              {results.map((r, i) => (
                <li key={r.href} id={`sr-${i}`} role="option" aria-selected={i === active}>
                  <Link
                    href={r.href}
                    onClick={onClose}
                    onMouseEnter={() => setActive(i)}
                    className={`flex items-center justify-between gap-3 rounded-xl px-3 py-3 font-semibold transition ${i === active ? "bg-emerald-50 text-emerald-600" : "text-ink-900"}`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate">{r.title}</span>
                      {q.trim() && <span className="block text-xs font-normal text-ink-400">{r.section}</span>}
                    </span>
                    <ArrowRight className={`size-4 shrink-0 ${i === active ? "text-emerald-600" : "text-ink-400"}`} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-6 text-sm text-ink-500">No pages match &ldquo;{q}&rdquo;.</p>
          )}
          <p className="px-3 pt-3 pb-1 text-sm text-ink-500">Type to search every page on the site. Use ↑ ↓ to move, Enter to open.</p>
        </div>

        <Link href="/explore" onClick={onClose} className="group flex items-center justify-between border-t border-line px-5 py-4 text-sm hover:bg-surface-2">
          <span className="flex items-center gap-2.5 font-semibold text-ink-900">
            <LayoutGrid className="size-4 text-emerald-500" aria-hidden /> Explore All Pages
          </span>
          <span className="flex items-center gap-1.5 text-ink-500">
            {all.length} Pages <ArrowRight className="size-4 text-emerald-500 transition group-hover:translate-x-0.5" aria-hidden />
          </span>
        </Link>
      </div>
    </div>
  );
}
