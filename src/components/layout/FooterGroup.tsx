import type { ReactNode } from "react";

/** A footer link group: a small heading with an accent rule, then its links. */
export function FooterGroup({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="relative mb-4 border-b border-white/10 pb-3 text-xs font-bold tracking-[0.14em] !text-white uppercase md:mb-5">
        {heading}
        <span className="absolute -bottom-px left-0 h-0.5 w-8 bg-emerald-500" aria-hidden />
      </h2>
      {children}
    </div>
  );
}
