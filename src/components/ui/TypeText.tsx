"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Typing animation for heading text.
 *
 * - The full text is always in the server HTML (SEO, screen readers, no-JS).
 * - While typing, the full text stays in place but transparent, so the heading
 *   keeps its exact size (no layout shift) and the typed copy is drawn over it.
 * - Types once, when the heading scrolls into view; skipped entirely when the
 *   visitor prefers reduced motion.
 * - Before the script runs, CSS hides untyped headings (only when JS is on) and
 *   a 4s CSS fallback reveals them if the script never runs.
 */
export function TypeText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState<number | null>(null); // null = not typing

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.state = "done";
      return;
    }
    let startTimer: ReturnType<typeof setTimeout> | undefined;
    let tick: ReturnType<typeof setInterval> | undefined;
    const perChar = Math.max(14, Math.min(55, 900 / Math.max(text.length, 1)));
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        startTimer = setTimeout(() => {
          let i = 0;
          el.dataset.state = "typing";
          setCount(0);
          tick = setInterval(() => {
            i++;
            if (i >= text.length) {
              clearInterval(tick);
              setCount(null);
              el.dataset.state = "done";
            } else {
              setCount(i);
            }
          }, perChar);
        }, delay);
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(startTimer);
      clearInterval(tick);
    };
  }, [text, delay]);

  return (
    <span ref={ref} data-typing="" data-state="idle" className="relative block">
      <span className={className}>{text}</span>
      {count !== null && (
        <span aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
          {text.slice(0, count)}
          <span className="tw-caret" />
        </span>
      )}
    </span>
  );
}
