import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeviceFrame from "@/components/DeviceFrame";
import ContactForm from "@/components/ContactForm";
import { cases, getCase } from "@/data/cases";

export function generateStaticParams() { return cases.map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return { title: `${c.name}｜${c.lane}`, description: c.oneLiner, openGraph: { images: [`/cases/${c.slug}/${c.mobileOnly ? "mobile" : "hero"}.jpg`] } };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const idx = cases.findIndex((x) => x.slug === slug);
  const next = cases[(idx + 1) % cases.length];
  const specs: [string, string][] = [["類型", c.lane], ["角色", c.role], ["技術", c.stack.join(" · ")], ["時程", c.duration || "—"], ["年份", `${c.year}`]];

  return (
    <article>
      <div className="container-x pt-32 md:pt-44">
        <Link href="/works" className="link-line text-sm tracking-wider text-ink-3">← 作品</Link>
        <div className="mt-8 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="eyebrow">{c.lane} · {c.year} · {c.role}</div>
            <h1 className="display-lg mt-2 text-4xl md:text-6xl">{c.name}{c.latin && <span className="latin ml-4 align-middle opacity-60">{c.latin}</span>}</h1>
            <p className="display mt-6 max-w-2xl text-xl leading-relaxed text-ink-2 md:text-2xl">{c.oneLiner}</p>
          </div>
          <div className="self-end md:col-span-4">
            {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="btn-outline">打開網站 ↗</a>}
          </div>
        </div>
      </div>

      <div className="container-x mt-14">
        {c.mobileOnly ? (
          <div className="grid grid-cols-3 gap-4 md:grid-cols-6 md:gap-6">
            {c.mobileShots!.map((s, i) => (
              <div key={s} className={i % 2 === 1 ? "md:mt-10" : ""}><DeviceFrame kind="mobile" src={s} alt={`${c.name} ${i + 1}`} sizes="(min-width:768px) 16vw, 33vw" priority={i < 3} /></div>
            ))}
          </div>
        ) : (
          <div className="bleed-l bleed-r md:mx-0">
            <DeviceFrame src={`/cases/${c.slug}/hero.jpg`} video={c.video ? `/cases/${c.slug}/hero.mp4` : undefined} autoplay alt={c.name} sizes="100vw" priority quality={90} />
          </div>
        )}
      </div>

      <div className="container-x mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
        <div className="space-y-10 md:col-span-7">
          {[["問題", c.problem], ["做了什麼", c.what], ["結果", c.result]].map(([h, p]) => (
            <div key={h} className="reveal grid gap-3 md:grid-cols-12">
              <div className="eyebrow md:col-span-3">{h}</div>
              <p className="max-w-[36em] text-base leading-8 text-ink-2 md:col-span-9">{p}</p>
            </div>
          ))}
        </div>
        <dl className="grid grid-cols-2 gap-y-5 self-start md:col-span-4 md:col-start-9">
          {specs.map(([k, v]) => (
            <div key={k} className="border-t border-line pt-3"><dt className="eyebrow">{k}</dt><dd className="mt-1 text-sm">{v}</dd></div>
          ))}
        </dl>
      </div>

      {!c.mobileOnly && (
        <div className="container-x mt-16 grid items-start gap-8 md:mt-24 md:grid-cols-12">
          <div className="md:col-span-3 md:col-start-2"><DeviceFrame kind="mobile" src={`/cases/${c.slug}/mobile.jpg`} alt={`${c.name} 手機版`} sizes="(min-width:768px) 22vw, 60vw" /></div>
          <div className="md:col-span-7 md:col-start-6 md:mt-16">
            <div className="dev">
              <div className="dev-bar" aria-hidden><i /><i /><i /></div>
              <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                <Image src={`/cases/${c.slug}/full.jpg`} alt={`${c.name} 全頁`} width={1200} height={4000} className="scroll-img absolute inset-x-0 top-0 w-full" sizes="(min-width:768px) 58vw, 100vw" />
              </div>
            </div>
            <p className="caption mt-3">整頁捲動 · 滑鼠移上去會往下捲</p>
          </div>
        </div>
      )}

      <div className="container-x">
        <div className="hairline mt-24 grid gap-12 py-16 md:grid-cols-12">
          <div className="md:col-span-5"><div className="eyebrow">Similar?</div><h2 className="display mt-3 text-3xl">想做類似的東西？</h2><p className="mt-5 max-w-sm text-sm leading-7 text-ink-2">留下一句話，兩個工作天內回信。</p></div>
          <div className="md:col-span-7"><ContactForm compact /></div>
        </div>
        <Link href={`/works/${next.slug}`} className="group hairline block py-14">
          <div className="eyebrow">下一件</div>
          <div className="display mt-2 text-3xl transition-transform group-hover:translate-x-2 md:text-4xl">{next.name} →</div>
        </Link>
      </div>
    </article>
  );
}
