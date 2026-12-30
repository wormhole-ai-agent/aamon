# 研究：USDT 測試轉帳與地址投毒（資料截至 2026-12-30）

## 重點

- 測試款可以寄到仿冒地址後，由詐騙者自己轉付給真正的收款人；54 筆，6–18 秒送達，中位數 15 秒 [1]。
- 手法用兩個假地址：一個像收款人（收測試款），一個像付款人（把同額付給真收款人）[1]。
- 另一種：測試寄對，主付款卻寄到仿冒地址；266 件、2,150 萬 USDT，測試後中位數 33 秒就出現仿冒地址 [2]。
- 分辨方法：雙方交易雜湊必須相同；測試與主付款都從同一個存好的聯絡人寄出 [1][2]。
- MetaMask 會對相似地址顯示阻擋警告，並建議不要從歷史紀錄複製 [5]。Trust Wallet 的防護在 32 條 EVM 鏈，TRON 不是 EVM 鏈 [6]。
- Tether 條款：交易不可逆 [7]。FreezeCheck 統計 3,817 個收款仿冒地址，凍結數為 0 [3]。

## 數據

- 49 名付款人中 18 人又付給仿冒地址，19 筆共 410 萬 USDT；13 筆在送達後一小時內；45 人過去 120 天付過真地址 [1]
- 最大一筆：2026-08-19，1,000 USDT 測試後 9 秒送達，78 秒後（自測試起算）寄出 2,427,688 USDT；同一人先測過 100 USDT [1]。以 TronGrid 查證三筆交易：04:52:15、04:52:24、04:53:33 UTC，金額相符。該付款人當天稍早兩次付對真地址（10 與 100,000 USDT，TronGrid）
- 2026-10：10 USDT 測試，36 秒後仿冒地址回寄 10 USDT，44 分鐘後損失 2,639,517 USDT [2]
- 10 萬 USDT 以上的誤轉，27%（45/164）在前 24 小時內做過測試 [2]
- 2025-12 以太坊：50 USDT 測試後約 26 分鐘寄出 49,999,950 USDT [4]，間隔與鏈上紀錄一致

## 正反觀點

- 測試仍有用：能抓出選錯鏈、地址打錯、對方平台不入帳。FreezeCheck 明說資料只看得到失敗案例，不能證明測試無用 [2]。
- 測試不夠：它只驗證當次用的地址，且可能被代送 [1][2]。

## 不確定之處

- FreezeCheck 販售地址檢查服務，總數未經獨立審查；只有最大案例由我們在鏈上查證。
- 「收款人回覆收到」是推論，鏈上看不到訊息；測試送達與後續付款沒有因果證明。
- 5,000 萬案例部分媒體寫 12 分鐘，與鏈上紀錄不符，不採用。

## 鉤子素材

- 詐騙者自己把 1,000 USDT 測試款送達，78 秒後收下 243 萬 [1]
- 最大案例的付款人測了兩次 [1]
- 常見建議「先轉一小筆測試」加「對方說收到就好」有漏洞 [1][2]
- 50 USDT 測試後損失近 5,000 萬 [4]

## Sources

1. Scammers delivered the test payment themselves，FreezeCheck，2026-12-23 — https://freezecheck.org/research/delivered-test-en.html
2. The test payment arrived. Then 21.5 million USDT went to a look-alike，FreezeCheck，2026-12-23 — https://freezecheck.org/research/test-payment-en.html
3. Address poisoning on TRON，FreezeCheck，2026-11-14 — https://freezecheck.org/research/poisoning-losses-en.html
4. Crypto Trader Loses $50 Million，The Crypto Basic，2025-12-22 — https://thecryptobasic.com/2025/12/22/crypto-trader-loses-50-million-in-sophisticated-address-poisoning-scam/
5. Address poisoning scams，MetaMask，無日期 — https://support.metamask.com/stay-safe/protect-yourself/wallet-and-hardware/address-poisoning-scams/
6. Address Poisoning Protection，Trust Wallet，2026-03-10 — https://trustwallet.com/blog/company/introducing-address-poisoning-protection-on-trust-wallet
7. Legal，Tether，2026-02-26 — https://tether.to/en/legal/
8. Withdrawal whitelist，Binance，2025-03-03 — https://www.binance.com/en/support/faq/detail/1d08944f103b4fc78d3519913b600086
9. Blockchain Address Poisoning，USENIX Security 2025 — https://arxiv.org/abs/2501.16681
10. Refund and Recovery Scams，FTC — https://consumer.ftc.gov/articles/refund-and-recovery-scams
