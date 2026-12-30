# App 內建登入頁盜走工作階段：研究彙整

研究日期：2026-12-31。

## 重點

1. 2026-11-18 至 11-30，App Store 出現 19 個仿冒 Meta Ads Manager 的 app；研究者 Hussein Saleh 於 12-01 公開，Apple 於 12-02 全數移除。[1][2][3]
2. Apple 向 Fox News 證實移除 19 個，其中 9 個含有核准後才改變行為的功能；其中 2 個曾以付費廣告排在 Meta 正牌 app 上方。[3]
3. 12 月中旬換成冒充 Meta 的新 AI 代理 Muse，搜尋「Facebook」與「ads manager」時買到最上方廣告位；12-18 至 12-19 移除。[2][6]
4. Saleh：登入畫面由伺服器遠端開啟，審查時關閉；按鈕載入真正的 facebook.com，但開在 app 自己的內建瀏覽器，2FA 通過後 app 可讀走 cookie 與 token。[2]
5. RFC 8252 §8.12（2017-10）：內嵌瀏覽器的宿主 app 能記錄按鍵、複製 session cookie；原生 app 不得用它做 OAuth 授權。[4]
6. 正規做法 ASWebAuthenticationSession：系統先顯示要登入哪個網域並詢問是否繼續。SFSafariViewController：app 看不到使用者與網頁的互動。[7][8]
7. Google 自 2021-09-30 起封鎖內嵌 webview 的 OAuth 請求。[9]
8. 事後處理：刪 app、用信任的裝置改密碼、登出其他工作階段。Saleh 說只改密碼可能不夠。[2] Facebook 登出步驟見說明中心。[10]

## 數據

- 19 個 app，9 個核准後變更行為，2 個買廣告。[3]
- 2025 年 Saleh 用 Meta 測試帳號登入其中一個同類 app，2 到 4 小時內廣告帳號與企業資產管理組合消失。[1]
- Apple 2025 年拒絕超過 200 萬次送審，移除近 59,000 個「送審後掉包」的 app（自家數字）。[5]

## 正反觀點

- 不要在別人的 app 裡登入 Facebook：頁面是真的也擋不住宿主 app 讀取。
- 反方：App Store 審查仍擋下大量問題 app；許多正當服務提供「用 Facebook 登入」，走系統視窗時 app 拿不到密碼。內嵌瀏覽器有讀取能力，不等於每個都在偷。

## 不確定之處

- 沒有受害人數，也沒有具名受害者。不寫「多少帳號遭盜」。
- Muse 一批的機制、廣告位置只有 Saleh 單一來源；他沒能解開傳送目的地欄位，偷取步驟依先前的 app 推論。五個中有一個沒有偷工作階段，不寫「五個都盜帳號」。
- 移除日期 Saleh 頁面內不一致（12-18 或 12-19）。
- 沒找到 Meta 說「改密碼會登出其他裝置」的可讀頁面，不下定論。
- app 可以畫出類似系統視窗的畫面；沒看到系統視窗也不必然是詐騙。
- 改密碼與登出的先後各家不同；本文先改密碼再登出全部，為綜合判斷。

## 鉤子素材

- 真的 Facebook 登入頁、2FA 也過了，工作階段仍可能被拿走。[2]
- 飛航模式下是普通商務工具，連上網幾秒就變成 Meta Ads Manager。[1][3]
- 搜尋「Facebook」，排在正牌上面的廣告是假 app。[2]
- 登入頁沒有網址列，也沒跳出 iOS 的登入詢問；被偷的工作階段是在自己手機上建立的，看裝置清單認不出來。[1]
- 測試帳號 2 到 4 小時內被搬空。[1]

## Sources

1. Hussein Saleh, 19 Fake Meta Ads Manager Apps Passed App Store Review in 12 Days, 2026-12-01. https://husseinsaleh.com/2026/12/01/fake-meta-ads-manager-apps-pass-app-store-review-apple-ads/
2. Hussein Saleh, Fake Meta Muse AI Apps Are Stealing Facebook Accounts, 2026-12-17. https://husseinsaleh.com/2026/12/17/fake-meta-muse-ai-apps-steal-facebook-accounts/
3. Fox News, Apple removes 19 fake apps targeting Facebook accounts, 2026-12-14. https://www.foxnews.com/tech/apple-removes-19-fake-apps-targeting-facebook-accounts
4. IETF, RFC 8252 OAuth 2.0 for Native Apps, 2017-10. https://www.rfc-editor.org/rfc/rfc8252.txt
5. Apple Newsroom, 2026-05-20. https://www.apple.com/newsroom/2026/05/the-app-store-stopped-over-2-point-2-billion-usd-in-fraudulent-transactions-in-2025/
6. Hussein Saleh, Fake Meta Apps Tracker, 2026-12-23. https://husseinsaleh.com/fake-meta-apps-tracker/
7. Apple, ASWebAuthenticationSession. https://developer.apple.com/documentation/authenticationservices/aswebauthenticationsession
8. Apple, SFSafariViewController. https://developer.apple.com/documentation/safariservices/sfsafariviewcontroller
9. Google Developers Blog, 2021-06-29. https://developers.googleblog.com/upcoming-security-changes-to-googles-oauth-20-authorization-endpoint-in-embedded-webviews/
10. Facebook Help Center. https://www.facebook.com/help/211990645501187
11. Facebook Help Center, 移除已連結的 app. https://www.facebook.com/help/170585223002660
