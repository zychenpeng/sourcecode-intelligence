# /projects Showcase Page — Design Spec

**Status**: Draft v2 (post-codex review, awaiting Sean approval)
**Date**: 2026-05-25
**Repo**: `source-code-tw/sourcecode-intelligence`
**Route**: `/projects` (new)

**v2 changelog** (codex review fixes):
- Re-ordered products (proof-first, not ambition-first)
- Image strategy: hybrid cinematic + product-truth artifact (not pure AI cinema)
- Added accessibility, SEO, mobile, edge-state sections
- Fixed Next 16 specifics (priority→preload, layout scoping, image config)
- Corrected file structure (`public/` is root-level, not under `src/`)
- Corrected GPT Image 2 resolution limits (max edge < 3840px, sweet spot 2560×1440)
- Rewrote all 4 image prompts (focal composition / brand-aligned / no-trademark / mechanic-clear)
- Resolved `next.config.ts` / `.mjs` duplication note
- Documented nav handler rewrite for hash → route transition

---

## 1. Goal

A premium, share-by-URL showcase page for 原始碼智慧 (Source Code Intelligence) displaying live products and upcoming pipeline. Designed to be shared by Kevin (合夥人) when networking — recipients (potential clients, partners, investors) get the full company snapshot from one URL.

## 2. Audience

| Audience | 5-second test | 30-second test |
|----------|---------------|----------------|
| Potential client | "Real or vaporware?" | "Do they ship the kind of thing I need?" |
| Partner / investor | "What's the ambition / breadth?" | "Which one is the bet?" |
| Potential hire | "Doing interesting work?" | "Stack / domain / scale?" |
| Random LINE forward | "What is this company?" | "One product I care about?" |

**Strategic implication**: the page MUST answer "real or vaporware" within the first viewport. This drives the proof-first ordering (§3) and the hybrid image strategy (§5).

## 3. Content Inventory

### 3.1 Four Live Products — proof-first order

Order changed from v1 per codex: lead with the strongest defensible proof, end with the ambition piece.

| # | Product | Positioning | Defensible proof | Live URL |
|---|---------|-------------|------------------|----------|
| 01 | **Realty Match** | 建商 × 代銷的全流程營運系統 | Demo with 統創建設 (資本額 19.49 億) + 11 server actions wired to DB | realty-match.vercel.app |
| 02 | **諾局** | 朋友間的預測 + 履約遊戲（網路良民證旗下） | v2.1 spec lock, 13 deliverables, freelancer (鄭學靖) executing | predict-game-chi.vercel.app |
| 03 | **馭享 GORent** | 懂車人的高級租車與車換車 | 24 migrations, Google OAuth + Maps live, semantic CSS tokens shipped | gorent-omega.vercel.app |
| 04 | **Buzzer** | 讓任何人 5 分鐘創辦自己的 AI 媒體公司 | v3.1 dual-AI review pass (Opus 8.5/GPT 8.7), 6-month roadmap locked | traffic-match.vercel.app |

Each section displays:
- Index number (01–04) in muted monospace
- Product name (Instrument Serif display, big)
- One-line positioning (Instrument Sans, medium)
- 2–3 sentence "what it does" paragraph
- 1 stat chip (verifiable; defer KPIs that look thin)
- Primary CTA: 「造訪 →」 (links to live URL, `target="_blank" rel="noopener"`, with screen-reader label)
- Cinematic hero image WITH embedded product-truth artifact (see §5)

### 3.2 Coming Soon ("正在孕育" typography row)

Below the 4 heroes. Each: product name + one-line description. No images, no CTAs.

Curated list (only items with real form — listing vaporware damages credibility):
- **id-social** — 網路良民證旗下「朋友互評 + 付費 offer」
- **brokerage-ops** — 商用地產房仲 SaaS（第一客戶 HC Global 洽談中）
- **scpay** — 統一金流基礎建設（NTD / USD / Crypto）
- **ai-gateway** — 公司 AI 使用監控與預算管控

