import { NextResponse } from "next/server";
import { site } from "@/data/site";

type Body = Record<string, string>;
const FIELDS: [string, string, number][] = [
  ["name", "姓名", 40], ["email", "Email", 80], ["company", "公司", 60], ["line", "LINE", 40],
  ["kind", "想做什麼", 40], ["budget", "預算", 20], ["timing", "上線時間", 20], ["source", "來源", 20], ["note", "描述", 1500],
];
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  arr.push(now); hits.set(ip, arr);
  return arr.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "too_many" }, { status: 429 });
  let raw: Body;
  try { raw = (await req.json()) as Body; } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (!raw || typeof raw !== "object") return NextResponse.json({ ok: false }, { status: 400 });
  if (raw.website) return NextResponse.json({ ok: true }); // honeypot
  const data: Body = {};
  for (const [k, , max] of FIELDS) {
    const v = typeof raw[k] === "string" ? raw[k].trim() : "";
    if (v.length > max) return NextResponse.json({ ok: false, error: "too_long" }, { status: 400 });
    data[k] = v;
  }
  if (!data.name || !data.email || !data.kind || !data.note) return NextResponse.json({ ok: false, error: "missing" }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return NextResponse.json({ ok: false, error: "email" }, { status: 400 });

  const text = FIELDS.map(([k, label]) => `${label}：${data[k] || "—"}`).join("\n");
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY missing; refusing\n" + text);
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "原始碼智慧官網 <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || site.email],
      reply_to: data.email,
      subject: `【官網詢問】${data.name}・${data.kind}`,
      text,
    }),
  });
  if (!r.ok) { console.error("[contact] resend failed", r.status, await r.text()); return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 }); }
  return NextResponse.json({ ok: true });
}
