/**
 * Strict visibility check in both themes (real Chromium from .browsers/).
 *   PLAYWRIGHT_BROWSERS_PATH=./.browsers node scripts/contrast-check.mjs [baseUrl] [--routes=home,contact] [--widths=390,1440]
 * Every visible text run, form value and icon-only button is compared with the pixels really behind
 * it (the text is hidden and the page screenshotted), using WCAG AA: 4.5:1, or 3:1 for large text and icons.
 * Report: test-results/contrast.txt
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const base = process.argv.find((a) => a.startsWith("http")) ?? "http://localhost:3100";
const opt = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split("=")[1].split(",");
const widths = (opt("widths") ?? ["390", "1440"]).map(Number);

async function routes() {
  const only = opt("routes");
  if (only) return only.map((r) => (r === "home" ? "/" : "/" + r));
  const xml = await (await fetch(base + "/sitemap.xml")).text();
  const seen = new Map();
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const p = new URL(m[1]).pathname;
    const seg = p.split("/")[1] ?? "";
    if (!seen.has(seg)) seen.set(seg, p);
  }
  return [...new Set(["/", "/contact", "/explore", "/pricing", ...seen.values()])];
}

/** Runs in the page: what is on screen right now that a visitor has to be able to see. */
function collect(done) {
  const out = [];
  const opacityOf = (el) => { let o = 1; for (let p = el; p; p = p.parentElement) o *= Number(getComputedStyle(p).opacity); return o; };
  for (const el of document.querySelectorAll("body *")) {
    if (el.closest("svg, script, style, noscript, .sr-only, [inert], .marquee, [aria-label='Accepted payment methods']")) continue; // logos are exempt
    if (el.dataset.cc && done.includes(el.dataset.cc)) continue;
    const field = el.matches("input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea, select");
    const texts = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
    const iconOnly = el.matches("a, button, summary") && !el.textContent.trim() && el.querySelector("svg");
    if (!field && !texts.length && !iconOnly) continue;
    if (el.disabled) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility !== "visible") continue;
    let rect;
    if (iconOnly) rect = el.querySelector("svg").getBoundingClientRect();
    else if (field) rect = el.getBoundingClientRect();
    else { const r = document.createRange(); r.selectNodeContents(texts[0]); rect = r.getClientRects()[0]; }
    if (!rect || rect.width < 3 || rect.height < 5) continue;
    if (rect.top < 0 || rect.bottom > innerHeight || rect.left < 0 || rect.right > innerWidth) continue;
    const x = rect.left + Math.min(rect.width / 2, 40), y = rect.top + rect.height / 2;
    const hit = document.elementFromPoint(x, y);
    if (!hit || !(hit === el || el.contains(hit) || hit.contains(el))) continue; // covered or clipped away
    const opacity = opacityOf(el);
    if (opacity < 0.05) continue;
    let color = cs.webkitTextFillColor || cs.color;
    let text = iconOnly ? `[icon] ${el.getAttribute("aria-label") ?? ""}` : texts.map((t) => t.textContent.trim()).join(" ");
    let kind = iconOnly ? "icon" : "text";
    if (field) {
      const empty = !el.value;
      text = empty ? `[placeholder] ${el.placeholder ?? ""}` : el.value;
      if (empty && !el.placeholder) continue;
      if (empty) color = getComputedStyle(el, "::placeholder").color;
      kind = empty ? "placeholder" : "text";
    }
    if (!iconOnly && !/[\p{L}\p{N}]/u.test(text)) continue; // bullets and separators carry no information
    const size = parseFloat(cs.fontSize), bold = Number(cs.fontWeight) >= 700;
    el.dataset.cc ||= String(Math.random()).slice(2);
    out.push({
      id: el.dataset.cc, text: text.slice(0, 48), kind, color, opacity,
      large: size >= 24 || (bold && size >= 18.66), size,
      decorative: !!el.closest("[aria-hidden=true]"),
      where: `${el.tagName.toLowerCase()}.${String(el.className).split(" ").filter(Boolean).slice(0, 6).join(".")}`,
      rect: { x: rect.left, y: rect.top, w: Math.min(rect.width, innerWidth - rect.left), h: rect.height },
    });
  }
  return out;
}

/** Runs in a blank page: contrast of each item's colour against the screenshot behind it. */
async function measure({ png, items }) {
  const img = new Image();
  img.src = "data:image/png;base64," + png;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width; c.height = img.height;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, 0);
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = (css) => { probe.clearRect(0, 0, 1, 1); probe.fillStyle = "rgba(0,0,0,0)"; probe.fillStyle = css; probe.fillRect(0, 0, 1, 1); return [...probe.getImageData(0, 0, 1, 1).data]; };
  const lum = (p) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(p[0]) + 0.7152 * f(p[1]) + 0.0722 * f(p[2]); };
  return items.map((it) => {
    const fg = rgba(it.color);
    const a = (fg[3] / 255) * it.opacity;
    if (fg[3] === 0) return { ...it, ratio: null }; // gradient-filled text: judged by eye
    const ratios = [];
    for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) {
      const px = Math.round(it.rect.x + (it.rect.w - 1) * (i / 8)), py = Math.round(it.rect.y + it.rect.h * (0.3 + j * 0.2));
      const bg = g.getImageData(px, py, 1, 1).data;
      const mix = [0, 1, 2].map((k) => fg[k] * a + bg[k] * (1 - a));
      const l1 = lum(mix), l2 = lum(bg);
      ratios.push((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05));
    }
    ratios.sort((x, y) => x - y);
    return { ...it, ratio: ratios[Math.floor(ratios.length * 0.2)] };
  });
}

