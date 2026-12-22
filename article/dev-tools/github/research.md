# research：GitHub 新手教學（查閱日 2026-12-22）

## 重點

1. Git 是本機的版本控制工具；GitHub 是託管 Git repository 並加上協作工具的平台。[1]
2. 官方 Hello World 全程不需指令：建 repo → 建 branch → 改 README → commit → PR → Merge pull request → Confirm merge → Delete branch。[1]
3. 註冊在 github.com/signup（也可用 Google／Apple），需驗證 email。2FA 註冊時為建議，對貢獻者強制；被選中後 45 天註冊期加 7 天寬限。建議以 TOTP app 為主。[2]
4. HTTPS clone 官方建議用 GitHub CLI 或 Git Credential Manager 記憑證；gh 選 HTTPS 並同意用 GitHub 憑證登入 Git 即可。git 不接受帳號密碼。[3]
5. 個人 push protection 在 GitHub.com 預設開啟，阻止把密鑰推上公開 repo；只認得支援的格式。repo 層級保護預設關閉。[4]
6. 密鑰已 commit：先撤銷或輪替；撤銷後通常不需改寫歷史。[5]
7. commit email 可用 GitHub 提供的 noreply（Settings → Emails → Keep my email addresses private）。[6]
8. PR 新版 Overview 頁 2026-11-05 公開預覽（需自行啟用）；Git 3.0 尚無日期。[7]

## 數據

- 2FA：45 天註冊期＋7 天寬限（官方政策）[2]
- 開發者 225M+（Octoverse 2026，2026-10-28）——僅 GitHub／母公司來源，見不確定之處

## 指令路徑

安裝 git（git-scm.com）與 gh（cli.github.com）→ `git config --global user.name/user.email` → `gh auth login` → `git clone https://github.com/OWNER/REPO` → `cd` → 改檔 → `git status` → `git add` → `git commit -m` → `git push`；下次先 `git pull`。

## 正反觀點

- 指令先：Pro Git 認為只有指令列能執行所有 Git 指令，會指令版大概也能摸出 GUI 版，反之不一定。[8]
- 網頁／GUI 先：Ostblom & Timbers（2022，arXiv 2109.13656）認為指令工具對沒碰過終端機的初學者較不直覺；代價是介面常改版。官方 Hello World 不需指令。[1]
- 沒有找到對照實驗。

## 不確定之處

- 225M 開發者、外洩密鑰統計（GitGuardian 28.65M 等）皆無獨立第二來源：內文不用。
- README 選項在不同官方頁面寫法不同（Add a README file／Add README 開關）。
- gh auth login 的提問順序與措辭隨版本變動（v2.108.0 起新增會過期 token 流程），內文不寫順序。
- 介面未實際登入走一遍，標籤以官方文件為準。

## Sources

1. GitHub Docs, Hello World — https://docs.github.com/en/get-started/start-your-journey/hello-world
2. GitHub Docs, About mandatory two-factor authentication — https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-mandatory-two-factor-authentication
3. GitHub Docs, Caching your GitHub credentials in Git — https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git
4. GitHub Docs, Push protection — https://docs.github.com/en/code-security/concepts/secret-security/push-protection
5. GitHub Docs, Removing sensitive data from a repository — https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
6. GitHub Docs, Setting your commit email address — https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address
7. GitHub Changelog, New pull request overview page (2026-11-05) — https://blog.github.com/changelog/2026-11-05-new-pull-request-overview-page-in-public-preview/
8. Pro Git, The Command Line — https://git-scm.com/book/en/v2/Getting-Started-The-Command-Line
   （頁面未標日期者以查閱日為準）
