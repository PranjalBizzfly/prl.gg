"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/**
 * One shared "Explore" row for the whole footer on phones. The link groups live in the page
 * either way (so crawlers and screen readers see every link); below `md` they are shown only
 * while the row is open, and from `md` up they are always shown.
 */
const Ctx = createContext<{ open: boolean; toggle: () => void }>({ open: false, toggle: () => {} });

export function FooterProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <Ctx.Provider value={{ open, toggle: () => setOpen((v) => !v) }}>{children}</Ctx.Provider>;
}

export function FooterToggle({ label }: { label: string }) {
  const { open, toggle } = useContext(Ctx);
  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={toggle}
      className="flex w-full items-center justify-between border-y border-white/10 py-4 text-left text-sm font-bold text-white md:hidden"
    >
      {label}
      <ChevronDown className={`size-4 text-mist/60 transition-transform duration-300 ${open ? "rotate-180 text-emerald-400" : ""}`} aria-hidden />
    </button>
  );
}

const SHOW = { block: ["block", "hidden md:block"], grid: ["grid", "hidden md:grid"] } as const;

/** Visible below `md` only while the footer row is open; always visible from `md` up. */
export function FooterBody({ children, className = "", id, display = "block" }: { children: ReactNode; className?: string; id?: string; display?: keyof typeof SHOW }) {
  const { open } = useContext(Ctx);
  return (
    <div id={id} className={`${SHOW[display][open ? 0 : 1]} ${className}`}>
      {children}
    </div>
  );
}
