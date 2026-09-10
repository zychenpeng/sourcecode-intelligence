import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="hairline relative mt-28 overflow-hidden bg-paper-2/60 pb-16 md:pb-0">
      <div className="container-x grid gap-10 pt-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="display-en text-3xl">{site.hero}</div>
          <div className="mt-3 text-sm text-ink-2">{site.tagline}</div>
          <div className="mt-4 text-xs text-ink-3">© {new Date().getFullYear()} {site.legalName}</div>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm leading-7 md:col-span-7 md:grid-cols-3">
          <div>
            <div className="eyebrow">Menu</div>
            <ul className="mt-2">
              <li><Link className="link-line" href="/works">作品</Link></li>
              <li><Link className="link-line" href="/services">服務</Link></li>
              <li><Link className="link-line" href="/about">關於</Link></li>
              <li><Link className="link-line" href="/about#careers">徵才</Link></li>
              <li><Link className="link-line" href="/contact">聯絡</Link></li>
            </ul>
          </div>
          <div>
            <div className="eyebrow">Contact</div>
            <ul className="mt-2">
              <li><a className="link-line font-mono" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className="link-line" href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><Link className="link-line" href="/contact">談你的產品 →</Link></li>
            </ul>
          </div>
          <div>
            <div className="eyebrow">Studio</div>
            <ul className="mt-2">
              <li>{site.address}</li>
              <li className="text-ink-3">since {site.since}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative mt-10">
        <div className="dev hidden w-[22%] opacity-70 md:block" style={{ position: "absolute", right: "10%", top: "-2rem" }} aria-hidden>
          <div className="dev-screen" style={{ aspectRatio: "16/10" }}><Image src="/cases/motion-lab/hero.jpg" alt="" fill sizes="22vw" /></div>
        </div>
        <svg className="wordmark relative" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-label="SOURCE CODE">
          <text x="0" y="190" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="250">SOURCE</text>
          <text x="0" y="390" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="250">CODE</text>
        </svg>
      </div>

      <div className="hairline">
        <div className="container-x flex flex-col gap-2 py-4 text-xs text-ink-3 md:flex-row md:items-center md:justify-between">
          <div>{site.legalName} · {site.latin}</div>
          <div>台北 · 設計、工程、上線，同一群人</div>
        </div>
      </div>
    </footer>
  );
}
