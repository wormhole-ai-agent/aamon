---
name: Aamon
colors:
  background: "#080b08"
  on-background: "#cae8c3"
  surface: "#080b08"
  surface-container-lowest: "#080b08"
  surface-container-low: "#0f130e"
  surface-container: "#0f130e"
  surface-container-high: "#101f0d"
  surface-variant: "#101f0d"
  on-surface: "#cae8c3"
  on-surface-variant: "#93c089"
  outline: "#284621"
  outline-variant: "#284621"
  primary: "#6fdb55"
  on-primary: "#000000"
  secondary: "#284621"
  on-secondary: "#cae8c3"
  accent: "#6fdb55"
  on-accent: "#000000"
  focus-ring: "#6fdb55"
  error: "#ff0000"
  on-error: "#ffffff"
  inverse-surface: "#6fdb55"
  inverse-on-surface: "#000000"
typography:
  display-lg:
    fontFamily: JetBrains Mono
    fontSize: 30px
    fontWeight: "700"
    lineHeight: 36px
    letterSpacing: "0"
  headline-md:
    fontFamily: JetBrains Mono
    fontSize: 24px
    fontWeight: "700"
    lineHeight: 32px
    letterSpacing: "0"
  title-md:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
    letterSpacing: "0"
  body-base:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 28px
    letterSpacing: "0"
  body-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 20px
    letterSpacing: "0"
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 20px
    letterSpacing: "0"
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: "400"
    lineHeight: 16px
    letterSpacing: "0"
  code:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 24px
    letterSpacing: "0"
rounded:
  sm: 0px
  md: 0px
  DEFAULT: 0px
  lg: 0px
  xl: 0px
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  gutter: 24px
  margin-mobile: 24px
  margin-desktop: 24px
  content-max: 672px
  admin-max: 896px
  auth-max: 384px
---

# Design System: Aamon

## 1. Visual Theme & Atmosphere

Aamon 是近黑底磷光綠的終端機風個人筆記本：近黑綠畫布、單一綠色色相、等寬字體、零圓角，單欄 672px 窄版面。全介面僅一個色相（OKLCH hue 140 的綠），以明度與彩度拉出階層——內文為低彩度淡綠白（長文閱讀不刺眼），標題、連結與主要操作為高彩度亮綠，深綠為邊框與次要表面，暗綠為 hover 底色。唯一例外是破壞性操作的警示紅，讓「刪除」在綠色世界裡無法被忽略。

氛圍：**復古 CRT、極簡、可讀性優先**。留白慷慨（頁面上下 48px、元素間距 24px），元件極少；卡片為近黑綠底（`#0f130e`）加 1px 半透明綠框，外圍極淡綠色光暈（`0 0 8px 1px oklch(0.8 0.2 140 / .1)`）。所有元件（按鈕、輸入框、卡片、Badge）一律直角（`--radius: 0`），僅頭像圓形。動態克制：換頁 250ms 淡入，行動版附 2rem 方向性滑移，文章標題在列表與內文間以 view transition 變形。

介面**只有深色主題**，沒有淺色模式也沒有切換選單：`:root` 固定 `color-scheme: dark`，`dark:` 變體恆啟用（`@custom-variant dark (&)`），themeColor 為 `#080b08`。

## 2. Color Palette & Roles

### Primary Foundation

- **Void Black** (`#080b08`) — 頁面背景、popover；刻意不用純黑，降低高彩度字的光暈。
- **Terminal Card** (`#0f130e`) — 卡片表面，比背景亮一級，再加綠色細框與光暈區分。
- **Dim Moss** (`#101f0d`) — muted 表面；卡片 hover 背景（60% 不透明度）、ghost 按鈕 hover、提示區塊底色。

### Accent & Interactive

- **Phosphor Green** (`#6fdb55`，對比 11.3:1) — 全站最飽和的色彩：標題、連結、主要 CTA 按鈕底色、預設 Badge（「已發佈」）、focus ring（50% 不透明度、3px 寬）、accent。hover 時按鈕降為 80% 不透明度。
- **Void Text** (`#000000`) — Phosphor Green 實心底上的文字。
- **Deep Fern** (`#284621`) — 邊框、secondary 按鈕與次要 Badge（分類、「草稿」）的底色，是介面的「線條色」。

### Typography & Text Hierarchy

- **Pale Phosphor** (`#cae8c3`，對比 14.9:1) — 內文與主要文字。
- **Phosphor Green** (`#6fdb55`) — 標題、連結（見上）。
- **Faded Green** (`#93c089`，對比 9.5:1) — 次要文字：日期、作者、摘要、返回連結、空狀態訊息、placeholder。

