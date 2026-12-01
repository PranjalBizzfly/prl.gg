"use client";

import { useId, useState } from "react";
import { ArrowRight, Link2 } from "lucide-react";
import { CopyButton, DemoFrame, cleanSlug, isValidUrl } from "./shared";

export function ShortenerDemo() {
  const id = useId();
  const [url, setUrl] = useState("https://example.com/marketing/campaign/summer-sale/product?ref=newsletter");
  const [slug, setSlug] = useState("summer");
  const [touched, setTouched] = useState(false);
  const valid = isValidUrl(url.trim());
  const s = cleanSlug(slug);
  const preview = s ? `PRL.gg/${s}` : "";
  const saved = valid && preview ? Math.max(url.trim().length - preview.length, 0) : 0;

  return (
    <DemoFrame title="Link creation preview">
      <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); setTouched(true); }} noValidate>
        <div>
          <label htmlFor={`${id}-url`} className="label">Destination URL</label>
          <input
            id={`${id}-url`}
            className="field font-mono"
            type="url"
            inputMode="url"
            maxLength={2048}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onBlur={() => setTouched(true)}
            aria-invalid={touched && !valid}
            aria-describedby={`${id}-url-err`}
            spellCheck={false}
          />
          <p id={`${id}-url-err`} className="mt-1 min-h-4 text-xs text-danger">
            {touched && !valid ? "Enter a full web address starting with https://" : ""}
          </p>
        </div>
        <div>
          <label htmlFor={`${id}-slug`} className="label">Custom slug</label>
          <div className="flex items-stretch overflow-hidden rounded-xl border border-line bg-surface focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-100">
            <span className="flex items-center bg-offwhite px-3 font-mono text-sm text-ink-500">PRL.gg/</span>
            <input id={`${id}-slug`} className="min-w-0 flex-1 px-3 py-2.5 font-mono text-sm text-ink-900 outline-none" value={slug} maxLength={64} onChange={(e) => setSlug(e.target.value)} spellCheck={false} />
          </div>
        </div>
      </form>
      <div className="mt-5 rounded-2xl bg-forest-950 p-4 text-white sm:p-5">
        <p className="text-xs text-mist/70">Your Personal Redirect Link (preview)</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-2 font-mono text-lg font-semibold break-all sm:text-xl">
            <Link2 className="size-5 shrink-0 text-gold-400" aria-hidden />
            {valid && preview ? preview : "Not Ready Yet"}
          </p>
          <CopyButton id="short" text={preview} label="Copy Preview" disabled={!valid || !preview} />
        </div>
        {valid && preview && (
          <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-mist/70">
            <span className="max-w-full truncate font-mono">{url.trim()}</span>
            <ArrowRight className="size-3.5 shrink-0" aria-hidden /> {saved} characters shorter
          </p>
        )}
      </div>
    </DemoFrame>
  );
}
