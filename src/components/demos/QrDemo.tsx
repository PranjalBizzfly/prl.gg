"use client";

import { useEffect, useId, useRef, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";
import { DemoFrame, cleanSlug } from "./shared";

const SLUGS = ["summer", "menu", "brochure", "expo"];

export function QrDemo() {
  const id = useId();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [slug, setSlug] = useState("summer");
  const [dest, setDest] = useState("https://example.com/summer-sale");
  const [framed, setFramed] = useState(true);
  const [error, setError] = useState("");
  const s = cleanSlug(slug) || "summer";
  const text = `https://prl.gg/${s}`;

  useEffect(() => {
    if (!canvas.current) return;
    QRCode.toCanvas(canvas.current, text, { width: 220, margin: 1, color: { dark: "#07231a", light: "#ffffff" }, errorCorrectionLevel: "M" }).catch(() => setError("Could not draw the QR code."));
  }, [text]);

  function trigger(href: string, name: string) {
    const a = document.createElement("a");
    a.href = href;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function downloadPng() {
    if (canvas.current) trigger(canvas.current.toDataURL("image/png"), `qr-${s}-preview.png`);
  }
  async function downloadSvg() {
    const svg = await QRCode.toString(text, { type: "svg", margin: 1, color: { dark: "#07231a", light: "#ffffff" } });
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    trigger(url, `qr-${s}-preview.svg`);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <DemoFrame title="QR code preview" note="The QR code is generated in your browser and encodes a preview address. That address is not a live link unless you create it in PRL.gg, where every short link gets its own QR code.">
      <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
        <div className="grid gap-4">
          <div>
            <p className="label" id={`${id}-pick`}>Choose a slug</p>
            <div className="flex flex-wrap gap-2" role="group" aria-labelledby={`${id}-pick`}>
              {SLUGS.map((x) => (
                <button key={x} type="button" aria-pressed={s === x} onClick={() => setSlug(x)} className={`rounded-full border px-3 py-1 font-mono text-sm ${s === x ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-line hover:border-emerald-500"}`}>
                  /{x}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label" htmlFor={`${id}-slug`}>Or type one</label>
            <input id={`${id}-slug`} className="field font-mono" value={slug} maxLength={64} onChange={(e) => setSlug(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor={`${id}-dest`}>Destination behind the link</label>
            <input id={`${id}-dest`} className="field font-mono" value={dest} onChange={(e) => setDest(e.target.value)} />
            <p className="mt-1.5 text-xs text-ink-500">Change this and the QR code stays the same. It encodes the short link, not the destination.</p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={framed} onChange={(e) => setFramed(e.target.checked)} className="size-4 accent-emerald-600" /> Show a branded frame
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-primary !py-2" onClick={downloadPng}><Download className="size-4" aria-hidden /> PNG</button>
            <button type="button" className="btn-ghost !py-2" onClick={downloadSvg}><Download className="size-4" aria-hidden /> SVG</button>
          </div>
          {error && <p className="text-sm text-danger">{error}</p>}
        </div>
        <figure className={`mx-auto w-fit rounded-3xl p-4 text-center ${framed ? "bg-forest-900" : "bg-white"}`}>
          <canvas ref={canvas} className="rounded-xl bg-white" width={220} height={220} aria-label={`QR code that encodes ${text}`} role="img" />
          <figcaption className={`mt-3 font-mono text-sm font-semibold ${framed ? "text-white" : "text-ink-900"}`}>
            {framed && <span className="mb-1 block font-sans text-[11px] font-bold tracking-widest text-gold-400 uppercase">Scan me</span>}
            PRL.gg/{s}
          </figcaption>
        </figure>
      </div>
    </DemoFrame>
  );
}
