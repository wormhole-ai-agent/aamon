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

Aamon is a terminal-style personal notebook in phosphor green on near-black: near-black green canvas, a single green hue, monospace type, zero corner radius, a narrow 672px single column. The whole interface uses one hue (green at OKLCH hue 140), with hierarchy built from lightness and chroma: body text is a low-chroma pale green-white (long reading without glare), headings, links and primary actions are high-chroma bright green, deep green is for borders and secondary surfaces, dark green is the hover fill. The only exception is the warning red of destructive actions, so that 「刪除」 cannot be ignored in a green world.

Atmosphere: **retro CRT, minimal, readability first**. Generous whitespace (48px above and below the page, 24px between elements), very few components; cards are a near-black green fill (`#0f130e`) with a 1px translucent green border and a very faint green glow around it (`0 0 8px 1px oklch(0.8 0.2 140 / .1)`). All components (buttons, inputs, cards, Badge) have square corners (`--radius: 0`); only avatars are round. Restrained motion: 250ms fade on page change, plus a 2rem directional slide on mobile; post titles morph between list and article through a view transition.

The interface has **a dark theme only**, with no light mode and no theme menu: `:root` fixes `color-scheme: dark`, the `dark:` variant is always on (`@custom-variant dark (&)`), themeColor is `#080b08`.

## 2. Color Palette & Roles

### Primary Foundation

- **Void Black** (`#080b08`) — page background, popover; deliberately not pure black, to reduce halation around high-chroma text.
- **Terminal Card** (`#0f130e`) — card surface, one step lighter than the background, further separated by a thin green border and glow.
- **Dim Moss** (`#101f0d`) — muted surface; card hover background (60% opacity), ghost button hover, notice block fill.

### Accent & Interactive

- **Phosphor Green** (`#6fdb55`, contrast 11.3:1) — the most saturated color on the site: headings, links, primary CTA button fill, default Badge (「已發佈」), focus ring (50% opacity, 3px wide), accent. On hover the button drops to 80% opacity.
- **Void Text** (`#000000`) — text on solid Phosphor Green.
- **Deep Fern** (`#284621`) — borders, fill of secondary buttons and secondary Badge (category, 「草稿」); the interface's "line color".

### Typography & Text Hierarchy

- **Pale Phosphor** (`#cae8c3`, contrast 14.9:1) — body and primary text.
- **Phosphor Green** (`#6fdb55`) — headings, links (see above).
- **Faded Green** (`#93c089`, contrast 9.5:1) — secondary text: date, author, excerpt, back link, empty-state messages, placeholder.

### Functional States

- **Signal Red** (`#ff0000`) — the only non-green color. Used for delete buttons (20% red fill + red text, 30% on hover), form error messages (`text-destructive text-sm`) and the `aria-invalid` outline.
- No dedicated success / warning / info colors; success is shown with the Phosphor Green Badge.
- OG share images use the same colors: `#080b08` background, `#6fdb55` title, `#93c089` subtitle.

## 3. Typography Rules

**Font families:** JetBrains Mono (monospace, terminal texture) is the only web font; Chinese always uses system fonts, never a downloaded Chinese web font (files too large): Traditional Chinese PingFang TC / Microsoft JhengHei / Noto Sans CJK TC, Simplified Chinese (`lang="zh-Hans"`) switches to the matching SC fonts, selected by `--font-cjk` through `:lang()`, final fallback `ui-monospace, monospace`. Headings and body share one family (`--font-heading: var(--font-sans)`); hierarchy comes entirely from size and weight (400 / 700).

### Hierarchy & Weights

| Role        | Size                         | Weight      | Use                                                             |
| :---------- | :--------------------------- | :---------- | :-------------------------------------------------------------- |
| Display     | 30px / 36px                  | Bold 700    | Post title H1, other public page titles except login            |
| Headline    | 24px / 32px                  | Bold 700    | Admin page titles, login page title                             |
| Title       | 16px (≥768px 18px)           | Regular 400 | Card title (post list, `text-base md:text-lg`)                  |
| Body        | 16px, prose line-height 1.75 | Regular 400 | Article body (Tailwind Typography `prose`)                      |
| Body Small  | 14px / 20px                  | Regular 400 | Card description (12px on mobile), author and date, button text |
| Label Small | 12px / 16px                  | Regular 400 | Badge, card date                                                |

### Spacing Principles

- Letter spacing is 0 site-wide (`--tracking-normal: 0em`); monospace already has its own rhythm, so do not adjust it.
- Line height 1.75 site-wide; tight spacing inside heading blocks (8px), loose between blocks (24px), giving clear grouping.
- `antialiased` site-wide; inputs stay 16px on mobile devices to prevent iOS auto-zoom.

## 4. Component Stylings

### Buttons

