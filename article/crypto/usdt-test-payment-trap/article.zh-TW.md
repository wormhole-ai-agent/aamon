![兩個黃銅信箱中間是圓形的 Tether 標誌，左邊打開的信箱伸出一隻戴黑手套的手](https://media.aamon.cc/images/7b063552-679c-4cf9-9fbe-f0ca440f5adf.jpg)

2026 年 8 月 19 日，有人在波場（TRON）上準備轉一筆大錢，先轉 1,000 USDT 測試地址。9 秒後，真正的收款人收到了 1,000 USDT。又過了一分多鐘，付款人把剩下的 2,427,688 USDT 轉到同一個地址。那個地址是小偷的。小偷收下測試款，再用另一個錢包付了同樣的錢給收款人。

提供 USDT 錢包檢查服務的 [FreezeCheck](https://freezecheck.org/research/delivered-test-en.html) 在 12 月 23 日公布這個案例。我們到波場的公開帳本查了這三筆轉帳，金額和時間都對得上。所以就算對方說「收到了」，也不能證明你的地址是對的。跟對方要交易雜湊值，大額那筆也要從你測試時用的同一個聯絡人轉出去。

## 小偷怎麼幫你送到測試款

這個手法要用到兩個假地址。一個長得像收款人的，等你把錢轉過去。另一個長得像你的，小偷用它轉同樣的金額給真正的收款人。

收款人看到 1,000 USDT 進帳，付款的看起來就是你。你也看到 1,000 USDT 出去了。兩邊一對，完全沒問題。

FreezeCheck 在 5 月 8 日到 12 月 19 日之間找到 54 筆這樣送達的測試款，每一筆都在 18 秒內送到。付款的 49 人當中，有 18 人後來又付錢給假地址，總共 410 萬 USDT。損失 240 萬的那位其實測了兩次，先轉 100，再轉 1,000。

你可能以為他們是在付錢給陌生人。但 49 人裡有 45 人，過去 120 天內都曾付款到真正的地址。

![戴兜帽的人把一枚金幣拋向隔壁的門，自己門口留著滿滿一袋金幣](https://media.aamon.cc/images/4d71d91a-2312-4041-a82b-e50609091453.jpg)

## 測試款寄對了，錢還是可能不見

假地址是從交易紀錄混進你錢包的。小偷用程式盯著鏈上的轉帳，你一付款，程式就用一個頭尾相似的地址轉一點點錢給你。多數錢包只顯示地址的頭尾，兩筆紀錄看起來差不多。下次你從紀錄裡複製地址，就可能複製到假的。這叫地址投毒（address poisoning）。

你的測試款也在他們監看的範圍內。FreezeCheck 統計，2023 年 12 月以來，[波場上有 266 個案例](https://freezecheck.org/research/test-payment-en.html)是測試款寄對了，大額那筆卻轉進假地址。其中一半的假地址，在測試後 33 秒內就出現。今年 10 月，有人先轉 10 USDT 測試，36 秒後收到相似地址轉來的 10 USDT，不到一小時就損失了 2,639,517 USDT。

以太坊上也有。2025 年 12 月，一名交易者先轉 50 USDT 到正確地址，大約 26 分鐘後，把 49,999,950 USDT 轉進了相似的假地址。

![放大鏡下的兩條紙帶，上面排著彩色珠子，中間那段顏色不同](https://media.aamon.cc/images/4f2b173b-8b47-4417-8cdc-fe9ea7107b0c.jpg)

## 比對交易雜湊值

區塊鏈上每筆轉帳都有自己的編號，叫交易雜湊值，也常寫成 TxID。錢如果直接從你這裡到收款人手上，你們看的就是同一筆交易，雜湊值會一模一樣。如果是小偷轉送的，那就是兩筆交易，雜湊值不會相同。

測試完，請對方在錢包裡點開那筆款項，把雜湊值傳給你，再跟你錢包裡的比對。只看付款地址比較不可靠，因為小偷就是挑了一個像你的地址。

雜湊值相同，代表測試款去對了地方。下一筆還是得靠你自己轉到同一個地址。

## 先存地址，再測試

1. 透過你信得過的管道，向收款人要完整地址。如果是用訊息傳來的，金額又很大，就打電話過去，唸中間一段核對。
2. 在錢包裡存成聯絡人。把存好的地址跟對方給的比一次，中間也要比 8 到 10 個字元。
3. 從這個聯絡人轉出測試款。
4. 跟對方要雜湊值，確認和你的一樣。
5. 從同一個聯絡人轉出剩下的錢。不要打開交易紀錄找地址。

如果測試後馬上有一小筆錢進來，別理它，可能有人正把假地址塞到你眼前。

從交易所提幣的話，找找看有沒有提幣白名單。幣安（Binance）[就有這個功能](https://www.binance.com/en/support/faq/detail/1d08944f103b4fc78d3519913b600086)，只允許提到你核准過的地址。加入前要先核對，因為假地址也加得進去。

![桌上一盒空白聯絡卡，旁邊單獨立著一張破損的卡片，纏著帶刺的枝條](https://media.aamon.cc/images/18d61db3-8233-4d4f-b787-85a265788136.jpg)

## 錢包擋得住什麼，擋不住什麼

如果目標地址和你用過的地址很像，MetaMask 現在會跳出警告，先擋下轉帳。Trust Wallet 也有[類似的檢查](https://trustwallet.com/blog/company/introducing-address-poisoning-protection-on-trust-wallet)，推出時支援 32 條和以太坊同類的鏈，波場不在裡面。FreezeCheck 找到的案例全都發生在波場。

別指望錢拿得回來。[Tether 的條款](https://tether.to/en/legal/)寫明，轉帳無法撤銷，轉錯或被騙都一樣。Tether 有能力凍結地址，但 FreezeCheck 查了波場上 3,817 個收過錢的相似地址，沒有一個遭到凍結。真的遇到了，先存下雜湊值和兩個地址，馬上報警並通知 Tether。有人說能幫你追回、但要先付費，[多半是另一個騙局](https://consumer.ftc.gov/articles/refund-and-recovery-scams)。

## 測試還是要做

測試能抓出選錯鏈或打錯地址，所以照樣要做。FreezeCheck 只看得到出事的轉帳，沒辦法告訴你測試救過多少人。

這些數字也要保守看待：FreezeCheck 自己在賣地址檢查服務，總數還沒有經過獨立審查，我們只查證了最大的那一筆。帳本上也看不到雙方說了什麼，所以我們不知道那位收款人有沒有真的回過「收到了」。

整套做完會多花幾分鐘。轉 20 USDT 給朋友，用存好的聯絡人就夠了。金額大到丟了會痛，再把每一步做完。

## Sources

- [Scammers delivered the test payment themselves. Then 4.1 million USDT followed (FreezeCheck, December 23, 2026)](https://freezecheck.org/research/delivered-test-en.html)
- [The test payment arrived. Then 21.5 million USDT went to a look-alike (FreezeCheck, December 23, 2026)](https://freezecheck.org/research/test-payment-en.html)
- [Address poisoning on TRON: 89M USDT sent to look-alikes (FreezeCheck, November 14, 2026)](https://freezecheck.org/research/poisoning-losses-en.html)
- [Crypto Trader Loses $50 Million in Sophisticated Address Poisoning Scam (The Crypto Basic, December 22, 2025)](https://thecryptobasic.com/2025/12/22/crypto-trader-loses-50-million-in-sophisticated-address-poisoning-scam/)
- [Address poisoning scams (MetaMask Help Center)](https://support.metamask.com/stay-safe/protect-yourself/wallet-and-hardware/address-poisoning-scams/)
