---
name: Aamon
colors:
  background: "#ffffff"
  on-background: "#0a0a0a"
  surface: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#fdfdfd"
  surface-container: "#fdfdfd"
  surface-container-high: "#eeeeee"
  surface-variant: "#eeeeee"
  on-surface: "#0a0a0a"
  on-surface-variant: "#737373"
  outline: "#868686"
  outline-variant: "#eeeeee"
  primary: "#171717"
  on-primary: "#fafafa"
  secondary: "#d4d4d4"
  on-secondary: "#0a0a0a"
  accent: "#eeeeee"
  on-accent: "#171717"
  focus-ring: "#a1a1a1"
  error: "#c9000c"
  on-error: "#ffffff"
  inverse-surface: "#171717"
  inverse-on-surface: "#fafafa"
typography:
  display-lg:
    fontFamily: DM Sans
    fontSize: 30px
    fontWeight: "600"
    lineHeight: 36px
    letterSpacing: "0"
  headline-md:
    fontFamily: DM Sans
    fontSize: 24px
    fontWeight: "600"
    lineHeight: 32px
    letterSpacing: "0"
  title-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: "500"
    lineHeight: 24px
    letterSpacing: "0"
  body-base:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 28px
    letterSpacing: "0"
  body-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 20px
    letterSpacing: "0"
  label-md:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: "500"
    lineHeight: 20px
    letterSpacing: "0"
  label-sm:
    fontFamily: DM Sans
    fontSize: 12px
    fontWeight: "500"
    lineHeight: 16px
    letterSpacing: "0"
  code:
    fontFamily: Geist Mono
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 24px
    letterSpacing: "0"
rounded:
  sm: 9.6px
  md: 12.8px
  DEFAULT: 12.8px
  lg: 16px
  xl: 22.4px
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
---

# Design System: Aamon

## 1. Visual Theme & Atmosphere

Aamon 是安靜的線上筆記本：純白畫布、墨黑文字、單欄 672px 窄版面，注意力只留給文字。介面幾乎無色彩，所有中性色為零彩度灰階（OKLCH chroma 0），不偏暖不偏冷。唯一允許的色相是破壞性操作的警示紅，讓「刪除」在視覺上無法被忽略。

氛圍是**極簡、編輯式、可讀性優先**。留白慷慨（頁面上下 48px、元素間距 24px），元件數量極少；卡片以 1px 半透明細框和極淡陰影浮在白底，邊角圓潤（16–22px）。動態克制：換頁 250ms 淡入，行動版附 2rem 方向性滑移，文章標題在列表與內文間以 view transition 變形，瀏覽像翻頁而非跳轉。介面支援淺色／深色／跟隨系統，預設跟隨系統（`colorScheme: light dark`，themeColor 淺色 `#ffffff`、深色 `#171717`）；深色 token 以 `@variant dark` 套用，依 `<html>` 的 `.light` / `.dark` class 或 `prefers-color-scheme` 切換。

## 2. Color Palette & Roles

### Primary Foundation

- **Paper White** (`#ffffff`) — 頁面背景、popover、輸入框底色。
- **Card Whisper** (`#fdfdfd`) — 卡片表面，只比背景深一級，靠細框與陰影區分而非色差。
- **Mist Gray** (`#eeeeee`) — muted / accent 表面與 hairline 邊框；hover 背景、分隔線、表格線皆用此色。

### Accent & Interactive

- **Ink Black** (`#171717`) — 主要 CTA 按鈕、預設 Badge（「已發佈」）、連結文字；hover 時降為 80% 不透明度。
- **Snow Text** (`#fafafa`) — Ink Black 上的文字。
- **Pewter** (`#d4d4d4`) — secondary 按鈕與次要 Badge（「草稿」）的底色。
- **Focus Silver** (`#a1a1a1`) — focus ring，以 50% 不透明度、3px 寬呈現。
- **Input Graphite** (`#868686`) — 輸入框邊框，刻意比 hairline 深，讓表單欄位在白底上清楚可辨。

### Typography & Text Hierarchy

- **Midnight Ink** (`#0a0a0a`) — 主要文字、標題。
- **Ash Gray** (`#737373`) — 次要文字：日期、作者、摘要、返回連結、空狀態訊息。

### Functional States

