"use client";

import { useState } from "react";
import { site } from "@/data/site";

type State = "idle" | "sending" | "done" | "error";
const kinds = ["營運系統（後台／SaaS／AI 整合）", "平台與 App（Web／iOS／Android）", "品牌官網", "還不確定，先聊"];
const budgets = ["還不確定", "30 萬以下", "30–80 萬", "80–200 萬", "200 萬以上"];
const timing = ["還沒定", "1 個月內要上", "1–3 個月", "3 個月以上"];
const sources = ["Google 搜尋", "朋友介紹", "看過我們的作品", "Threads / IG", "其他"];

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
      setState("done");
      form.reset();
    } catch { setState("error"); }
  }

  if (state === "done") {
    return (
      <div className="border border-line p-8">
        <div className="display text-2xl">收到了。</div>
        <p className="mt-3 text-sm leading-7 text-ink-2">兩個工作天內回信。先聊範圍，再談時間與錢。急件直接寫 <a className="link-line font-mono" href={`mailto:${site.email}`}>{site.email}</a>。</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-7 md:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="block"><span className="eyebrow">姓名 *</span><input name="name" required maxLength={40} className="field mt-1" placeholder="怎麼稱呼" /></label>
      <label className="block"><span className="eyebrow">Email *</span><input name="email" type="email" required maxLength={80} className="field mt-1" placeholder="you@company.com" /></label>
      {!compact && (
        <>
          <label className="block"><span className="eyebrow">公司 / 品牌</span><input name="company" maxLength={60} className="field mt-1" placeholder="選填" /></label>
          <label className="block"><span className="eyebrow">LINE ID</span><input name="line" maxLength={40} className="field mt-1" placeholder="選填" /></label>
        </>
      )}
      <label className="block"><span className="eyebrow">想做什麼 *</span>
        <select name="kind" required className="field mt-1" defaultValue="">
          <option value="" disabled>請選擇</option>
          {kinds.map((k) => <option key={k}>{k}</option>)}
        </select>
      </label>
      <label className="block"><span className="eyebrow">預算區間</span>
        <select name="budget" className="field mt-1" defaultValue={budgets[0]}>{budgets.map((b) => <option key={b}>{b}</option>)}</select>
      </label>
      {!compact && (
        <>
          <label className="block"><span className="eyebrow">希望上線時間</span>
            <select name="timing" className="field mt-1" defaultValue={timing[0]}>{timing.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <label className="block"><span className="eyebrow">怎麼得知我們</span>
            <select name="source" className="field mt-1" defaultValue="">
              <option value="">選填</option>
              {sources.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        </>
      )}
      <label className="block md:col-span-2"><span className="eyebrow">一句話描述 *</span>
        <textarea name="note" required rows={compact ? 2 : 4} maxLength={1500} className="field mt-1" placeholder="要解決什麼、給誰用、現在卡在哪。" />
      </label>
      <div className="flex flex-wrap items-center gap-5 md:col-span-2">
        <button type="submit" disabled={state === "sending"} className="btn-solid disabled:opacity-60">{state === "sending" ? "送出中…" : "送出"} <span aria-hidden>→</span></button>
        <span className="text-xs text-ink-3">兩個工作天內回信。</span>
        {state === "error" && <span className="text-xs text-acc">送出失敗，請直接寫 <a href={`mailto:${site.email}`} className="font-mono underline">{site.email}</a>。</span>}
      </div>
    </form>
  );
}
