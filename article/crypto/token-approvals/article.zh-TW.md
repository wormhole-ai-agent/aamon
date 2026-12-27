![棕色皮夾側面裝著生鏽的水龍頭，金幣不停流出來](https://media.aamon.cc/images/e55a043a-92fc-4e2c-ad6b-b961df1dc4de.jpg)

聖誕節當天 14:22（UTC），一個加密貨幣錢包裡的穩定幣開始往外流。51 分鐘、10 筆轉帳之後，大約 31.5 萬美元沒了。小偷手上沒有私鑰，也沒叫錢包主人簽任何東西。原來錢包主人幾年前用過交易服務 Sifi，准許它動用自己的代幣。以太坊上的那筆授權，可以追到 2023 年 9 月。

你的錢包裡大概也躺著幾筆這樣的授權。很多應用程式一開口就要無限額，以前這樣確實能省下不少手續費，現在在以太坊上只省幾美分。以後要用多少就授權多少，不再用的舊授權全部撤掉。

## 你當初同意了什麼

拿 USDC 這類代幣去兌換時，要先經過你同意，應用程式的合約才能從錢包取款。兌換前那一步「授權」（approve）就是在做這件事。你指定代幣、合約和金額上限，在額度用完之前，合約想提幾次都可以。

如果上限是無限，你現在有的 USDC 和以後存進來的都算在內，而且沒有到期日。三年後要是有人在合約裡找到漏洞，就可能冒用合約的身分，動用你給過的授權。

12 月 24 日，跨鏈服務 Butter Network 的使用者就碰上了。攻擊者利用舊版路由合約的漏洞，從授權過它的錢包把代幣轉走。資安公司 Blockaid 估計損失接近 320 萬美元，Unchained 則追查到主要攻擊者從 2,507 個錢包拿走約 305 萬美元。截至 12 月 25 日的報導，Butter 還沒證實原因，也沒公布賠償方案。

撤銷授權的工具 Revoke.cash 列了一份清單，光是 12 月，以太坊上就有 5 起這類事件。

![舊抽屜裡塞滿掛著標籤的鑰匙，其中一把發著光，飄向漆黑的門口](https://media.aamon.cc/images/4fea04d7-e77f-45dd-a148-b6696a5ac38e.jpg)

## 這兩招擋不住

按下「中斷連線」，網站只是看不到你的地址。授權記在區塊鏈上，還是有效。[MetaMask 的說明頁](https://support.metamask.com/more-web3/dapps/disconnect-wallet-from-a-dapp/)也寫了，中斷連線後，應用程式仍可能動得了你的代幣。

硬體錢包保護的是私鑰，這類竊案卻用不到私鑰。當初兌換時，是你自己在裝置上簽下授權的。

## 省手續費的理由過期了

每授權一次就是一筆交易，要另外付手續費，所以大家習慣一次給到無限額。有研究人員翻遍以太坊到 2021 年 7 月為止的紀錄，發現 60% 的授權都是無限額。他們檢查的 22 個應用程式全都預設要求無限額，只有 2 個讓你改數字。

後來手續費大跌。為了這篇文章，我們抽查了 2026 年 12 月 26 日到 27 日最初幾分鐘（UTC）之間，錢包在以太坊上替 USDC 和 USDT 送出的 3,187 筆授權交易。撤銷一筆授權的手續費中位數約 0.006 美元，十筆裡有九筆不到 0.05 美元。新授權一筆則約 0.02 美元。

同一批樣本裡，新給的授權有 27% 是無限額。這裡只看兩種代幣、一天左右的資料，不能直接拿去和 2021 年比。但如果你當年就在換幣，最好假設自己有些舊授權沒設上限。

![托盤上的玻璃量杯裝著金幣，旁邊是一大袋敞開的金幣](https://media.aamon.cc/images/7d5b4024-66a6-4f26-bc1c-b1661ba5deb4.jpg)

## 把舊的清掉

1. 自己在瀏覽器輸入 revoke.cash，或用 Etherscan 的授權檢查工具。別點留言或私訊裡的連結，那可能是騙你簽名的假網站。
2. 貼上你的公開地址，不連錢包也能查。正派的工具不會跟你要助記詞。
3. 先處理手上還有的代幣，看哪些給了無限額，再處理已經不用的應用程式。
4. 連接錢包，按撤銷，再到錢包裡確認。手續費要用該網路自己的幣付，例如 ETH，記得留一點。
5. 切換到其他網路，再做一遍。在以太坊上撤銷，不會影響你在 Base 或 Polygon 上給過的授權。

用過 Butter 或 Sifi 的人，先撤這兩個。撤銷能擋住下一次提款，已經被轉走的代幣追不回來。

![一隻手關上皮夾側面的黃銅水龍頭，後面還有一整排水龍頭](https://media.aamon.cc/images/62451bc5-b6bc-4d3e-8fd5-b8c2d1a917d9.jpg)

## 下次自己填數字

應用程式要求授權時，MetaMask 會顯示支出上限（spending cap）。在瀏覽器擴充功能裡，按鉛筆圖示就能[填入這次要用的數量](https://support.metamask.com/configure/tokens/how-to-customize-token-approvals-with-a-spending-cap/)。要換 200 USDC，就填 200。兌換完成，額度也剛好用完，沒有東西要清。

代價是每次多按一下、多等一會兒，嫌麻煩很合理。如果你整天都在交易，確認視窗跳個不停，最後可能連看都不看。有些應用程式改用 Permit2 合約，給每個應用程式的授權都有期限。不過你還是得先授權 Permit2 本身，通常是無限額，而且[這筆授權不會到期](https://revoke.cash/learn/approvals/what-is-permit2)。釣魚網站也可能騙你簽下 Permit2 訊息。

交易頻繁的話，另外開一個錢包，只放要拿來交易的錢。長期存放的資產，放在從來沒給過授權的錢包。

如果應用程式一開始就是詐騙，設上限也救不了你填的那筆錢。放在交易所的幣，也不在它的保護範圍內。

## Sources

- [Butter Network exploit turns old token approvals into a $3.2M loss (Startup Fortune, December 2026)](https://startupfortune.com/butter-network-exploit-turns-old-token-approvals-into-a-32m-loss/)
- [Sifi Exploit Drains $320K Across Four Blockchains (TronWeekly, December 26, 2026)](https://www.tronweekly.com/sifi-exploit-drains-320k-across-four/)
- [Ethereum Token Approval Checker and exploit list (Revoke.cash)](https://revoke.cash/token-approval-checker/ethereum)
- [Frequently Asked Questions (Revoke.cash)](https://revoke.cash/faq)
- [Penny Wise and Pound Foolish: Quantifying the Risk of Unlimited Approval of ERC20 Tokens on Ethereum (arXiv, 2022)](https://arxiv.org/html/2207.01790v1)