**Excluded** (intentionally): all egg-stage repos without commitment (`pet-social`, `community-saas`, `eu-ai-compliance`, `dispatch-match`, `nac-trade-credit`, `staffing-ops`). Public listing of these damages credibility.

### 3.3 Bottom CTA

Single line: **「對某個東西有興趣？聊聊。」** → `/#contact`

## 4. Layout & Interaction

### 4.1 Page Frame
- Dark background (`oklch(0.08 0.005 60)` — warm-black, not pure #000)
- Page-scoped dark theme (see §6.4 for Next 16 mechanism — does NOT involve overriding `<html>` at nested layout)
- Reuse `<Navigation />` and `<FooterSection />` from `landing/`
- Nav "實績" link: change from `#portfolio` (hash) to `/projects` (route); requires updating `handleClick` in [navigation.tsx](src/components/landing/navigation.tsx) which currently uses `preventDefault()` + smooth-scroll for ALL nav items. Distinguish hash vs route links in the handler.
- Side effect: rename `id="portfolio"` in [metrics-section.tsx:47](src/components/landing/metrics-section.tsx) to `id="metrics"` (or similar) since that section is company-level metrics, not products. Update any other references.
- When on `/projects`, other hash links must route to homepage: `#services` → `/#services`, `#methodology` → `/#methodology`, `#team` → `/#team`, `#careers` → `/#careers`.

### 4.2 Above-the-fold Hero
- H1: **「我們打造的東西」** (Instrument Serif, `clamp(48px, 8vw, 96px)`)
- Subhead: **「4 個正在跑的產品，外加正在孵化的下一批」**
- **Compact product index strip** (codex fix for mobile UX): horizontal scrollable row of 4 chips: `01 Realty Match` `02 諾局` `03 Gorent` `04 Buzzer` — each anchors to its section. Sticky on mobile after scroll past hero. Solves "user scrolls through 4 art screens before seeing any product name" problem.
- 2 inline stats: `4 LIVE` / `4 INCUBATING` (monospace, all caps)

### 4.3 Four Hero Sections (alternating)

**Desktop**: `min-h: 85vh` on desktop (down from 90vh — codex flagged 4×90vh as scroll-exhausting), two-column `50/50` grid, alternating image-left/image-right.

**Mobile**: stacks to image-then-content; image aspect locked to 16:9; section height becomes auto. The compact product index strip (§4.2) lets mobile users jump.

Content side per section:
- Index `01` / `02` / `03` / `04` (monospace, muted)
- Brand wordmark (Instrument Serif, large)
- 1-line positioning
- 2–3 sentences (what / who-for)
- 1 stat chip + 1 proof tag (e.g., "Demo with 統創建設" / "v2.1 spec locked")
- CTA: 「造訪 →」 + screen-reader label「(外部連結，新視窗開啟)」

### 4.4 Animation — scroll-triggered cinematic reveal

Per research §9 ("wow without gimmick"):

- Each hero starts at `filter: saturate(0.35) brightness(0.55)` when below viewport
- On `whileInView` (20% threshold), transitions to `filter: saturate(1) brightness(1)` over 1.2s `ease-out`
- Text content fades + `translateY(20px → 0)` with 100ms stagger
- `viewport={{ once: true }}` — one-time, no replay on scroll-back
- **`prefers-reduced-motion: reduce`** — skip animation, render at final state immediately (use Framer Motion's `useReducedMotion` hook + conditional variant)
- **No-JS fallback**: SSR renders all sections at final state (no filter applied via inline styles); animation only attaches client-side. Confirm via View Source.

### 4.5 Coming Soon Row

Below the 4 heroes. Padding `py-32`. Section label `正在孕育` (Instrument Sans, all caps, small, muted). 2-column grid on desktop, 1-column mobile. Each row: project name (left) + one-line description (right) + hairline divider. No CTAs.

### 4.6 Bottom CTA + Footer

Single centered: 「對某個東西有興趣？聊聊。」(button → `/#contact`). Standard `<FooterSection />`.

## 5. Image Strategy

### 5.1 The hybrid principle (codex fix)

v1 over-rejected screenshots in favor of pure AI cinema. Codex correctly flagged: *"Full-screen AI-generated mood images for four products risks looking like vaporware dressed up as luxury."*

**v2 rule**: every hero image is a **cinematic scene that incorporates ≥1 product-truth artifact** — a UI fragment, dashboard sliver, workflow object, customer context cue. The artifact need not be a literal screenshot; it can be a re-rendered key UI element designed for the scene. But it must read as "this is from the actual product," not "AI imagined what this product might look like."

Inspiration: Linear's customer storyboards (UI inside narrative scene), Stripe's product-shot illustrations, a16z's "hero photo + company context" cards.

### 5.2 Brand normalization — refined museum-wall principle

**Decision**: each hero respects its own brand (color, mood, light), inside a unified parent frame.

**Codex's pushback** (worth honoring): the v1 "museum wall" had no actual unification — just 4 unrelated full-bleed art pieces. v2 enforces parent consistency:

| Constant across all 4 sections | Variable per product |
|--------------------------------|---------------------|
| Crop ratio (16:9 hero image) | Color palette / lighting |
| Frame treatment (subtle dark matte border or none) | Composition subject |
| Typography placement (consistent grid position) | Product-truth artifact |
| CTA behavior and label style | Brand mood |
| Stat-chip + proof-tag layout | — |
| Index number style (mono, top-left) | — |

This is the "curated case exhibit" not the "AI poster gallery."

### 5.3 Image production

**Primary**: OpenAI **GPT Image 2** (Apr 2026 release, autoregressive, fast iteration, Sean has key at `~/.openai-key`).
**Escalation**: any image where GPT Image 2 fails the cinematic bar → Google **Imagen 4 Ultra** (best hero-quality 2026 model, $0.08/image) or **Grok Imagine** (cinematic defaults baked in).

Total cost: ~$0.16–$0.80 across all takes. Negligible.

**Resolution specs** (codex fix):
- GPT Image 2 max edge: **< 3840px**; quality above 2560×1440 is variable
- Target output: **2560×1440** (16:9, hero master)
- Display: Next.js `<Image>` with `sizes="(min-width: 1024px) 50vw, 100vw"`; component will serve `1280×720` / `1920×1080` variants as needed
- Storage: `public/projects/heroes/` as WebP primary + JPG fallback
- Filenames: `realty-match.webp`, `nuoju.webp`, `gorent.webp`, `buzzer.webp`

### 5.4 Image concepts (full prompts in §10)

| # | Product | Cinematic concept + product-truth artifact |
|---|---------|-------------------------------------------|
| 01 | **Realty Match** | Studio shot of a precision architectural scale model under warm gold spotlight; on a tablet beside the model, a clean light-themed dashboard with sales-funnel chart and gold accent — the actual Realty Match aesthetic |
| 02 | **諾局** | Warm low-light interior, two friends at a small table; between them an unmistakable "prediction game" interface element (clean card with two options + odds), warm amber lighting |
| 03 | **GORent** | Black supercar parked on rain-soaked street at night, driver's-side door open; through the open door, a glimpse of an in-cabin tablet showing a clean GORent booking confirmation in white-on-black |
| 04 | **Buzzer** | A creator at a studio workstation operating an "AI media control room" — 4–5 clean content panels (no fake text), one creator-avatar render, ambient violet/cyan light. Focal composition: the human creator centered, AI panels framing |

## 6. Tech Implementation

### 6.1 File Structure (corrected — `public/` is root-level)

```
sourcecode-intelligence/
├── public/
│   └── projects/
│       ├── heroes/                # 4 hero WebPs + JPG fallbacks
│       ├── og-projects.jpg        # social preview composite
│       └── product-truth/         # any standalone product-UI fragments rendered for compositing
├── src/
│   ├── app/
│   │   └── projects/
│   │       ├── page.tsx           # server component, metadata + structured data
│   │       ├── ProjectsClient.tsx # client island for animations
│   │       └── opengraph-image.tsx
│   └── components/
│       └── projects/
│           ├── projects-hero.tsx
│           ├── product-section.tsx
│           ├── product-index-strip.tsx  # the compact sticky index
│           ├── coming-soon-row.tsx
│           └── product-data.ts          # hardcoded content
```

### 6.2 Routing, Metadata, SEO

- Server component for `/projects/page.tsx`; client island only for animation.
- Per-route `metadata` export:
  ```ts
  export const metadata = {
    title: '實績 · 原始碼智慧 Source Code Intelligence',
    description: '原始碼智慧打造的 4 個正在跑的產品 — 從建商營運系統到 AI 創作者經濟。',
    alternates: { canonical: '/projects' },
    openGraph: {
      title: '實績 · 原始碼智慧',
      description: '...',
      url: '/projects',
      images: [{ url: '/projects/og-projects.jpg', width: 1200, height: 630, alt: '原始碼智慧的 4 個產品總覽' }],
      locale: 'zh_TW',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: '...', description: '...', images: ['/projects/og-projects.jpg'] },
  };
  ```
- Add structured data via JSON-LD: `CollectionPage` containing an `ItemList` of the 4 live products. Do NOT use `SoftwareApplication`/`Product` unless fields are honest.
- Update [sitemap.ts](src/app/sitemap.ts) to include `/projects` with `lastModified`, `changeFrequency: 'monthly'`, `priority: 0.9`.
- `opengraph-image.tsx` exports `alt`, `size`, `contentType` per Next 16 conventions.

### 6.3 Accessibility (new section — codex fix)

| Requirement | Implementation |
|-------------|----------------|
| Hero alt text | Each `<Image>` gets meaningful `alt` describing the scene's information value — e.g., `"Realty Match dashboard alongside an architectural model under gold spotlight"`. Not decorative (`alt=""`) because the image carries information. |
| Heading hierarchy | Page H1 = section §4.2 title; each product section is H2 (product name); sub-content uses H3. No skipped levels. |
| External link label | CTA: `<a href="..." target="_blank" rel="noopener noreferrer"><span>造訪</span><span class="sr-only">（外部連結，新視窗開啟）</span> →</a>` |
| Focus states on dark theme | Visible focus ring with adequate contrast (`outline-2 outline-offset-2 outline-amber-400` or similar; verify 3:1 contrast against dark bg). globals.css already defines `:focus-visible` with `--ring` — verify the dark-theme override sets `--ring` to a visible value. |
| Keyboard nav | Tab order: skip-to-main → nav → product-index-strip chips → product 01 CTA → product 02 CTA → ... → coming-soon → bottom CTA → footer. Verify with keyboard-only walkthrough. |
| Screen reader order | Index strip chips wrap in `<nav aria-label="產品索引">`. Each product `<section aria-labelledby="product-N-name">`. |
| Reduced motion | `useReducedMotion` from Framer Motion; render final state if true. |
| Color contrast | Body text on dark bg must hit WCAG AA (4.5:1). Verify token values. |

### 6.4 Next 16 specifics (codex fix)

**Repo cleanup prerequisite**: Delete the empty [next.config.ts](next.config.ts); the real config is [next.config.mjs](next.config.mjs). Having both is a footgun in Next 16.

**Per-route theme scoping**: Cannot set `<html data-theme="dark">` from a nested layout — Next 16 root layout owns `<html>` and `<body>`. Approach:
- Option A (recommended): scope dark theme via a wrapper `<div data-theme="dark" className="dark">` inside `app/projects/layout.tsx`, and ensure CSS variables cascade properly (the `@custom-variant dark (&:is(.dark *))` in globals.css supports this).
- Option B: route groups with multiple root layouts — heavier-weight, only if Option A has cascade issues.

**`<Image>` props** (Next 16 changes):
- `priority` is **deprecated** in Next 16 → use `preload`. First hero (above fold) gets `preload`. Other heroes get `loading="lazy"` (default).
- `placeholder="blur"`: requires static import for auto blurDataURL; with string paths under `public/`, must provide `blurDataURL` manually (we'll skip blur placeholders for v1 — solid color background fade-in is acceptable).
- `sizes` is required for responsive images; provide explicitly.
- If passing `quality` prop, ensure `next.config.mjs` `images.qualities` allowlist includes the value (Next 16 tightened this).

**Image config in next.config.mjs**: add quality allowlist if we override default:
```js
images: {
  remotePatterns: [...],
  qualities: [75, 90], // if we use quality={90}
}
```

### 6.5 Edge States (new section — codex fix)

| Scenario | Behavior |
|----------|----------|
| Broken external product URL (404/timeout) | We cannot detect at build; users see the target's error. Mitigation: monthly link-check in `scripts/check-product-urls.ts` (out of scope this PR, tracked separately). |
| Missing hero image asset | Next `<Image>` shows alt text + reserved space. Add JS error boundary around `<ProductSection>` so one failure doesn't break the page. |
| Slow image load | Reserved aspect-ratio box prevents layout shift; first hero `preload`; rest `lazy`; WebP keeps each <250KB. |
| Failed OG image generation | `opengraph-image.tsx` falls back to static `public/projects/og-projects.jpg`. Test by force-erroring the generator. |
| `prefers-reduced-data` | Skip non-essential decoration; serve smaller image variants. Implement via media query in `<Image>` `sizes`. |
| No-JS user | All content renders SSR; Framer Motion sections start at final state (inline styles), animation only attaches on hydration. Verify via View Source. |
| External link CTA in non-modern browser | `rel="noopener"` works everywhere; `target="_blank"` falls back to same-window in restricted environments. |

### 6.6 Performance Targets (revised — codex flagged v1 as optimistic)

| Metric | Target | Note |
|--------|--------|------|
| LCP | < 2.5s on 3G Fast | First hero `preload`, image masters compressed to ≤250KB |
| First hero | `preload`, decoded by hydration | Below the H1 fold; matters for above-fold perception |
| Other 3 heroes | `lazy`, WebP, <250KB each | |
| Total image payload | <1MB (4×250KB) | Tight but achievable with WebP @ quality 80, 2560×1440 master |
| Page JS bundle | < 100KB gzipped | Framer Motion is the heavy dep; tree-shake unused features |
| Total page weight | < 1.5MB | Revised up from 1.2MB; honesty about image budget |
| CLS | < 0.05 | Aspect-ratio box on all images |

### 6.7 Analytics

- Add to existing analytics (whatever's in use — verify): page view event, CTA click events with product name, scroll depth markers (25/50/75/100%). Don't add new analytics deps just for this page.

## 7. Out of Scope (v1)

- ❌ Video heroes — static only
- ❌ Client-side filtering / tabs
- ❌ `/projects/[slug]` detail pages
- ❌ Bilingual (zh-TW + EN) — codex flagged this is strategically weak, but scope-wise it doubles copywriting work. Recommendation: ship zh-TW v1, Kevin tests with networking, add EN if real demand surfaces. Tracked as separate followup.
- ❌ CMS / dynamic content (4 products → hardcoded)
- ❌ Live KPI fetching
- ❌ Animated product previews

## 8. Open Questions

1. **Domain**: `source-code.tw` purchase timing? Affects OG URL, sitemap, Kevin's shareable link.
2. **KPI honesty per product**: which numbers are defensible to show publicly?
   - Realty Match: "Demo with 統創建設 (資本額 19.49 億)" ✓
   - 諾局: "v2.1 spec, 13 deliverables in execution" ✓
   - Gorent: "24 migrations, OAuth + Maps live" ✓ (technical proof)
   - Buzzer: "Dual-AI review pass: Opus 8.5/10, GPT 8.7/10" ✓ (validation proof, honest about pre-launch)
3. **「正在孕育」naming**: alternatives 「下一批」/「即將上線」/「在路上的」 — current pick matches internal egg/hatch language.
4. **Coming-soon list curation**: add `agent-continuity` (BCC research repo)?
5. **Top-of-page metric**: should we show parent company metric (e.g., "4 products generating XX MRR" or "founded 2025, 5 builders")? Or stick to product-by-product?

## 9. Research Citations

References fetched 2026-05-25:
- **a16z** — hero photo above standardized logo, uniform card frame (museum-wall inspiration)
- **Stripe, Vercel, Anthropic, Linear** — stacked alternating sections for hero products
- **Linear** — customer storyboards with embedded UI (model for §5.1 hybrid)
- **Pentagram, &Walsh, Instrument** — custom hero photography per project (NOT raw screenshots)
- **Founders Fund** — typography-only company index (inspired "coming soon" treatment)
- **igloo.inc, lusion.co** — scroll-triggered cinematic reveal (inspired §4.4)

## 10. Image Prompts (v2)

All targeting **16:9, 2560×1440 master, no text, no logos/wordmarks, no watermarks, no fake license plates**. Photographic realism unless noted.

**Provider strategy**: try GPT Image 2 first (Sean's key); escalate any specific image to Imagen 4 Ultra / Grok Imagine if cinematic feel weak.

### 10.1 Realty Match (lead, 01)

```
Studio photograph, single warm gold spotlight cascading from above onto a
precision matte-black architectural scale model of a modern apartment
tower complex on a dark plinth. Beside the model, a clean tablet device
lies flat, screen on, showing a light-themed business dashboard: a
sales-funnel area chart with golden line, two KPI tiles, and a small
table of building units — all rendered as abstract clean UI shapes (no
real text, no real numbers). Subtle reflection on the plinth surface,
deep falloff into shadow on the surrounding darkness. Mood: precise,
premium, controlled. 85mm lens, hard directional key light from upper
right, soft fill from tablet glow. Hyperrealistic product/architecture
photography, museum quality. No text. No logos. 16:9 aspect.
```

### 10.2 諾局 (02)

```
Intimate wide photograph, warm low-lit casual interior at night (could
be a small café or bar nook), two people seated across a small wooden
table leaning slightly toward each other in friendly conversation,
shown from waist up with faces partially in soft shadow. On the table
between them, an open phone held flat showing a clean prediction-game
UI: two large option cards side by side ("會 / 不會" or two abstract
shape options) with a center divider, glowing softly. A single hanging
amber pendant lamp above, deep aubergine and burgundy ambient shadows,
soft bokeh of other patrons in distant background. Mood: intimate,
playful, social. 35mm cinematic, anamorphic lens flare on the pendant
light, fine film grain. Hyperrealistic editorial photography. No text
visible on the phone UI (use abstract glyph shapes), no logos. 16:9.
```

### 10.3 馭享 GORent (03)

```
Cinematic ultra-wide photograph, glossy black high-performance grand
tourer (no visible badges or emblems, no license plate, generic design)
parked on a rain-soaked empty city street at night, driver's-side door
ajar revealing a glimpse of the interior. Through the open door, a
mounted in-cabin tablet visible showing a clean white-on-black booking
confirmation screen — minimal abstract UI shapes (a check mark, a date
strip, a car silhouette icon) with a soft white glow. Water beading on
the metallic black paintwork, mirror-like reflections of distant warm
streetlights on the wet asphalt. Single soft overhead key light from a
streetlamp, ambient cool blue distant fill, dramatic chiaroscuro,
visible highlight line along the car's body curve. Mood: noir luxury,
anticipation, premium. 50mm cinematic, anamorphic lens flare, fine
photographic grain. High-end automotive editorial style. No brand
badges, no plates, no text. 16:9.
```

### 10.4 Buzzer (04)

```
Cinematic medium shot of a single creative professional (gender-
ambiguous, dressed in dark casual) seated at a modern studio workstation
in a dim room, lit primarily by ambient violet and cyan light from
multiple floating UI panels around them. Four to five clean dark-themed
content panels float in the air at varying depths around the creator —
each panel shows abstract content shapes (a video thumbnail rectangle,
a text-content card with shape blocks, an analytics line chart, a
follower-count tile, an AI-generated avatar portrait rendered with soft
glow) — none contain real text. Single focal composition: the human
creator at exact center, panels framing left and right and behind, all
slightly tilted toward the creator. Soft volumetric haze, subtle
anamorphic lens flare from one bright panel. Mood: generative,
empowered, future-of-media. 50mm cinematic, shallow depth of field,
controlled bokeh on background panels. Hyperrealistic editorial
photography. No real text on any panel (use abstract shape blocks). No
logos. No watermarks. 16:9.
```

### 10.5 Prompt strategy notes (per OpenAI Cookbook for GPT Image 2)

- **Explicit exclusions** (`no text`, `no logos`, `no watermarks`, `no badges`, `no plates`): autoregressive image models leak garbled fake brand marks if not blocked.
- **Focal composition** stated explicitly (single subject centered / divider element / depth layers): autoregressive models drift without anchor.
- **Lens + lighting language** specified: anchors photographic realism vs. illustration drift.
- **Iteration > overloading**: if first generation is cluttered, simplify before adding more modifiers. OpenAI's prompting guide specifically warns against piling modifiers.
- **Abstract UI shapes** instead of "real text" or "real numbers": prevents fake-text artifact while preserving the "product-truth" cue.

---

## Appendix A — Files Touched

| File | Action |
|------|--------|
| `next.config.ts` | DELETE (empty stub; `.mjs` is the real config) |
| `next.config.mjs` | EDIT (add image `qualities` allowlist if quality props used) |
| `src/app/projects/page.tsx` | NEW |
| `src/app/projects/layout.tsx` | NEW (wrapper `<div data-theme="dark" className="dark">` for scoped dark theme) |
| `src/app/projects/ProjectsClient.tsx` | NEW (client island, animations) |
| `src/app/projects/opengraph-image.tsx` | NEW |
| `src/app/sitemap.ts` | EDIT (add `/projects`) |
| `src/components/projects/projects-hero.tsx` | NEW |
| `src/components/projects/product-section.tsx` | NEW |
| `src/components/projects/product-index-strip.tsx` | NEW |
| `src/components/projects/coming-soon-row.tsx` | NEW |
| `src/components/projects/product-data.ts` | NEW |
| `src/components/landing/navigation.tsx` | EDIT (handler distinguishes hash vs route links; "實績" link → `/projects`; on /projects, other hash links → `/#xxx`) |
| `src/components/landing/metrics-section.tsx` | EDIT (rename `id="portfolio"` → `id="metrics"`; check any other refs) |
| `src/components/Products.tsx` and other orphans | OUT OF SCOPE this PR — track as separate cleanup |
| `public/projects/heroes/*.webp` (+jpg) | NEW (×4) |
| `public/projects/og-projects.jpg` | NEW |

## Appendix B — Implementation Order

1. Generate + approve 4 hero images (with product-truth artifacts)
2. Resolve repo housekeeping: delete empty `next.config.ts`
3. Build static skeleton (`projects/page.tsx` + components + product-data)
4. Wire navigation handler rewrite + `id="portfolio"` rename
5. Wire animation (Framer Motion `whileInView` + reduced-motion)
6. Add structured data + sitemap + OG generator
7. Accessibility pass (keyboard-only walkthrough, screen reader sample)
8. Lighthouse audit; verify LCP, CLS, payload targets
9. Preview deploy → ship to main
10. (Separate followup PR): delete `Products.tsx` and other orphan components
