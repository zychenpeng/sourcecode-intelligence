import Link from "next/link";
import DeviceFrame from "@/components/DeviceFrame";
import LaneIndex from "@/components/LaneIndex";
import ContactForm from "@/components/ContactForm";
import { getCase, cases } from "@/data/cases";
import { site } from "@/data/site";

const own = cases.filter((c) => c.role === "自有產品").length;
const client = cases.length - own;

function Cap({ slug, note }: { slug: string; note?: string }) {
  const c = getCase(slug)!;
  return (
    <div>
      <div className="caption">{c.lane} · {c.year} · {c.role}</div>
      <Link href={`/works/${c.slug}`} className="display link-line mt-1 inline-block text-xl">{c.name}</Link>
      {note && <p className="mt-2 max-w-[30ch] text-sm leading-7 text-ink-2">{note}</p>}
    </div>
  );
}

function Shot({ slug, kind = "desktop", sizes, priority = false }: { slug: string; kind?: "desktop" | "mobile"; sizes: string; priority?: boolean }) {
  const c = getCase(slug)!;
  const src = kind === "mobile" ? `/cases/${slug}/mobile.jpg` : `/cases/${slug}/hero.jpg`;
  return (
    <Link href={`/works/${slug}`} className="group block">
      <div className="ph-hover">
        <DeviceFrame kind={kind} src={src} alt={c.name} video={kind === "desktop" && c.video ? `/cases/${slug}/hero.mp4` : undefined} sizes={sizes} priority={priority} />
      </div>
    </Link>
  );
}

