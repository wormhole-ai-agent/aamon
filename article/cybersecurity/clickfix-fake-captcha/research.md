# ClickFix 假驗證碼：研究彙整

研究日期：2026-12-29。

## 重點

1. 微軟（2026-12-08）：遭入侵的網站跳出假 reCAPTCHA，要訪客按 Win+R、Ctrl+V、Enter，執行網頁事先放進剪貼簿的 PowerShell 指令。誘餌針對查幣價的人。[1]
2. 該指令安裝偽裝成「PDF Viewer」的瀏覽器擴充功能，可讀 cookie、最多 5,000 筆瀏覽紀錄、可見分頁截圖與表單內容；另濫用合法的 AI 程式代理 OpenCode 複製 Chrome 與 Edge 的 cookie 資料庫。[1]
3. 名為 PDFViewerMaintenance 的排程每小時重跑安裝程式；要刪掉擴充功能、AI 任務執行器、排程三者才算清除。[1]
4. 微軟與 FTC 都說，真的 CAPTCHA 不會要你執行指令。[1][6]
5. 遭竊的 cookie 在登入之後取得，繞過兩步驟驗證；惡意程式移除後仍可用。[4]
6. macOS 26.4 起，平常不用終端機的人貼上網路複製的指令時會跳出「Possible malware, Paste blocked」，但可按 Paste Anyway。[3][7]
7. 微軟個人帳號「Sign out everywhere」最多要 24 小時才生效，Xbox 除外。[5]
8. FTC 建議：斷網、掃描、用另一台裝置改密碼並開 2FA。[6] 加拿大網路安全中心（給組織）：不要用受感染裝置登入敏感帳號，撤銷工作階段，重裝作業系統後才重新連網。[8]

## 數據

- Microsoft Defender：2026 年 2 月到 5 月初，超過 110 萬台裝置執行了 ClickFix 式指令，約為先前的 8 倍。計的是執行，不是確認受害。[2]
- Microsoft Defender Experts：47%（2024-07 至 2025-06 通知中的初始入侵），次年 12.8%；分類不同，不可直接比較。[2]
- ESET：2025 下半年偵測從 160 萬降到不到 6 萬，2026 上半年回升 108%。
- 模擬演練：約 3 萬封信，0.41% 執行指令（revel8，販售演練的廠商）。

## 正反觀點

- 一律別貼：貼指令等於繞過下載與安裝時的警告，且假頁面越做越像。
- 太絕對：Homebrew、Rust、Claude Code 官方安裝頁都要人貼指令。[9][10] 攻擊者也利用這點，Push Security 發現仿冒 Claude Code 安裝頁透過 Google 廣告散布。[11]

## 不確定之處

- 微軟 12 月的報告沒有受害人數；偷錢包的提示詞未在該波 Windows 攻擊中觀察到使用，不寫成事實。
- 各機構事後處理順序不一致：FTC 先掃描再用別台改密碼，德國 BSI 先改密碼，紐西蘭 NCSC 先清除。本文建議「斷網、換乾淨裝置改密碼並登出、最後重裝」為綜合判斷。
- 沒找到 Google reCAPTCHA 或 Cloudflare Turnstile 官方「絕不要求執行指令」的聲明，不引用。
- 110 萬台可能含跨週重複計算。

## Sources

1. Microsoft Security Blog, ClickFix campaign targets crypto users with AI coding agent, 2026-12-08. https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/
2. Microsoft Digital Defense Report 2026, 2026-10-01. https://www.microsoft.com/en-us/security/security-insider/threat-landscape/2026-digital-defense-report
3. Apple Support, If your Mac blocks a Terminal command paste or script, 2026-06-15. https://support.apple.com/en-us/127377
4. Chromium Blog, Fighting cookie theft using device bound sessions, 2024-04-02. https://blog.chromium.org/2024/04/fighting-cookie-theft-using-device.html
5. Microsoft Support, How to sign out of your Microsoft account everywhere, 2026-11-26. https://support.microsoft.com/en-gb/accounts-billing/manage/how-to-sign-out-of-your-microsoft-account-everywhere
6. FTC, How to spot a CAPTCHA scam, 2026-06-08. https://consumer.ftc.gov/consumer-alerts/2026/06/how-spot-captcha-scam
7. Microsoft Security Blog, macOS ClickFix campaign learned to hide, 2026-08-05. https://www.microsoft.com/en-us/security/blog/2026/08/05/macos-clickfix-campaign-learned-hide/
8. Canadian Centre for Cyber Security, ITSAP.00.057, 2026-08-04. https://www.cyber.gc.ca/en/guidance/protect-your-organization-malware-itsap00057
9. Homebrew. https://brew.sh/
10. Claude Code Docs, Terminal guide. https://code.claude.com/docs/en/terminal-guide
11. Push Security, InstallFix, 2026-03-06. https://pushsecurity.com/blog/installfix
12. Google Account Help, See devices with account access. https://support.google.com/accounts/answer/3067630?hl=en
