import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
mkdirSync("test-results", { recursive: true });
const base = process.argv[2] ?? "http://localhost:3100";
const browser = await chromium.launch();
for (const [w, h] of [[390, 844], [768, 1024], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 600, hasTouch: w < 1024 });
  const page = await ctx.newPage();
  await page.goto(base + "/", { waitUntil: "load" });
  await page.waitForTimeout(500);
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
  await page.waitForTimeout(800);
  await page.locator("footer").first().screenshot({ path: `test-results/footer-${w}.png` });
  console.log("footer", w, await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth, Math.round(document.querySelector("footer").getBoundingClientRect().height)]));
  await ctx.close();
}
await browser.close();
