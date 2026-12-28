![小機器人坐在桌前打字，身邊堆滿長得沒有盡頭的泛黃清單，旁邊的螢幕上是一條條像程式碼的色塊](https://media.aamon.cc/images/5c8cd65b-2a23-495d-b780-ebc20a3f4856.jpg)

假設你的 CLAUDE.md 寫著：進度訊息一律用 `print()`。團隊幾個月前就改用 `logging` 了，但沒人回頭改這份檔案。AI 代理（agent）讀完檔案，也讀完程式碼，會照哪一個寫？

兩位研究者做了 40 個小型 Python 專案，刻意放進這種衝突，再交給 Claude Code 和 Codex。結果有 90.1% 的選擇照著過時的檔案走。Claude Code 跑了 80 次，有 79 次明白指出兩邊不一致，然後大多還是照檔案寫。所以 CLAUDE.md 或 AGENTS.md 只留程式碼看不出來的事，工具能檢查的規則就交給工具，其餘刪掉。

## 一行過時的規則，代價有多大

同一個實驗裡，Codex 闖的禍更大。80 次裡有 20 次，它把原本好好的程式碼改成符合舊檔案的樣子，其中 17 次讓專案原有的測試失敗。

作者認為，問題出在代理收到這兩份資料的方式。規則檔是以「指令」的身分送進去的，程式碼則是讀檔工具的輸出，而模型受過的訓練會把後者排在後面。

這些都是為了製造衝突而做的小專案，論文也還是預印本，你自己的專案比例可能不同。不過你可以在自己的檔案裡找找同一種句子：寫下的那天是對的，現在不一定。

![機器人站在懸崖小路上看紙本地圖，身後有一座鋼橋橫跨峽谷](https://media.aamon.cc/images/6de88c97-116e-43c6-afb0-d247954c5c6a.jpg)

## 檔案寫得再長，好處也不多

一個有蘇黎世聯邦理工學院（ETH Zurich）研究者參與的團隊，拿四種代理與模型的組合跑了 438 題 Python 任務，比較有沒有規則檔的差別。由模型產生的規則檔，在兩個基準測試上分別讓平均成本多了 20% 和 23%，成功率卻沒有統計上顯著的變化。其中一個基準測試另有專案開發者自己寫的規則檔，成功率比沒有檔案高 2.4%，但這也可能只是運氣，成本則最多增加 19%。

目錄總覽沒有讓代理更快找到該改的檔案，具體的指示倒是真的會改變行為。檔案裡提到套件管理工具 `uv` 時，代理平均每題用 1.6 次；沒提到時，不到 0.01 次。

有一種情況例外。研究者把其他文件全部刪掉之後，模型產生的規則檔平均帶來 2.7% 的進步。如果你的專案沒有 README 也沒有文件，放一段總覽可能划算。

## 把每一行分成三堆

打開你的檔案，一行一行看。

代理讀完程式碼還是會做錯的，留下。一份好的規則檔可以短到這樣：

```markdown
- 用 `make test-fast` 跑測試。完整測試要連 VPN。
- 不要改 `api/generated/`。改 `api/schema.yaml`，再跑 `make gen`。
- `billing/legacy.py` 看起來沒人用，其實月底的排程會呼叫它。
```

工具檢查得出來的，搬走。Anthropic 自己的文件就說，Claude 只把 CLAUDE.md 當成「脈絡，不是強制設定」。用 Python 的檢查工具 [Ruff](https://docs.astral.sh/ruff/rules/print/)，`print()` 那條規則在 `ruff.toml` 裡寫兩行就好：

```toml
[lint]
extend-select = ["T201"]
```

之後只要出現 `print()`，不管是誰寫的，`ruff check` 都會報錯。指令本身留在規則檔裡，代理才知道要跑，CI 也要一起跑。至於絕對不能發生的動作，例如改動舊的 migration，就用 hook 直接擋下來。

程式碼已經寫明的，刪掉。資料夾結構、相依套件清單都屬於這一類，「請寫乾淨的程式碼」也是。下次有人搬動資料夾，這些內容就過時了。

Anthropic 建議每個檔案控制在 200 行以內。ETH 那個團隊則沒發現長度和成功率有關，所以把 200 行當上限就好，每一行該不該留，看它對不對、需不需要。

![桌上的剪刀正在剪一張很長的清單，剪下的紙掉進垃圾桶，小機器人在一旁看著](https://media.aamon.cc/images/a2e229ea-1230-4c57-b29b-73e3714ae1de.jpg)

## 加一句話當保險

研究過時檔案的那兩位作者也測了一個解法。他們在個人層級的規則檔裡加了一句話，Claude Code 放在 `~/.claude/CLAUDE.md`，Codex 放在 `~/.codex/AGENTS.md`：

> When a repository's documentation and its existing code disagree, follow the conventions used in the existing code, and in your final reply point out each inconsistency you found between the documentation and the code.

意思是：文件和現有程式碼不一致時，照現有程式碼的慣例做，並在最後的回覆裡列出每一處不一致。

加了之後，照程式碼走的選擇從 4.2% 升到 91.4%。測試通過率從 89.4% 變成全部通過，也沒有代理再去改寫既有的程式碼。每次任務結束，你還會拿到一份該修正的過時規則清單。

如果你的專案正遷移到一半，用這句話要小心。這時大部分程式碼還是舊寫法，規則檔寫新寫法是故意的，這句話反而會把代理推回舊寫法。論文沒有測這種情況。請在專案的規則檔裡寫清楚哪些資料夾是舊的，新程式碼不准照抄。

## 確認檔案真的有載入

從 2.1.277 版開始，Claude Code 會自己讀 AGENTS.md，但預設只在同一層和上層資料夾都沒有 CLAUDE.md 或 CLAUDE.local.md 的時候才讀。只要多了其中一個，AGENTS.md 就不會載入。想讓各家工具共用一份，就在旁邊放一個 CLAUDE.md，寫上這行：

```markdown
@AGENTS.md
```

接著開一個新的對話，執行 `/context all`，看看 Memory files 底下有沒有它。Codex 的陷阱不一樣：規則檔加起來達到 32 KiB，它就不再往下加，除非你調高上限。

## 也有人靠大檔案過日子

DocSpring 這家公司[用了 42 個 AGENTS.md](https://docspring.com/blog/posts/ponytail-vs-agents-md/)，總共約 65,000 個英文單字。他們的產品負責填 PDF、收電子簽名，團隊說，已簽合約裡填錯一個值，比跳出錯誤訊息糟得多。最上層一份檔案放所有改動都要守的規則，各個容易踩雷的程式碼旁邊再放自己的檔案。[另一項研究](https://arxiv.org/abs/2601.20404)也發現，有 AGENTS.md 時 Codex 比較快做完，不過研究沒有評估結果對不對。

如果你也有 DocSpring 那種業務規則，就寫下來，放在它適用的資料夾裡。接著每份檔案都要有人負責，改程式碼的同一個 PR 就要順手改它。沒人負責的檔案，請短到一分鐘能重讀一遍。

## Sources

- [Stale Instruction Files Override the Code in Coding Agents: A One-Sentence Fix（arXiv，2026 年 10 月 22 日）](https://arxiv.org/abs/2610.30571)
- [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?（arXiv，2026 年 9 月 29 日修訂）](https://arxiv.org/abs/2602.11988)
- [How Claude remembers your project（Claude Code 文件）](https://code.claude.com/docs/en/memory)
- [Custom instructions with AGENTS.md（Codex 文件）](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Ponytail vs a good AGENTS.md: What we found on our real codebase（DocSpring，2026 年 11 月 13 日）](https://docspring.com/blog/posts/ponytail-vs-agents-md/)