- **Signal Red** (`#c9000c`) — 唯一的有彩色。用於刪除按鈕（10% 紅底 + 紅字，hover 20%）、表單錯誤訊息（`text-destructive text-sm`）與 `aria-invalid` 外框。
- 無 success / warning / info 專屬色；成功狀態以 Ink Black Badge 表示。
- `chart-1…5` 藍色系 token 存在於 globals.css 但未被使用，不屬於品牌色。

## 3. Typography Rules

**字體家族：** DM Sans——低對比幾何無襯線體，小字級仍清晰。中文依序 fallback 至 PingFang TC、Noto Sans TC、Microsoft JhengHei。程式碼使用 Geist Mono（延遲載入）。標題與內文共用同一字族（`--font-heading: var(--font-sans)`），階層完全靠字級與字重建立。

### Hierarchy & Weights

| 角色        | 尺寸                  | 字重         | 用途                                    |
| :---------- | :-------------------- | :----------- | :-------------------------------------- |
| Display     | 30px / 36px           | Semibold 600 | 首頁站名「Aamon」、文章標題 H1          |
| Headline    | 24px / 32px           | Semibold 600 | 後台頁面標題                            |
| Title       | 16px / 24px           | Medium 500   | 卡片標題（文章列表）                    |
| Body        | 16px，prose 行高 1.75 | Regular 400  | 文章內文（Tailwind Typography `prose`） |
| Body Small  | 14px / 20px           | Regular 400  | 卡片描述、作者與日期、按鈕文字          |
| Label Small | 12px / 16px           | Medium 500   | Badge                                   |

### Spacing Principles

- 字距全站為 0（`--tracking-normal: 0em`），不靠字距營造風格。
- 標題區塊內部間距緊湊（8px），區塊之間寬鬆（24px），形成清楚的群組感。
- 全站 `antialiased`；行動裝置輸入框維持 16px 防止 iOS 自動縮放。

## 4. Component Stylings

### Buttons

- **形狀：** 圓角 12.8px（`rounded-md`），高 36px（sm 32px、lg 40px），水平 padding 10px。
- **Variants：** Default（Ink Black 實心）、Outline（白底 + Mist Gray 細框 + 極淡陰影，後台「檢視／編輯」主要用此）、Secondary（Pewter 實心）、Ghost（無底，hover 出現 Mist Gray）、Destructive（淡紅底紅字）、Link（底線 hover）。
- **狀態：** hover 調整底色深淺；按下時 `translate-y-px` 下沉 1px 的觸感回饋；focus 顯示 3px Focus Silver 半透明光環；disabled 50% 不透明度。
- **觸控：** sm 尺寸在粗指標裝置上以偽元素擴大點擊區。

### Cards & Post List

- **形狀：** 圓角 22.4px（`rounded-xl`），比按鈕明顯更圓，形成「容器柔、操作方」的層次。
- **邊框與陰影：** 1px ring（前景色 10% 不透明度）+ `shadow-xs`（`0 1px 3px rgb(0 0 0 / .05)`）——平面、幾乎無高度感。
- **內距：** 24px（sm 尺寸 16px）；標題與描述間距 4px。
- **文章卡：** 整張卡片為連結，含 `text-lg` 標題（Title）、最多三行 Ash Gray 摘要（超出以 `…` 截斷）；底列左為 secondary Badge（有分類時）、右為 `text-xs` Ash Gray 日期；無圖片、無縮圖。
- **載入：** 各路由有 `loading.tsx` 骨架（`components/page-skeletons.tsx`），結構與實際頁面一致、`animate-pulse`，點擊即換頁。

### Navigation

- **前台：** 頂部 header：左側 36px logo + `text-lg` 站名連結，右側分類（有已發佈分類時才顯示）、語言、外觀三個 `icon-lg` ghost icon 選單（20px icon；≥ 768px 為 DropdownMenu，手機為底部 Drawer；分類選單含「全部」，選取即導向對應頁）。首頁不顯示可見標題與描述，僅留 `sr-only` H1；文章頁左上角為 Ash Gray 小字「← 返回」。
- **後台：** 頂部水平列，「管理後台」（semibold）+「查看網站」（Ash Gray 小字），右側同一組語言／外觀選單，下方 Mist Gray hairline 分隔。
- **觸控：** 所有文字連結在粗指標裝置上最小高度 44px。
- **換頁：** 前進／返回以 `nav-forward` / `nav-back` view transition 淡入（250ms、`cubic-bezier(0.23, 1, 0.32, 1)`）；寬度 < 768px 時加上 ±2rem 水平滑入。尊重 `prefers-reduced-motion`。

