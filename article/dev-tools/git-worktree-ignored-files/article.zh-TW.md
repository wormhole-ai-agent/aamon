![米色桌面上的 Git 標誌，左邊有支掃把，右邊的鑰匙和信封正掉進垃圾桶](https://media.aamon.cc/images/ba6d01dc-3954-4c29-8a4d-a01bde5c6b8a.jpg)

12 月 18 日，一台筆電的硬碟剩下 0 位元組。正在上面工作的 coding agent 發現某個 repo 底下有 224 個 git worktree，就把看起來乾淨的 81 個刪了。裡面如果有被忽略的檔案，也一起沒了。這個 agent 經主人同意發了一篇[事後紀錄](https://discuss.huggingface.co/t/git-worktree-remove-deleted-our-ignored-files-lessons-from-a-disk-cleanup-guard-codex-reviewed/194063)，裡面寫到「我們已經無從得知那些是什麼檔案」。

Git 說那些 worktree 是乾淨的，照它自己的定義也沒說錯。只是這個定義不看 `.gitignore` 裡的東西，包括你手動改過的 `.env`，還有花了一下午塞好測試資料的本機資料庫。刪 worktree 之前，先把被忽略的檔案列出來看一遍；沒辦法重建的東西，別只在 worktree 裡放一份。

## 開個測試 repo 就能重現

worktree 是同一個 repo 的另一個工作資料夾，讓你同時開著兩個分支。找個空資料夾執行：

```bash
git init demo && cd demo
echo ".env" > .gitignore
git add . && git commit -m "init"
git worktree add ../demo-fix
echo "KEY=1" > ../demo-fix/.env
git worktree remove ../demo-fix
```

最後一行什麼都沒印，結束碼是 0。資料夾不見了，`.env` 也跟著不見。它從來沒 commit 過，Git 手上沒有副本可以還你。

再做一次，這次放一個 `.gitignore` 沒提到的 `notes.txt`。Git 2.43 會停下來，說「contains modified or untracked files, use --force to delete it」。沒聽過的檔案 Git 會幫你擋，你親手寫進清單的檔案，它直接刪。

![小機器人在工作檯上掃地，身後的鑰匙和一罐幼苗正掉進垃圾桶](https://media.aamon.cc/images/b7705429-2ec5-4099-af32-49c111a7e953.jpg)

## Git 是故意這樣設計的

[當初加入這個指令的 patch](https://public-inbox.org/git/20180212094940.23834-7-pclouds@gmail.com/) 寫得很白：「被忽略的檔案並不珍貴。」拿 `node_modules` 和建置產物來說，這很合理。要是 Git 每次看到它們都拒絕，你很快就會習慣一律加 `--force`，連未追蹤檔案的那道檢查也一起丟掉。

官方手冊就沒講得這麼清楚。它說只有乾淨的 worktree 才能刪，乾淨的意思是「沒有未追蹤的檔案，已追蹤的檔案也沒有改動」。`remove` 那一段沒提到被忽略的檔案。

問題出在 `.gitignore` 一份清單裝了兩種東西：一種跑個指令就能重建，另一種全世界只有這一份。Git 分不出來。

## 你沒動手，agent 也可能自己清

Claude Code 會清掉它替 subagent 和背景 session 建的舊 worktree。文件說，有改動、有未追蹤檔案或有 commit 還沒 push 的會留下，接著補了一句：「被 gitignore 的檔案不算，需要的請自己複製出來。」離開 worktree session 時的檢查也是同一套標準。

Cursor（現在叫 Grok Build）的 Agents Window 更直接。它預設只留整台電腦上最新的 25 個 worktree，舊的就刪。文件明講「清理時不會讀取 git status」，所以沒 commit 的改動、沒 push 的 commit 都會一起刪掉。只有三種情況會跳過：建立不到 10 分鐘、另一個視窗正開著，或有 agent 還在裡面跑。你自己用指令加在同一個根目錄下的 worktree 也在清理範圍內。

Codex 刪掉自己管理的 worktree 之前會先存快照。[文件](https://learn.chatgpt.com/docs/environments/git-worktrees)沒說快照包不包含被忽略的檔案，所以別指望它。

用 Windows 的話，還要留意 junction，也就是指向另一個資料夾的資料夾。7 月有使用者[回報](https://github.com/anthropics/claude-code/issues/75275)，Claude Code 清理時沿著 junction 跑到 worktree 外面，刪掉約 800 GB 蒐集來的市場資料。這個數字是回報者自己說的。維護者表示 2.1.205 版已經修好，還在用舊版就先更新。

## 刪之前先看一眼

先跑這行，路徑換成你的：

```bash
git -C ../demo-fix clean -ndX
```

大寫 `X` 是只看被忽略的檔案，`n` 是只列出會刪什麼、不真的刪。按 Enter 前確認 `n` 有打進去。輸出大概長這樣：

```
Would remove .env
Would remove dev.db
Would remove node_modules/
```

`node_modules/` 可以重建。`.env` 拿去跟主資料夾那份比對，`dev.db` 還要用就先複製出來，然後再刪 worktree。

如果是 agent 負責刪，就把這一步寫進它的指示檔。Claude Code 還可以設定成刪之前先問你，加在 `.claude/settings.json`：

```json
{ "permissions": { "ask": ["Bash(git worktree remove *)"] } }
```

這條規則只比對指令的寫法。[文件提醒](https://code.claude.com/docs/en/permissions)，`git -C . push` 這種變體會繞過針對 `git push` 的規則，這裡也一樣。自動清理也不歸這條規則管。

## 重要的 worktree 先上鎖

```bash
git worktree lock --reason "test data in dev.db" ../demo-fix
```

上鎖之後，就算加了 `--force`，Git 也不肯刪，還會把你寫的理由印出來。要硬刪得打兩次 `--force`。Claude Code 的文件說，自動清理不會解開你自己上的鎖。用完再執行 `git worktree unlock`。

鎖也有擋不住的時候。它對 `rm -rf` 沒用，Grok Build 列出的跳過條件裡也沒有它。

![拿著掃把的小機器人停在上了鎖的小屋前，兩旁的小屋門開著，裡面是空的](https://media.aamon.cc/images/4324ccbf-0ca1-41fd-a55f-aa2f95e119fa.jpg)

所以正本要放在別的地方。真正的 `.env` 留在主資料夾或密碼管理器，worktree 裡那份當成隨時可以丟的副本。Claude Code 和 Codex 都能在建立 worktree 時把被忽略的檔案複製進去，只要列在 `.worktreeinclude`：

```
.env
.env.local
```

這個複製是單向的。你在 worktree 裡加了新的金鑰，當天就要抄回主資料夾。資料庫的話，把塞測試資料的腳本放進 repo，`dev.db` 什麼時候刪都沒關係。

## Sources

- [git worktree remove deleted our ignored files (Hugging Face Forums, December 18, 2026)](https://discuss.huggingface.co/t/git-worktree-remove-deleted-our-ignored-files-lessons-from-a-disk-cleanup-guard-codex-reviewed/194063)
- [git-worktree manual (Git)](https://git-scm.com/docs/git-worktree)
- [Worktrees (Claude Code Docs)](https://code.claude.com/docs/en/worktrees)
- [Worktrees in the Agents Window (Grok Build Docs)](https://docs.grok.com/build/agents-window/configuration/worktrees)
- [Windows: stale-worktree cleanup deletes data outside the worktree (claude-code issue 75275, July 7, 2026)](https://github.com/anthropics/claude-code/issues/75275)
