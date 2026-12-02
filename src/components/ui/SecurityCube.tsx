"use client";

import { useEffect, useRef, useState } from "react";
import { Ban, Globe, Lock, ShieldCheck, Timer, Users } from "lucide-react";

const FACES = [
  { icon: Lock, label: "Password", t: "rotateY(0deg)" },
  { icon: Timer, label: "Expiry", t: "rotateY(90deg)" },
  { icon: Ban, label: "Disable", t: "rotateY(180deg)" },
  { icon: Globe, label: "Countries", t: "rotateY(-90deg)" },
  { icon: ShieldCheck, label: "HTTPS", t: "rotateX(90deg)" },
  { icon: Users, label: "Access", t: "rotateX(-90deg)" },
];

/** A draggable, slowly auto-rotating 3D cube — one face per link control. */
export function SecurityCube() {
  const cube = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const state = useRef({ x: -22, y: 30, vx: 0, vy: 0.35, down: false, lx: 0, ly: 0 });

  useEffect(() => {
    const el = cube.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    const s = state.current;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(tick); });
    io.observe(el);
    function tick() {
      if (!visible) { raf = 0; return; }
      if (!s.down && !reduce) {
        s.y += s.vy;
        s.vy += (0.35 - s.vy) * 0.03; // ease back to the idle spin after a flick
        s.x += (-22 - s.x) * 0.01;
      }
      el!.style.transform = `rotateX(${s.x}deg) rotateY(${s.y}deg)`;
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const down = (e: React.PointerEvent) => {
    const s = state.current;
    s.down = true; s.lx = e.clientX; s.ly = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const move = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.down) return;
    s.vy = (e.clientX - s.lx) * 0.5;
    s.y += s.vy;
    s.x = Math.max(-70, Math.min(70, s.x - (e.clientY - s.ly) * 0.4));
    s.lx = e.clientX; s.ly = e.clientY;
  };
  const up = () => { state.current.down = false; setDragging(false); };

  return (
    <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center" data-no-motion="">
      <div className="pointer-events-none absolute inset-0 -z-0 rounded-full bg-gold-500/15 blur-3xl" aria-hidden />
      <div
        className={`relative size-[260px] touch-none select-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
        style={{ perspective: 900 }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        role="img"
        aria-label="Rotating cube showing link controls: password, expiry, disable, country rules, HTTPS and access"
      >
        <div ref={cube} className="absolute inset-0 m-auto size-[150px]" style={{ transformStyle: "preserve-3d" }}>
          {FACES.map(({ icon: I, label, t }) => (
            <div
              key={label}
              className="cube-face absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl text-white"
              style={{ transform: `${t} translateZ(75px)` }}
            >
              <I className="size-9 text-gold-400" aria-hidden />
              <span className="text-xs font-bold tracking-wide">{label}</span>
            </div>
          ))}
        </div>
        {/* floor shadow */}
        <div className="pointer-events-none absolute -bottom-2 left-1/2 h-6 w-40 -translate-x-1/2 rounded-full bg-black/40 blur-xl" aria-hidden />
      </div>
      <p className="mt-4 text-xs text-mist/60">Drag to rotate</p>
    </div>
  );
}
