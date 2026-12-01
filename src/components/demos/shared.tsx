"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy, Info } from "lucide-react";
import { site } from "@/lib/site";
import { toTitleCase } from "@/lib/text";

/** Wraps every interactive demo so it is never mistaken for production functionality. */
export function DemoFrame({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return (
    <section className="card overflow-hidden" aria-label={`${title} (interactive preview)`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-offwhite px-4 py-3 sm:px-5">
        <h3 className="text-sm font-bold">{toTitleCase(title)}</h3>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-2.5 py-1 text-[11px] font-semibold text-gold-700">
          <Info className="size-3.5" aria-hidden /> Interactive Preview
        </span>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
      <p className="border-t border-line bg-offwhite px-4 py-3 text-xs text-ink-500 sm:px-5">
        {note ?? "This preview runs in your browser only. It does not create, store or change any real link."}{" "}
        <a href={site.links.signup} className="font-semibold text-emerald-700 hover:underline">Create A Real Link In PRL.gg →</a>
      </p>
    </section>
  );
}

export function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  const copy = useCallback(async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
    } catch {
      setCopied(null);
      window.prompt("Copy this text:", text);
      return;
    }
    clearTimeout(t.current);
    t.current = setTimeout(() => setCopied(null), 1600);
  }, []);
  return { copied, copy };
}

export function CopyButton({ text, id, label = "Copy", disabled }: { text: string; id: string; label?: string; disabled?: boolean }) {
  const { copied, copy } = useCopy();
  const done = copied === id;
  return (
    <button type="button" className="btn-ghost !px-3.5 !py-2" onClick={() => copy(id, text)} disabled={disabled} aria-live="polite">
      {done ? <Check className="size-4 text-emerald-600" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      {done ? "Copied" : label}
    </button>
  );
}

export function isValidUrl(value: string) {
  try {
    const u = new URL(value);
    return (u.protocol === "https:" || u.protocol === "http:") && u.hostname.includes(".");
  } catch {
    return false;
  }
}

/** Mirrors the sanitising used by the reference site's own slug preview. */
export function cleanSlug(value: string) {
  return value.trim().replace(/[^a-zA-Z0-9._-]/g, "-").replace(/-+/g, "-").toLowerCase().slice(0, 64);
}
