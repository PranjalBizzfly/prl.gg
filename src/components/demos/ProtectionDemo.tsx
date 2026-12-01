"use client";

import { useEffect, useId, useState } from "react";
import { Ban, Clock, Lock, ShieldCheck } from "lucide-react";
import { DemoFrame } from "./shared";

type Tab = "password" | "expiry" | "status";

export function ProtectionDemo() {
  const id = useId();
  const [tab, setTab] = useState<Tab>("password");
  const [pw, setPw] = useState("");
  const [unlock, setUnlock] = useState<"idle" | "ok" | "bad">("idle");
  const [expiry, setExpiry] = useState("2026-12-31T23:59");
  const [enabled, setEnabled] = useState(true);
  const [limit, setLimit] = useState(100);
  const [clicks, setClicks] = useState(96);
  // Current time lives in state, refreshed by a timer, so rendering stays pure.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 15000);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, []);

  const expired = expiry && now !== null ? new Date(expiry).getTime() < now : false;
  const limited = clicks >= limit;
  const status = !enabled ? "Disabled" : expired ? "Expired" : limited ? "Click limit reached" : "Active";

  return (
    <DemoFrame title="Link protection preview" note="A simulation of how protections behave. Passwords typed here are checked in your browser against the sample password and are never sent anywhere.">
      <div role="tablist" aria-label="Protection type" className="mb-5 inline-flex flex-wrap rounded-full border border-line bg-offwhite p-1">
        {([["password", "Password"], ["expiry", "Expiry & Limits"], ["status", "Link Status"]] as [Tab, string][]).map(([k, l]) => (
          <button key={k} role="tab" type="button" id={`${id}-tab-${k}`} aria-selected={tab === k} aria-controls={`${id}-panel`} onClick={() => setTab(k)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${tab === k ? "bg-forest-900 text-white" : "text-ink-500"}`}>
            {l}
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${tab}`}>
        {tab === "password" && (
          <div className="mx-auto max-w-sm rounded-3xl border border-line bg-offwhite p-6 text-center">
            <Lock className="mx-auto size-8 text-emerald-600" aria-hidden />
            <p className="mt-3 font-mono text-sm text-ink-500">PRL.gg/proposal</p>
            <h4 className="mt-1 text-lg font-bold">This Link Is Password Protected</h4>
            <p className="mt-1 text-sm text-ink-500">Enter the password to continue. (Sample password: <code className="font-semibold">demo</code>)</p>
            <form className="mt-4 grid gap-2" onSubmit={(e) => { e.preventDefault(); setUnlock(pw === "demo" ? "ok" : "bad"); }}>
              <label htmlFor={`${id}-pw`} className="sr-only">Password</label>
              <input id={`${id}-pw`} type="password" className="field text-center" value={pw} onChange={(e) => { setPw(e.target.value); setUnlock("idle"); }} autoComplete="off" />
              <button className="btn-primary" type="submit">Open Link</button>
            </form>
            <p className="mt-3 min-h-5 text-sm" aria-live="polite">
              {unlock === "ok" && <span className="text-emerald-700">Correct. A real link would now redirect to its destination.</span>}
              {unlock === "bad" && <span className="text-danger">That password isn&apos;t right.</span>}
            </p>
          </div>
        )}

        {tab === "expiry" && (
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor={`${id}-exp`} className="label">Expires at</label>
              <input id={`${id}-exp`} type="datetime-local" className="field" value={expiry} onChange={(e) => setExpiry(e.target.value)} />
              <p className="mt-1.5 text-xs text-ink-500">Pick a time in the past to see the link expire.</p>
            </div>
            <div>
              <label htmlFor={`${id}-lim`} className="label">Click limit</label>
              <input id={`${id}-lim`} type="number" min={1} max={100000} className="field" value={limit} onChange={(e) => setLimit(Math.max(1, Number(e.target.value) || 1))} />
              <div className="mt-2 flex items-center gap-2 text-xs text-ink-500">
                Sample clicks so far: <strong className="text-ink-900">{clicks}</strong>
                <button type="button" className="rounded-full border border-line px-2 py-0.5 hover:border-emerald-500" onClick={() => setClicks((c) => c + 1)}>+1 Click</button>
                <button type="button" className="rounded-full border border-line px-2 py-0.5 hover:border-emerald-500" onClick={() => setClicks(0)}>Reset</button>
              </div>
            </div>
            <StatusCard status={status} />
          </div>
        )}

        {tab === "status" && (
          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-offwhite p-4">
              <span>
                <span className="block text-sm font-bold">Link enabled</span>
                <span className="text-xs text-ink-500">Switch a link off instantly, then back on.</span>
              </span>
              <input type="checkbox" role="switch" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} className="size-5 accent-emerald-600" />
            </label>
            <StatusCard status={status} />
          </div>
        )}
      </div>
    </DemoFrame>
  );
}

function StatusCard({ status }: { status: string }) {
  const active = status === "Active";
  const Icon = active ? ShieldCheck : status === "Disabled" ? Ban : Clock;
  return (
    <div className={`md:col-span-2 flex items-center gap-3 rounded-2xl p-4 ${active ? "bg-emerald-50 text-emerald-700" : "bg-gold-100 text-gold-700"}`} aria-live="polite">
      <Icon className="size-6 shrink-0" aria-hidden />
      <div>
        <p className="text-sm font-bold">Status: {status}</p>
        <p className="text-xs">{active ? "Visitors are redirected to the destination." : "The redirect stops. Visitors do not reach the destination."}</p>
      </div>
    </div>
  );
}
