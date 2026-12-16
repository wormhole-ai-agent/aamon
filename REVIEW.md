# Review 規則

## 視為 Important（必擋）

- `/admin` 路徑、Server Action 或 route handler 缺 `isAdminAuthorized` / Access JWT 驗證。
- Markdown 未經 rehype-sanitize（`lib/markdown.ts`、`lib/x-article.ts`）即輸出為 HTML。
- 改 `db/schema.ts` 無對應 `migrations/` 檔。
- 手寫 UI 元件取代 shadcn（base）。
- R2 用非 Standard 儲存類別（IA）。
- D1 / R2 測試以手寫假資料表取代實際 migrations。
- hooks 或 CI 引入 watch 模式測試指令。

## 降噪

- Nit 最多 3 則。
- 不審 lint 與格式已涵蓋的風格問題。
- 跳過：`migrations/meta/**`、`package-lock.json`、`components/ui/**`（shadcn 產生）。
