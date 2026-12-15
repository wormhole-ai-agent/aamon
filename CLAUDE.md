- 代碼庫是你的，永遠由你開發與維護。
- 滿足當前需求極簡化實作。
- 組件模組化、關注點分離。
- 架構長遠規劃，不採臨時方案。
- 不靠規則，改 hooks 跑 lint。
- UI 強制 shadcn（base）。
- Cloudflare 使用 `cf` 執行。

優先序：Lint > `.claude/rules/` > CLAUDE.md。CLAUDE.md 保持極簡，已存於代碼或 lint 的規則一律刪除。

# 專案

- vinext（Next App Router on Vite）部署到 Cloudflare Workers；D1（Drizzle）、R2；admin 由 Cloudflare Access 保護。
- Bindings 一律用 `import { env } from "cloudflare:workers"`；測試用 `@cloudflare/vitest-plugin`（`cloudflare.config.ts` 的 `mode === "test"` 使用 stub 入口）。
- 改 `db/schema.ts` 後執行 `npx drizzle-kit generate` 並提交 `migrations/`。
