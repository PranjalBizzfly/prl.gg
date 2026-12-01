"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Plus } from "lucide-react";
import type { Faq } from "@/content/types";
import { toTitleCase } from "@/lib/text";

/**
 * FAQ accordion: only one answer is open at a time (opening a question closes
 * the previous one). Buttons carry aria-expanded/aria-controls; Up/Down/Home/End
 * move focus between questions, Enter/Space toggle.
 */
export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const id = useId();
  const [open, setOpen] = useState<number | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = faqs.length - 1;
    const go = (n: number) => {
      e.preventDefault();
      buttons.current[n]?.focus();
    };
    if (e.key === "ArrowDown") go(i === last ? 0 : i + 1);
    else if (e.key === "ArrowUp") go(i === 0 ? last : i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(last);
  }

  return (
    <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-surface text-left">
      {faqs.map((f, i) => {
        const expanded = open === i;
        return (
          <div key={i} className="px-5">
            <h3 className="m-0">
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={expanded}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(expanded ? null : i)}
                onKeyDown={(e) => onKey(e, i)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left font-display text-[16px] font-bold text-ink-900"
              >
                <span>{toTitleCase(f.q)}</span>
                <span className={`flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-ink-500 transition ${expanded ? "rotate-45 border-emerald-500 text-emerald-700" : ""}`} aria-hidden>
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={!expanded}>
              <p className="pb-5 leading-relaxed text-ink-700">{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
