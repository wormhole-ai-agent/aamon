# glibc 提權漏洞 CVE-2026-136270：研究彙整

研究日期：2027-01-02。

## 重點

1. glibc 2.2 到 2.44 沒有濾掉 `OUTPUT_CHARSET` 環境變數，會傳進 setuid 程式，本機使用者可藉此提權。CVSS 7.8。[1][2]
2. 2026-12-08 公開，上游修在 2.45；各發行版把修補移植回舊版本，所以套件版本低於 2.45 不代表沒修。[2][3][4][6]
3. Wakefield 於 12-29 更新完整研究，在 Debian、Ubuntu、RHEL、Fedora、Amazon Linux、Arch 取得 root。[1]
4. 攻擊條件：glibc、2020 年的兩項改動（2.32、2.33，RHEL 8 與 Debian 11 有移植）、裝有至少一種語言的翻譯、本機帳號。[1]
5. 不受這個手法影響：Alpine、沒裝語言包的 Ubuntu server 與雲端映像、多數容器映像。例外是官方 postgres 與 postgis 映像。[1][5]
6. Ubuntu 20.04 在 Ubuntu 的 CVE 頁仍標為 Vulnerable（2027-01-01 查詢），研究者在 20.04 桌面版約 5 次成功 1 次。[1][3]
7. 更新後要不要重開機：Ubuntu 公告說一般系統更新即可；Corgea 建議重開機，因為執行中的程序仍載入舊函式庫。[5][7]

## 數據

- Ubuntu 修補版：22.04 為 2.35-0ubuntu3.19、24.04 為 2.39-0ubuntu8.13、26.04 為 2.43-2ubuntu2.8、26.10 為 2.44-1ubuntu2.2。[3][6]
- Debian：12 為 2.36-9+deb12u15、13 為 2.41-12+deb13u6。[5][6]
- RHEL：8 為 2.28-251.el8_10.55、9 為 2.34-290.el9_9.2、10 為 2.39-147.el10_3.2。[4][5]
- 成功機率（研究者自測）：Ubuntu 22.04 桌面約 1/2；24.04 與 26.04 桌面約 1/170 到 1/260，幾秒內；RHEL 9 實體 VM 約 1/1,500，平均約半小時。[1]

## 正反觀點

- 該急：失敗只會讓程式當掉，可以一直重試；任何能在機器上執行程式的人都可能拿到 root。
- 不必恐慌：要先能在本機執行程式，不能從網路直接打進來；12-08 起就有修補，開自動更新的機器可能早就修好。

## 不確定之處

- 成功機率只有 Wakefield 自測數據，Corgea 為轉述。寫作時標明出處。
- GitHub 上已有自稱可用的攻擊程式，未驗證，不附連結。Corgea 在 12-31 寫 Wakefield 未公開程式碼。
- 沒有查到實際攻擊案例；CISA KEV 2026-12-31 版未列入。
- Wakefield 稱「多數系統仍未修補」，沒有數據，不採用。
- Debian 安全追蹤頁查詢時回 503，Debian 版本號取自 Corgea 與 The Hacker News 兩處。Debian 11 有無修補未能確認，不寫。

## 鉤子素材

- 看版本號會看錯：2.35 可能修好了，2.44 可能還沒。[2][3]
- 打錯一個選項的錯誤訊息，就能在輸入密碼前換到 root。[1]
- 這個變數 1999 年 8 月加入，漏了檢查，26 年後才補。[1]

## Sources

1. Wakefield，A 26-year-old glibc bug gives you root without a password，https://wakefield.co/research/glibc-local-privilege-escalation ，2026-12-29 更新
2. glibc 安全公告 GLIBC-SA-2026-0033（oss-security），https://www.openwall.com/lists/oss-security/2026/12/08/8 ，2026-12-08
3. Ubuntu CVE 頁，https://ubuntu.com/security/CVE-2026-136270 ，2026-12-08，2027-01-01 查詢
4. Red Hat CVE 頁，https://access.redhat.com/security/cve/cve-2026-136270 ，2026-12-08
5. Corgea 分析，https://corgea.com/research/cve-2026-136270-glibc-output-charset-setuid-format-string-december-2026 ，2026-12-31 更新
6. The Hacker News，https://thehackernews.com/2026/12/26-year-old-glibc-flaw-could-let-local.html ，2026-12-09
7. Ubuntu USN-9730-1，https://ubuntu.com/security/notices/USN-9730-1 ，2026-12-08
