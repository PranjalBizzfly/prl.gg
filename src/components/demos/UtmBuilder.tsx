"use client";

import { useId, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CopyButton, DemoFrame, cleanSlug, isValidUrl } from "./shared";
import { toTitleCase } from "@/lib/text";

const FIELDS = [
  { key: "utm_source", label: "Campaign source", hint: "Where the traffic comes from, e.g. instagram", required: true, suggestions: ["instagram", "whatsapp", "newsletter", "linkedin", "facebook"] },
  { key: "utm_medium", label: "Campaign medium", hint: "The type of channel, e.g. social, email, qr", required: true, suggestions: ["social", "email", "qr", "sms", "cpc"] },
  { key: "utm_campaign", label: "Campaign name", hint: "e.g. summer-sale-2026", required: true },
  { key: "utm_term", label: "Campaign term", hint: "Optional: paid keyword" },
  { key: "utm_content", label: "Campaign content", hint: "Optional: which creative or placement" },
] as const;

type Key = (typeof FIELDS)[number]["key"];
const EMPTY = { url: "", utm_source: "", utm_medium: "", utm_campaign: "", utm_term: "", utm_content: "", slug: "" };
const EXAMPLE = { url: "https://example.com/summer-sale", utm_source: "instagram", utm_medium: "social", utm_campaign: "summer-sale-2026", utm_term: "", utm_content: "story", slug: "summer-ig" };

export function UtmBuilder() {
  const id = useId();
  const [v, setV] = useState<Record<keyof typeof EMPTY, string>>(EXAMPLE);
  const set = (k: keyof typeof EMPTY, val: string) => setV((p) => ({ ...p, [k]: val }));
  const urlOk = isValidUrl(v.url.trim());

  const result = useMemo(() => {
    if (!urlOk) return "";
    const u = new URL(v.url.trim());
    for (const f of FIELDS) {
      const val = v[f.key as Key].trim();
      if (val) u.searchParams.set(f.key, val);
      else u.searchParams.delete(f.key);
    }
    return u.toString();
  }, [v, urlOk]);

  const missing = FIELDS.filter((f) => "required" in f && f.required && !v[f.key as Key].trim()).map((f) => f.key);
  const slug = cleanSlug(v.slug);

  return (
    <DemoFrame title="UTM builder" note="The builder runs entirely in your browser and nothing you type is sent anywhere. Shortening a tagged URL into a real PRL.gg link happens in your PRL.gg workspace.">
      <form className="grid gap-4 md:grid-cols-2" onSubmit={(e) => e.preventDefault()} noValidate>
        <div className="md:col-span-2">
          <label htmlFor={`${id}-url`} className="label">Destination URL *</label>
          <input id={`${id}-url`} className="field font-mono" type="url" inputMode="url" maxLength={2048} value={v.url} onChange={(e) => set("url", e.target.value)} placeholder="https://example.com/landing-page" aria-invalid={!!v.url && !urlOk} spellCheck={false} />
          {v.url && !urlOk && <p className="mt-1 text-xs text-danger">Enter a full web address starting with https://</p>}
        </div>
        {FIELDS.map((f) => (
          <div key={f.key}>
            <label htmlFor={`${id}-${f.key}`} className="label">
              {f.label} {"required" in f && f.required ? "*" : ""} <code className="ml-1 font-normal text-ink-400">{f.key}</code>
            </label>
            <input id={`${id}-${f.key}`} className="field" maxLength={100} value={v[f.key as Key]} onChange={(e) => set(f.key, e.target.value)} placeholder={f.hint} spellCheck={false} />
            {"suggestions" in f && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {f.suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => set(f.key, s)} className={`rounded-full border px-2.5 py-0.5 text-xs ${v[f.key as Key] === s ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-line text-ink-500 hover:border-emerald-500"}`}>
                    {toTitleCase(s)}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        <div>
          <label htmlFor={`${id}-slug`} className="label">Preferred slug</label>
          <input id={`${id}-slug`} className="field font-mono" maxLength={64} value={v.slug} onChange={(e) => set("slug", e.target.value)} placeholder="summer-ig" spellCheck={false} />
        </div>
      </form>

      <div className="mt-6 rounded-2xl border border-line bg-offwhite p-4">
        <p className="label">Generated URL</p>
        <output className="block min-h-12 rounded-xl bg-surface p-3 font-mono text-sm break-all text-ink-900" aria-live="polite">
          {result || <span className="text-ink-400">Enter a valid destination URL to build the tagged link.</span>}
        </output>
        {result && missing.length > 0 && <p className="mt-2 text-xs text-gold-700">Recommended: fill in {missing.join(", ")} so reports group this traffic correctly.</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          <CopyButton id="utm" text={result} label="Copy URL" disabled={!result} />
          <button type="button" className="btn-ghost !px-3.5 !py-2" onClick={() => setV(EMPTY)}>
            <RotateCcw className="size-4" aria-hidden /> Reset
          </button>
          <button type="button" className="btn-ghost !px-3.5 !py-2" onClick={() => setV(EXAMPLE)}>Load Example</button>
        </div>
        {result && slug && (
          <p className="mt-4 text-sm text-ink-700">
            In PRL.gg, this tagged URL would sit behind a short link such as <code className="font-mono font-semibold text-ink-900">PRL.gg/{slug}</code> (preview only).
          </p>
        )}
      </div>
    </DemoFrame>
  );
}
