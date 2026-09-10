"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { Wordmark } from "./Logo";
import DeviceFrame from "./DeviceFrame";

const links = [
  { href: "/works", label: "作品", en: "Works" },
  { href: "/services", label: "服務", en: "Services" },
  { href: "/about", label: "關於", en: "About" },
  { href: "/about#careers", label: "徵才", en: "Careers" },
  { href: "/contact", label: "聯絡", en: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [solid, setSolid] = useState(!isHome);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    if (!isHome) { setSolid(true); return; }
    const onScroll = () => setSolid(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? "bg-paper/90 border-b border-line" : "bg-transparent"}`}
        style={solid ? { backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" } : undefined}
      >
        <div className="container-x grid grid-cols-3 items-center py-4 text-ink">
          <button onClick={() => setOpen(true)} className="flex items-center gap-3 justify-self-start text-sm tracking-wider" aria-label="開啟選單">
            <span className="flex flex-col gap-1.5"><span className="block h-px w-6 bg-current" /><span className="block h-px w-6 bg-current" /></span>
            <span className="hidden sm:inline">選單</span>
          </button>
          <Link href="/" className="justify-self-center" aria-label="原始碼智慧 首頁">
            <span className="hidden sm:inline-flex"><Wordmark /></span>
            <span className="sm:hidden display text-base tracking-[0.1em]">原始碼</span>
          </Link>
          <div className="hidden items-center gap-6 justify-self-end md:flex">
            <a href={`mailto:${site.email}`} className="font-mono text-sm tracking-wider opacity-80 hover:opacity-100">{site.email}</a>
            <Link href="/contact" className="btn-solid">談你的產品</Link>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[60] grid grid-cols-1 bg-paper text-ink transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] md:grid-cols-12 ${open ? "translate-x-0" : "-translate-x-full"}`} aria-hidden={!open}>
        <div className="container-x flex flex-col justify-between py-6 md:col-span-7 md:py-8">
          <div className="flex items-center justify-between">
            <Wordmark />
            <button onClick={() => setOpen(false)} className="text-sm tracking-wider" aria-label="關閉選單">關閉 ×</button>
          </div>
          <nav className="my-10 flex flex-col gap-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="group flex items-baseline gap-4" onClick={() => setOpen(false)}>
                <span className="display text-4xl md:text-6xl transition-transform group-hover:translate-x-2">{l.label}</span>
                <span className="latin opacity-60">{l.en}</span>
              </Link>
            ))}
          </nav>
          <div className="grid gap-6 text-sm leading-7 sm:grid-cols-3">
            <div><div className="eyebrow">Email</div><a href={`mailto:${site.email}`} className="font-mono">{site.email}</a></div>
            <div><div className="eyebrow">GitHub</div><a href={site.github} target="_blank" rel="noreferrer" className="font-mono">zychenpeng</a></div>
            <div><div className="eyebrow">Studio</div><div>{site.address}</div></div>
          </div>
        </div>
        <div className="hidden min-h-screen items-center bg-paper-2 p-10 md:col-span-5 md:flex">
          <DeviceFrame src="/cases/cchc/hero.jpg" video="/cases/cchc/hero.mp4" autoplay alt="統創建設" sizes="40vw" />
        </div>
      </div>
    </>
  );
}
