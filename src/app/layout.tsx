import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "@fontsource-variable/noto-sans-tc";
import "./globals.css";
import TopBar from "@/components/TopBar";
import BottomBar from "@/components/BottomBar";
import Appear from "@/components/Appear";
import Cursor from "@/components/Cursor";
import { site } from "@/data/site";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: "variable", axes: ["opsz", "wdth"] });
const jet = JetBrains_Mono({ variable: "--font-jet", subsets: ["latin"], weight: ["400", "500"] });

export const viewport: Viewport = { themeColor: "#f4f6fa", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Source Code Intelligence 原始碼智慧｜We ship. Then we talk.`, template: `%s｜Source Code` },
  description: "原始碼智慧是台北的設計＋工程工作室。營運系統、平台與 App、品牌官網，十件上線作品都點得進去。We ship. Then we talk.",
  openGraph: { type: "website", locale: "zh_TW", siteName: "Source Code Intelligence", images: ["/gen/word.jpg"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW" className={`${bricolage.variable} ${jet.variable} h-full`}>
      <body className="min-h-full">
        <div className="gridlines" aria-hidden />
        <TopBar />
        <main className="relative z-10 page-in" style={{ paddingTop: "var(--bar-h)", paddingBottom: "var(--bar-h)" }}>{children}</main>
        <BottomBar />
        <Cursor />
        <Appear />
      </body>
    </html>
  );
}