### Functional States

- **Signal Red** (`#ff0000`) — 唯一非綠的色彩。用於刪除按鈕（20% 紅底 + 紅字，hover 30%）、表單錯誤訊息（`text-destructive text-sm`）與 `aria-invalid` 外框。
- 無 success / warning / info 專屬色；成功狀態以 Phosphor Green Badge 表示。
- OG 分享圖沿用同一組色：`#080b08` 底、`#6fdb55` 標題、`#93c089` 副標。
- `chart-1…5` token 存在於 globals.css 但未被使用，不屬於品牌色。

## 3. Typography Rules

**字體家族：** JetBrains Mono（等寬、終端機質感）為唯一網頁字型；中文一律用系統字型，不下載中文網頁字型（檔案過大）：繁中 PingFang TC／Microsoft JhengHei／Noto Sans CJK TC，簡中（`lang="zh-Hans"`）改用對應的 SC 字型，由 `--font-cjk` 依 `:lang()` 切換，最終 fallback 為 `ui-monospace, monospace`。標題與內文共用同一字族（`--font-heading: var(--font-sans)`），階層完全靠字級與粗細（400 / 700）建立。

### Hierarchy & Weights

| 角色        | 尺寸                  | 字重        | 用途                                         |
| :---------- | :-------------------- | :---------- | :------------------------------------------- |
| Display     | 30px / 36px           | Bold 700    | 文章標題 H1、收藏頁標題                      |
| Headline    | 24px / 32px           | Bold 700    | 後台頁面標題、登入頁標題                     |
| Title       | 16px（≥768px 18px）   | Regular 400 | 卡片標題（文章列表，`text-base md:text-lg`） |
| Body        | 16px，prose 行高 1.75 | Regular 400 | 文章內文（Tailwind Typography `prose`）      |
| Body Small  | 14px / 20px           | Regular 400 | 卡片描述（手機 12px）、作者與日期、按鈕文字  |
| Label Small | 12px / 16px           | Regular 400 | Badge、卡片日期                              |

### Spacing Principles

- 字距全站為 0（`--tracking-normal: 0em`）；等寬字本身已有節奏，不再調整字距。
- 全站行高 1.75；標題區塊內部間距緊湊（8px），區塊之間寬鬆（24px），形成清楚的群組感。
- 全站 `antialiased`；行動裝置輸入框維持 16px 防止 iOS 自動縮放。

## 4. Component Stylings

### Buttons

- **形狀：** 直角（`rounded-md` 在 `--radius: 0` 下為 0），高 36px（sm 32px、lg 40px），水平 padding 10px。
- **Variants：** Default（Phosphor Green 實心）、Outline（`--input` 30% 半透明底 + `--input` 邊框 + 綠光暈，登入頁的 Google／GitHub 按鈕用此）、Secondary（Deep Fern 實心）、Ghost（無底，hover 出現 Dim Moss）、Destructive（紅底（20%）紅字）、Link（底線 hover）。
- **狀態：** hover 調整底色深淺；按下時 `translate-y-px` 下沉 1px 的觸感回饋；focus 顯示 3px 綠色半透明光環；disabled 50% 不透明度。
- **Icon 按鈕：** `icon`（36px）用於收藏（分享是帶文字的 Outline `sm` 按鈕）；`icon-lg`（40px，24px icon）用於頂部列選單。
- **觸控：** sm 與 icon 尺寸在粗指標裝置上以偽元素擴大點擊區；lg（40px）與 icon-lg 在粗指標裝置升為 44px。

### Cards & Post List

