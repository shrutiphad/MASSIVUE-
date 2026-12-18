// Mobile check for the MASSIVUE Academy site.
// Usage: npm run dev (in another terminal), then: node scripts/mobile-check.mjs [baseUrl]
// Needs Playwright once: npm i -D playwright && npx playwright install chromium
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.argv[2] || "http://localhost:3000";
const PAGES = ["/", "/academy/enterprises", "/academy/universities", "/courses", "/why-massivue"];
const WIDTHS = [320, 375, 390, 430];
mkdirSync("scripts/shots", { recursive: true });

const browser = await chromium.launch();
let problems = 0;
for (const w of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 844 }, isMobile: true, hasTouch: true });
  for (const path of PAGES) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 400) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(30); }
    await page.waitForTimeout(600);
    const r = await page.evaluate((W) => {
      const over = [...document.querySelectorAll("body *")]
        .filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.right > W + 1 && !e.closest(".chips,.tabs"); })
        .slice(0, 5).map((e) => e.className || e.tagName);
      const small = [...document.querySelectorAll("a.btn,button.btn")]
        .filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44).length;
      return { sw: document.documentElement.scrollWidth, over, small };
    }, w);
    const bad = r.sw > w || r.over.length || r.small || errors.length;
    if (bad) problems++;
    console.log(`${bad ? "✗" : "✓"} ${String(w).padEnd(4)} ${path.padEnd(24)} width ${r.sw}${r.over.length ? " · sticking out: " + r.over.join(", ") : ""}${r.small ? " · small buttons: " + r.small : ""}${errors.length ? " · errors: " + errors.slice(0, 2).join(" | ") : ""}`);
    await page.screenshot({ path: `scripts/shots/${(path.replace(/\//g, "_") || "_home")}_${w}.png`, fullPage: true });
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(problems ? `\n${problems} page/width combinations need fixing.` : "\nAll pages pass at every width.");
