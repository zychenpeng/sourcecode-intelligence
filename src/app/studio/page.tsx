import type { Metadata } from "next";
import Link from "next/link";
import Monogram from "@/components/Monogram";
import Marquee from "@/components/Marquee";
import { cases, lanes, laneMeta } from "@/data/cases";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Studio", description: "原始碼智慧：台北的設計＋工程工作室。服務、流程、團隊、徵才。" };
const own = cases.filter((c) => c.role === "自有產品").length;
const laneEn: Record<string, string> = { "營運系統": "Ops systems", "平台與 App": "Platforms & apps", "品牌官網": "Brand sites" };
const steps = [["Define", "1 day", "一次會議把範圍講清楚：給誰用、解決什麼、第一版要有什麼、不做什麼。寫成一頁 spec。"], ["Design + build", "together", "不分設計期與開發期。畫圖的人就是寫 code 的人，AI agent 24 小時協作，最快一天交出可以點的初版。"], ["Ship", "then iterate", "Vercel、App Store、LINE。上線後照真實用戶的行為改，每次改動都有部署紀錄。"]];
const team = [["Sean Peng", "Co-founder · Product & engineering", "從 0 到 1 把產品做出來的人。設計、前端、AI 整合、量化交易研究。"], ["Kevin", "Co-founder · Ops & business", "資金營運與商業策略。市場拓展與客戶關係。"]];

export default function StudioPage() {
  return (
    <div className="pt-14 md:pt-20">
      <div className="gx grid items-end gap-8 border-b border-line pb-10 md:grid-cols-12">
        <div className="md:col-span-8"><h1 className="h-display text-6xl md:text-8xl">Studio</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-ink-2">原始碼智慧從 {site.since} 年開始在台北做軟體。沒有分「設計部」和「工程部」，因為每一次交接都會掉東西。畫圖的人就是寫 code 的人，寫 code 的人就是上線後接電話的人。</p></div>
        <div className="flex justify-center md:col-span-4 md:justify-end"><Monogram size={180} /></div>
      </div>

      <section className="gx grid gap-10 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4"><div className="mono">What we build</div></div>
        <ol className="md:col-span-8">
          {lanes.map((l, i) => (
            <li key={l} className="appear grid gap-4 border-t border-line py-7 md:grid-cols-12">
              <div className="mono md:col-span-1">0{i + 1}</div>
              <div className="h-mid text-3xl md:col-span-5 md:text-4xl">{laneEn[l]}</div>
              <div className="md:col-span-6"><p className="text-sm leading-7 text-ink-2">{laneMeta[l].desc}</p><p className="mono mt-3">{cases.filter((c) => c.lane === l).map((c) => <Link key={c.slug} href={`/works/${c.slug}`} className="ul mr-3">{c.name}</Link>)}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="gx grid gap-10 border-t border-line py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4"><div className="mono">How</div><h2 className="h-mid mt-2 text-3xl md:text-4xl">Three steps. One team.</h2></div>
        <div className="grid gap-4 md:col-span-8 md:grid-cols-3">
          {steps.map(([t, s, d], i) => <div key={t} className="appear rounded-2xl bg-panel p-6"><div className="mono">0{i + 1} · {s}</div><div className="h-mid mt-2 text-2xl">{t}</div><p className="mt-3 text-sm leading-7 text-ink-2">{d}</p></div>)}
        </div>
      </section>

      <Marquee items={[...site.stack, "Claude Code", "MCP"]} />

      <section className="gx grid gap-10 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4"><div className="mono">Numbers</div></div>
        <dl className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-4">
          {[[`${cases.length}`, "shipped"], [`${own}`, "of our own"], ["1", "day to first build"], ["2", "open-source MCPs"]].map(([k, d]) => <div key={d}><dt className="h-display text-6xl">{k}</dt><dd className="mono mt-2">{d}</dd></div>)}
        </dl>
      </section>

      <section className="gx grid gap-10 border-t border-line py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4"><div className="mono">Team</div><h2 className="h-mid mt-2 text-3xl">Two people, plus agents.</h2></div>
        <div className="grid gap-4 md:col-span-8 md:grid-cols-2">
          {team.map(([n, r, b]) => <div key={n} className="rounded-2xl bg-panel p-6"><div className="h-mid text-2xl">{n}</div><div className="mono mt-1">{r}</div><p className="mt-3 text-sm leading-7 text-ink-2">{b}</p></div>)}
        </div>
      </section>

      <section id="careers" className="gx py-16 md:py-24">
        <div className="sky rounded-3xl p-6 md:p-12">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5"><div className="mono">Careers</div><h2 className="h-display mt-3 text-4xl md:text-6xl">We hire<br />people who<br />ship with AI.</h2></div>
            <div className="rounded-2xl bg-panel p-6 md:col-span-7 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3"><div className="h-mid text-2xl">{site.careers.title}</div><div className="mono">{site.careers.salary} · {site.careers.location}</div></div>
              <ul className="mt-5 space-y-1 text-sm leading-7 text-ink-2">{site.careers.requirements.map((r) => <li key={r}>· {r}</li>)}</ul>
              <p className="mt-5 text-sm leading-7 text-ink-2">{site.careers.howTo}</p>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(site.careers.title + " — 投遞")}`} className="pill pill-blue mt-6">Apply →</a>
            </div>
          </div>
        </div>
      </section>

      <div className="gx grid gap-2 border-t border-line py-6 text-[12px] md:grid-cols-4">
        <a className="mono ul" href={`mailto:${site.email}`}>{site.email}</a>
        <div className="mono">{site.address}</div>
        <div className="mono"><a className="ul" href={site.github} target="_blank" rel="noreferrer">GitHub</a></div>
        <div className="mono md:text-right">© {new Date().getFullYear()} {site.legalName}</div>
      </div>
    </div>
  );
}
