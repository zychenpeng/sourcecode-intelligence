/**
 * Single source of truth for the /projects showcase page.
 * Edit here when products change — no other file needs touching.
 */

export type LiveProduct = {
  index: string;
  slug: string; // matches /public/projects/heroes/{slug}.webp
  name: string;
  positioning: string; // 1-line poster headline
  description: string; // 2-3 sentences
  proof: string; // 1 defensible truth tag
  stat?: string; // optional secondary stat chip
  url: string; // live URL
  imageAlt: string; // a11y description of hero image
};

export type ComingSoon = {
  name: string;
  description: string;
};

// Order matters: proof-first (codex review). Lead with most defensible, end with ambition.
export const LIVE_PRODUCTS: LiveProduct[] = [
  {
    index: "01",
    slug: "realty-match",
    name: "Realty Match",
    positioning: "建商 × 代銷的全流程營運系統",
    description:
      "從建案管理、銷控、客變、驗交屋、都更到客戶 Portal — 把建商與代銷之間的營運斷層接起來。一套系統取代 10 個 Excel 與 LINE 群組。",
    proof: "Demo with 統創建設",
    stat: "資本額 19.49 億",
    url: "https://realty-match.vercel.app",
    imageAlt:
      "Realty Match — 金色聚光燈下的黑色建築模型，旁邊 tablet 顯示金色 dashboard 與銷售漏斗圖",
  },
  {
    index: "02",
    slug: "nuoju",
    name: "諾局",
    positioning: "朋友間的預測 + 履約遊戲",
    description:
      "猜誰準、誰請客、誰履行 dare — 把真實的社交動能變成一場可重複玩的遊戲。網路良民證旗下的旗艦消費品。",
    proof: "v2.1 spec locked",
    stat: "13 deliverables in execution",
    url: "https://predict-game-chi.vercel.app",
    imageAlt:
      "諾局 — 陽光客廳裡 4 個朋友圍坐沙發，其中一人拿手機秀「預測卡」UI，其他人笑著看",
  },
  {
    index: "03",
    slug: "gorent",
    name: "馭享 GORent",
    positioning: "懂車人的高級租車與車換車",
    description:
      "車主互租、車換車、試駕體驗 — 給認真愛車的人。從 KYC 到保險到車況追蹤，給 supercar / 經典車 / 改裝車市場一個正規的交易場域。",
    proof: "Google OAuth + Maps live",
    stat: "24 migrations shipped",
    url: "https://gorent-omega.vercel.app",
    imageAlt:
      "GORent — 深綠 1960s 英倫 vintage grand tourer 停在莊園 gravel 車道，金色 hour 光，車門開著露出胡桃木儀表 + 棕皮椅",
  },
  {
    index: "04",
    slug: "buzzer",
    name: "Buzzer",
    positioning: "讓任何人 5 分鐘創辦自己的 AI 媒體公司",
    description:
      "AI Creator Economy Infrastructure — 任何人都能擁有 AI creator、開店上架、收益分潤。對標 NYSE + Roblox + Marvel Universe，6 月上線 V1 Studio + V2 Marketplace Light。",
    proof: "Dual-AI review: Opus 8.5 / GPT 8.7",
    stat: "Ship Day 1: 2026-05-20",
    url: "https://traffic-match.vercel.app",
    imageAlt:
      "Buzzer — 多色霓虹照明的 AI creator portrait gallery，6 個風格各異的 AI 創作者肖像懸浮，前景有 silhouette 觀眾在觀賞",
  },
];

// Coming soon — curated. Don't list vaporware (codex review).
export const COMING_SOON: ComingSoon[] = [
  {
    name: "id-social",
    description: "網路良民證旗下「朋友互評 + 付費 offer」",
  },
  {
    name: "brokerage-ops",
    description: "商用地產房仲 SaaS（第一客戶洽談中）",
  },
  {
    name: "scpay",
    description: "統一金流基礎建設（NTD / USD / Crypto）",
  },
  {
    name: "ai-gateway",
    description: "公司 AI 使用監控與預算管控",
  },
];

export const PAGE_META = {
  title: "實績",
  h1: "我們打造的東西",
  subhead: "4 個正在跑的產品，外加正在孵化的下一批",
  description:
    "原始碼智慧打造的 4 個正在運行的產品 — 從建商營運系統到 AI 創作者經濟。每一個都是真實上線、有 user 在用。",
} as const;
