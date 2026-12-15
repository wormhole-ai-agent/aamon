# 📰 Aamon Blog

用 Markdown 寫文章、在 `/admin` 管理並一鍵分享的部落格，跑在 Cloudflare Workers 上。

## ✨ Features

| 功能          | 說明                                               |
| ------------- | -------------------------------------------------- |
| Markdown 文章 | 後台 textarea 撰寫並即時預覽，輸出經消毒           |
| Admin 後台    | `/admin` 管理草稿與發佈，由 Cloudflare Access 保護 |
| 圖片上傳      | 圖片存 R2，Markdown 內直接插入連結                 |
| 分享          | 文章頁可複製連結，或分享到 X、Facebook、LINE       |

## 🚀 Quick start

```sh
npm install
npx cf d1 migrations apply <D1 id> --local
npm run dev
```

D1 id 寫在 `cloudflare.config.ts`。本機開發略過 Access 驗證。

## 📁 Structure

```text
aamon/
├── .agents/
├── .claude/               # hooks、rules
├── .github/               # CI
├── app/
├── components/
├── db/                    # D1 schema
├── lib/
├── migrations/
├── test/
├── CLAUDE.md
├── REVIEW.md
├── cloudflare.config.ts
├── components.json
├── drizzle.config.ts
├── middleware.ts
├── next.config.ts
├── oxlint.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

## 📜 Scripts

| Script              | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | 本機開發                         |
| `npm run build`     | 建置 Worker 輸出                 |
| `npm run start`     | 預覽建置結果                     |
| `npm run lint`      | 跑 oxlint                        |
| `npm run format`    | 檢查 prettier 格式               |
| `npm run typecheck` | 產生 cf 型別並跑 `tsc --noEmit`  |
| `npm run test`      | 跑 vitest（不進 watch）          |
| `npm run deploy`    | 部署 Worker（CI 於 main 自動跑） |

## 📏 Rules

| Name    | Purpose                                |
| ------- | -------------------------------------- |
| `ui.md` | UI 一律用 shadcn（base），禁止手寫元件 |
| `db.md` | 改 schema 後產生並提交 migration       |

## 🧩 Skills

| Name                            | Purpose                                 |
| ------------------------------- | --------------------------------------- |
| `shadcn`                        | 新增、搜尋、除錯與組合 shadcn 元件      |
| `vercel-react-best-practices`   | React / Next.js 效能最佳實務            |
| `vercel-react-view-transitions` | 用 React View Transition API 做頁面動畫 |

## 🪝 Hooks

| Script                       | Event       | Purpose                             |
| ---------------------------- | ----------- | ----------------------------------- |
| `.claude/hooks/post-edit.sh` | PostToolUse | 對變更檔跑 oxlint 與 vitest related |
| `.claude/hooks/stop.sh`      | Stop        | 結束前跑型別檢查與受影響測試        |
