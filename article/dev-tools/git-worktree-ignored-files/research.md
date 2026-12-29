# git worktree remove 與被忽略的檔案：研究彙整

研究日期：2026-12-30。標「實測」者為當日在 Linux、git 2.43.0 的拋棄式目錄執行。

## 重點

1. `git worktree remove` 不加 `--force` 也會刪掉被忽略的檔案，不印訊息、結束碼 0。[1] 實測相同。
2. 官方文件把 clean 定義為「沒有未追蹤檔案，也沒有改動已追蹤檔案」，`remove` 段落沒提到被忽略的檔案。[2]
3. 這是刻意的設計：原始 patch 寫明「Ignored files are not precious」。[6]
4. Claude Code 文件明說，離開 session 與定期清理時，被忽略的檔案不算工作內容。[3]
5. Cursor（現名 Grok Build）的 Agents Window 預設保留最新 25 個 worktree，清理時不看 git status。[4]
6. `git worktree lock` 會擋下 `remove` 與單一 `--force`；Claude Code 的定期清理不會解開使用者自己上的鎖。[2][3]

## 數據

- 2026-12-18：一個 agent 在 224 個 worktree 中移除 81 個，只用 `git status --porcelain` 判斷；事後無法得知刪掉哪些被忽略的檔案。[1]
- 2026-07-07 回報：Claude Code 2.1.123 在 Windows 清理時沿 NTFS junction 刪到 worktree 外，回報者稱約 800 GB；維護者稱 2.1.205 已修正。[5]
- 實測：未追蹤檔案會讓 `remove` 拒絕（結束碼 128）；只有 `.env`、`dev.db` 時成功刪除（結束碼 0）。
- 實測：上鎖後 `remove` 與 `remove --force` 都拒絕，`remove -f -f` 會刪除；`rm -rf` 不受鎖影響。
- 實測（Linux）：被忽略的 symlink 只刪連結，目標保留。
- 實測：`git clean -ndX` 會列出被忽略的檔案，不刪除。

## 正反觀點

- 設計合理：被忽略的多半是 `node_modules` 與建置產物，若都要 `--force`，使用者會養成一律加 `--force` 的習慣（推論）。
- 是陷阱：`.env` 與本機資料庫同樣被忽略，卻無法重建，Git 也沒有副本。

## 不確定之處

- 81 個 worktree 的損失內容不明，貼文由 Claude 撰寫、經所有者同意發布，屬單一來源自述。
- 800 GB 為回報者自述，未經獨立查證。
- 沒找到真實遺失 `.env` 或本機資料庫的確認案例，只有重現與風險描述，文章不宣稱有。
- Codex 刪除前會存快照，文件沒說是否包含被忽略的檔案。[7]
- 沒有 worktree 使用率的可靠數據。

## Sources

1. Hugging Face Forums, 2026-12-18. https://discuss.huggingface.co/t/git-worktree-remove-deleted-our-ignored-files-lessons-from-a-disk-cleanup-guard-codex-reviewed/194063
2. git-worktree 文件. https://git-scm.com/docs/git-worktree
3. Claude Code Docs, worktrees. https://code.claude.com/docs/en/worktrees
4. Grok Build Docs, worktrees. https://docs.grok.com/build/agents-window/configuration/worktrees
5. claude-code issue 75275, 2026-07-07. https://github.com/anthropics/claude-code/issues/75275
6. Git mailing list patch, 2018-02-12. https://public-inbox.org/git/20180212094940.23834-7-pclouds@gmail.com/
7. Codex Docs, worktrees. https://learn.chatgpt.com/docs/environments/git-worktrees
8. Claude Code Docs, permissions. https://code.claude.com/docs/en/permissions
9. git-clean 文件. https://git-scm.com/docs/git-clean
