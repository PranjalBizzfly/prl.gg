"use client";

import { useId, useMemo, useState } from "react";
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { DemoFrame, cleanSlug, isValidUrl } from "./shared";

const SAMPLE = `destination,slug,campaign,utm_source
https://example.com/summer-sale,summer-ig,Summer,instagram
https://example.com/summer-sale,summer-wa,Summer,whatsapp
https://example.com/expo,expo,Expo,email
https://example.com/launch,summer-ig,Launch,linkedin
not-a-url,launch-qr,Launch,qr`;

export function BulkDemo() {
  const id = useId();
  const [csv, setCsv] = useState(SAMPLE);

  const rows = useMemo(() => {
    const lines = csv.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return [];
    const header = lines[0].toLowerCase().split(",").map((h) => h.trim());
    const idx = (k: string) => header.indexOf(k);
    const seen = new Set<string>();
    return lines.slice(1, 201).map((line, n) => {
      const cells = line.split(",").map((c) => c.trim());
      const dest = cells[idx("destination")] ?? "";
      const slug = cleanSlug(cells[idx("slug")] ?? "");
      let state: "ok" | "warn" | "error" = "ok";
      let msg = "Ready";
      if (!isValidUrl(dest)) { state = "error"; msg = "Destination is not a valid URL"; }
      else if (!slug) { state = "warn"; msg = "No slug: one would be generated"; }
      else if (seen.has(slug)) { state = "error"; msg = "Duplicate slug in this file"; }
      if (slug) seen.add(slug);
      return { n: n + 2, dest, slug, campaign: cells[idx("campaign")] ?? "", source: cells[idx("utm_source")] ?? "", state, msg };
    });
  }, [csv]);

  const count = (s: string) => rows.filter((r) => r.state === s).length;

  return (
    <DemoFrame title="Bulk upload preview" note="This checks a sample file in your browser to show the idea of row-by-row results. The real column guide and sample file are provided inside PRL.gg's Bulk Upload. These columns are illustrative.">
      <label htmlFor={`${id}-csv`} className="label">Paste CSV Rows</label>
      <textarea id={`${id}-csv`} className="field h-40 font-mono text-xs" value={csv} onChange={(e) => setCsv(e.target.value)} spellCheck={false} />
      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold" aria-live="polite">
        <span className="text-emerald-700">{count("ok")} ready</span>
        <span className="text-gold-700">{count("warn")} warnings</span>
        <span className="text-danger">{count("error")} errors</span>
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead className="bg-offwhite text-ink-500">
            <tr><th className="p-2.5">Row</th><th className="p-2.5">Short link</th><th className="p-2.5">Campaign</th><th className="p-2.5">Source</th><th className="p-2.5">Result</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.n} className="border-t border-line-soft">
                <td className="p-2.5 text-ink-400">{r.n}</td>
                <td className="p-2.5 font-mono">{r.slug ? `PRL.gg/${r.slug}` : "None"}</td>
                <td className="p-2.5">{r.campaign}</td>
                <td className="p-2.5">{r.source}</td>
                <td className="p-2.5">
                  <span className={`inline-flex items-center gap-1 ${r.state === "ok" ? "text-emerald-700" : r.state === "warn" ? "text-gold-700" : "text-danger"}`}>
                    {r.state === "ok" ? <CheckCircle2 className="size-3.5" aria-hidden /> : r.state === "warn" ? <AlertTriangle className="size-3.5" aria-hidden /> : <XCircle className="size-3.5" aria-hidden />}
                    {r.msg}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DemoFrame>
  );
}