const steps = [
  { n: "01", t: "需求定義", d: "先把範圍講清楚：給誰用、解決什麼、第一版要有什麼。一天內拍板。" },
  { n: "02", t: "設計與開發同步", d: "畫圖的人就是寫 code 的人，AI agent 24 小時協作。最快一天交出初版。" },
  { n: "03", t: "上線與迭代", d: "Vercel、App Store、LINE。上線後照真實用戶的行為改，不照會議改。" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="container-x pt-36 md:pt-44">
        <div className="rise rise-1 eyebrow">Software studio · Taipei · since {site.since}</div>
        <h1 className="display-en mt-6 text-[14vw] leading-[0.98] md:text-[8.5vw]">
          <span className="rise rise-2 block">From the first</span>
          <span className="rise rise-3 block">
            sketch{" "}
            <span className="rise rise-5 inline-block w-[1.5em] align-[-0.12em]">
              <span className="dev block" style={{ boxShadow: "0 0 0 3px var(--paper-2)", borderWidth: 1.5 }}>
                <span className="dev-screen block" style={{ aspectRatio: "16/10" }}>
                  <img src="/cases/buzzing/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
                </span>
              </span>
            </span>
            <br className="md:hidden" />
            <span className="whitespace-nowrap"> to the</span>
          </span>
          <span className="rise rise-4 block">first order.</span>
        </h1>
        <div className="rise rise-5 mt-10 grid gap-8 md:grid-cols-12">
          <p className="max-w-md text-base leading-8 text-ink-2 md:col-span-6">
            {site.tagline} 下面每一件都是真的上線過的東西，點得進去，也連得到。
          </p>
          <div className="flex items-start gap-4 md:col-span-6 md:justify-end">
            <Link href="/contact" className="btn-solid">談你的產品 <span aria-hidden>→</span></Link>
            <Link href="/works" className="btn-outline">看作品</Link>
          </div>
        </div>
      </section>

      {/* Info panel */}
      <section className="container-x mt-20">
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 md:grid-cols-4">
          <div className="reveal bg-paper-2/60 p-6"><div className="eyebrow">Studio</div><div className="mt-2 text-sm leading-7">台北 · {site.since} 起<br />設計＋工程同一群人</div></div>
          <div className="reveal bg-paper-2/60 p-6" style={{ transitionDelay: "60ms" }}><div className="eyebrow">Shipped</div><div className="mt-2 text-sm leading-7"><span className="display text-3xl">{cases.length}</span> 件上線作品<br /><span className="display text-xl">{own}</span> 自有 · <span className="display text-xl">{client}</span> 委託</div></div>
          <div className="reveal bg-paper-2/60 p-6" style={{ transitionDelay: "120ms" }}><div className="eyebrow">Pace</div><div className="mt-2 text-sm leading-7">最快 <span className="display text-3xl">1</span> 天交出初版<br />AI agent 24/7 協作</div></div>
          <div className="reveal bg-paper-2/60 p-6" style={{ transitionDelay: "180ms" }}><div className="eyebrow">Contact</div><div className="mt-2 text-sm leading-7"><a className="link-line font-mono" href={`mailto:${site.email}`}>{site.email}</a><br /><a className="link-line" href={site.github} target="_blank" rel="noreferrer">GitHub</a></div></div>
        </div>
      </section>

      <LaneIndex />

      {/* Featured collage */}
      <section className="container-x pt-24 md:pt-36">
        <div className="mb-10 flex items-end justify-between md:mb-14">
          <div><div className="eyebrow reveal">Selected work</div><h2 className="display reveal mt-2 text-3xl md:text-5xl">精選作品</h2></div>
          <Link href="/works" className="link-line reveal text-sm tracking-wider">全部作品 →</Link>
        </div>
        <div className="collage">
          <div className="c-a reveal"><Shot slug="angelrun" sizes="(min-width:1024px) 48vw, 100vw" priority /></div>
          <div className="c-b reveal"><Shot slug="bida" kind="mobile" sizes="(min-width:1024px) 14vw, 60vw" /></div>
          <div className="c-c reveal bleed-r"><Shot slug="cchc" sizes="(min-width:1024px) 28vw, 100vw" /></div>
          <div className="c-a-cap reveal"><Cap slug="angelrun" note="Founder 執行力的公開驗證平台。The tower doesn't exist yet." /></div>
          <div className="c-d reveal"><Shot slug="buzzing" sizes="(min-width:1024px) 24vw, 100vw" /></div>
          <div className="c-e reveal"><Shot slug="motion-lab" sizes="(min-width:1024px) 32vw, 100vw" /></div>
          <div className="c-e-cap reveal"><Cap slug="motion-lab" note="Web motion, worth stealing. 我們自己的動態效果庫。" /></div>
          <div className="c-f reveal"><Shot slug="goodnight-girls" kind="mobile" sizes="(min-width:1024px) 14vw, 60vw" /></div>
        </div>
      </section>

      {/* How we work */}
      <section className="container-x pt-28 md:pt-40">
        <div className="grid items-end gap-0 md:grid-cols-12">
          <div className="bleed-l md:col-span-6">
            <DeviceFrame src="/cases/buzzing/hero.jpg" video="/cases/buzzing/hero.mp4" autoplay alt="Buzzing 首頁動態" sizes="(min-width:768px) 50vw, 100vw" />
          </div>
          <div className="relative z-10 border border-line bg-paper p-7 md:col-span-7 md:col-start-6 md:-ml-16 md:mb-10 md:p-10">
            <div className="eyebrow reveal">How we work</div>
            <h2 className="display reveal mt-3 text-3xl leading-snug md:text-4xl">畫圖的人，就是寫 code 的人。</h2>
            <ol className="mt-6 grid gap-5 sm:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.n} className="reveal border-t border-line pt-4" style={{ transitionDelay: `${i * 70}ms` }}>
                  <div className="caption">{s.n}</div>
                  <div className="display mt-1 text-lg">{s.t}</div>
                  <p className="mt-2 text-sm leading-7 text-ink-2">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Stack + open source */}
      <section className="container-x pt-24 md:pt-32">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="eyebrow reveal">Stack</div>
            <h2 className="display reveal mt-2 text-3xl">用什麼做</h2>
            <p className="reveal mt-4 max-w-xs text-sm leading-7 text-ink-2">不追新框架，用做過十件的那一套。基礎設施我們自己也開源。</p>
          </div>
          <div className="md:col-span-8">
            <ul className="reveal flex flex-wrap gap-2">{site.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
            <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
              <a href="https://github.com/mnemox-ai/tradememory-protocol" target="_blank" rel="noreferrer" className="reveal group bg-paper p-6">
                <div className="eyebrow-acc">Open source · MCP</div>
                <div className="display mt-2 text-xl group-hover:underline">TradeMemory Protocol</div>
                <p className="mt-2 text-sm leading-7 text-ink-2">交易 AI 的決策稽核與記憶層。每一筆決定 hash 上鏈，可驗、可回放。</p>
              </a>
              <a href="https://github.com/zychenpeng/idea-reality-mcp" target="_blank" rel="noreferrer" className="reveal group bg-paper p-6" style={{ transitionDelay: "60ms" }}>
                <div className="eyebrow-acc">Open source · MCP</div>
                <div className="display mt-2 text-xl group-hover:underline">idea-reality-mcp</div>
                <p className="mt-2 text-sm leading-7 text-ink-2">寫第一行 code 之前先查市場。給 AI coding agent 用的 pre-build 查核。</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="container-x pt-24 md:pt-36">
        <div className="grid gap-12 border-t border-line pt-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="eyebrow reveal">Start a project</div>
            <h2 className="display reveal mt-2 text-3xl md:text-4xl">有產品想法？</h2>
            <p className="reveal mt-5 max-w-sm text-sm leading-7 text-ink-2">兩個工作天內回信。先聊範圍，再談時間與錢。也可以直接寫 <a className="link-line font-mono" href={`mailto:${site.email}`}>{site.email}</a>。</p>
          </div>
          <div className="reveal md:col-span-7"><ContactForm compact /></div>
        </div>
      </section>
    </>
  );
}
