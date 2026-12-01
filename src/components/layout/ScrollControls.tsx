"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

/**
 * 1. Every page opens at its hero: on each navigation, jump to the very top
 *    (unless the URL targets an anchor such as #faq-title).
 * 2. A floating toggle: "down" near the top of a long page, "up" once scrolled.
 */
export function ScrollControls() {
  const pathname = usePathname();
  const [nearTop, setNearTop] = useState(true);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollable(max > window.innerHeight * 0.5);
      setNearTop(window.scrollY < Math.max(400, max / 2));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  if (!scrollable) return null;
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go = () =>
    window.scrollTo({ top: nearTop ? document.documentElement.scrollHeight : 0, behavior: reduce ? "instant" : "smooth" });

  return (
    <button
      type="button"
      onClick={go}
      aria-label={nearTop ? "Scroll To Bottom" : "Scroll To Top"}
      title={nearTop ? "Scroll To Bottom" : "Scroll To Top"}
      className="fixed right-4 bottom-4 z-40 inline-flex size-11 items-center justify-center rounded-full bg-forest-900 text-white shadow-[var(--shadow-lift)] ring-1 ring-white/10 transition hover:bg-forest-700 sm:right-6 sm:bottom-6"
    >
      {nearTop ? <ArrowDown className="size-5" aria-hidden /> : <ArrowUp className="size-5" aria-hidden />}
    </button>
  );
}
