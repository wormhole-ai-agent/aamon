---
name: research-post
description: 研究一個議題，寫成 en / zh / zh-TW 三語文章（含封面與配圖），存成 aamon 草稿供人工修改審核。
argument-hint: "<議題> -- <文章主題>"
disable-model-invocation: true
---

`$ARGUMENTS` 以第一個 `--` 切成「議題」與「文章主題」；缺主題就先問使用者。預設只存草稿，不發布；只有呼叫者明講「排程模式」時，改依 `references/autopilot.md` 自動選題並發布。

工作目錄 `article/<分類>/<主題 slug>/`（納入 git；分類由議題判斷，不確定就問使用者，例如 `article/cybersecurity/nmap/`）；已有的檔案視為完成的步驟，直接沿用。

## 流程

1. **研究**：依 `references/research.md` 產出 `research.md`。
2. **brief**：依 `references/brief.md` 產出 `brief.md`（會問使用者一次親身素材，可略過）。
3. **en 母稿**：用 `/article-writing`，輸入 `research.md`、`brief.md` 與文章主題，格式遵守 `references/x-article.md`，開頭與段落銜接依 `references/hooks.md` § 開頭與銜接，動筆就避開 `references/de-ai.md` § 寫作禁區，產出 `article.en.md`；完成後依 `references/review.md` 自檢並直接修改。
4. **en 去 slop**：用 `/stop-slop` 改 `article.en.md`（URL 與 Sources 不動）；五項評分低於 40/50 就再改一輪。
5. **en 潤稿**：用 `/humanizer` 潤 `article.en.md`（URL 與 Sources 不動；不新增稿中與來源沒有的事實）。
6. **配圖**：依 `references/images.md` 產 1 張封面（先定主題識別物，並通過看圖驗收）與 2–4 張內文圖，把 URL 寫進 `article.en.md`。
7. **zh-TW**：依 `references/de-ai.md` § 翻譯，把定稿的 en 稿意譯成繁體中文（圖片 URL 不動，alt 要翻）存 `article.zh-TW.md`；先用 `/humanizer-zh` 潤稿（維持繁體與台灣用語），再用 `/speak-human-tw`（情境為部落格、中力度；流程內不逐條確認，直接套用，事後摘要只在對話回報、不寫進檔案；不套用加第一人稱的建議）。
8. **zh**：依 `references/de-ai.md` § 翻譯，把 en 稿意譯成簡體中文存 `article.zh.md`，再用 `/humanizer-zh` 潤稿。
9. **終檢**：三語依 `references/de-ai.md` § 終檢各掃一遍並直接修改。
10. **存草稿**：組 `draft.json`

```json
{
  "sourceLocale": "en",
  "category": "<分類資料夾名>",
  "categoryNames": { "en": "", "zh": "", "zh-TW": "" },
  "translations": {
    "en": { "title": "", "excerpt": "", "content": "" },
    "zh": { "title": "", "excerpt": "", "content": "" },
    "zh-TW": { "title": "", "excerpt": "", "content": "" }
  }
}
```

`category` 是分類的 slug（通常同 `article/<分類>/` 資料夾名），`categoryNames` 是三語顯示名稱（各 ≤ 50 字）；分類不存在時 `scripts/aamon.sh` 會用它自動建立，已存在則不改動。回報時附上使用的分類 slug。title ≤ 200 字、excerpt ≤ 300 字，依 `references/hooks.md` § 標題與摘要寫，再做 § 兌現檢查；content 是不含 title 的 markdown。目錄內有 `post.id` 就執行 `scripts/aamon.sh update <id> draft.json` 覆蓋既有草稿（已發布的文章會被拒絕）；沒有就執行 `scripts/aamon.sh draft draft.json`，並把回傳的 `id` 存成 `post.id`。把回傳的 `editUrl` 接在站台網址後回報給使用者，並說明三個語言都在 tab 裡，請他審核後自行發布。

## 規則

- 三語必須事實一致；潤稿只改文字，不增刪事實、數字與連結。寫作與潤稿 skill（`/article-writing`、`/stop-slop`、`/humanizer` 等）的建議與本 skill 規則衝突時，以「保事實 > 本 skill 規則 > 寫作與潤稿 skill」為準；例如文章結尾依 `references/de-ai.md`，不加收尾總結與行動呼籲。
- 觀點一律全球性：研究子題、brief 與文章都不特別針對台灣，不設台灣專段；監管、市場與案例用全球主要市場，除非使用者明講要寫台灣。
- 誇飾限於標題與摘要的語氣與鉤子；其中的宣稱必須與內文、來源一致，不得編造。
- 只有 `brief.md` 標明來自使用者的親身素材可用第一人稱寫，其餘不編造個人經歷。
- 任何一步失敗就停下來回報，不要跳過或用替代品；已完成的檔案保留供續跑。
- 不輸出、不記錄 `AAMON_ACCESS_CLIENT_ID` / `AAMON_ACCESS_CLIENT_SECRET` 的值。
