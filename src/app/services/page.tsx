import type { Metadata } from "next";
import Link from "next/link";
import DeviceFrame from "@/components/DeviceFrame";
import { lanes, laneMeta, getCase, cases } from "@/data/cases";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "服務", description: "營運系統、平台與 App、品牌官網。設計、工程、上線，同一群人。" };

const items: Record<string, string[]> = {
  "營運系統": ["後台與 SaaS", "AI 整合（Claude API、MCP）", "組織記憶與自動化", "權限與稽核", "既有系統對接"],
  "平台與 App": ["雙邊市場、會員平台", "iOS／Android（React Native）", "LINE 生態（LIFF、官方帳號）", "金流（綠界、Stripe）", "防詐與 consent 流程"],
  "品牌官網": ["視覺方向與參考站研究", "資訊架構與文案", "WebGL／動態效果", "SEO 與表單", "Vercel 部署與維運"],
};

const steps = [
  { n: "01", t: "需求定義", d: "一次會議把範圍講清楚：給誰用、解決什麼、第一版要有什麼、不做什麼。一天內拍板，寫成一頁 spec。" },
  { n: "02", t: "設計與開發同步", d: "不分設計期與開發期。畫圖的人就是寫 code 的人，AI agent 24 小時協作，最快一天交出可點的初版。" },
  { n: "03", t: "上線與迭代", d: "Vercel、App Store、LINE。上線後照真實用戶的行為改，每次改動都有部署紀錄。" },
];

export default function ServicesPage() {
  return (
    <div className="container-x pt-32 md:pt-44">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7"><div className="eyebrow">Services</div><h1 className="display-lg mt-2 text-4xl md:text-6xl">我們能打造什麼</h1></div>
        <p className="max-w-md self-end text-sm leading-7 text-ink-2 md:col-span-5">三種東西，同一套做法。每一種底下都有已上線的案例，不是想像圖。</p>
      </div>

      <div className="mt-16 space-y-24 md:mt-24">
        {lanes.map((l, i) => {
          const rep = getCase(laneMeta[l].rep)!;
          const others = cases.filter((c) => c.lane === l && c.slug !== rep.slug);
          return (
            <section key={l} className="grid items-center gap-8 md:grid-cols-12">
              <div className={`${i % 2 === 1 ? "bleed-r md:order-2 md:col-span-6 md:col-start-7" : "bleed-l md:col-span-7"}`}>
                <Link href={`/works/${rep.slug}`} className="block"><DeviceFrame src={`/cases/${rep.slug}/hero.jpg`} video={rep.video ? `/cases/${rep.slug}/hero.mp4` : undefined} alt={rep.name} sizes="(min-width:768px) 58vw, 100vw" /></Link>
              </div>
              <div className={i % 2 === 1 ? "md:col-span-5 md:col-start-1 md:row-start-1" : "md:col-span-4 md:col-start-9"}>
                <div className="eyebrow">{laneMeta[l].en}</div>
                <h2 className="display mt-2 text-3xl md:text-4xl">{l}</h2>
                <p className="mt-5 text-sm leading-7 text-ink-2">{laneMeta[l].desc}</p>
                <ul className="mt-6 space-y-1 text-sm text-ink-2">{items[l].map((it) => <li key={it}>· {it}</li>)}</ul>
                <div className="caption mt-6">案例 · <Link className="link-line" href={`/works/${rep.slug}`}>{rep.name}</Link>{others.map((o) => <span key={o.slug}> · <Link className="link-line" href={`/works/${o.slug}`}>{o.name}</Link></span>)}</div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="hairline mt-28 pt-16">
        <div className="eyebrow">Process</div>
        <h2 className="display mt-2 text-3xl md:text-4xl">三步，從一句話到上線。</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="reveal border-t border-line pt-5"><div className="caption">{s.n}</div><div className="display mt-2 text-2xl">{s.t}</div><p className="mt-3 text-sm leading-7 text-ink-2">{s.d}</p></li>
          ))}
        </ol>
      </section>

      <section className="hairline mt-20 grid gap-10 pt-16 md:grid-cols-12">
        <div className="md:col-span-4"><div className="eyebrow">Stack</div><h2 className="display mt-2 text-3xl">用什麼做</h2></div>
        <div className="md:col-span-8">
          <ul className="flex flex-wrap gap-2">{site.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
            <a href="https://github.com/mnemox-ai/tradememory-protocol" target="_blank" rel="noreferrer" className="group bg-paper p-6"><div className="eyebrow-acc">Open source · MCP</div><div className="display mt-2 text-xl group-hover:underline">TradeMemory Protocol</div><p className="mt-2 text-sm leading-7 text-ink-2">交易 AI 的決策稽核與記憶層。</p></a>
            <a href="https://github.com/zychenpeng/idea-reality-mcp" target="_blank" rel="noreferrer" className="group bg-paper p-6"><div className="eyebrow-acc">Open source · MCP</div><div className="display mt-2 text-xl group-hover:underline">idea-reality-mcp</div><p className="mt-2 text-sm leading-7 text-ink-2">寫第一行 code 之前先查市場。</p></a>
          </div>
        </div>
      </section>

      <section className="hairline mt-20 grid gap-10 py-16 md:grid-cols-12">
        <div className="md:col-span-4"><div className="eyebrow">Fees</div><h2 className="display mt-2 text-3xl">錢怎麼算</h2></div>
        <div className="space-y-5 text-sm leading-7 text-ink-2 md:col-span-7 md:col-start-6">
          <p><strong className="text-ink">第一次聊：</strong>免費。先確認值不值得做，再談。</p>
          <p><strong className="text-ink">初版（MVP）：</strong>固定價，依範圍報。含設計、開發、上線。</p>
          <p><strong className="text-ink">後續：</strong>依里程碑分期，或月費維運。追加減都寫下來。</p>
          <p className="text-ink-3">數字依範圍差很多，聊過才報得準。</p>
          <Link href="/contact" className="btn-solid mt-4">談你的產品 <span aria-hidden>→</span></Link>
        </div>
      </section>
    </div>
  );
}
