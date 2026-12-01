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

  // Reloads should not restore an old scroll position either.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    const top = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    top();
    // Run again after paint, in case the router or late content moved the page.
    const id = requestAnimationFrame(top);
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // A link to the page you are already on does not change the pathname, so handle it here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || !a.href) return;
      const url = new URL(a.href);
      if (url.origin === location.origin && url.pathname === location.pathname && !url.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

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
