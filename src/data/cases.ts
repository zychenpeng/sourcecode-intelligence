export type Lane = "營運系統" | "平台與 App" | "品牌官網";

export type Case = {
  slug: string;
  name: string;
  latin?: string;
  lane: Lane;
  year: number;
  role: "自有產品" | "客戶委託";
  oneLiner: string;
  url?: string;
  stack: string[];
  duration?: string;
  problem: string;
  what: string;
  result: string;
  video?: boolean; // public/cases/<slug>/hero.mp4
  mobileOnly?: boolean; // BIDA: app screens only
  mobileShots?: string[];
  featured?: boolean;
};

export const cases: Case[] = [
  {
    slug: "angelrun",
    name: "AngelRun",
    lane: "平台與 App",
    year: 2026,
    role: "自有產品",
    oneLiner: "Founder 執行力的公開驗證平台。先讓大家看你蓋，再私下介紹給投資人。",
    url: "https://angelrun.vercel.app",
    stack: ["Next.js", "Supabase", "Vercel"],
    duration: "3 週到公開 beta",
    problem: "早期創業者拿不到投資人的時間，投資人也分不出誰真的會做事。Pitch deck 講的都是未來，沒有人看得到執行力。",
    what: "把「做事」本身變成內容：founder 每個專案公開一條進度線，季節制、可追蹤；平台再把表現穩定的 founder 策展給投資人。英文介面，面向亞太。",
    result: "公開 beta 上線，首季有 founder 完成整條進度線。指標仍在內部追蹤。",
    video: true,
    featured: true,
  },
  {
    slug: "bida",
    name: "BIDA",
    lane: "平台與 App",
    year: 2026,
    role: "自有產品",
    oneLiner: "反向提需求 App。你說要什麼、出多少，附近的店一鍵搶單。",
    stack: ["React Native", "Expo", "Supabase"],
    duration: "6 週到 TestFlight",
    problem: "剪頭髮、修東西、臨時找位子，消費者要一家一家問；店家有空檔卻沒人知道。",
    what: "需求方發一張 offer（要什麼、預算、多久內），店家在工作台一鍵搶，需求方挑一家成交，平台抽成。iOS／Android 一份 code，黃色視覺讓它在手機桌面上一眼認得出來。",
    result: "全流程（發單、搶單、成交、評價、會員階級）走完，在 TestFlight 內測。",
    mobileOnly: true,
    mobileShots: ["/cases/bida/m1.jpg", "/cases/bida/m2.jpg", "/cases/bida/m3.jpg", "/cases/bida/m4.jpg", "/cases/bida/m5.jpg", "/cases/bida/m6.jpg"],
    featured: true,
  },
  {
    slug: "cchc",
    name: "統創建設",
    latin: "Tong Chuang Construction",
    lane: "品牌官網",
    year: 2026,
    role: "客戶委託",
    oneLiner: "建商官網。開場是台北天際線的影片，接著是每一個建案的故事。",
    url: "https://cchc.vercel.app",
    stack: ["Next.js", "GSAP", "Vercel"],
    duration: "4 週",
    problem: "建商官網通常是建案 DM 的網頁版：一張 3D 圖、一段文案、一個電話。看不出這家公司蓋房子的態度。",
    what: "把「統創美學」「統創學堂」做成內容欄目，首頁用影片 hero 定調，建案頁以案名（翼、Phoenix One）當標題，像作品集而不是廣告。",
    result: "上線後成為集團對外的主要入口，建案頁可獨立分享給代銷。",
    video: true,
    featured: true,
  },
  {
    slug: "buzzing",
    name: "Buzzing",
    lane: "平台與 App",
    year: 2026,
    role: "自有產品",
    oneLiner: "One bounty, a thousand clips. 內容持有者開賞金，剪輯手剪短影音，按有效觀看結算。",
    url: "https://traffic-match.vercel.app",
    stack: ["Next.js", "Supabase", "Vercel", "Fraud scoring"],
    duration: "8 週到 beta",
    problem: "Podcast、課程、App 公司有一堆長內容，沒人手剪成短影音；剪輯手有時間，沒素材也沒報酬機制。",
    what: "賞金入 escrow、剪輯手領素材去發、觀看數經風險調整後結算、平台抽 20%。做了防詐分數、consent 流程與英文介面。",
    result: "Beta 上線，金流與結算跑通。",
    video: true,
    featured: true,
  },
  {
    slug: "motion-lab",
    name: "motion-lab",
    lane: "品牌官網",
    year: 2026,
    role: "自有產品",
    oneLiner: "Web motion, worth stealing. 一座可直接拿去用的網頁動態效果庫。",
    url: "https://motion-lab-lake.vercel.app",
    stack: ["Next.js", "Three.js", "GSAP", "Shaders"],
    duration: "持續更新",
    problem: "每個新站都要重做一次 hero 動態、捲動效果、材質背景，做完就丟。",
    what: "把做過的效果整理成可瀏覽、可調參、可複製的 library：熔岩 shader、捲動敘事、材質背景。也是我們自己接案時的零件庫。",
    result: "十幾個效果上架，之後的官網案直接從這裡拿。",
    video: true,
    featured: true,
  },
  {
    slug: "goodnight-girls",
    name: "Goodnight Girls",
    lane: "品牌官網",
    year: 2026,
    role: "客戶委託",
    oneLiner: "法式 × 韓系睡衣品牌的官網與商店。進場是一片會動的蕾絲。",
    url: "https://goodnight-girls.com",
    stack: ["Next.js", "WebGL", "Supabase", "綠界"],
    duration: "6 週",
    problem: "品牌只有 IG，賣東西靠私訊。要一個看起來像品牌、又能直接下單的地方。",
    what: "WebGL 進場把品牌的蕾絲、緞帶做成會呼吸的畫面，季節分類當導覽，商品頁與結帳一併做完。",
    result: "官網成為品牌主要下單入口。",
    featured: true,
  },
  {
    slug: "ai-ops",
    name: "AI Ops Platform",
    lane: "營運系統",
    year: 2026,
    role: "自有產品",
    oneLiner: "企業 AI 執行基座。把公司的 SOP、附件、記憶交給 AI 去跑，人只做決定。",
    url: "https://ops.mnemox.ai",
    stack: ["Next.js", "Supabase", "Claude API", "VPS"],
    duration: "持續營運中",
    problem: "中小企業想用 AI，但每個人各自開 ChatGPT，公司的知識散在群組與 Email 裡，做不成系統。",
    what: "一個登入後就是公司自己的 AI 工作台：組織記憶、任務執行、附件當素材、審核後才動作。目前給媒體與電商客戶用。",
    result: "有客戶在正式環境每天使用。細節依保密協議不公開。",
    featured: false,
  },
  {
    slug: "shunfa",
    name: "舜發室內設計",
    latin: "Shunfa Interior",
    lane: "品牌官網",
    year: 2026,
    role: "客戶委託",
    oneLiner: "室內設計公司官網。從公司調查、照片整理到上線，兩天。",
    url: "https://shunfa.vercel.app",
    stack: ["Next.js", "Vercel", "Resend"],
    duration: "2 天",
    problem: "二十年的裝修公司只有 IG 與 FB，Google 上找不到，同商圈每一家競品都有官網與評論。",
    what: "先做調查與缺口分析，再把 IG 上的完工照整理成案例、重描 logo、做預約丈量表單。版型照台灣消費者看得懂的轉換型骨架走，但照片編排不走等寬格子。",
    result: "上線兩天；老闆拿它去談數位化預算。",
  },
  {
    slug: "deify",
    name: "DEIFY 造神",
    lane: "平台與 App",
    year: 2026,
    role: "客戶委託",
    oneLiner: "付費 IG 排行榜。花錢上榜，被人超過就掉下來。",
    url: "https://deify-ruddy.vercel.app",
    stack: ["Next.js", "Supabase", "綠界", "Cron"],
    duration: "3 週",
    problem: "客戶要一個能自己滾的社群玩法：門檻低、會攀比、每天有新榜。",
    what: "以 IG 帳號當身分，付款上榜、日榜／總榜／分類榜、cron 每日結算、金流走綠界。",
    result: "功能全數上線，等正式金流參數開放。",
  },
  {
    slug: "gorent",
    name: "馭享 GORent",
    lane: "平台與 App",
    year: 2026,
    role: "自有產品",
    oneLiner: "高級租車與車換車的會員平台。",
    url: "https://gorentapp.com",
    stack: ["Next.js", "Supabase", "Vercel", "Resend"],
    duration: "持續更新",
    problem: "高級車主想出租或交換，平台不是太像共享單車，就是太像二手車行。",
    what: "會員制、車庫視覺、電影感首頁；車主上架、租客申請、身分驗證與訊息一併做完。",
    result: "Beta 營運中，P0 安全加固完成。",
    video: true,
  },
];

export const featured = cases.filter((c) => c.featured);
export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
export const lanes: Lane[] = ["營運系統", "平台與 App", "品牌官網"];
export const laneMeta: Record<Lane, { en: string; desc: string; rep: string; repMobile?: boolean }> = {
  "營運系統": { en: "Operations", desc: "後台、SaaS、AI 整合。給公司自己的人每天用的系統。", rep: "ai-ops" },
  "平台與 App": { en: "Platforms & Apps", desc: "雙邊市場、會員平台、iOS／Android。要把兩群人接起來的產品。", rep: "angelrun" },
  "品牌官網": { en: "Brand sites", desc: "得獎級的視覺、看得懂的資訊架構、接得住詢問的表單。", rep: "cchc" },
};
