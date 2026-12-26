# npm 12 擋下安裝腳本之後：研究彙整

研究日期：2026-12-26。標「實測」者為當日在乾淨目錄執行。

## 重點

1. npm 12 於 2026-07-08 成為 `latest`，相依套件的 `preinstall`、`install`、`postinstall` 預設不執行。[1]
2. `min-release-age` 預設 `null`，單位是天；npm 12 沒有預設冷卻期。[2]（實測 12.2.3 相同）
3. node-ipc 三個惡意版本（2026-05-14）沒有安裝腳本，`require()` 時才執行，擋腳本無效。[3]
4. 12 起事件、41 個惡意版本的重建：上線時間中位數 3.1 小時，已知最長 2.5 天；嚴格 1 天冷卻擋 36 個，7 天擋 40 個。[4]
5. React2Shell 公開後數小時內就有攻擊嘗試，冷卻期會同時擋住修補。[5]
6. `npm audit fix` 遇到太新的修補會保留有漏洞的版本、警告並以非零碼結束；`min-release-age-exclude` 可放行單一套件。[2]

## 數據

- node-ipc 9.1.6、9.2.3、12.0.1 於 2026-05-14 14:25–14:26 UTC 發布，每週約 822,000 次下載；SafeDep 於 16:56 UTC 發文。[3]
- 實測：npm 10.9.9 讀到 `.npmrc` 的 `min-release-age=7` 沒有警告，照裝前一天發布的版本；`npm config set` 則報 `not a valid npm option`。
- 實測：npm 12.2.3 設 7 天後，新安裝會選較舊版本；指定太新的版本報 `ETARGET`；`npm ci` 仍照 lockfile 安裝太新的版本；`--min-release-age-exclude=<pkg>` 可單次放行。
- 實測：esbuild 的 postinstall 被擋時，安裝仍以 0 結束，只印警告。
- pnpm 11 起預設 1 天，Yarn 目前預設 `1d`（起始版本說法不一：官方頁寫 4.12 引入，發布檔顯示 4.15 才改預設），Bun 預設關閉。[6][7][8]

## 正反觀點

- 支持：多數劫持版本在數小時內下架，等待的成本低。[4]
- 反對：靠沒設定的人先踩雷，是搭便車（Cal Paterson）。[9] 也會延後安全修補。[5]
- 回應：偵測主要靠資安廠商掃描，不靠受害者（Woodruff）。[10]

## 不確定之處

- [4] 是預印本，樣本是 12 起事件，許多下架時間是上限值；另有一個版本下架時間不明。
- 個人部落格以 OSV 公告時間回放，7 天擋下的比例較低（85.1%），時鐘與樣本不同，不併用。
- 冷卻期擋不住長期潛伏：xz 約 5 週才曝光。
- 沒有對照研究證明冷卻期降低實際事故。
- 沒找到 12 月熱門 npm 套件遭劫持的確認案例，文章不宣稱有。

## Sources

1. GitHub Changelog, 2026-07-08. https://github.blog/changelog/2026-07-08-npm-install-time-security-and-gat-bypass2fa-deprecation/
2. npm Docs, config (v12). https://docs.npmjs.com/cli/v12/using-npm/config
3. SafeDep, node-ipc, 2026-05-14. https://safedep.io/blog/malicious-node-ipc-npm-compromise
4. arXiv 2606.22593 v3, 2026-10-24. https://arxiv.org/html/2606.22593
5. AWS Security Blog, 2025-12-04. https://aws.amazon.com/blogs/security/china-nexus-cyber-threat-groups-rapidly-exploit-react2shell-vulnerability-cve-2025-55182/
6. pnpm 11. https://pnpm.io/blog/releases/11.0
7. Yarn security. https://yarnpkg.com/features/security
8. Bun bunfig. https://bun.sh/docs/runtime/bunfig
9. Cal Paterson, 2026-04-14. https://calpaterson.com/deps.html
10. William Woodruff, 2025-12-13. https://blog.yossarian.net/2025/12/13/cooldowns-redux
