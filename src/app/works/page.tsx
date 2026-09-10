import type { Metadata } from "next";
import Link from "next/link";
import DeviceFrame from "@/components/DeviceFrame";
import { cases, lanes, type Case, type Lane } from "@/data/cases";

export const metadata: Metadata = { title: "作品", description: "原始碼智慧的上線作品：營運系統、平台與 App、品牌官網。每一件都點得進去。" };

function Card({ c, priority }: { c: Case; priority?: boolean }) {
  const mobile = c.mobileOnly;
  return (
    <Link href={`/works/${c.slug}`} className="group block reveal">
      <div className={`ph-hover ${mobile ? "w-[62%]" : ""}`}>
        <DeviceFrame kind={mobile ? "mobile" : "desktop"} src={`/cases/${c.slug}/${mobile ? "mobile" : "hero"}.jpg`} video={!mobile && c.video ? `/cases/${c.slug}/hero.mp4` : undefined} alt={c.name} priority={priority} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" />
      </div>
      <div className="caption mt-4">{c.lane} · {c.year} · {c.role}</div>
      <div className="display mt-1 text-xl">{c.name}</div>
      <div className="mt-1 max-w-[34ch] text-sm leading-7 text-ink-2">{c.oneLiner}</div>
    </Link>
  );
}

export default async function WorksPage({ searchParams }: { searchParams: Promise<{ lane?: string }> }) {
  const { lane } = await searchParams;
  const active = lanes.includes(lane as Lane) ? (lane as Lane) : null;
  const list = active ? cases.filter((c) => c.lane === active) : cases;
  const cols: Case[][] = [[], [], []];
  list.forEach((c, i) => cols[i % 3].push(c));

  return (
    <div className="container-x pt-32 md:pt-44">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7"><div className="eyebrow">Works</div><h1 className="display-lg mt-2 text-4xl md:text-6xl">作品</h1></div>
        <p className="max-w-md self-end text-sm leading-7 text-ink-2 md:col-span-5">{cases.length} 件上線作品，每一件都有真截圖、能連過去的網址，和做的時候學到的事。</p>
      </div>
      <div className="mt-12 flex flex-wrap items-baseline gap-x-7 gap-y-3 border-b border-line py-5">
        <Link href="/works" className={`link-line text-sm tracking-wider ${!active ? "text-ink" : "text-ink-3 hover:text-ink"}`}>全部</Link>
        {lanes.map((l) => (
          <Link key={l} href={`/works?lane=${l}`} className={`link-line text-sm tracking-wider ${active === l ? "text-ink" : "text-ink-3 hover:text-ink"}`}>{l}</Link>
        ))}
        <span className="caption ml-auto">{list.length} 件 · 2026</span>
      </div>
      <div className="stagger mt-14">
        {cols.map((col, ci) => (
          <div key={ci} className={`stagger-col ${ci === 1 ? "col-2" : ci === 2 ? "col-3" : ""}`}>
            {col.map((c, i) => <Card key={c.slug} c={c} priority={ci === 0 && i === 0} />)}
          </div>
        ))}
      </div>
      <div className="hairline mt-24 flex flex-col items-start gap-6 py-16 md:flex-row md:items-end md:justify-between">
        <div><div className="eyebrow">Next</div><div className="display mt-2 text-3xl md:text-4xl">想做類似的？先聊範圍。</div></div>
        <Link href="/contact" className="btn-solid">談你的產品 <span aria-hidden>→</span></Link>
      </div>
    </div>
  );
}
