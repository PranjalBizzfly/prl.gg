"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Search } from "lucide-react";
import { COUNTRIES, countryByIso, flagOf } from "@/lib/countries";

/**
 * Searchable country-code picker: type a country name ("ind") or a code
 * ("+91", "91") to filter. Arrow keys move, Enter selects, Esc closes, and a
 * click outside closes it.
 */
export function CountrySelect({ value, onChange, labelledBy }: { value: string; onChange: (iso: string) => void; labelledBy?: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const current = countryByIso(value);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, "");
    if (!q) return COUNTRIES;
    if (/^\d+$/.test(q)) {
      // Exact dial code first ("91" → India before +911…), then longer codes that start with it.
      return COUNTRIES.filter((c) => c.dial.startsWith(q)).sort((a, b) => Number(b.dial === q) - Number(a.dial === q) || a.dial.length - b.dial.length);
    }
    // Rank: ISO code match, then names starting with the query, then word starts, then anywhere.
    const rank = (c: (typeof COUNTRIES)[number]) => {
      const n = c.name.toLowerCase();
      if (c.iso.toLowerCase() === q) return 0;
      if (n.startsWith(q)) return 1;
      if (n.split(/[\s(-]+/).some((w) => w.startsWith(q))) return 2;
      return n.includes(q) ? 3 : 9;
    };
    return COUNTRIES.map((c) => [c, rank(c)] as const).filter(([, r]) => r < 9).sort((a, b) => a[1] - b[1]).map(([c]) => c);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    input.current?.focus();
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function choose(iso: string) {
    onChange(iso);
    setOpen(false);
    setQuery("");
  }

  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); if (results[active]) choose(results[active].iso); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
  }

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        className="field flex h-full items-center gap-1.5 !px-3 whitespace-nowrap"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelledBy}
        aria-label={current ? `Country code: ${current.name} +${current.dial}` : "Choose a country code"}
        onClick={() => { setOpen((o) => !o); setActive(0); }}
        onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); } }}
      >
        <span aria-hidden>{current ? flagOf(current.iso) : "🌐"}</span>
        <span className="text-sm text-ink-900">+{current?.dial ?? ""}</span>
        <ChevronDown className="size-3.5 text-ink-400" aria-hidden />
      </button>

      {open && (
        <div className="absolute left-0 z-30 mt-1 w-[min(20rem,calc(100vw-2.5rem))] rounded-xl border border-line bg-surface p-2 shadow-[var(--shadow-lift)]">
          <label className="flex items-center gap-2 rounded-lg border border-line bg-offwhite px-2.5">
            <Search className="size-4 text-ink-400" aria-hidden />
            <input
              ref={input}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setActive(0); }}
              onKeyDown={onKey}
              placeholder="Search country or code"
              className="w-full bg-transparent py-2 text-sm text-ink-900 outline-none placeholder:text-ink-400"
              role="combobox"
              aria-expanded
              aria-controls={`${id}-list`}
              aria-activedescendant={results[active] ? `${id}-${results[active].iso}` : undefined}
              aria-label="Search country or code"
            />
          </label>
          <ul ref={list} id={`${id}-list`} role="listbox" className="mt-1 max-h-60 overflow-y-auto overscroll-contain" aria-label="Countries">
            {results.length === 0 && <li className="px-3 py-2 text-sm text-ink-500">No country matches “{query}”.</li>}
            {results.map((c, i) => (
              <li
                key={c.iso}
                id={`${id}-${c.iso}`}
                data-index={i}
                role="option"
                aria-selected={c.iso === value}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => { e.preventDefault(); choose(c.iso); }}
                className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm ${i === active ? "bg-emerald-50" : ""} ${c.iso === value ? "font-semibold text-emerald-700" : "text-ink-900"}`}
              >
                <span aria-hidden>{flagOf(c.iso)}</span>
                <span className="flex-1 truncate">{c.name}</span>
                <span className="text-ink-500">+{c.dial}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
