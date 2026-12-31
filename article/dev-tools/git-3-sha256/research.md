# Git 3.0 預設改用 SHA-256：研究彙整

研究日期：2026-12-31。標「實測」者為當日在 Linux 拋棄式目錄執行，使用官方 Git 2.98.0 原始碼、以 `WITH_BREAKING_CHANGES` 編譯（即 3.0 的預設值），對照 Git 2.43.0。

## 重點

1. Git 3.0 會把新 repo 的預設雜湊從 SHA-1 改成 SHA-256，前提是生態系準備好；文件寫明沒有淘汰 SHA-1 的計畫。[1]
2. 兩種格式之間不能 push 或 fetch，GitHub 上建好後也不能更換。[3]
3. GitHub 於 2026-12-03 開放 SHA-256 repo 公開預覽，預設仍是 SHA-1。[3][6]
4. GitLab 仍列為實驗功能，預設關閉，註明不可用於正式環境；Bitbucket Cloud 不支援。[7][8]
5. 新 repo 的 ref 儲存格式同時改為 reftable。[1]
6. `init.defaultObjectFormat` 可覆寫預設，`--object-format` 與 `GIT_DEFAULT_HASH` 優先於它；clone 一律跟隨遠端。[9]

## 數據

- 時程：LWN 與 GitLab 轉述 2026 年 9 月貢獻者會議，2.99 與 3.0 同時於 2027 年春季（LWN 寫 4 月）推出。[2][10] 官方文件仍寫沒有預定日期。[1]
- 物件 ID：SHA-1 為 40 個十六進位字元，SHA-256 為 64 個。[3]
- GitHub 要求 Git 2.30 以上；clone 空的 SHA-256 repo 要 2.41 以上。[3]
- 實測：3.0 預設下 `git init` 得到 sha256 與 reftable；推到 SHA-1 遠端失敗，訊息為 "the receiving end does not support this repository's hash algorithm"，結束碼 128。
- 實測：設定 `init.defaultObjectFormat sha1` 後，新 repo 為 sha1，推送成功；`--object-format=sha256` 仍可個別覆寫；clone SHA-256 repo 不受設定影響。
- 實測：clone 空的 SHA-1 遠端，得到 sha1。
- 實測：`git fast-export --all | git fast-import` 可把歷史搬到 SHA-1 repo，ID 全部改變。
- 實測：Git 2.43.0 打不開 reftable repo（"unknown repository extension found: refstorage"）；加設 `init.defaultRefStorageFormat files` 後可開啟。
- `init.defaultObjectFormat` 自 2.47 起有文件；2.43 會忽略它，但其預設本來就是 SHA-1（實測）。

## 正反觀點

- 反對：Scott Chacon 於 2026 年 10 月稱此舉是 "an incomprehensibly expensive and ultimately valueless and avoidable global nightmare"，主張信任來自拉取的來源，不是雜湊。[4]
- 支持：Patrick Steinhardt 表示生態系在宣布前 "entirely unwilling to do anything"，現在撤回只會讓大家再停下來。[5] SHA-1 已有實際碰撞攻擊。[1]

## 不確定之處

- 3.0 的日期是會議計畫，不是官方公告。
- 沒有 SHA-256 repo 採用數量的可靠數據。
- 工具支援清單多來自單一部落格的測試（thelazybyte，2026-12-25）；內文引用時標明出處。[11]
- NIST 2030 年期限是否涵蓋 Git 物件 ID 有爭議，文章不寫。
- 未在 GitHub 實際推送測試，引用官方文件。

## 鉤子素材

- 新 repo 第一次 push 就失敗，錯誤訊息沒提怎麼修（實測、[3]）
- 格式建好後不能更換 [3]
- GitButler 創辦人稱之為全球夢魘 [4]
- 維護者說不強迫就沒人動 [5]

## Sources

1. Git BreakingChanges. https://git-scm.com/docs/BreakingChanges
2. LWN, 2026-09-18（後有更新）. https://lwn.net/Articles/1094575/
3. GitHub Docs, About repositories. https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories
4. Scott Chacon, GitButler, 2026-10. https://blog.gitbutler.com/git-3-sha-256
5. Git mailing list, 2026-10. https://public-inbox.org/git/20261002081846.25144-1-scott@gitbutler.net/t/
6. GitHub Changelog, 2026-12-03. https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/
7. GitLab Docs. https://docs.gitlab.com/user/project/
8. BCLOUD-23729. https://jira.atlassian.com/browse/BCLOUD-23729
9. git-config / git 文件. https://git-scm.com/docs/git-config
10. GitLab, What's new in Git 2.56, 2026-09-28. https://about.gitlab.com/blog/whats-new-in-git-2-56-0/
11. The Lazy Byte, 2026-12-25. https://thelazybyte.com/blog/git-tools-that-support-sha-256-repositories/
