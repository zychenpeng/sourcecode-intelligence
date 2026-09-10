import type { Metadata } from "next";
import Link from "next/link";
import Shot from "@/components/Shot";
import { cases, lanes, type Lane } from "@/data/cases";

export const metadata: Metadata = { title: "Work", description: "原始碼智慧的上線作品。營運系統、平台與 App、品牌官網。" };
const laneEn: Record<string, string> = { "營運系統": "Ops", "平台與 App": "Platform", "品牌官網": "Brand" };
const spans = [7, 5, 4, 8, 5, 7, 6, 6, 4, 8];
const mts = [0, 56, 32, 0, 48, 0, 24, 0, 40, 0];

export default async function WorksPage({ searchParams }: { searchParams: Promise<{ lane?: string }> }) {
  const { lane } = await searchParams;
  const active = lanes.includes(lane as Lane) ? (lane as Lane) : null;
  const list = active ? cases.filter((c) => c.lane === active) : cases;
  return (
    <div className="gx pt-14 md:pt-20">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
        <h1 className="h-display text-6xl md:text-8xl">Work</h1>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/works" className={`mono-ink ${!active ? "ul" : "hover:text-blue"}`}>All</Link>
          {lanes.map((l) => <Link key={l} href={`/works?lane=${l}`} className={`mono-ink ${active === l ? "ul" : "hover:text-blue"}`}>{laneEn[l]}</Link>)}
          <span className="mono">{String(list.length).padStart(2, "0")} · 2024–2026</span>
        </div>
      </div>
      <div className="col12 mt-12 gap-y-14 md:gap-x-8 md:gap-y-16">
        {list.map((c, i) => {
          const mobile = c.mobileOnly;
          const span = mobile ? 3 : spans[i % spans.length];
          return (
            <div key={c.slug} className="appear col-span-6 lg:[grid-column:var(--gc)] lg:[margin-top:var(--mt)]" style={{ ["--gc" as string]: `span ${span}`, ["--mt" as string]: `${mts[i % mts.length]}px` }}>
              <Link href={`/works/${c.slug}`} className="group block lift">
                <Shot src={`/cases/${c.slug}/${mobile ? "mobile" : "hero"}.jpg`} alt={c.name} video={!mobile && c.video ? `/cases/${c.slug}/hero.mp4` : undefined} ratio={mobile ? "9/16" : "16/10"} sizes={`(min-width:1024px) ${Math.round((span / 12) * 100)}vw, 100vw`} priority={i < 2} />
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="mono-ink group-hover:text-blue">{c.name}</span>
                  <span className="mono whitespace-nowrap">{c.year} · {laneEn[c.lane]} · {c.role === "自有產品" ? "Own" : "Client"} ↗</span>
                </div>
                <p className="mt-2 max-w-[38ch] text-sm leading-6 text-ink-2">{c.oneLiner}</p>
              </Link>
            </div>
          );
        })}
      </div>
      <div className="mt-24 flex flex-col items-start gap-5 border-t border-line py-14 md:flex-row md:items-end md:justify-between">
        <h2 className="h-display text-4xl md:text-6xl">Something<br />like this?</h2>
        <Link href="/contact" className="pill pill-blue">Start a project →</Link>
      </div>
    </div>
  );
}
