"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronUp, Search } from "lucide-react";
import type { SearchGroup } from "@/lib/search-index";

export function ExploreDirectory({ groups }: { groups: SearchGroup[] }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const total = groups.reduce((n, g) => n + g.pages.length, 0);

  const visible = useMemo(() => {
    const term = q.trim().toLowerCase();
    return groups
      .filter((g) => !filter || g.label === filter)
      .map((g) => ({ ...g, pages: term ? g.pages.filter((p) => p.title.toLowerCase().includes(term)) : g.pages }))
      .filter((g) => g.pages.length);
  }, [groups, q, filter]);
  const shown = visible.reduce((n, g) => n + g.pages.length, 0);
  const allCollapsed = visible.length > 0 && visible.every((g) => collapsed.has(g.label));

  const toggle = (label: string) =>
    setCollapsed((s) => {
      const n = new Set(s);
      if (n.has(label)) n.delete(label);
      else n.add(label);
      return n;
    });

  const chip = (label: string, count: number, value: string | null) => {
    const on = filter === value;
    return (
      <button
        key={label}
        type="button"
        onClick={() => setFilter(value)}
        aria-pressed={on}
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${on ? "border-emerald-500 bg-emerald-50 text-ink-900" : "border-line text-ink-900 hover:border-emerald-500"}`}
      >
        {label} <span className="text-xs font-medium text-ink-400">{count}</span>
      </button>
    );
  };

  return (
    <>
      <div className="rounded-3xl border border-line bg-surface/60 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <label className="flex flex-1 items-center gap-3 rounded-full border border-line bg-offwhite px-5 py-3.5 focus-within:border-emerald-500">
            <Search className="size-5 text-ink-500" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages..." aria-label="Search pages" className="min-w-0 flex-1 bg-transparent text-ink-900 outline-none placeholder:text-ink-400" />
          </label>
          <div className="flex items-center justify-between gap-6 sm:justify-start">
            <span className="text-sm font-bold tracking-[0.14em] text-ink-900 uppercase">{shown} Pages</span>
            <button
              type="button"
              onClick={() => setCollapsed(allCollapsed ? new Set() : new Set(visible.map((g) => g.label)))}
              className="border-b-2 border-emerald-500 pb-0.5 text-sm font-semibold text-ink-900"
            >
              {allCollapsed ? "Expand All" : "Collapse All"}
            </button>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {chip("All", total, null)}
          {groups.map((g) => chip(g.label, g.pages.length, g.label))}
        </div>
      </div>

      <div className="mt-8">
        {visible.length === 0 && <p className="py-16 text-center text-ink-500">No pages match &ldquo;{q}&rdquo;.</p>}
        {visible.map((g) => {
          const isCollapsed = collapsed.has(g.label);
          return (
            <section key={g.label} className="pt-14" aria-labelledby={`grp-${g.label}`}>
              <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
                <div>
                  <h2 id={`grp-${g.label}`} className="text-4xl font-extrabold sm:text-5xl">{g.label}</h2>
                  <span className="mt-3 block h-1 w-12 rounded-full bg-emerald-500" aria-hidden />
                </div>
                <button type="button" onClick={() => toggle(g.label)} aria-expanded={!isCollapsed} className="flex items-center gap-2 text-sm font-semibold text-ink-900">
                  {g.pages.length} Pages <ChevronUp className={`size-4 transition-transform ${isCollapsed ? "rotate-180" : ""}`} aria-hidden />
                </button>
              </div>
              {!isCollapsed && (
                <ul className="grid gap-x-8 gap-y-1 pt-6 sm:grid-cols-2 lg:grid-cols-3">
                  {g.pages.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href} className="block py-3 text-[17px] font-semibold text-ink-900 transition hover:text-emerald-600">{p.title}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
