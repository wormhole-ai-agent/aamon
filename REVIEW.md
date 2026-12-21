# Review 規則

## 視為 Important（必擋）

- `/admin` 路徑、Server Action 或 route handler 缺 `isAdminAuthorized` / Access JWT 驗證。
- Markdown 未經 rehype-sanitize（`lib/markdown.ts`、`lib/x-article.ts`）即輸出為 HTML。
- admin API 寫入路徑放寬 Origin 或 content-type 檢查。
- Markdown 圖片放寬為非自家 R2 來源，或改回原生 `<img>`。
- `safeRedirect` 放寬為可接受控制字元、反斜線或非站內路徑。
- 允許已發佈文章修改 slug。
- 手寫 UI 元件取代 shadcn（base）。
- R2 用非 Standard 儲存類別（IA）。
- D1 / R2 測試以手寫假資料表取代實際 migrations。
- hooks 或 CI 引入 watch 模式測試指令。

## 降噪

- Nit 最多 3 則。
- 不審 lint 與格式已涵蓋的風格問題。
- 跳過：`migrations/meta/**`、`package-lock.json`、`components/ui/**`（shadcn 產生）。
