import { chromium } from "playwright";
const [slug, url, n = "8", step = "800"] = process.argv.slice(2);
const b = await chromium.launch({ headless: true, executablePath: process.env.CHROME_EXE, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: "en-US" });
const p = await ctx.newPage();
await p.goto(url, { waitUntil: "load", timeout: 90000 });
await p.waitForTimeout(6000);
await p.mouse.move(720, 450);
for (let i = 0; i < +n; i++) {
  await p.screenshot({ path: `design-ref/refs/${slug}-s${i}.jpg`, type: "jpeg", quality: 82 });
  await p.mouse.wheel(0, +step);
  await p.waitForTimeout(1800);
}
await b.close(); console.log("ok", slug);
