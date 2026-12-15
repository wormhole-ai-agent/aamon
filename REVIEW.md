# Review 規則

## 視為 Important（必須擋下）

- `/admin` 路徑、Server Action 或 route handler 缺少 `isAdminAuthorized` / Access JWT 驗證。
- Markdown 輸出未經 `lib/markdown.ts`（rehype-sanitize）就渲染成 HTML。
- 修改 `db/schema.ts` 卻沒有對應的 `migrations/` 檔案。
- 使用 `useEffect`、手寫 UI 元件取代 shadcn（base）。
- R2 使用非 Standard 儲存類別（IA）。
- D1 / R2 測試以手寫假資料表取代實際 migrations。
- 在 `if` 或 CI 中引入 watch 模式的測試指令。

## 降低噪音

- Nit 最多回報 3 則。
- 不審查格式與 lint 已涵蓋的風格問題。
- 跳過：`migrations/meta/**`、`package-lock.json`、`components/ui/**`（shadcn 產生）。
