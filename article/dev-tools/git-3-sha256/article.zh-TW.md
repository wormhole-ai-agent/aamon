![Git 標誌左邊是圓腳插頭，右邊是方孔插座](https://media.aamon.cc/images/f982a48c-b2eb-43bb-b2f9-cded8c329465.jpg)

把 Git 2.98 照 3.0 的預設值編譯出來，跑 `git init`，提交一個檔案，再推到一個普通的空 repo，畫面會出現這行：

```
fatal: the receiving end does not support this repository's hash algorithm
```

這行是說，對方不支援你這個 repo 的雜湊演算法。Git 3.0 建立新 repo 時會改用 SHA-256，不再用 SHA-1，而這兩種 repo 之間不能 push，也不能 fetch。GitHub 目前預設建的還是 SHA-1，[官方文件](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories)也寫明，建好之後就不能換。建議現在先把自己的預設固定在 SHA-1，等主機和工具都跟上，再逐個專案改選 SHA-256。

## 改了什麼，什麼時候改

Git 會拿內容算出雜湊值，當成每個 commit 和檔案的名字。SHA-1 的名字有 40 個字元，SHA-256 有 64 個。研究人員已經證明，可以做出兩個內容不同、SHA-1 卻相同的檔案，所以 Git 專案希望新 repo 換成更強的演算法。

[官方的重大變更清單](https://git-scm.com/docs/BreakingChanges)到現在還沒寫發布日期。[LWN 報導](https://lwn.net/Articles/1094575/)說，開發者已經談好以 2027 年 4 月為目標。清單也列了前提：函式庫、應用程式和代管主機都要準備好。

你現有的 repo 不會變。清單寫著目前「沒有計畫」淘汰 SHA-1，clone 時也會跟著遠端的格式走。會撞牆的情況，是先在自己電腦上開專案，再另外去建一個空的遠端 repo。

![送貨員抱著六角形包裹，站在一整面方格置物櫃前](https://media.aamon.cc/images/337c649b-ea37-4a1c-8b38-efb870d5b27f.jpg)

## 今天就能加的一行設定

```bash
git config --global init.defaultObjectFormat sha1
```

加了這行，同一個 3.0 預設版的 Git 就會建出 SHA-1 repo，也推得上去。要 clone 別人的 SHA-256 專案也沒問題，這項設定只管新建的 repo。

Git 從 2.47 版開始把這項設定寫進文件。Git 2.43 會直接忽略它，也不警告，不過那一版本來就只會建 SHA-1，沒有影響。現在先加好，等升級時自然生效。

某個專案想用 SHA-256，就單獨指定：

```bash
git init --object-format=sha256 myapp
```

想知道某個 repo 用哪一種，在裡面跑這行：

```bash
git rev-parse --show-object-format
```

## 選 SHA-256 之前，先查主機

- GitHub 在 2026 年 12 月 3 日開放 SHA-256 repo [公開預覽](https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/)，要在建立 repo 時就選好格式。
- GitLab 還把它列為[實驗功能](https://docs.gitlab.com/user/project/)，預設關閉，並註明還不能用在正式環境。
- Bitbucket Cloud 不支援，[功能請求](https://jira.atlassian.com/browse/BCLOUD-23729)還掛在那裡。

接著查 Git 周邊的工具。有位部落客在 12 月 25 日[測了一輪](https://thelazybyte.com/blog/git-tools-that-support-sha-256-repositories/)，`actions/checkout` 從 v6.0.3 開始能用，v5.1.0 會報錯停下。Eclipse 內建的 JGit 函式庫則完全讀不了 SHA-256 repo。自己寫的腳本也要搜一遍，看有沒有哪裡認定 commit ID 一定是 40 個字元。

![雙手拿著六角木樁，下面一排木塊有些孔對不上](https://media.aamon.cc/images/c427bbe2-b907-40ca-a584-504b8a5010c8.jpg)

## 已經建錯了怎麼辦

專案還沒分享出去的話，可以把歷史搬進新的 SHA-1 repo。在 `myapp` 的上一層資料夾執行：

```bash
git init --object-format=sha1 myapp-sha1
git -C myapp fast-export --all | git -C myapp-sha1 fast-import
git -C myapp-sha1 reset --hard
```

每個 commit 都會換新 ID，所以指向舊 commit 的連結會失效，簽章也留不住。遠端設定、stash，還有 `.env` 這類被忽略的檔案，都會留在 `myapp` 裡。確認新的那份沒問題之前，舊資料夾先別刪。

如果遠端還是空的，主機又能選格式，也可以把遠端刪掉，重新建成 SHA-256。

## 另一個新預設，會讓舊版 Git 打不開

Git 3.0 還會改變新 repo 存放分支名稱的方式，新格式叫 reftable。它不影響 push，會出問題的是同一台電腦上的舊版 Git，包括某些應用程式自帶的那一份。Git 2.43 遇到 reftable repo 會拒絕開啟：

```
fatal: unknown repository extension found:
	refstorage
```

電腦裡還有舊版 Git 的話，儲存格式也先維持舊的：

```bash
git config --global init.defaultRefStorageFormat files
```

## 要一直守著 SHA-1 嗎？

GitHub 和 GitButler 的共同創辦人 Scott Chacon [批評這個新預設](https://blog.gitbutler.com/git-3-sha-256)是一場全球惡夢，代價高得離譜，到頭來毫無價值，而且本來可以避免。他認為，你信任一份程式碼，是因為你知道自己從哪裡拉下來的，換更強的雜湊也改變不了這點。

Git 開發者 Patrick Steinhardt [在郵件列表上的回應](https://public-inbox.org/git/20261002081846.25144-1-scott@gitbutler.net/t/)最有說服力。他說，在宣布要改之前，整個生態系「完全不願意做任何事」。要是大家都固定在 SHA-1 就不管了，這句話又會應驗一次。

所以這行設定只是暫時的。找一個主機、CI 和編輯器都由你決定的小專案，先試用 SHA-256。等它跑得順，你的主要代管主機也拿掉「預覽」或「實驗」的標示，就把這行刪掉。

![一個人在試走還沒蓋好的木橋，其他人照走旁邊的舊石橋](https://media.aamon.cc/images/bfc8d864-eba1-4f74-9146-3a2298582611.jpg)

## Sources

- [Git 3.0 重大變更清單（Git）](https://git-scm.com/docs/BreakingChanges)
- [About repositories：SHA-256 repo 說明（GitHub Docs）](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories)
- [Git 2.56 與 3.0 展望（LWN，2026 年 9 月）](https://lwn.net/Articles/1094575/)
- [Git 3.0 預設 SHA-256 會是代價高昂的錯誤（Scott Chacon，2026 年 10 月）](https://blog.gitbutler.com/git-3-sha-256)
- [SHA-256 討論串（Git 郵件列表，2026 年 10 月）](https://public-inbox.org/git/20261002081846.25144-1-scott@gitbutler.net/t/)
