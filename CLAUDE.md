@AGENTS.md

# sourcecode-intelligence — 原始碼智慧官網（v3 · Haoqi 系）

> 接案用的 studio 站。live: https://sourcecode-intelligence.vercel.app。Sean 全權負責。
> 🔴 v2 曾照抄舜發的設計系統被退回（memory: feedback_never_reuse_a_client_sites_design_system）。
> v3 方向 Sean 拍板：Haoqi.design 系、Bricolage Grotesque、「We ship. Then we talk.」、只做亮色、3D 字寫「source code」、gpt_image_2 生成、第二屏 monogram。線框 artifact「原始碼智慧 v3 線框」。

## 識別軸（每一軸都跟舜發不同，改動時維持）
底 #F4F6FA 冷白＋12 欄細格線 ／ 一個藍 #2F6BFF ／ Bricolage Grotesque 800 全大寫（零襯線）＋思源黑體＋JetBrains Mono ／
頂部與底部固定 mono 列（時間、游標座標、Shipped N）／ 天空藍面板 hero＋玻璃 3D 字 ／ 作品＝貼格線的裸截圖＋mono 標籤（無畫框）／
深色「太空放射線」宣言段（Canvas 自畫）／ 藥丸按鈕、圓角白卡輸入框 ／ 沒有進場幕、沒有漢堡、沒有大字頁尾。

## 結構
- 頁：`/` `/works` `/works/[slug]`（10 案）`/studio`（關於＋服務＋徵才 `#careers`）`/contact`；`/about` `/services` `/projects` 301 → 新路徑。
- `src/components/`：`TopBar` `BottomBar`（TPE 時鐘、游標座標）`Cursor`（SVG 藍箭頭跟隨）`Shot`（裸截圖＋hover 影片）`Manifesto`（Canvas 放射線＋三句輪播）`Monogram`（CSS 玻璃方塊，等生成物替換）`ContactForm` `Marquee` `Appear`。
- `src/data/cases.ts` 10 案（角色 own/client、lane 三道）、`site.ts`。素材 `public/cases/<slug>/{hero,mobile,full}.jpg + hero.mp4`；`public/gen/word.jpg` 是 gpt_image_2 測試出的「ship.」佔位，**最終要換成「source code」去背 PNG**。
- 表單 `api/contact/route.ts`：需 `RESEND_API_KEY`（未設→503）。

## Higgsfield（2026-09-11 實測）
- gpt_image_2 一句 prompt 直出玻璃 3D 字可用；seedream_v4_5 藍得重。去背用 `remove_background`。
- 帳號當時在 grace period，每日生成上限用完連去背都擋；點數 1174。素材清單與 prompt 在 `tasks.txt` 第 2 項。

## Current Status
- 2026-09-11：v3 上線（branch `v3-haoqi` 併 master）。待：Higgsfield 額度恢復後生成五個素材並替換；RESEND_API_KEY；depcheck 清 v1 相依。

## Recent Changes
- 2026-09-11 v3 全站重寫（Haoqi 系），v2 全刪。
- 2026-09-11 v2（沿用舜發設計系統）被退回。