- **Shape:** square (`rounded-md` is 0 under `--radius: 0`), height 36px (sm 32px, lg 40px), horizontal padding 10px.
- **Variants:** Default (solid Phosphor Green), Outline (`--input` 30% translucent fill + `--input` border + green glow, used by the Google / GitHub buttons on the login page), Secondary (solid Deep Fern), Ghost (no fill, Dim Moss on hover), Destructive (red fill (20%) with red text), Link (underline on hover).
- **States:** hover shifts fill lightness; pressed sinks 1px with `translate-y-px` as tactile feedback; focus shows a 3px translucent green ring; disabled is 50% opacity.
- **Icon buttons:** `icon` (36px) for favorite (share is an Outline `sm` button with text); `icon-lg` (40px, 24px icon) for header menus.
- **Touch:** sm and icon sizes enlarge the hit area with a pseudo-element on coarse-pointer devices; lg (40px) and icon-lg grow to 44px on coarse-pointer devices.

### Cards & Post List

- **Shape:** square; Terminal Card background, 1px ring (foreground green at 10% opacity) + `shadow-xs` (green glow).
- **Interaction:** post cards are `interactive` — background turns Dim Moss 60% on hover and 100% when pressed, 150ms transition.
- **Padding:** 16px on mobile, 24px at ≥768px; 4px between title and description.
- **Post card:** the whole card is a link (stretched with `after:absolute after:inset-0`), containing the title (an `h2`, mobile `text-base`, ≥768px `text-lg`, two lines max) and the Faded Green excerpt (mobile `text-xs` two lines, ≥768px `text-sm` three lines), both truncated with `…`; the bottom row has a secondary Badge on the left (when there is a category) and a `text-xs` Faded Green date on the right (`YYYY-MM-DD`, Asia/Taipei, independent of language), followed by the favorite button (layered above the card link, clickable on its own); no images, no thumbnails.
- **Favorite button:** ghost icon button, Bookmark icon; filled when saved (`aria-pressed`), optimistic update; a signed-out click goes to the login page with `callbackURL`.
- **Loading:** login, favorites, About and admin routes have `loading.tsx` skeletons (`components/page-skeletons.tsx`) that match the real page structure, `animate-pulse`. Home, category and post pages are ISR and have no `loading.tsx`, because it sends the shell first and `notFound()` could no longer return a 404 status. The header is wrapped in Suspense and shows `SiteHeaderSkeleton` while loading.

### Navigation

- **Public site:** top header: 44px logo + `text-xl` site-name link on the left; on the right, three ghost menus in order: category, language, user (category is an `lg` button, `text-base` text plus a 20px arrow; language and user are `icon-lg` with 24px icons).
  - The category menu shows only when there are published categories, includes 「全部」, and selecting navigates to that page.
  - The language menu shows only at ≥ 768px; on mobile, language switching moves into the user menu.
  - User menu: signed out shows a User icon with the option 「登入」; signed in shows an Avatar (round, first letter of the name in uppercase when there is no picture) with 「我的收藏」 and 「登出」. DropdownMenu at ≥ 768px, bottom Drawer on mobile (the Drawer holds language switching, favorites, sign-out; language Tabs stretch evenly across the full width).
  - No appearance / theme menu.
- **Post page:** small Faded Green 「← 返回」 at top left; the home page shows no visible title or description, only an `sr-only` H1.
- **Admin:** horizontal top bar, 「管理後台」 (bold) + the category management link (`/admin/categories`) and 「查看網站」 (both small Faded Green text), language menu on the right, Deep Fern hairline below.
- **Touch:** all text links have a 44px minimum height on coarse-pointer devices.
- **Skip link:** 「跳到主要內容」 is the first focusable element on public pages and is visible only on keyboard focus.
- **Share menu:** copying the link turns the button icon into a check for 2 seconds and is announced to screen readers; 「更多」 shows only where the browser supports native sharing.
- **Footer:** only one small Faded Green 「關於」 link, at the bottom of every public page.
- **Page change:** forward / back fade with the `nav-forward` / `nav-back` view transitions (250ms, `cubic-bezier(0.23, 1, 0.32, 1)`); below 768px width, add a ±2rem horizontal slide. Under `prefers-reduced-motion`, page changes and popups only fade, drawers open without sliding, and skeletons do not pulse.

### Inputs & Forms

- 36px high (44px on coarse-pointer devices), square, 1px border (`--input`, `oklch(0.5 0.1 140)`, contrast ≥ 3:1, lighter than Deep Fern), transparent fill (`bg-input/30` in dark), `shadow-xs`.
- focus: border turns Phosphor Green + 3px translucent ring; error: red border + red ring.
- Label and field stack vertically (gap 8px), 16px between field groups. Textarea uses the same style.
- **Login page:** `max-w-sm` (384px) single column, H1 (24px Bold) + Faded Green description, then lg Outline buttons (Google, GitHub) and the email magic link form (Input + Default lg button); status messages are 14px, success Faded Green (`role="status"`), failure Signal Red (`role="alert"`).

### Article Body & Admin Table

