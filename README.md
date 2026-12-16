# 📰 Aamon Blog

用 Markdown 寫文章、在 `/admin` 管理並一鍵分享的多語部落格，跑在 Cloudflare Workers 上。

## ✨ 功能

| 功能          | 說明                                                     |
| ------------- | -------------------------------------------------------- |
| Markdown 文章 | 後台 textarea 撰寫並即時預覽，輸出經消毒                 |
| 多語介面      | 繁中、簡中、英文，網址帶語言前綴，預設跟隨瀏覽器並可切換 |
| 文章多語版本  | 每篇文章可有多個語言版本，缺翻譯時顯示原文並提示         |
| AI 翻譯草稿   | 後台一鍵以 Workers AI 產生其他語言草稿，校對後再儲存     |
| 深淺色主題    | 淺色、深色或跟隨系統，切換不閃爍                         |
| Admin 後台    | `/admin` 管理草稿與發佈，由 Cloudflare Access 保護       |
| 圖片上傳      | 圖片存 R2，Markdown 內直接插入連結                       |
| 分享          | 文章頁可複製連結，或分享到 X、Facebook、LINE             |

## 🚀 快速開始

```sh
npm install
npx cf d1 migrations apply <D1 id> --local
npm run dev
```

D1 id 寫在 `cloudflare.config.ts`。本機開發略過 Access 驗證；AI 翻譯草稿會連線遠端 Workers AI，需先登入 Cloudflare 帳號。

## 📁 結構

```text
aamon/
├── .agents/               # skills 來源
├── .claude/               # hooks、rules、skills
├── .github/               # CI
├── app/
├── article/               # 文章草稿
├── components/
├── db/                    # D1 schema
├── lib/
├── lint/                  # 自訂 oxlint 規則
├── migrations/
├── test/
├── up-design/             # 設計稽核紀錄
├── .gitignore
├── .prettierignore
├── .prettierrc
├── CLAUDE.md
├── DESIGN.md
├── README.md
├── REVIEW.md
├── cloudflare.config.ts
├── components.json
├── drizzle.config.ts
├── next.config.ts
├── oxlint.config.ts
├── package.json
├── postcss.config.mjs
├── proxy.ts
├── skills-lock.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

## 📜 指令

| 指令                | 用途                             |
| ------------------- | -------------------------------- |
| `npm run dev`       | 本機開發                         |
| `npm run build`     | 建置 Worker 輸出                 |
| `npm run start`     | 預覽建置結果                     |
| `npm run lint`      | 產生 cf 型別並跑 oxlint          |
| `npm run format`    | 檢查 prettier 格式               |
| `npm run typecheck` | 產生 cf 型別並跑 `tsc --noEmit`  |
| `npm run test`      | 跑 vitest（不進 watch）          |
| `npm run deploy`    | 部署 Worker（CI 於 main 自動跑） |

## 📏 規則

| 名稱    | 用途                             |
| ------- | -------------------------------- |
| `db.md` | 改 schema 後產生並提交 migration |

## 🧩 Skills

| 名稱                            | 用途                                    |
| ------------------------------- | --------------------------------------- |
| `article-writing`               | 以指定語氣撰寫長文、教學與電子報        |
| `humanizer`                     | 去除英文稿的 AI 腔，保留原意            |
| `humanizer-zh`                  | 去除中文稿的空話與模板化表達            |
| `research-post`                 | 研究議題並產出三語文章草稿              |
| `speak-human-tw`                | 繁體中文去 AI 味改寫與用語校正          |
| `stop-slop`                     | 移除文字中可預測的 AI 寫作痕跡          |
| `shadcn`                        | 新增、搜尋、除錯與組合 shadcn 元件      |
| `vercel-react-best-practices`   | React / Next.js 效能最佳實務            |
| `vercel-react-view-transitions` | 用 React View Transition API 做頁面動畫 |

## 🪝 Hooks

| 腳本                         | 事件        | 用途                                |
| ---------------------------- | ----------- | ----------------------------------- |
| `.claude/hooks/post-edit.sh` | PostToolUse | 對變更檔跑 oxlint 與 vitest related |
| `.claude/hooks/stop.sh`      | Stop        | 結束前跑型別檢查與受影響測試        |

## 🔌 Plugins

| 名稱         | 用途                                                         |
| ------------ | ------------------------------------------------------------ |
| `cloudflare` | Cloudflare 平台指引 skills 與 Cloudflare MCP，用於建置與部署 |
