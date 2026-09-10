import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shot from "@/components/Shot";
import ContactForm from "@/components/ContactForm";
import { cases, getCase } from "@/data/cases";

export function generateStaticParams() { return cases.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const c = getCase(slug); if (!c) return {};
  return { title: c.name, description: c.oneLiner, openGraph: { images: [`/cases/${c.slug}/${c.mobileOnly ? "mobile" : "hero"}.jpg`] } };
}
const laneEn: Record<string, string> = { "營運系統": "Ops system", "平台與 App": "Platform", "品牌官網": "Brand site" };

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCase(slug); if (!c) notFound();
  const idx = cases.findIndex((x) => x.slug === slug); const next = cases[(idx + 1) % cases.length];
  return (
    <article className="gx pt-10 md:pt-14">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <Link href="/works" className="mono-ink hover:text-blue">← Work</Link>
        <Link href={`/works/${next.slug}`} className="mono-ink hover:text-blue">Next: {next.name} →</Link>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8">
          <div className="mono">{laneEn[c.lane]} · {c.year} · {c.role === "自有產品" ? "Own product" : "Client"}{c.url && <> · <a className="ul" href={c.url} target="_blank" rel="noreferrer">{c.url.replace("https://", "")} ↗</a></>}</div>
          <h1 className="h-display mt-3 text-6xl md:text-8xl">{c.name}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-2">{c.oneLiner}</p>
        </div>
        <div className="flex items-end md:col-span-4 md:justify-end">{c.url && <a href={c.url} target="_blank" rel="noreferrer" className="pill pill-ink">Open site ↗</a>}</div>
      </div>

      <div className="mt-12">
        {c.mobileOnly ? (
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6 md:gap-5">
            {c.mobileShots!.map((s, i) => <div key={s} className={i % 2 ? "md:mt-10" : ""}><Shot src={s} alt={`${c.name} ${i + 1}`} ratio="9/19" sizes="(min-width:768px) 16vw, 33vw" priority={i < 3} /></div>)}
          </div>
        ) : (
          <Shot src={`/cases/${c.slug}/hero.jpg`} alt={c.name} video={c.video ? `/cases/${c.slug}/hero.mp4` : undefined} autoplay ratio="16/9" sizes="100vw" priority quality={90} />
        )}
      </div>

      <div className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-12 md:gap-8">
        {[["Problem", c.problem], ["What we built", c.what], ["Result", c.result]].map(([h, p]) => (
          <div key={h} className="appear md:col-span-3"><div className="mono">{h}</div><p className="mt-3 text-[15px] leading-7 text-ink-2">{p}</p></div>
        ))}
        <dl className="grid grid-cols-2 gap-y-5 md:col-span-3 md:col-start-10">
          {[["Stack", c.stack.join(" · ")], ["Role", "Design + Eng"], ["Time", c.duration || "—"], ["Year", `${c.year}`]].map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd className="mt-1 text-sm">{v}</dd></div>)}
        </dl>
      </div>

      {!c.mobileOnly && (
        <div className="col12 mt-14 gap-y-10 md:mt-20 md:gap-x-8">
          <div className="col-span-6 md:col-span-3 md:col-start-2"><Shot src={`/cases/${c.slug}/mobile.jpg`} alt={`${c.name} mobile`} ratio="9/19" sizes="(min-width:768px) 22vw, 60vw" /></div>
          <div className="col-span-6 md:col-span-7 md:col-start-6 md:mt-16">
            <div className="shot" style={{ aspectRatio: "16/10" }}>
              <Image src={`/cases/${c.slug}/full.jpg`} alt={`${c.name} full page`} width={1200} height={4000} className="scroll-img !static !h-auto !w-full" sizes="(min-width:768px) 58vw, 100vw" />
            </div>
            <p className="mono mt-3">Full page · hover to scroll</p>
          </div>
        </div>
      )}

      <div className="mt-20 rounded-3xl bg-blue-2/60 p-6 md:p-10">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5"><h2 className="h-display text-4xl md:text-5xl">Something<br />like this?</h2><p className="mt-4 text-sm leading-7 text-ink-2">留一句話，兩個工作天內回信。</p></div>
          <div className="md:col-span-7"><ContactForm compact /></div>
        </div>
      </div>
      <Link href={`/works/${next.slug}`} className="group mt-12 flex items-baseline justify-between border-t border-line py-10"><span className="mono">Next</span><span className="h-display text-4xl transition-transform group-hover:translate-x-2 md:text-6xl">{next.name} →</span></Link>
    </article>
  );
}
