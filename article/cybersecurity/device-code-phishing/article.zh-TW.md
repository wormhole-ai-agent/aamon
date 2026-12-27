![鋼製魚鉤勾著一張橘色紙卡，後方是登入畫面](https://media.aamon.cc/images/0c639e5d-bd5d-4715-ad98-582f94612453.jpg)

2026 年 11 月，攻擊者在 305 個組織的 Microsoft 365 裡，加進了 468 台自己的裝置。統計這些數字的資安公司 Huntress 追查後發現，它們掛在 326 個使用者帳號底下。受害者做的事，是在微軟自己的登入頁輸入一組短代碼。

防釣魚的課多半教你登入前先看網址。這招在這裡沒用，因為網址是對的。你該問的是：這次登入是我發起的嗎？如果代碼已經替別人輸入了，改密碼也趕不走對方，得先把他的裝置刪掉。

## 你核准的是一台看不到的電腦

電視 App 常用這種登入方式。電視螢幕顯示一組短代碼，你用手機打開網頁輸入，電視就登入了。微軟稱它為裝置代碼流程（device code flow），給會議室螢幕這類不好打字的設備使用。

攻擊者也能向微軟要一組代碼，再編個理由寄給你，例如共用檔案、發票或語音留言。Huntress 追蹤的這波攻擊裡，有一種誘餌假扮成受 Adobe 保護的保密協議。你點進去、複製代碼，來到微軟真正的網頁。如果你本來就登入著，貼上代碼、按下確認就完成了，而你剛核准的是攻擊者的電腦。

![一隻手在筆電上按下核准鍵，連著線的另一台陌生筆電亮起鎖頭圖示](https://media.aamon.cc/images/f90b4def-bb13-40c1-81f7-015f43a826d2.jpg)

多重要素驗證（MFA）幫不上什麼忙，因為通過驗證的就是你本人。通行金鑰（passkey）也有同樣的限制：它能證明你在真的網站上，而你確實在。追蹤這類攻擊的 [Push Security](https://pushsecurity.com/blog/device-code-phishing) 說，登入端的防護擋不住它，因為核准發生在登入之後。

代碼 15 分鐘就過期，以前受害者晚一點開信，這招就失效。微軟在 2026 年 4 月說明了攻擊者的對策：等你點下連結才產生代碼，倒數開始時，你已經坐在螢幕前。

## 換了新密碼，對方為什麼還在

Huntress 觀察到，受害者一核准代碼，攻擊者馬上註冊一台自己的裝置。這台裝置會拿到一張長效通行證，叫 Primary Refresh Token，之後開 Outlook、OneDrive 等服務都不必再輸入密碼。

微軟的文件寫明，這張通行證的效期是 90 天，裝置持續使用就會一直更新。只有當初是用密碼換來的，改密碼才會讓它失效。這一張是用代碼換來的，所以 Huntress 說，重設密碼後它照樣能用。刪除或停用那台裝置，通行證才會作廢。

![大門剛換上新鎖，小偷卻已經坐在屋裡的沙發上](https://media.aamon.cc/images/a35fbb0a-e8fd-46f5-957d-c60299601fa2.jpg)

## 代碼已經輸入了，現在怎麼辦

立刻打給公司 IT，跟他們說：「我核准了一組不是我要求的裝置代碼。」請照這樣講。如果只說「我點到可疑連結」，對方可能只幫你重設密碼。微軟研究過的案例中，有些攻擊者 10 分鐘內就註冊好裝置。

等待的時候，打開公司帳號的「我的帳戶」（My Account）頁面，選[裝置（Devices）](https://support.microsoft.com/en-us/accounts-billing/work-school/manage-your-work-or-school-account-connected-devices-from-the-devices-page)，把不認得的停用。按下確認前再看一次，因為停用後只有管理員能加回來。

如果你就是 IT，Huntress 建議照這個順序處理：

1. 到微軟的組織帳號系統 Entra ID，刪除惡意裝置。
2. 撤銷這位使用者的所有工作階段。
3. 重設密碼和其他登入憑證。
4. 檢查有沒有不是本人加的登入方式，以及可疑的收件匣規則。

處理期間可以考慮先停用帳號。微軟提醒，撤銷工作階段後，部分存取權最多還會維持一小時。

![一隻手把架上的橘色螢幕拿走，旁邊是兩台藍綠色螢幕](https://media.aamon.cc/images/d8736784-c219-42fd-be4c-0c5161950279.jpg)

## 用不到就關掉

大多數上班族用不到裝置代碼。微軟建議組織盡可能全面封鎖，只替有文件記錄的用途開例外，例如無法更新的舊工具。

設定在 Entra 系統管理中心的「條件式存取」（Conditional Access）。新增一條套用到所有使用者的原則，在「驗證流程」（Authentication Flows）條件選裝置代碼流程，再選「封鎖存取」，並排除緊急管理員帳號。先用「僅報告」模式跑一陣子，找出哪台會議室螢幕還靠它登入，再正式封鎖。Huntress 指出，這需要 Entra ID P1 以上的授權。沒有的話，它建議開啟微軟的「安全性預設值」（Security Defaults），但沒有說這能擋下裝置代碼。

封鎖之後還有漏洞。Push Security 提到一種相近的手法 ConsentFix，走的是另一條登入路徑，能繞過這條原則。Huntress 也建議限制誰能註冊新裝置，這樣就多一道關卡。

## 其他人記住這一條

開發者更常碰到這種代碼，因為命令列工具會用它登入。微軟 11 月在實驗室測試中示範，只要有人核准了 GitHub Copilot 工具的代碼，攻擊者就可能進入私人儲存庫。微軟沒有說這已經出現在真實攻擊中。它的建議適用於任何服務：只有自己發起的登入才輸入代碼，就算網頁是真的也一樣。

所以，只要代碼是從信件、聊天訊息或電話來的，就別輸入。你真正需要的代碼，會出現在你正在設定的那台裝置螢幕上，你也會知道它為什麼在那裡。

## Sources

- [M365 裝置代碼釣魚攻擊造成數百筆惡意 Entra ID 註冊（Huntress，2026 年 12 月 3 日，英文）](https://www.huntress.com/blog/device-code-phishing-m365-registrations)
- [剖析一起 AI 輔助的裝置代碼釣魚攻擊（微軟資安部落格，2026 年 4 月 6 日，英文）](https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/)
- [認識 Primary Refresh Token（Microsoft Learn，英文）](https://learn.microsoft.com/en-us/entra/identity/devices/concept-primary-refresh-token)
- [用條件式存取原則封鎖驗證流程（Microsoft Learn，英文）](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-authentication-flows)
- [AI 程式代理使用裝置代碼驗證的風險（微軟資安部落格，2026 年 11 月 17 日，英文）](https://www.microsoft.com/en-us/security/blog/2026/11/17/the-risks-of-device-code-authentication-for-ai-coding-agents/)
