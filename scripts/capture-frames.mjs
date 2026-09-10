import { chromium } from "playwright";
const [slug, url, waitMs = "20000"] = process.argv.slice(2);
const b = await chromium.launch({ headless: true, executablePath: process.env.CHROME_EXE, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, ignoreHTTPSErrors: true, locale: "en-US" });
const p = await ctx.newPage();
await p.goto(url, { waitUntil: "load", timeout: 90000 });
await p.waitForTimeout(+waitMs);
for (let i = 0; i < 4; i++) {
  await p.screenshot({ path: `design-ref/cases/${slug}-f${i}.jpg`, type: "jpeg", quality: 85, timeout: 60000 });
  await p.mouse.wheel(0, 700);
  await p.waitForTimeout(2500);
}
await b.close(); console.log("ok", slug);
