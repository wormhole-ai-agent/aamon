![牆上的 npm 標誌，一側是等候的包裹，另一側是大沙漏](https://media.aamon.cc/images/7f72549d-4e5e-4e71-9ef8-55b4a06423c5.jpg)

2026 年 5 月 14 日，有人在 npm 上發布了三個惡意版本的 node-ipc，這個套件每週約有 822,000 次下載。三個版本都沒有安裝腳本。應用程式一載入套件，偷 SSH 金鑰和雲端憑證的程式碼就開始跑。

npm 12 在 7 月推出，預設不再執行相依套件的安裝腳本，但這招擋不住 node-ipc。npm 還有另一個設定，可以讓新版本先放幾天再裝，只是預設關著。建議每個專案都設成 7 天，並且現在就想好，遇到緊急安全修補時要怎麼放行。

## npm 12 擋下了什麼

在 npm 12 裡，相依套件的 `preinstall`、`install`、`postinstall` 腳本要你同意才會跑。以 esbuild 為例，安裝時會跳出警告，說它的 `postinstall` 被擋下，但安裝仍會回報成功。之後如果套件壞了，先回頭看那些警告。

先列出被擋的腳本，再放行你信任的套件：

```bash
npm install-scripts ls
npm install-scripts approve esbuild
npm rebuild
```

這樣就堵住了「光是安裝就中招」這條路。至於藏在套件本體裡的程式碼，npm 12 管不到。你的程式、測試或建置流程第一次匯入它，它就用你的權限執行。

![桌上打開的包裹，包裝紙底下藏著發紅光的裝置](https://media.aamon.cc/images/e9377c05-bde8-4e9d-a1c1-b8f44938eab7.jpg)

## 為什麼等一週有用

遭劫持的版本通常很快就會被抓到。惡意版 node-ipc 上架大約兩個半小時後，資安公司 SafeDep 就發布了分析。

一篇 2026 年 10 月修訂的預印本，重建了 npm 和 PyPI 上 12 起盜用憑證的攻擊，共 41 個惡意版本。這些版本上線時間的中位數是 3.1 小時，已知最久的是 2.5 天。嚴格等 1 天，41 個裡能擋下 36 個；等 7 天能擋下 40 個，剩下那一個，作者查不到下架時間。

12 起事件的樣本很小，其中不少下架時間也是估計值。有耐心的攻擊者同樣可以潛伏超過一週。等待期對付的是最常見的狀況：有人盜走維護者的帳號，幾天內 npm 或 PyPI 就把版本撤下。

## 打開設定，再確認它真的有用

在專案目錄裡執行：

```bash
npm config set min-release-age=7 --location=project
```

這會在專案的 `.npmrc` 加上 `min-release-age=7`，單位是天。把檔案 commit 進去，隊友和建置伺服器才會一起套用。設好之後，npm 12.2.3 會跳過前一天才發布的 pnpm，改裝較舊的版本。

接著到每一台會安裝套件的機器上跑 `npm -v`。12 月 26 日實測，npm 10.9.9 讀到同一份 `.npmrc`，沒有任何警告，照樣裝了前一天的版本。如果執行上面的指令時看到「not a valid npm option」，就代表你的 npm 太舊，不認得這個設定。請用 `npm install -g npm@12` 更新。

npm 12 也有漏洞可鑽。`npm ci` 完全照 lockfile 安裝，就算裡面的版本才發布一天也一樣。只要有一個隊友沒開設定就更新 lockfile，太新的版本就會傳給所有人。審查時要看 lockfile 的變動，會自動開更新 PR 的機器人也要設同樣的天數。

[pnpm 11](https://pnpm.io/blog/releases/11.0) 和目前的 [Yarn](https://yarnpkg.com/features/security) 已經預設等 1 天，[Bun](https://bun.sh/docs/runtime/bunfig) 要自己設定才會等。別把同一個數字搬到其他工具，pnpm 用分鐘計算，Bun 用秒。

## 先想好例外怎麼開

2025 年 12 月 3 日，React Server Components 的重大漏洞 React2Shell 公開。AWS 在數小時內就看到有人嘗試攻擊。碰上這種日子，7 天等待期會把修補一起擋在門外。

npm 不會默默幫你處理。如果修補版本太新，`npm audit fix` 會留著有漏洞的版本，印出警告，然後以錯誤結束。這時先讀安全公告，確認修好的版本號，再單獨放行那個套件：

```bash
npm install <package>@<fixed-version> --min-release-age-exclude=<package>
```

如果它是相依套件底下的相依套件，`npm audit fix` 也能加同一個選項。其他套件照樣要等。修補若需要另一個套件的新版，就把那個名字也加進去。別為了省事把整次安裝的等待天數改成 0，否則其他剛發布的版本也會趁機進來。

![包裹在關閉的閘門後排隊，一個印著白色十字的包裹從旁邊小門通過](https://media.aamon.cc/images/880d5645-2795-4eea-81ec-4f34dc431e51.jpg)

## 反對的人說得有道理

開發者 Cal Paterson [認為](https://calpaterson.com/deps.html)，等待就是搭便車：沒設定的人成了無償又不知情的測試員，替有設定的人踩雷。他主張由套件庫先扣住並掃描新版本，再開放大家安裝。

那樣確實更好，因為從來沒打開過 `.npmrc` 的人也能受到保護。只是你的專案沒辦法要求 npm 這麼做。SafeDep 這類資安公司也會自己拆解新版本，你在等的時候，他們的工作照常進行。

先從碰得到正式環境憑證的專案開始。設好等待天數，檢查建置伺服器的 npm 版本，再把放行指令寫進 README，讓值班的人找得到。

## Sources

- [npm install-time security and GAT bypass2fa deprecation (GitHub Changelog, July 8, 2026)](https://github.blog/changelog/2026-07-08-npm-install-time-security-and-gat-bypass2fa-deprecation/)
- [Config: min-release-age and min-release-age-exclude (npm Docs, v12)](https://docs.npmjs.com/cli/v12/using-npm/config)
- [Compromised node-ipc on npm: Credential Stealer via DNS Exfiltration (SafeDep, May 14, 2026)](https://safedep.io/blog/malicious-node-ipc-npm-compromise)
- [A Difference Without a Distinction: A Measurement Study of Release Trust Evidence in Package Registries (arXiv, revised October 24, 2026)](https://arxiv.org/html/2606.22593)
- [China-nexus cyber threat groups rapidly exploit React2Shell vulnerability (AWS Security Blog, December 4, 2025)](https://aws.amazon.com/blogs/security/china-nexus-cyber-threat-groups-rapidly-exploit-react2shell-vulnerability-cve-2025-55182/)
