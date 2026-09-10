import Image from "next/image";
import Link from "next/link";
import Shot from "@/components/Shot";
import Manifesto from "@/components/Manifesto";
import ContactForm from "@/components/ContactForm";
import Monogram from "@/components/Monogram";
import Marquee from "@/components/Marquee";
import { cases, getCase } from "@/data/cases";
import { site } from "@/data/site";

const own = cases.filter((c) => c.role === "自有產品").length;

// Work grid: [slug, colStart, colSpan, marginTop]
const grid: [string, number, number, number][] = [
  ["angelrun", 1, 7, 0],
  ["buzzing", 9, 4, 48],
  ["bida", 1, 3, 40],
  ["cchc", 5, 5, 0],
  ["motion-lab", 10, 3, 64],
  ["goodnight-girls", 3, 4, 24],
];
const laneEn: Record<string, string> = { "營運系統": "Ops system", "平台與 App": "Platform", "品牌官網": "Brand site" };

export default function Home() {
  return (
    <>
      <a id="top" />
      {/* ===== Hero: sky panel ===== */}
      <section className="sky relative isolate overflow-hidden" style={{ minHeight: "calc(100svh - var(--bar-h) * 2)" }}>
        <div className="sky-streaks" aria-hidden><i /><i /><i /><i /></div>
        <div className="gx relative grid min-h-[inherit] grid-rows-[auto_1fr_auto] py-6">
          <div className="grid gap-4 text-[13px] leading-6 text-ink-2 md:grid-cols-12">
            <div className="push push-1 md:col-span-3"><span className="mono-ink">Design &amp; Engineering studio</span><br />Taipei · since {site.since}</div>
            <div className="push push-2 md:col-span-3 md:col-start-5">Thinking in products.<br />Shipping with care.</div>
            <div className="push push-3 md:col-span-4 md:col-start-9">原始碼智慧做軟體：營運系統、平台與 App、品牌官網。{cases.length} 件上線，{own} 件是自己的產品。每一件都點得進去。</div>
          </div>

          <div className="relative flex items-center justify-center py-6 md:py-2">
            <div className="float-in relative w-[92%] max-w-[1100px]" style={{ maxHeight: "46svh" }}>
              <Image src="/gen/word.jpg" alt="" width={1800} height={1018} priority className="word bob mx-auto h-auto w-full" style={{ maxHeight: "46svh", width: "auto", maxWidth: "100%" }} />
              <span className="mono absolute -bottom-2 right-0 text-ink-3/70">placeholder · final: “source code”</span>
            </div>
          </div>

          <div className="grid items-end gap-6 md:grid-cols-12">
            <h1 className="h-display push push-2 text-[15vw] text-ink md:col-span-8 md:text-[min(9vw,15svh)]">We ship.<br />Then we talk.</h1>
            <div className="push push-3 flex flex-wrap gap-3 md:col-span-4 md:justify-end">
              <Link href="/contact" className="pill pill-blue">Start a project →</Link>
              <Link href="/works" className="pill pill-line">See the work</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Statement ===== */}
      <section className="gx border-b border-line py-20 md:py-28">
        <div className="col12 items-center gap-y-10">
          <div className="appear col-span-6 flex justify-center md:col-span-3"><Monogram /></div>
          <div className="appear col-span-6 md:col-span-8 md:col-start-5">
            <p className="h-mid text-3xl md:text-5xl">We design and engineer software for founders and brands in Taiwan.</p>
            <p className="mt-6 text-lg leading-8 text-ink-2">Since {site.since}: <Link href="/works" className="ul">{cases.length} shipped</Link>, <span className="ul">{own} of our own</span>. Ops systems, platforms &amp; apps, brand sites. 第一版最快一天交出來，然後我們再談。</p>
          </div>
        </div>
      </section>

      {/* ===== Work grid ===== */}
      <section className="gx py-20 md:py-28">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="h-display text-5xl md:text-7xl">Work</h2>
          <Link href="/works" className="mono-ink ul">All {cases.length} ↗</Link>
        </div>
        <div className="col12 gap-y-14 md:gap-y-10">
          {grid.map(([slug, start, span, mt]) => {
            const c = getCase(slug)!;
            const mobile = c.mobileOnly;
            return (
              <div key={slug} className="appear col-span-6 lg:[grid-column:var(--gc)] lg:[margin-top:var(--mt)]" style={{ ["--gc" as string]: `${start} / span ${span}`, ["--mt" as string]: `${mt}px` }}>
                <Link href={`/works/${slug}`} className="group block lift">
                  <Shot src={`/cases/${slug}/${mobile ? "mobile" : "hero"}.jpg`} alt={c.name} video={!mobile && c.video ? `/cases/${slug}/hero.mp4` : undefined} ratio={mobile ? "9/16" : "16/10"} sizes={`(min-width:1024px) ${Math.round((span / 12) * 100)}vw, 100vw`} priority={slug === "angelrun"} />
                  <div className="mt-3 flex items-baseline justify-between">
                    <span className="mono-ink group-hover:text-blue">{c.name}</span>
                    <span className="mono">{c.year} · {laneEn[c.lane]} ↗</span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <Marquee items={[...site.stack, "MCP", "Claude Code", "Vercel"]} />

      {/* ===== Manifesto ===== */}
      <Manifesto />

      {/* ===== Contact card ===== */}
      <section className="gx py-20 md:py-28">
        <div className="sky rounded-3xl p-6 md:p-12">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="h-display text-5xl md:text-7xl">Talk<br />to us.</h2>
              <p className="mt-5 max-w-sm text-sm leading-7 text-ink-2">兩個工作天內回信。先聊範圍，再談時間與錢。第一次聊不收費。</p>
              <p className="mono mt-6"><a className="ul" href={`mailto:${site.email}`}>{site.email}</a></p>
            </div>
            <div className="md:col-span-7"><ContactForm compact /></div>
          </div>
        </div>
      </section>

      {/* ===== footer row ===== */}
      <div className="gx grid gap-2 border-t border-line py-6 text-[12px] md:grid-cols-4">
        <a className="mono ul" href={`mailto:${site.email}`}>{site.email}</a>
        <div className="mono"><a className="ul" href={site.github} target="_blank" rel="noreferrer">GitHub</a> · <Link className="ul" href="/studio#careers">Careers</Link></div>
        <div className="mono">{site.addressShort} · 市民大道三段</div>
        <div className="mono md:text-right">© {new Date().getFullYear()} {site.legalName}</div>
      </div>
    </>
  );
}
