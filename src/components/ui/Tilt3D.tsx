"use client";

import { useEffect, useRef } from "react";

/**
 * A 3D stage. Children are laid out in a `preserve-3d` scene that follows the
 * pointer (smoothed) and sways gently when idle, so layers placed at different
 * `translateZ` depths separate and parallax like real objects.
 *
 * Children can read `--tx` (-1…1, horizontal rotation) to add extra parallax:
 *   transform: translateZ(80px) translateX(calc(var(--tx, 0) * -12px))
 *
 * Paused while off screen; static for visitors who prefer reduced motion.
 */
export function Tilt3D({ children, className = "", max = 12, perspective = 1600 }: { children: React.ReactNode; className?: string; max?: number; perspective?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const s = scene.current;
    if (!w || !s) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.style.transform = "rotateX(2deg) rotateY(-8deg)";
      return;
    }
    let tx = 0, ty = 0, cx = 0, cy = 0, hover = false, visible = true, raf = 0;
    const t0 = performance.now();

    const loop = (now: number) => {
      if (!visible) { raf = 0; return; }
      if (!hover) {
        const t = (now - t0) / 1000;
        tx = Math.sin(t * 0.6) * max * 0.3;
        ty = -max * 0.6 + Math.cos(t * 0.45) * max * 0.45;
      }
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      s.style.transform = `rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg)`;
      s.style.setProperty("--tx", (cy / max).toFixed(3));
      s.style.setProperty("--ty", (cx / max).toFixed(3));
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(w);

    const move = (e: PointerEvent) => {
      const r = w.getBoundingClientRect();
      ty = ((e.clientX - r.left) / r.width - 0.5) * max * 2;
      tx = -((e.clientY - r.top) / r.height - 0.5) * max * 2;
      hover = true;
    };
    const leave = () => { hover = false; };
    w.addEventListener("pointermove", move);
    w.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      w.removeEventListener("pointermove", move);
      w.removeEventListener("pointerleave", leave);
    };
  }, [max]);

  return (
    <div ref={wrap} data-no-motion="" className={className} style={{ perspective }}>
      <div ref={scene} className="relative will-change-transform" style={{ transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </div>
  );
}
