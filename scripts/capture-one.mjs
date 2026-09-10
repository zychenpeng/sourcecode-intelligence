import { chromium } from "playwright";
import fs from "node:fs";
const [slug, url, waitMs = "8000"] = process.argv.slice(2);
const out = `public/cases/${slug}`; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ headless: true, executablePath: process.env.CHROME_EXE, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
for (const [name, vp, scale] of [["hero", { width: 1440, height: 900 }, 1], ["mobile", { width: 390, height: 844 }, 2]]) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: scale, isMobile: name === "mobile", locale: "en-US", ignoreHTTPSErrors: true });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "load", timeout: 90000 });
  await p.waitForTimeout(+waitMs);
  await p.evaluate(() => { const a = document.activeElement; if (a && a !== document.body) a.blur(); document.body.focus(); });
  await p.mouse.move(2, 2);
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${out}/${name}.jpg`, type: "jpeg", quality: 88 });
  await ctx.close(); console.log(slug, name, "ok");
}
await b.close();
