import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { ProjectsHero } from "@/components/projects/projects-hero";
import { ProductIndexStrip } from "@/components/projects/product-index-strip";
import { ProductSection } from "@/components/projects/product-section";
import { ComingSoonRow } from "@/components/projects/coming-soon-row";
import { LIVE_PRODUCTS, PAGE_META } from "@/components/projects/product-data";

export const metadata: Metadata = {
  title: PAGE_META.title,
  description: PAGE_META.description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `${PAGE_META.title} · 原始碼智慧 SourceCode Intelligence`,
    description: PAGE_META.description,
    url: "/projects",
    images: [
      {
        url: "/projects/heroes/realty-match.webp",
        width: 1920,
        height: 1080,
        alt: "原始碼智慧的 4 個正在跑的產品",
      },
    ],
    locale: "zh_TW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_META.title} · 原始碼智慧`,
    description: PAGE_META.description,
    images: ["/projects/heroes/realty-match.webp"],
  },
};

export default function ProjectsPage() {
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${PAGE_META.title} · 原始碼智慧`,
    description: PAGE_META.description,
    inLanguage: "zh-TW",
    isPartOf: {
      "@type": "WebSite",
      "@id": "https://sourcecode-intelligence.vercel.app/#website",
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: LIVE_PRODUCTS.length,
      itemListElement: LIVE_PRODUCTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        description: p.positioning,
        url: p.url,
      })),
    },
  };

  return (
    <main id="main-content" className="relative" role="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
      />
      <Navigation />

      <ProjectsHero />
      {/* Sentinel: when this leaves viewport, index-strip turns sticky */}
      <div id="hero-bottom-sentinel" aria-hidden="true" />
      <ProductIndexStrip />

      {LIVE_PRODUCTS.map((product, i) => (
        <ProductSection
          key={product.slug}
          product={product}
          reverse={i % 2 === 1}
          priority={i === 0}
        />
      ))}

      <ComingSoonRow />

      {/* Bottom CTA */}
      <section className="px-6 lg:px-12 py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto text-center">
          <p className="text-2xl lg:text-3xl font-display text-foreground/90 leading-snug">
            對某個東西有興趣？
            <Link
              href="/#contact"
              className="inline-block ml-2 border-b border-foreground/40 hover:border-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-sm"
            >
              聊聊。
            </Link>
          </p>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
