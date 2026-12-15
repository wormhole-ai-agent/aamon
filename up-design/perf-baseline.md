# Performance baseline

Updated: 2026-12-15 11:47
Source report: reports/2026-12-15-1140.md

## Measurement method

rAF loop（每幀 delta 存於 `window`，dropped = delta > 25ms），無 CPU throttle，dev server（vite dev），viewport 1440×900，互動：首頁點擊文章連結（`nav-forward` view transition + 標題 text-morph），3 次取中位數。Layout shift 以 `PerformanceObserver('layout-shift', buffered)` 讀取載入後分數（無 throttle，下限值）。

## Metrics

| Page / component                     | Metric                                                  | Value               | Notes                                        |
| ------------------------------------ | ------------------------------------------------------- | ------------------- | -------------------------------------------- |
| `/` → `/posts/[slug]` 轉場           | Dropped frames during animation                         | 1                   | measured，3 次中位數（1/1/1）                |
| `/` → `/posts/[slug]` 轉場           | Longest frame (ms)                                      | 33                  | measured（67/33/33）                         |
| `app/globals.css` view transition    | Animations triggering layout                            | 0                   | from code                                    |
| `app/globals.css` view transition    | Animated properties other than transform / opacity      | 0                   | from code（`translate` + `opacity`）         |
| `/`、`/posts/[slug]`、`/admin`、編輯 | Layout shift score on load (unthrottled lower bound)    | 0                   | measured，375 / 1440                         |
| `/posts/[slug]`                      | Requests (count)                                        | 186                 | dev build（Vite 未打包模組），不可與 prod 比 |
| 全站                                 | Font files / font families                              | 2 / 2               | Geist Mono 改為不 preload，僅文章頁用到      |
| 全站                                 | Oversized images (natural > 2.2× shown)                 | 0                   | 無圖片                                       |
| 全站                                 | Images without width/height or aspect-ratio             | 0                   | 無圖片                                       |
| 全站                                 | Upscaled images (shown × DPR > 1.33× natural)           | 0                   | 無圖片                                       |
| 全站                                 | Largest image KiB / font KiB (production build only)    | 未驗證（dev build） |                                              |
| 全站                                 | Transfer KiB: JS / CSS / images (production build only) | 未驗證（dev build） |                                              |