- **形狀：** 直角；背景 Terminal Card，1px ring（前景綠 10% 不透明度）+ `shadow-xs`（綠色光暈）。
- **互動：** 文章卡為 `interactive`——hover 底色轉 Dim Moss 60%、按下轉 100%，150ms 過渡。
- **內距：** 手機 16px、≥768px 24px；標題與描述間距 4px。
- **文章卡：** 整張卡片為連結（以 `after:absolute after:inset-0` 擴張），含標題（手機 `text-base`、≥768px `text-lg`，最多兩行）、Faded Green 摘要（手機 `text-xs` 兩行、≥768px `text-sm` 三行），超出皆以 `…` 截斷；底列左為 secondary Badge（有分類時）、右為 `text-xs` Faded Green 日期（`YYYY-MM-DD`，Asia/Taipei，與語言無關），後接收藏按鈕（層級高於整卡連結，可獨立點擊）；無圖片、無縮圖。
- **收藏按鈕：** ghost icon 按鈕，Bookmark 圖示；已收藏時圖示實心填滿（`aria-pressed`），採樂觀更新；未登入點擊導向登入頁並帶 `callbackURL`。
- **載入：** 登入、收藏、About 與後台路由有 `loading.tsx` 骨架（`components/page-skeletons.tsx`），結構與實際頁面一致、`animate-pulse`。首頁、分類頁、文章頁為 ISR，不設 `loading.tsx`——因為它讓 shell 先送出，`notFound()` 無法回 404 狀態碼。頂部 header 以 Suspense 包住，載入中顯示 `SiteHeaderSkeleton`。

### Navigation

- **前台：** 頂部 header：左側 44px logo + `text-xl` 站名連結，右側依序為分類、語言、使用者三個 ghost 選單（分類為 `lg` 按鈕，`text-base` 文字加 20px 箭頭；語言、使用者為 `icon-lg`，24px icon）。
  - 分類選單僅在有已發佈分類時顯示，含「全部」，選取即導向對應頁。
  - 語言選單只在 ≥ 768px 顯示；手機版語言切換收進使用者選單。
  - 使用者選單：未登入為 User icon，選項「登入」；登入後為 Avatar（圓形，無頭像時顯示名稱首字大寫），選項「收藏」「登出」。≥ 768px 為 DropdownMenu，手機為底部 Drawer（Drawer 內含語言切換、收藏、登出；語言 Tabs 平均撐滿全寬）。
  - 無外觀／主題選單。
- **文章頁：** 左上角為 Faded Green 小字「← 返回」；首頁不顯示可見標題與描述，僅留 `sr-only` H1。
- **後台：** 頂部水平列，「管理後台」（粗體）+ 分類管理連結（`/admin/categories`）與「查看網站」（皆 Faded Green 小字），右側語言選單，下方 Deep Fern hairline 分隔。
- **觸控：** 所有文字連結在粗指標裝置上最小高度 44px。
- **頁尾：** 僅一個 Faded Green 小字「關於」連結，位於前台各頁底部。
- **換頁：** 前進／返回以 `nav-forward` / `nav-back` view transition 淡入（250ms、`cubic-bezier(0.23, 1, 0.32, 1)`）；寬度 < 768px 時加上 ±2rem 水平滑入。尊重 `prefers-reduced-motion`。

### Inputs & Forms

- 高 36px（粗指標裝置 44px）、直角、1px 邊框（`--input`，`oklch(0.5 0.1 140)`，對比 ≥ 3:1，比 Deep Fern 亮）、透明底（深色下 `bg-input/30`）、`shadow-xs`。
- focus：邊框轉 Phosphor Green + 3px 半透明光環；錯誤：紅框 + 紅色光環。
- Label 與欄位垂直堆疊（gap 8px），欄位群組間 16px。Textarea 同樣式。
- **登入頁：** `max-w-sm`（384px）單欄，H1（24px Bold）+ Faded Green 說明，下方 lg 尺寸 Outline 按鈕（Google、GitHub）與 Email magic link 表單（Input + Default lg 按鈕）；狀態訊息為 14px，成功 Faded Green（`role="status"`）、失敗 Signal Red（`role="alert"`）。

### Article Body & Admin Table

- **文章內文：** Tailwind Typography `prose`，`max-w-none` 填滿 672px 欄寬，`break-words` 防止長網址溢出。prose 色彩全部映射到 token：標題與連結為 Phosphor Green，內文為 foreground，項目符號、引用與表格線為 Deep Fern／Faded Green，`pre` 底為 Terminal Card。編輯器預覽區同樣使用 prose，外加 1px 細框與 16px 內距。
- **文章 meta 列：** 左為 Faded Green「作者 · 日期（· 更新日期）」，右為收藏 icon 按鈕與分享按鈕（Outline `sm`，圖示加文字）；分類以 secondary Badge 連結置於標題上方。
- **語言備援提示：** 內容未翻譯時，標題上方顯示 Dim Moss 底、Faded Green 14px 的提示區塊。
- **Badge：** 高 20px、12px 的標籤；「已發佈」Phosphor Green、「草稿」與分類 Deep Fern。圓角 token 為 `rounded-4xl`，在 `--radius: 0` 下實際為直角。
- **後台列表：** 桌面（≥ 768px）為表格；行動版改為卡片列表，View／Edit／Delete 按鈕直接顯示在卡片底部。刪除需二次確認：桌面用 AlertDialog，行動版用底部 Drawer。

