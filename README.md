# Aamon Blog

vinext + Cloudflare Workers + D1 + R2 的部落格，Markdown 文章、`/admin` 管理後台（Cloudflare Access）。

## 指令

- `npm run dev` 本機開發（admin 驗證在 dev 略過）
- `npm run lint` / `npm run format` / `npm run typecheck` / `npm test` / `npm run build`
- `npx drizzle-kit generate` 產生 migration；`npx cf d1 migrations apply 803b17cc-80f6-412e-a54f-fe9cbf14dbc3 --local|--remote`
- `npm run deploy` 部署（CI 於 main 自動執行）