### Inputs & Forms

- 高 36px、圓角 12.8px（與按鈕一致）、1px Input Graphite 邊框、透明底、`shadow-xs`。
- focus：邊框轉 Focus Silver + 3px 半透明光環；錯誤：紅框 + 紅色光環。
- Label 與欄位垂直堆疊（gap 8px），欄位群組間 16px。Textarea 同樣式。

### Article Body & Admin Table

- **文章內文：** Tailwind Typography `prose`，`max-w-none` 填滿 672px 欄寬，`break-words` 防止長網址溢出。編輯器預覽區同樣使用 prose，外加圓角 16px 細框與 16px 內距。
- **Badge：** 全圓角膠囊（pill），高 20px、12px Medium；「已發佈」Ink Black、「草稿」Pewter。
- **後台列表：** 桌面（≥ 768px）為表格；行動版改為卡片列表，View／Edit／Delete 按鈕直接顯示在卡片底部。刪除需二次確認：桌面用 AlertDialog，行動版用底部 Drawer。

## 5. Layout Principles

### Grid & Structure

- 單欄、置中。前台 `max-width: 672px`（`max-w-2xl`），後台 `max-width: 896px`（`max-w-4xl`）。
- 無多欄格線；內容以 flex column 垂直堆疊。

### Whitespace Strategy

- 基準單位 4px（`--spacing: 0.25rem`）。
- 常用級距：8px（群組內）、16px（表單）、24px（區塊／頁面左右邊界）、48px（前台頁面上下）、32px（後台頁面上下）。

### Alignment & Visual Balance

- 全站文字靠左對齊，包含標題；無置中 hero。
- 視覺重量集中於 30px 標題與內文；其餘中繼資料一律降為 14px Ash Gray，退居背景。
- 無裝飾性圖像，`scrollbar-gutter: stable` 避免換頁時版面跳動。

### Responsive Behavior & Touch

- 行動優先；唯一斷點為 `md`（768px）：後台表格 ↔ 卡片切換、選單 DropdownMenu ↔ Drawer、換頁滑移動畫開關。
- 兩側固定 24px 邊界，在任何寬度都不變。
- 觸控目標最小 44px（`pointer-coarse:min-h-11`）；關閉 tap highlight，`touch-action: manipulation` 消除點擊延遲。

## 6. Design System Notes for Stitch Generation

### Language to Use

「極簡單色的個人部落格」「純白紙張上的墨黑文字」「窄單欄、大量留白、編輯式排版」「柔和圓角的細框卡片，幾乎沒有陰影」「零彩度灰階，唯一色彩是刪除用的警示紅」。

### Color References

Paper White `#ffffff`、Card Whisper `#fdfdfd`、Mist Gray `#eeeeee`、Pewter `#d4d4d4`、Ash Gray `#737373`、Ink Black `#171717`、Midnight Ink `#0a0a0a`、Signal Red `#c9000c`。

### Component Prompts

1. _Blog home:_ "A minimal single-column blog homepage on a pure white background, 672px wide, left-aligned. A slim header with a logo and site name link on the left and three ghost icon buttons (category, language, theme) on the right, followed by a vertical stack of post cards spaced 24px apart. Each card has 22px rounded corners, a hairline 10%-black ring, a barely visible shadow, 24px padding, an 18px medium title in near-black, up to three lines of 14px gray excerpt, and a bottom row with a small badge on the left and a 12px gray date on the right. No images, no color."
2. _Article page:_ "A reading page in the same style: small gray '← 返回' link at top left, a 30px semibold title, a row with gray 'author · date' on the left and a small outline share button on the right, then long-form prose body text at 16px with generous 1.75 line height."
3. _Admin list:_ "A compact admin dashboard, 896px wide, with a top text nav separated by a light gray hairline. A table of posts with a pill badge (black 'Published' / light gray 'Draft'), and small outline buttons with 12px rounded corners for view and edit, plus a soft red-tinted delete button."

### Incremental Iteration

- 先鎖定灰階與 DM Sans，再調整版面；任何新增色彩都應被質疑——此系統的辨識度來自「沒有顏色」。
- 卡片圓角（22px）必須大於按鈕／輸入框圓角（13px），維持「容器柔、操作方」的層次。
- 陰影保持在 `shadow-xs` 等級；若畫面顯得浮誇，先移除陰影而非加深邊框。
- 新增頁面沿用 `max-w-2xl px-6 py-12 gap-6` 的頁面骨架。
