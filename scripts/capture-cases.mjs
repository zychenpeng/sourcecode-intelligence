// Capture case-study material: desktop hero, desktop full page, mobile full page, 8s hero video.
// usage: CHROME_EXE=... node scripts/capture-cases.mjs [slug...]
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const CASES = [
  { slug: "ai-ops", url: "https://ops.mnemox.ai/" },
  { slug: "realty-match", url: "https://realty-match.vercel.app/" },
  { slug: "angelrun", url: "https://angelrun.vercel.app/" },
  { slug: "buzzing", url: "https://traffic-match.vercel.app/" },
  { slug: "gorent", url: "https://gorentapp.com/" },
  { slug: "goodnight-girls", url: "https://goodnight-girls.com/" },
  { slug: "pilates", url: "https://pilates-app-ebon.vercel.app/" },
  { slug: "deify", url: "https://deify-ruddy.vercel.app/" },
  { slug: "shunfa", url: "https://shunfa.vercel.app/" },
  { slug: "cchc", url: "https://cchc.vercel.app/" },
  { slug: "bida", url: "https://bida-web.vercel.app/" },
  { slug: "motion-lab", url: "https://motion-lab-lake.vercel.app/" },
  { slug: "coliseum", url: "https://coliseum-package.vercel.app/" },
];

const only = process.argv.slice(2);
const out = path.resolve("design-ref/cases");
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_EXE, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });

async function one(c) {
  const log = (m) => console.log(`[${c.slug}] ${m}`);
  // desktop with video
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: "en-US", recordVideo: { dir: out, size: { width: 1440, height: 900 } }, ignoreHTTPSErrors: true });
  const page = await ctx.newPage();
  try {
    await page.goto(c.url, { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(8000);
    await page.screenshot({ path: `${out}/${c.slug}-hero.jpg`, type: "jpeg", quality: 88, timeout: 90000 });
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < Math.min(total, 12000); y += 600) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(120); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(800);
    try { await page.screenshot({ path: `${out}/${c.slug}-full.jpg`, type: "jpeg", quality: 80, fullPage: true, timeout: 90000, animations: "disabled" }); } catch (e) { log("full skipped " + e.message.slice(0, 40)); }
    log(`desktop ok h=${total}`);
  } catch (e) { log("desktop ERR " + e.message.slice(0, 80)); }
  const v = page.video();
  await ctx.close();
  if (v) { try { const p = await v.path(); fs.renameSync(p, `${out}/${c.slug}-hero.webm`); } catch {} }
  // mobile
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "en-US", ignoreHTTPSErrors: true });
  const mp = await m.newPage();
  try {
    await mp.goto(c.url, { waitUntil: "load", timeout: 60000 });
    await mp.waitForTimeout(6000);
    await mp.screenshot({ path: `${out}/${c.slug}-mobile-hero.jpg`, type: "jpeg", quality: 88, timeout: 90000 });
    try { await mp.screenshot({ path: `${out}/${c.slug}-mobile-full.jpg`, type: "jpeg", quality: 78, fullPage: true, timeout: 90000, animations: "disabled" }); } catch (e) { log("mobile full skipped"); }
    log("mobile ok");
  } catch (e) { log("mobile ERR " + e.message.slice(0, 80)); }
  await m.close();
}

const list = only.length ? CASES.filter((c) => only.includes(c.slug)) : CASES;
// run 3 at a time
for (let i = 0; i < list.length; i += 3) await Promise.all(list.slice(i, i + 3).map(one));
await browser.close();
