# AGENTS.md / CLAUDE.md 規則檔：研究彙整

研究日期：2026-12-28。標「實測」者為當日在乾淨目錄執行。

## 重點

1. 規則檔與現有程式碼衝突時，代理多半照過時的檔案做：720 個選擇中 649 個（90.1%）。Claude Code 在 80 次執行中有 79 次指出衝突。[1]
2. 在使用者層級的規則檔加一句「以現有程式碼為準」，照程式碼走的比例從 4.2% 升到 91.4%，測試通過率從 89.4% 升到 100%。[1]
3. 有沒有規則檔，對任務成功率沒有統計上顯著的影響；自動產生的檔案讓成本平均增加 20% 與 23%（兩個基準）。[2]
4. 規則檔裡的具體指示會被照做：寫到 `uv` 時平均每題用 1.6 次，沒寫則低於 0.01 次；目錄總覽沒有讓代理更快找到相關檔案。[2]
5. Claude Code 文件：CLAUDE.md 是脈絡，不是強制設定；建議每檔 200 行以內；不能有例外的規則改用 hook。[3][4]
6. Claude Code v2.1.277 起，在沒有 CLAUDE.md / CLAUDE.local.md 時會直接讀 AGENTS.md；加了 CLAUDE.md 就不讀，除非匯入 `@AGENTS.md`。[3]
7. Codex 合併的規則檔總量預設上限 32 KiB（`project_doc_max_bytes`）。[5]

## 數據

- [1]：40 個自建 Python 小專案、320 次執行；Claude Code 2.1.302 + Sonnet 5.5，Codex CLI 0.163.0 + GPT-6 Sol。Codex 在沒加那句話的 80 次中有 20 次改寫既有程式碼，其中 17 次原測試失敗。
- [2] v3：SWE-bench Lite 300 題、CTXbench 138 題（12 個 repo），全為 Python。自動產生的檔案成功率平均 -0.5%、-2%（p=0.87、0.37）；開發者寫的 +2.4%（p=0.21），成本最多 +19%。刪光其他文件後，自動產生的檔案平均 +2.7%（未含 Claude Code）。
- 實測：Ruff 0.17.8 設 `extend-select = ["T201"]`，遇到 `print()` 會報錯並以 1 結束。

## 正反觀點

- 精簡派：檔案沒有提高成功率，卻增加成本 [2]；寫兩份事實遲早不同步 [1]。
- 詳細派：DocSpring 用 42 個 AGENTS.md、約 65,000 字 [6]；另一研究顯示 Codex 有檔案時執行時間中位數少 28.64%，但沒評估正確性 [7]。

## 不確定之處

- [1][2][7] 都是預印本；[1] 是刻意製造衝突的小專案。
- [2] 的 v1 數字（開發者檔 +4%、自動產生 -3%）已被 v3 取代，不引用。
- [2] 沒發現檔案長度與成功率相關，所以「長檔降低遵守度」只當作 Anthropic 的說法。
- [2] 與 [7] 的效率方向不同，量的東西與設定也不同，沒有直接重現。
- 「遷移到一半時那句話會幫倒忙」是推論，沒有實驗。

## Sources

1. Stale Instruction Files Override the Code in Coding Agents, 2026-10-22. https://arxiv.org/abs/2610.30571
2. Evaluating AGENTS.md（v3）, 2026-09-29. https://arxiv.org/abs/2602.11988
3. Claude Code Docs, memory. https://code.claude.com/docs/en/memory
4. Claude Code Docs, best practices. https://code.claude.com/docs/en/best-practices
5. Codex Docs, AGENTS.md. https://learn.chatgpt.com/docs/agent-configuration/agents-md
6. DocSpring, 2026-11-13. https://docspring.com/blog/posts/ponytail-vs-agents-md/
7. On the Impact of AGENTS.md Files（v2）, 2026-03-30. https://arxiv.org/abs/2601.20404
