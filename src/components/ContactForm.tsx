"use client";

import { useState } from "react";
import { site } from "@/data/site";

type State = "idle" | "sending" | "done" | "error";
const kinds = ["Ops system（後台／SaaS／AI 整合）", "Platform / App（Web／iOS／Android）", "Brand site（品牌官網）", "Not sure yet"];
const budgets = ["還不確定", "30 萬以下", "30–80 萬", "80–200 萬", "200 萬以上"];
const timing = ["還沒定", "1 個月內", "1–3 個月", "3 個月以上"];

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<State>("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error("bad");
      setState("done"); form.reset();
    } catch { setState("error"); }
  }
  if (state === "done") {
    return <div className="rounded-2xl bg-panel p-7"><div className="h-mid text-2xl">Got it.</div><p className="mt-2 text-sm leading-7 text-ink-2">兩個工作天內回信。先聊範圍，再談時間與錢。急件直接寫 <a className="ul font-mono" href={`mailto:${site.email}`}>{site.email}</a>。</p></div>;
  }
  return (
    <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <input name="name" required maxLength={40} className="input" placeholder="Name *" aria-label="姓名" />
      <input name="email" type="email" required maxLength={80} className="input" placeholder="Email *" aria-label="Email" />
      {!compact && <input name="company" maxLength={60} className="input" placeholder="Company / brand" aria-label="公司" />}
      {!compact && <input name="line" maxLength={40} className="input" placeholder="LINE ID" aria-label="LINE" />}
      <select name="kind" required className="input" defaultValue="" aria-label="想做什麼"><option value="" disabled>What to build *</option>{kinds.map((k) => <option key={k}>{k}</option>)}</select>
      <select name="budget" className="input" defaultValue={budgets[0]} aria-label="預算">{budgets.map((b) => <option key={b}>{b}</option>)}</select>
      {!compact && <select name="timing" className="input" defaultValue={timing[0]} aria-label="上線時間">{timing.map((t) => <option key={t}>{t}</option>)}</select>}
      <textarea name="note" required rows={compact ? 2 : 4} maxLength={1500} className="input md:col-span-2" placeholder="One line about it: what it solves, for whom, where you're stuck. *" aria-label="描述" />
      <div className="flex flex-wrap items-center gap-4 md:col-span-2">
        <button type="submit" disabled={state === "sending"} className="pill pill-blue disabled:opacity-60">{state === "sending" ? "Sending…" : "Send"} →</button>
        <span className="mono">Reply within 2 working days</span>
        {state === "error" && <span className="text-xs text-blue">送出失敗，請直接寫 <a href={`mailto:${site.email}`} className="ul font-mono">{site.email}</a></span>}
      </div>
    </form>
  );
}
