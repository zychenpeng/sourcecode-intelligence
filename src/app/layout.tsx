import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces, IBM_Plex_Mono } from "next/font/google";
import "@fontsource-variable/noto-sans-tc";
import "@fontsource-variable/noto-serif-tc";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Intro from "@/components/Intro";
import Floating from "@/components/Floating";
import { site } from "@/data/site";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], weight: ["400", "500", "600"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: ["400", "500"] });
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const viewport: Viewport = { themeColor: "#f3f0ea", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} Source Code Intelligence｜台北的軟體工作室`, template: `%s｜${site.name}` },
  description: "原始碼智慧是台北的軟體工作室。設計、工程、上線，同一群人。營運系統、平台與 App、品牌官網，十件上線作品都點得進去。",
  openGraph: { type: "website", locale: "zh_TW", siteName: site.name, images: ["/cases/cchc/hero.jpg"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW" className={`${figtree.variable} ${fraunces.variable} ${mono.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <Intro />
        <Nav />
        <main className="flex-1 page-fade">{children}</main>
        <Footer />
        <Floating />
        <Reveal />
      </body>
    </html>
  );
}
