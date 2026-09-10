@AGENTS.md

# sourcecode-intelligence — 原始碼智慧官網

> 接案用的 studio 站。live: https://sourcecode-intelligence.vercel.app。Sean 全權負責（不用知會 Kevin）。
> 線框與決策 artifact「原始碼智慧官網線框」；設計語言與舜發同一套 house style（memory: feedback_shunfa_sean_wants_conversion_layout_not_editorial）。

## v2（2026-09-11 重寫）
- 骨架：Adcker 式英文大字 hero（「From the first sketch to the first order.」，純英文）＋ Elliott 一屏資訊面板 ＋ 三道索引（hover 換代表案例）＋ Podium 式案例拼貼 ＋ 三步流程 ＋ 技術棧／開源 ＋ 短表單 ＋ 滿版「SOURCE CODE」頁尾。
- 分頁：`/` `/works` `/works/[slug]`（10 案）`/services` `/about`（團隊小卡＋徵才 `#careers`）`/contact`。
- **統一畫框** `components/DeviceFrame.tsx`：桌機 16:10 ＋ 三個點、手機 9:19.5；有 `hero.mp4` 的 hover 播放（autoplay 者等 `onPlaying` 才蓋掉截圖）。
- 案例資料 `src/data/cases.ts`（10 件：angelrun、bida、cchc、buzzing、motion-lab、goodnight-girls、ai-ops、shunfa、deify、gorent）。跳過：Realty Match（等有資料的內頁）、pilates（需 admin 帳號）、Coliseum（IAA）。
- 素材 `public/cases/<slug>/{hero.jpg,mobile.jpg,full.jpg,hero.mp4}`；BIDA 用 `dibs/verify-out` 的 app 截圖 `m1–m6`。
- 抓素材：`scripts/capture-cases.mjs`（Playwright，`CHROME_EXE` 指 ms-playwright chromium-1234）、`record-long.mjs`（loader 長的站錄 30–46 秒再剪）、ffmpeg `-ss` 跳過 loader（buzzing 2s、gorent 3s、motion-lab 1s、cchc 3s、angelrun 30s）。Goodnight Girls 的 WebGL 在 headless 跑不出來，只放靜態。
- 表單 `api/contact/route.ts`：需 `RESEND_API_KEY`（＋`CONTACT_TO`／`CONTACT_FROM`），沒有回 503；honeypot＋長度上限＋每 IP 10 分鐘 5 次。
- 數字來源：件數＝cases.length；自有／委託＝role 計數；「最快 1 天交出初版」Sean 指定。

## Stack
Next 16.2 + Tailwind v4；fontsource Noto Sans/Serif TC ＋ next/font Figtree／Fraunces／Plex Mono。
⚠️ package.json 還留著 v1 的 radix／three／framer 等相依（未 import，不影響 bundle）；有空跑 `npx depcheck` 清掉。
`design-ref/{cases,frames,shots}` 不進 git（截圖與 webm 原檔）。

## Current Status
- 2026-09-11 v2 上線（branch `v2-studio` 併入 master）。
- 待：RESEND_API_KEY 設到 Vercel；Realty Match／pilates 內頁素材；depcheck 清相依。

## Recent Changes
- 2026-09-11 v2 全站重寫：刪掉 v1 模板（landing／projects／ui），新 10 案例＋統一畫框＋影片。