const HIDE = "*,*::before,*::after{transition:none!important;animation-play-state:paused!important} *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important;text-decoration-color:transparent!important} ::placeholder{color:transparent!important} a svg,button svg,summary svg{visibility:hidden!important}";

const browser = await chromium.launch();
const lab = await (await browser.newContext()).newPage();
const fails = new Map();
let checked = 0;

async function scan(page, theme, label, { scroll = true } = {}) {
  const done = [];
  const vh = page.viewportSize().height;
  const total = scroll ? await page.evaluate(() => document.documentElement.scrollHeight) : vh;
  for (let y = 0; y < total; y += Math.floor(vh * 0.65)) {
    if (scroll) { await page.evaluate((yy) => scrollTo({ top: yy, behavior: "instant" }), y); await page.waitForTimeout(450); }
    const items = await page.evaluate(collect, done);
    if (!items.length) continue;
    const style = await page.addStyleTag({ content: HIDE });
    const png = (await page.screenshot()).toString("base64");
    await style.evaluate((n) => n.remove());
    for (const r of await lab.evaluate(measure, { png, items })) {
      done.push(r.id);
      checked++;
      if (r.ratio === null) continue;
      const need = r.large || r.kind === "icon" ? 3 : 4.5;
      if (r.ratio >= need - 0.05) continue;
      const key = `${theme}|${r.where}|${r.color}`;
      const f = fails.get(key) ?? { theme, where: r.where, color: r.color, ratio: 99, need, count: 0, samples: new Set(), pages: new Set(), decorative: r.decorative };
      f.ratio = Math.min(f.ratio, r.ratio); f.count++; f.samples.add(r.text); f.pages.add(label);
      fails.set(key, f);
    }
  }
}

const list = await routes();
for (const theme of ["light", "dark"]) {
  for (const w of widths) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, reducedMotion: "reduce", hasTouch: w < 1024 });
    await ctx.addInitScript((t) => localStorage.setItem("prl-theme", t), theme);
    for (const route of list) {
      const page = await ctx.newPage();
      try {
        await page.goto(base + route, { waitUntil: "load", timeout: 30000 });
        await page.waitForTimeout(500);
        await scan(page, theme, `${route}@${w}`);
        // Interactive layers that only exist once opened.
        if (route === "/") {
          await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
          if (w < 1360) {
            await page.getByRole("button", { name: /menu/i }).first().click();
            await page.waitForTimeout(400);
            await scan(page, theme, `mobile-menu@${w}`, { scroll: false });
            await page.keyboard.press("Escape");
          } else {
            const triggers = page.locator("header [aria-controls=mega-menu]");
            for (let i = 0; i < (await triggers.count()); i++) {
              await triggers.nth(i).click();
              await page.waitForTimeout(300);
              await scan(page, theme, `mega-menu-${i}@${w}`, { scroll: false });
              await triggers.nth(i).click();
            }
          }
          await page.keyboard.press("/");
          await page.waitForTimeout(400);
          await scan(page, theme, `search@${w}`, { scroll: false });
        }
        if (route === "/contact") {
          await page.getByRole("button", { name: "Send Message" }).click(); // shows every field error
          await page.waitForTimeout(300);
          await scan(page, theme, `contact-errors@${w}`);
        }
      } catch (e) {
        console.log(`FAILED ${theme} ${w} ${route}: ${String(e.message).slice(0, 90)}`);
      }
      await page.close();
    }
    await ctx.close();
    console.log(`done ${theme} ${w}`);
  }
}
await browser.close();

const rows = [...fails.values()].sort((a, b) => a.theme.localeCompare(b.theme) || a.ratio - b.ratio);
const report = [`${checked} items measured on ${list.length} routes, widths ${widths.join(",")}; ${rows.length} failing style(s)`,
  ...rows.map((r) => `${r.theme.padEnd(5)} ${r.ratio.toFixed(2)}/${r.need}  x${r.count}${r.decorative ? " (mockup)" : ""}  ${r.where}  ${r.color}  "${[...r.samples].slice(0, 3).join(" | ")}"  on ${[...r.pages].slice(0, 2).join(", ")}`)].join("\n");
mkdirSync("test-results", { recursive: true });
writeFileSync("test-results/contrast.txt", report);
console.log(report.split("\n")[0]);
