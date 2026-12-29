# Brief：git worktree 清理會刪掉被忽略的檔案

- **讀者**：工作三年左右的工程師，最近開始讓 coding agent 在多個 worktree 平行工作，會自己或叫 agent 清理舊的。
- **知識落差**：知道 worktree 是同一個 repo 的另一份工作目錄，也相信 Git 不會在沒加 `--force` 時刪掉工作內容；不知道被忽略的檔案不算在內。
- **主張**：Git 說 worktree 是 clean 不等於可以刪；刪之前要先列出被忽略的檔案，不能重建的就不該只放在 worktree 裡。
- **搜尋用詞**：en「git worktree remove」「claude code worktree」；zh-TW「git worktree remove」「git worktree claude code」；zh「git worktree remove」「claude code worktree」。
- **獨家素材**：排程模式，無親身素材，不用第一人稱。反直覺角度：未追蹤的檔案會讓 Git 停手，寫進 `.gitignore` 的反而直接刪掉。