## 5. Layout Principles

### Grid & Structure

- 單欄、置中。前台 `max-width: 672px`（`max-w-2xl`），後台 `max-width: 896px`（`max-w-4xl`），登入頁 `max-width: 384px`（`max-w-sm`）。
- 無多欄格線；內容以 flex column 垂直堆疊。

### Whitespace Strategy

- 基準單位 4px（`--spacing: 0.25rem`）。
- 常用級距：8px（群組內）、16px（表單）、24px（區塊／頁面左右邊界）、48px（前台頁面上下）、32px（後台頁面上下）。

### Alignment & Visual Balance

- 全站文字靠左對齊，包含標題；無置中 hero。
- 視覺重量集中於 30px 標題與內文；其餘中繼資料一律降為 14px Faded Green，退居背景。
- 無裝飾性圖像，`scrollbar-gutter: stable` 避免換頁時版面跳動。

### Responsive Behavior & Touch

- 行動優先；唯一斷點為 `md`（768px）：後台表格 ↔ 卡片切換、選單 DropdownMenu ↔ Drawer、語言選單顯示／收進使用者選單、換頁滑移動畫開關。
- 兩側固定 24px 邊界，在任何寬度都不變。
- 觸控目標最小 44px（`pointer-coarse:min-h-11`）；關閉 tap highlight，`touch-action: manipulation` 消除點擊延遲。

## 6. Design System Notes for Stitch Generation

### Language to Use

「黑底磷光綠的終端機風個人部落格」「等寬字體、全直角、零圓角」「窄單欄、大量留白、編輯式排版」「近黑卡片、深綠細框、外圈淡淡的綠色光暈」「單一綠色色相，唯一的非綠色是刪除用的警示紅」。

### Color References

Void Black `#080b08`、Terminal Card `#0f130e`、Dim Moss `#101f0d`、Deep Fern `#284621`、Faded Green `#93c089`、Pale Phosphor `#cae8c3`、Phosphor Green `#6fdb55`、Signal Red `#ff0000`。

### Component Prompts

1. _Blog home:_ "A minimal single-column blog homepage on a near-black green background (#080b08), 672px wide, left-aligned, set entirely in JetBrains Mono with pale phosphor (#cae8c3) body text and bright phosphor green (#6fdb55) titles. A slim header with a logo and site name on the left and three ghost buttons (a text category menu, then language and user icons) on the right, followed by a vertical stack of post cards spaced 24px apart. Each card has sharp square corners, a #0f130e fill, a hairline dark-green ring, a faint green glow around it, 24px padding, an 18px green title, up to three lines of 14px muted green (#93c089) excerpt, and a bottom row with a small dark-green badge on the left and a 12px muted date plus a bookmark icon button on the right. No images, no rounded corners, no other colors."
2. _Article page:_ "A reading page in the same terminal style: small muted-green '← 返回' link at top left, a dark-green category badge, a 30px bold green title, a row with muted 'author · date' on the left and a bookmark icon button + a small outlined share button with icon and label on the right, then long-form prose at 16px with 1.75 line height, green headings and links, and code blocks on a #0f130e background."
3. _Login:_ "A 384px-wide centered-column login page on a near-black green background (#080b08): a 24px bold green heading, a muted description, two full-width outlined square buttons labelled Google and GitHub with a medium-green border, then an email input with the same medium-green border and a solid green submit button with black text."
4. _Admin list:_ "A compact admin dashboard, 896px wide, with a top text nav separated by a dark-green hairline. A table of posts with a square badge (solid green 'Published' / dark-green 'Draft'), small outlined square buttons for view and edit, plus a soft red-tinted delete button."

### Incremental Iteration

- 先鎖定黑底、綠色色相與 JetBrains Mono，再調整版面；任何新增色相都應被質疑——此系統的辨識度來自「只有一種綠」。
- 圓角維持 0；若需要區分容器與操作，改用邊框深淺與光暈，而非圓角。
- 陰影只用綠色光暈（`shadow-xs` 等級）；若畫面顯得浮誇，先移除光暈而非加深邊框，也不要加入黑色投影（黑底上看不見）。
- 不重新引入淺色主題或外觀切換；所有 token 以單一深色為準。
- 新增頁面沿用 `max-w-2xl px-6 py-12 gap-6` 的頁面骨架。
