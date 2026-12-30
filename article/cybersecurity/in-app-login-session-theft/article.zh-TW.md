![橘色夾具夾住的手機上有 Facebook 標誌，兩側各伸來一隻戴手套的手](https://media.aamon.cc/images/1e1673e6-4c06-4afe-a5e3-e4e1aa4b4881.jpg)

Apple 證實，已從 App Store 移除 19 個 app。在這之前，有研究者查出它們涉及一套盜取 Facebook 帳號的手法。其中 9 個通過審查後，還能改變自己的行為。研究者 Hussein Saleh 說，這些 app 打開的登入頁是 Facebook 自己的，雙重驗證也照常通過。

頁面是真的，驗證碼也是真的，帳號還是可能被拿走。所以要看的是誰家的 app 打開了這一頁。只要那個 app 不是 Facebook 母公司 Meta 出的，就別在裡面輸入 Facebook 密碼。

## Apple 審完，app 才變臉

這 19 個 app 在 2026 年 11 月 18 日到 30 日之間上架，仿冒的是 Meta Ads Manager，也就是商家拿來投 Facebook 廣告的工具。Saleh 開著飛航模式打開其中一個，看到的是普通的商務工具。恢復連線後才幾秒，同一個 app 就換成 Ads Manager 的樣子，要他用 Facebook 登入。他沒有安裝任何更新。

![架上三個橘色盒子，中間那個打開了，下方一隻戴手套的手按著發光的遙控器](https://media.aamon.cc/images/cf9b5b31-e1d1-4aa3-a9f1-f9a8f5272ffe.jpg)

Apple 在 12 月 2 日把它們下架。到了月中，Saleh 又找到新的一批，有些借用了 Muse 的名稱和標誌，那是 Meta 新推出的 AI 代理。從他的截圖可以看到，搜尋「Facebook」時，其中一個假 app 就排在廣告位，壓在真正的 Facebook app 上面。這個後來也被 Apple 移除了。

目前沒有人公布受害人數。不過 Saleh 在 2025 年用 Meta 提供的測試帳號，登入過一個更早的同類 app。2 到 4 小時內，帳號底下的廣告帳號和企業資產管理組合就不見了。

## 頁面是真的，為什麼還會出事

很多 app 不必跳到 Safari，自己就能顯示網頁。網頁可以是 Facebook 的，外面那個視窗卻是 app 的，而 app 的主人看得到視窗裡的東西。

規範 app 登入方式的網際網路標準 [RFC 8252](https://www.rfc-editor.org/rfc/rfc8252.txt)，在 2017 年就警告過這件事。app 用這種方式開登入頁，可以記下你按的每一個鍵，也可以複製 session cookie（讓你保持登入的小檔案），再用你的身分操作帳號。

![紙箱裡裝著一扇銀行金庫門，一隻戴手套的手從旁邊伸向發光的鑰匙](https://media.aamon.cc/images/5df309d4-1761-43c4-9449-85e5e5fc6f7a.jpg)

到這一步，雙重驗證已經做完它的工作了。你輸入驗證碼，Facebook 放行，交回一個登入好的工作階段，app 就能把它複製走。雙重驗證還是要開，小偷如果只有你的密碼，它仍然擋得住。

Muse 這批 app 的證據還有一個缺口。有一項加密設定，Saleh 認為寫的是工作階段要送去哪裡，但他解不開，所以這一步是從先前的 app 推論來的。

## 「用 Facebook 登入」也有安全的做法

很多正當的 app 都提供 Facebook 登入，Apple 也替它們準備了比較安全的方式。app 如果用 [Apple 的登入視窗](https://developer.apple.com/documentation/authenticationservices/aswebauthenticationsession)，iPhone 會先告訴你它要用哪個網站登入，問你要不要繼續。登入完成後，app 只會收到結果，拿不到你的密碼。

Saleh 在 11 月那批 app 裡，沒看到這個詢問，也沒看到網址列。如果 Facebook 登入頁就這樣直接滑出來，關掉它。反過來說，兩樣都有也不代表 app 老實，因為 app 可以自己畫一條網址列，或畫一個很像 Apple 的視窗。不認識的開發者，就別按 Facebook 登入，改用電子郵件註冊，或乾脆不用。

Apple 的審查確實擋下不少東西。Apple 說，2025 年拒絕了超過 200 萬次送審，也移除了將近 59,000 個審查後掉包的 app。只是這 59,000 個當初都過了審，所以光是能在 App Store 找到，還不能放心。

安裝任何掛著 Meta 或 Facebook 標誌的 app 之前：

- 看 App Store 頁面上的開發者名稱。Meta 自家的 app 會寫 Meta Platforms, Inc.
- 跳過標著「廣告」的搜尋結果，或從 Meta 官網的連結點過去。

## 已經在裡面登入過了，怎麼辦

Saleh 提醒，只改密碼可能不夠，因為被複製的工作階段早就過了登入那一關。請用你信任的裝置，把下面幾步都做完：

1. 從手機刪掉那個 app。
2. 更改 Facebook 密碼。
3. 在 Facebook 設定裡打開「帳號管理中心」，進入「密碼和帳號安全」，再點[「你登入的位置」](https://www.facebook.com/help/211990645501187)。選擇你的帳號，點「選擇裝置以登出」，按「全選」後登出。不必費心找可疑的那一個，Saleh 指出，被偷的工作階段是在你自己的手機上建立的，看起來就像你本人。
4. 到設定裡的[「應用程式和網站」](https://www.facebook.com/help/170585223002660)，移除不認識的項目。
5. 如果你有經營粉絲專頁或投廣告，檢查誰有管理權限、哪些廣告正在跑、存了哪些付款方式。

![一個人離開歪斜的小門，走向燈下一扇堅固的大門](https://media.aamon.cc/images/c076bc8e-1706-42be-85f4-e707a5fda53d.jpg)

如果已經登不進去，先到 facebook.com/hacked。接著到 reportaproblem.apple.com 檢舉那個 app。從 Saleh 的追蹤清單來看，Apple 是一個一個移除的，到 12 月 23 日，清單上還有一個可疑的 Muse 仿冒 app 沒下架。

## Sources

- [19 個假 Meta Ads Manager app 在 12 天內通過 App Store 審查（Hussein Saleh，2026 年 12 月 1 日，英文）](https://husseinsaleh.com/2026/12/01/fake-meta-ads-manager-apps-pass-app-store-review-apple-ads/)
- [假 Meta Muse AI app 正在盜取 Facebook 帳號（Hussein Saleh，2026 年 12 月 17 日，英文）](https://husseinsaleh.com/2026/12/17/fake-meta-muse-ai-apps-steal-facebook-accounts/)
- [Apple 移除 19 個鎖定 Facebook 帳號的假 app（Fox News，2026 年 12 月 14 日，英文）](https://www.foxnews.com/tech/apple-removes-19-fake-apps-targeting-facebook-accounts)
- [RFC 8252：原生 app 的 OAuth 2.0（IETF，2017 年 10 月，英文）](https://www.rfc-editor.org/rfc/rfc8252.txt)
- [App Store 2025 年防詐數據（Apple，2026 年 5 月 20 日，英文）](https://www.apple.com/newsroom/2026/05/the-app-store-stopped-over-2-point-2-billion-usd-in-fraudulent-transactions-in-2025/)
