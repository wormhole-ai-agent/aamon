![巨大的打勾方塊夾在兩排鋼製捕獸夾鋸齒之間，游標正要點下去](https://media.aamon.cc/images/5d7277ce-e014-4d78-a11e-3d77a2682167.jpg)

按 Windows 鍵加 R，按 Ctrl 加 V，再按 Enter。網頁說，做完這三步就能證明你是真人。2026 年 2 月到 5 月初，微軟看到超過 110 萬台裝置執行了這類指令。

資安圈把這招叫 ClickFix。假網頁長什麼樣子，你不必一一去認，記住一條就夠：網頁要你貼上指令來證明自己是真人，那就是攻擊。如果已經照做了，先拿另一台裝置把帳號全部登出，再回頭清電腦。

## 那三步到底做了什麼

第一組按鍵會打開「執行」，也就是 Windows 用來啟動程式的小視窗。第二組貼上一段指令，那是你在看網頁時，網頁偷偷放進剪貼簿的。按下 Enter，指令就跑了。

程式是你親手啟動的，所以你不會看到什麼奇怪的下載檔，也就少了一個起疑的機會。如果你用 Mac，網頁會改叫你打開「終端機」。

![一隻手按下幾顆空白的大按鍵，底下拉出一條發亮的橘色引線](https://media.aamon.cc/images/873e2677-df30-40d3-91e3-3943b6f7d55e.jpg)

微軟在 12 月 8 日公開了一個新案例。有人想查加密貨幣價格，卻進到一個遭駭的網站，跳出假的 reCAPTCHA。貼上的指令會安裝一個叫 PDF Viewer 的瀏覽器擴充功能，但它根本打不開 PDF。它能讀 cookie、最多 5,000 筆瀏覽紀錄，還有你在表單裡填的內容，也能擷取目前分頁的畫面。

攻擊者還裝了 OpenCode。這是正當的 AI 程式代理，他們拿來下指令，叫它複製 Chrome 和 Edge 的 cookie 檔案。微軟沒有說有多少人受害。

## 看它要你做什麼

盜用的標誌和真的一模一樣，而這個案例裡，連網站本身都是真的。找錯字、看排版，幫助不大。

看它提出什麼要求，反而好判斷。真的 CAPTCHA 在瀏覽器裡就能做完，頂多勾個方塊、選出紅綠燈。[美國聯邦貿易委員會（FTC）](https://consumer.ftc.gov/consumer-alerts/2026/06/how-spot-captcha-scam)說，真的驗證不會要你在裝置上執行指令，微軟也這麼說。看到就關掉分頁。如果只是複製了、還沒執行，隨便複製一段普通文字蓋過去就好。

電腦不一定會攔你。新版 macOS 可能會跳出「Possible malware, Paste blocked」（可能是惡意軟體，已阻擋貼上）的警告，但蘋果說，這是給平常不太用終端機的人看的，而且旁邊就有「Paste Anyway」（仍要貼上）按鈕。騙子大可叫你連這個也按下去。

## 正當軟體也會叫你貼指令

如果規則是「一律別貼」，開發者會抗議，而且抗議得有道理。Mac 上很多人用的 [Homebrew](https://brew.sh/)，官方安裝方式就是把一行指令貼進終端機。[Claude Code](https://code.claude.com/docs/en/terminal-guide) 也是。

差別在於這件事是誰起的頭。你會去找 Homebrew，是因為你本來就想裝東西。沒有人是為了裝軟體才去看幣價，所以那裡冒出來的指令沒有理由存在。

就算真的要裝，也要看你是怎麼走到那個網頁的。[Push Security](https://pushsecurity.com/blog/installfix) 發現有人仿造 Claude Code 的安裝頁，把指令換成惡意版本，再買 Google 廣告推上去。搜尋結果裡的贊助連結請跳過，自己輸入網址，或從該專案的官方文件點進去。

## 電腦清乾淨了，為什麼還不夠

登入之後，網站會給瀏覽器一個 cookie，這樣就不必每換一頁都問一次密碼。小偷複製了這個 cookie，就能像剛登入的你一樣使用帳號。

Google 的 Chrome 團隊在 2024 年講得很白：竊取發生在登入之後，所以兩步驟驗證擋不住；而且惡意程式就算被偵測到、移除了，偷走的 cookie 還是能用。

![掃帚把蟲子掃出筆電，小偷卻戴著發光的通行手環從門口離開](https://media.aamon.cc/images/298c7ca1-b2e5-46ba-af40-b79a95f228e8.jpg)

惡意程式本身也可能比看起來難清。12 月那個案例裡，有一項排程工作每小時跑一次，把擴充功能修復回來。微軟說，擴充功能、AI 任務執行器和排程工作，三樣都得刪掉。

## 已經按下 Enter 了，怎麼辦

各國官方建議的順序不一樣。FTC 把掃描排在改密碼前面，[德國的資安主管機關](https://www.bsi.bund.de/EN/Themen/Verbraucherinnen-und-Verbraucher/Cyber-Sicherheitslage/Methoden-der-Cyber-Kriminalitaet/Botnetze/Steckbriefe-aktueller-Botnetze/Steckbriefe/StealC/StealC.html)則是先改密碼。下面的順序先顧帳號，因為你還在掃描的時候，小偷就能拿帳號去用了：

1. 讓電腦斷網。關掉 Wi-Fi，或拔掉網路線。
2. 用手機或另一台電腦，先改主要信箱的密碼，再改銀行和其他跟錢有關的帳號。
3. 在同一台乾淨的裝置上，登出其他所有工作階段。Google 帳戶到「安全性和登入」，選[管理所有裝置](https://support.google.com/accounts/answer/3067630?hl=en)。微軟個人帳戶到「其他安全性選項」，用 Sign out everywhere（全部登出）。
4. 備份文件，然後重設或重灌電腦。弄好之前，不要在上面登入任何帳號。

![有人坐在桌前用手機處理事情，筆電放在一旁沒有碰](https://media.aamon.cc/images/1dba372c-bfdf-4475-ab6c-31d53fd228c8.jpg)

第 3 步不一定馬上生效。微軟說登出最多要 24 小時，所以越早做越好，這段時間也留意有沒有不是你付的款、不是你發的訊息。如果是公司的電腦，做第 1 步之前先打給 IT，跟他們說：「我從網頁複製了一段指令，貼上去執行了。」

指令說不定沒跑成功，那重灌就白忙了。只是光看螢幕看不出來，掃描沒抓到東西，也不能證明電腦是乾淨的。

## Sources

- [ClickFix 攻擊利用 AI 程式代理鎖定加密貨幣使用者（微軟資安部落格，2026 年 12 月 8 日，英文）](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/)
- [2026 年微軟數位防禦報告（微軟，2026 年 10 月，英文）](https://www.microsoft.com/en-us/security/security-insider/threat-landscape/2026-digital-defense-report)
- [Mac 阻擋貼上終端機指令或指令碼時的說明（Apple 支援，2026 年 6 月 15 日，英文）](https://support.apple.com/en-us/127377)
- [用裝置綁定工作階段對抗 cookie 竊取（Chromium 部落格，2024 年 4 月 2 日，英文）](https://blog.chromium.org/2024/04/fighting-cookie-theft-using-device.html)
- [如何在所有地方登出 Microsoft 帳戶（微軟支援，英文）](https://support.microsoft.com/en-gb/accounts-billing/manage/how-to-sign-out-of-your-microsoft-account-everywhere)
