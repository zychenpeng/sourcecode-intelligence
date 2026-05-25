"use client";

import { useEffect, useState } from "react";
import { LIVE_PRODUCTS } from "./product-data";

/**
 * Compact product index strip — horizontal chips for jumping to each product
 * section. Sticky on mobile (codex mobile UX fix), inline on desktop.
 */
export function ProductIndexStrip() {
  const [activeSlug, setActiveSlug] = useState<string>(LIVE_PRODUCTS[0]?.slug ?? "");
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("hero-bottom-sentinel");
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { rootMargin: "-1px 0px 0px 0px", threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    LIVE_PRODUCTS.forEach((p) => {
      const el = document.getElementById(`product-${p.slug}`);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSlug(p.slug);
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    const el = document.getElementById(`product-${slug}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <nav
      aria-label="產品索引"
      className={`z-30 transition-all duration-300 ${
        isSticky
          ? "lg:sticky lg:top-0 sticky top-0 bg-background/85 backdrop-blur-xl border-b border-foreground/10"
          : "border-b border-foreground/10"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-3 lg:py-4 overflow-x-auto">
        <ul className="flex items-center gap-5 lg:gap-10 min-w-max">
          {LIVE_PRODUCTS.map((p) => (
            <li key={p.slug}>
              <a
                href={`#product-${p.slug}`}
                onClick={(e) => handleClick(e, p.slug)}
                aria-current={activeSlug === p.slug ? "true" : undefined}
                className={`group flex items-baseline gap-2 text-xs lg:text-sm whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm ${
                  activeSlug === p.slug
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="font-mono tabular-nums opacity-60">{p.index}</span>
                <span>{p.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
