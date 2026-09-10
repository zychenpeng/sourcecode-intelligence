import type { Metadata } from "next";
import Link from "next/link";
import DeviceFrame from "@/components/DeviceFrame";
import { cases } from "@/data/cases";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "關於", description: "原始碼智慧：台北的軟體工作室。設計、工程、上線，同一群人。團隊與徵才。" };

const own = cases.filter((c) => c.role === "自有產品").length;
const team = [
  { name: "Sean Peng", role: "共同創辦人 · 產品與工程", bio: "從 0 到 1 把產品做出來的人。設計、前端、AI 整合、量化交易研究。" },
  { name: "Kevin", role: "共同創辦人 · 營運與商務", bio: "資金營運與商業策略。市場拓展與客戶關係。" },
];

export default function AboutPage() {
  return (
    <div>
      <div className="container-x pt-32 md:pt-44">
        <div className="eyebrow">About</div>
        <h1 className="display-lg mt-2 max-w-[14em] text-4xl md:text-6xl">畫圖的人，<br />就是寫 code 的人。</h1>
      </div>

      <div className="container-x mt-14 grid items-end gap-0 md:grid-cols-12">
        <div className="bleed-l md:col-span-8"><DeviceFrame src="/cases/motion-lab/hero.jpg" video="/cases/motion-lab/hero.mp4" autoplay alt="motion-lab" sizes="(min-width:768px) 66vw, 100vw" priority /></div>
        <div className="relative z-10 -mt-10 ml-auto w-[40%] md:col-span-3 md:col-start-10 md:-ml-10 md:mb-10 md:mt-0 md:w-auto"><DeviceFrame kind="mobile" src="/cases/bida/m3.jpg" alt="BIDA" sizes="(min-width:768px) 22vw, 45vw" /></div>
      </div>

      <div className="container-x mt-16 grid gap-10 md:grid-cols-12">
        <div className="space-y-6 text-base leading-8 text-ink-2 md:col-span-6 md:col-start-2">
          <p>原始碼智慧從 {site.since} 年開始，在台北做軟體。我們沒有分成「設計部」和「工程部」，因為每一次交接都會掉東西。畫圖的人就是寫 code 的人，寫 code 的人就是上線後接電話的人。</p>
          <p>我們用 AI agent 當同事，不當工具。需求定下來之後，agent 24 小時在跑，人只做判斷。這是為什麼最快能在一天內交出可以點的初版。</p>
          <p>{cases.length} 件上線作品裡有 {own} 件是自己的產品。我們用自己的錢和時間試過這套做法，才敢拿來接案。</p>
        </div>
        <dl className="grid grid-cols-2 gap-8 self-start md:col-span-4 md:col-start-9">
          {[[`${cases.length}`, "件上線作品"], [`${own}`, "件自有產品"], ["1", "天交出初版"], ["2", "個開源 MCP"]].map(([k, d]) => (
            <div key={d}><dt className="display text-5xl">{k}</dt><dd className="mt-2 text-sm text-ink-2">{d}</dd></div>
          ))}
        </dl>
      </div>

      <section className="container-x hairline mt-24 grid gap-10 pt-16 md:grid-cols-12">
        <div className="md:col-span-4"><div className="eyebrow">Team</div><h2 className="display mt-2 text-3xl">兩個人，加一群 agent。</h2></div>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 md:col-span-8">
          {team.map((t) => (
            <div key={t.name} className="bg-paper p-6"><div className="display text-xl">{t.name}</div><div className="caption mt-1">{t.role}</div><p className="mt-3 text-sm leading-7 text-ink-2">{t.bio}</p></div>
          ))}
        </div>
      </section>

      <section id="careers" className="container-x hairline mt-20 grid gap-10 pt-16 md:grid-cols-12">
        <div className="md:col-span-4"><div className="eyebrow">Careers</div><h2 className="display mt-2 text-3xl">我們在找和 AI 一起工作的下一代工程師。</h2></div>
        <div className="md:col-span-8">
          <div className="border border-line p-7 md:p-9">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="display text-2xl">{site.careers.title}</div>
              <div className="caption">{site.careers.salary} · {site.careers.location}</div>
            </div>
            <ul className="mt-6 space-y-2 text-sm leading-7 text-ink-2">{site.careers.requirements.map((r) => <li key={r}>· {r}</li>)}</ul>
            <p className="mt-6 text-sm leading-7 text-ink-2">{site.careers.howTo}</p>
            <a href={`mailto:${site.email}?subject=${encodeURIComponent(site.careers.title + " — 投遞")}`} className="btn-solid mt-6">投遞 <span aria-hidden>→</span></a>
          </div>
        </div>
      </section>

      <section className="container-x hairline mt-20 grid gap-8 py-16 md:grid-cols-12">
        <div className="md:col-span-4"><div className="eyebrow">Studio</div><h2 className="display mt-2 text-3xl">台北，市民大道三段。</h2></div>
        <div className="text-sm leading-7 text-ink-2 md:col-span-8">
          <p>{site.address}</p>
          <p><a className="link-line font-mono" href={`mailto:${site.email}`}>{site.email}</a> · <a className="link-line" href={site.github} target="_blank" rel="noreferrer">GitHub</a></p>
          <p className="mt-2">{site.legalName}</p>
          <Link href="/contact" className="btn-solid mt-6">談你的產品 <span aria-hidden>→</span></Link>
        </div>
      </section>
    </div>
  );
}