- **Article body:** Tailwind Typography `prose`, `max-w-none` fills the 672px column, `break-words` stops long URLs from overflowing. All prose colors map to tokens: headings and links Phosphor Green, body foreground, bullets, quotes and table lines Deep Fern / Faded Green, `pre` background Terminal Card. The editor preview also uses prose, plus a 1px thin border and 16px padding.
- **Inline code:** 14px on a Dim Moss fill, regular weight, no visible backticks. Code blocks are keyboard focusable so they can be scrolled.
- **Post meta row:** Faded Green "author · date (· updated date)" on the left, favorite icon button and share button (Outline `sm`, icon plus text) on the right; the category is a secondary Badge link above the title.
- **Language fallback notice:** when content is untranslated, show a Dim Moss, 14px Faded Green notice block above the title.
- **Badge:** 20px high, 12px label; 「已發佈」 Phosphor Green, 「草稿」 and category Deep Fern. The radius token is `rounded-4xl`, which is square under `--radius: 0`.
- **Admin list:** a table on desktop (≥ 768px); a card list on mobile, with View / Edit / Delete buttons directly at the bottom of each card. Delete needs a second confirmation: AlertDialog on desktop, bottom Drawer on mobile.

## 5. Layout Principles

### Grid & Structure

- Single column, centered. Public site `max-width: 672px` (`max-w-2xl`), admin `max-width: 896px` (`max-w-4xl`), login page `max-width: 384px` (`max-w-sm`).
- No multi-column grid; content stacks vertically with flex column.

### Whitespace Strategy

- Base unit 4px (`--spacing: 0.25rem`).
- Common steps: 8px (within a group), 16px (forms), 24px (blocks / page side margins), 48px (public page top and bottom), 32px (admin page top and bottom).

### Alignment & Visual Balance

- All text is left-aligned, headings included; no centered hero. Page headings use `text-wrap: balance` and article paragraphs `text-wrap: pretty` to avoid short last lines.
- Visual weight sits on the 30px title and the body; all other metadata drops to 14px Faded Green and recedes.
- No decorative imagery; `scrollbar-gutter: stable` avoids layout jumps on page change.

### Responsive Behavior & Touch

- Mobile first; the only breakpoint is `md` (768px): admin table ↔ cards, menus DropdownMenu ↔ Drawer, language menu shown / moved into the user menu, page-slide animation on / off.
- Fixed 24px margin on both sides at every width.
- Minimum touch target 44px (`pointer-coarse:min-h-11`); tap highlight off, `touch-action: manipulation` removes click delay.

## 6. Design System Notes for Stitch Generation

### Language to Use

「黑底磷光綠的終端機風個人部落格」「等寬字體、全直角、零圓角」「窄單欄、大量留白、編輯式排版」「近黑卡片、深綠細框、外圈淡淡的綠色光暈」「單一綠色色相，唯一的非綠色是刪除用的警示紅」。

### Color References

Void Black `#080b08`, Terminal Card `#0f130e`, Dim Moss `#101f0d`, Deep Fern `#284621`, Faded Green `#93c089`, Pale Phosphor `#cae8c3`, Phosphor Green `#6fdb55`, Signal Red `#ff0000`.

### Component Prompts

1. _Blog home:_ "A minimal single-column blog homepage on a near-black green background (#080b08), 672px wide, left-aligned, set entirely in JetBrains Mono with pale phosphor (#cae8c3) body text and bright phosphor green (#6fdb55) titles. A slim header with a logo and site name on the left and three ghost buttons (a text category menu, then language and user icons) on the right, followed by a vertical stack of post cards spaced 24px apart. Each card has sharp square corners, a #0f130e fill, a hairline dark-green ring, a faint green glow around it, 24px padding, an 18px green title, up to three lines of 14px muted green (#93c089) excerpt, and a bottom row with a small dark-green badge on the left and a 12px muted date plus a bookmark icon button on the right. No images, no rounded corners, no other colors."
2. _Article page:_ "A reading page in the same terminal style: small muted-green '← 返回' link at top left, a dark-green category badge, a 30px bold green title, a row with muted 'author · date' on the left and a bookmark icon button + a small outlined share button with icon and label on the right, then long-form prose at 16px with 1.75 line height, green headings and links, and code blocks on a #0f130e background."
3. _Login:_ "A 384px-wide centered-column login page on a near-black green background (#080b08): a 24px bold green heading, a muted description, two full-width outlined square buttons labelled Google and GitHub with a medium-green border, then an email input with the same medium-green border and a solid green submit button with black text."
4. _Admin list:_ "A compact admin dashboard, 896px wide, with a top text nav separated by a dark-green hairline. A table of posts with a square badge (solid green 'Published' / dark-green 'Draft'), small outlined square buttons for view and edit, plus a soft red-tinted delete button."

### Incremental Iteration

- Lock the black background, green hue and JetBrains Mono first, then adjust layout; question any new hue — this system is recognizable because it has "only one green".
- Keep radius at 0; to tell containers from actions, vary border lightness and glow, not corner radius.
- Shadows use the green glow only (`shadow-xs` level); if a screen looks showy, first remove the glow rather than deepening borders, and do not add black drop shadows (invisible on black).
- Do not reintroduce a light theme or appearance switching; all tokens follow the single dark theme.
- New pages reuse the `max-w-2xl px-6 py-12 gap-6` page skeleton.
