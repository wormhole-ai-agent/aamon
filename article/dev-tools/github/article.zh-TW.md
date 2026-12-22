![兩側有 git 分支線的 GitHub 標誌](https://media.aamon.cc/images/3d8f4ac7-e719-4987-9658-22167a38309a.jpg)

不用安裝任何軟體，你就能在 GitHub 上建立專案，並合併自己的第一次修改。GitHub 官方的 [Hello World 練習](https://docs.github.com/en/get-started/start-your-journey/hello-world)寫得很清楚：你不需要會寫程式，也不需要會用指令列。

所以先從瀏覽器開始，終端機留到第二天。在網頁上完整走過一輪之後，那些指令只是在你自己的電腦上，把熟悉的步驟再做一次。

## Git 和 GitHub 是兩回事

Git 是一套記錄檔案修改歷史的程式。GitHub 是一個網站，把 Git 專案存到雲端，讓大家可以一起處理。

有四個詞會一直出現。儲存庫（repository，簡稱 repo）是連同歷史紀錄的專案資料夾。提交（commit）是存下一次修改，外加一小段說明。分支（branch）是另一條獨立的工作線，在上面怎麼改都不影響主線。拉取請求（pull request，簡稱 PR）則是提出「把這條分支的修改併進另一條」。

![帶有層層歷史紀錄的方塊，連到雲端裡的資料夾](https://media.aamon.cc/images/83a5a4e3-3e4c-44d1-ac41-0d3bd7fd83fe.jpg)

## 註冊帳號

打開 [github.com/signup](https://github.com/signup)，照畫面指示填寫，也可以直接用 Google 或 Apple 帳號。過程中要驗證 email。

接著到 Settings 裡的 Password and authentication，開啟雙重驗證（2FA）。官方建議用驗證器 App。記得下載復原碼，收在安全的地方。貢獻程式碼的帳號一定要開 2FA，帳號被列入強制名單後有 [45 天的設定期，外加 7 天寬限](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-mandatory-two-factor-authentication)。

## 建立第一個儲存庫

1. 點右上角的加號圖示，再點 New repository。
2. 名稱填 `hello-world`。
3. 選 Public 或 Private。公開的 repo 網路上任何人都看得到；私人的只有你和你授權的人看得到。
4. 打開 README 選項（畫面上寫 Add a README file 或 Add README）。
5. 按 Create repository。

README 的內容會顯示在專案首頁。

## 開分支修改，再合併

先建立分支：

1. 在 Code 分頁，打開寫著 `main` 的下拉選單。
2. 輸入 `readme-edits`。
3. 點「Create branch: readme-edits from main」。

接著在這條分支上改檔案：

1. 點 `README.md`，再點鉛筆圖示。
2. 寫一句自我介紹。
3. 按 Commit changes，寫下你改了什麼，再按一次 Commit changes 確認。

然後開拉取請求：

1. 切到 Pull requests 分頁，按 New pull request。
2. 選 `readme-edits` 和 `main` 做比較。
3. 看一下上色的行：綠色是新增的，紅色是即將刪掉的。
4. 按 Create pull request，填標題，再按一次 Create pull request。

在同一頁底部按 Merge pull request，再按 Confirm merge。最後按 Delete branch。你寫的那句話現在已經在 `main` 上了。

GitHub 正在測試新版的 PR 頁面，把合併區塊移到了最上方。如果你的畫面長這樣，按鈕就在上面。

![支線從主線分出去，在打勾處併回主線](https://media.aamon.cc/images/af0c7979-87b4-4188-9d92-cdcd09a80537.jpg)

## 換到自己的電腦上做

安裝 [Git](https://git-scm.com/downloads) 和 [GitHub CLI](https://cli.github.com/)，兩個網站都有 Windows、macOS、Linux 的安裝方式。裝好後開一個新的終端機視窗：Windows 用 PowerShell，macOS 和 Linux 用 Terminal。

先告訴 Git 你是誰，換成你自己的名字和 email。

```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

每次 commit 都會帶著這個 email。不想公開的話，到 GitHub 的 email 設定打開「Keep my email addresses private」，改用那裡顯示的 `noreply` 位址。

登入：

```
gh auth login
```

它提問時，選 GitHub.com、HTTPS 和 Login with a web browser。如果它問要不要幫你設定 Git 憑證，選是。用 Git 操作時，GitHub 不接受帳號密碼，登入憑證會由 [GitHub CLI 幫你保管](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git)。

把專案複製到電腦。先把 `YOUR-USERNAME` 換成你的帳號。

```
git clone https://github.com/YOUR-USERNAME/hello-world
cd hello-world
```

用任何文字編輯器打開 `README.md`，加一行字後存檔，再執行：

```
git status
git add README.md
git commit -m "Add a line from my computer"
git push
```

`git status` 列出改了哪些東西，`git add` 挑選要放進下一次 commit 的內容，`git commit` 存在你的電腦，`git push` 才會送上 GitHub。重新整理 repo 頁面就看得到了。這次你是直接提交到 `main`，自己的練習 repo 這樣做沒問題。

之後如果又在瀏覽器上改過東西，回到電腦動檔案前先執行 `git pull`。

![筆電上的終端機畫面，箭頭經過鎖頭指向雲端](https://media.aamon.cc/images/e2811e2d-1a37-47bf-bb6e-3dfee3ef774f.jpg)

## 別把機密放進去

密碼、API 金鑰、token 一律不要 commit。執行 `git add .` 之前先看過 `git status`，因為它會把資料夾裡所有改過的檔案都加進去。

GitHub 的[使用者推送保護（push protection for users）](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)預設開啟，會擋下支援類型的機密，不讓它進到公開 repo。它認不出所有東西，不能只靠它。

機密真的被 commit 了，[第一步是撤銷或更換](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)。只在新的 commit 裡把那行刪掉，舊值還留在歷史紀錄。舊金鑰一旦失效，通常就不必改寫歷史紀錄。

## Sources

- [GitHub Docs: Hello World](https://docs.github.com/en/get-started/start-your-journey/hello-world)
- [GitHub Docs: About mandatory two-factor authentication](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-mandatory-two-factor-authentication)
- [GitHub Docs: Caching your GitHub credentials in Git](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git)
- [GitHub Docs: Push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)
- [GitHub Docs: Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
