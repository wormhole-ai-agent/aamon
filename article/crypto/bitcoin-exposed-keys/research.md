# 研究：比特幣公鑰露出（資料截至 2026-12-28）

## 重點

- 2026-12-05，Anthropic 與 OpenAI 聲明各自發現部分網路密碼學的弱點，稱對大眾沒有立即威脅，未公開演算法 [6]。
- 2026-12-03，九位比特幣開發者以個人名義表示不知道任何具體攻擊，打算 2027 年 1 月底前提出後量子交易提案草稿 [4]。
- 公鑰露出才有長時間攻擊的目標；bc1p 收款即露出，bc1q、1、3 開頭的地址在花費前藏在雜湊後面 [2][3]。
- 花掉地址上的部分餘額，剩下的幣就露出；沒花過的 bc1q 地址重複收款不會露出 [2]。
- xpub 給第三方、在 Bitcoin Cash 等分叉鏈花過，也會露出 [2][3]。
- BIP-360 仍是 Draft（0.13.0，2026-12-04），不含後量子簽章，也擋不住等待確認期間的攻擊 [3]。
- 12 月的大搬遷由交易所與託管商主導，不是散戶 [5]。

## 數據

- 露出供給：545 萬 BTC，占 27.1%（2026-12-26）；30 天減少 177 萬；結構性 186 萬，重複使用 359 萬 [1]
- Binance 約 506,400 BTC 搬到新冷錢包，2026-12-06 開始 [5]
- 破解 256 位元橢圓曲線：估計少於 50 萬個實體量子位元；公鑰出現後約 9 或 12 分鐘（2026-03，模型估計）[2]
- 手續費：1–2 sat/vB（2026-12-28 查 mempool.space API，會變動）

## 正反觀點

- 搬：Chaincode Labs 認為露出的資金可以立刻移到 P2PKH、P2SH、P2WPKH、P2WSH [7]；Nunchuk 建議先搬花過的地址 [8]。
- 不搬：Trezor（2026-05-11）認為不必恐慌或立即行動，避免重複使用地址即可 [9]。藏公鑰只是降低風險，花費時仍會短暫露出。

## 不確定之處

- NYT（The Block 2026-12-08 轉述）稱弱點在橢圓曲線密碼學，匿名來源對嚴重程度說法矛盾 [10]。
- 沒有公開證據顯示比特幣的 secp256k1 被破解。
- Glassnode 30 天數字隨日期不同（12-20 為 156 萬，12-26 為 177 萬），引用要附日期。
- mempool.space 查不到 xpub 外流或分叉鏈花費（推論）。「收到總額大於餘額＝花過」由介面欄位推得。

## Sources

1. Bitcoin quantum exposure dashboard，Glassnode，2026-12-26 — https://quantum.glassnode.com/
2. Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities，Google Quantum AI 等，2026-03-30 — https://arxiv.org/abs/2603.28846
3. BIP-360: Pay-to-Merkle-Root，0.13.0，2026-12-04 — https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki
4. Joint statement on post-quantum signature prioritization，2026-12-03 — https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166
5. 1.56 million BTC leaves quantum-exposed addresses，GNcrypto，2026-12-22 — https://www.gncrypto.news/news/1-56-million-btc-leaves-quantum-exposed-addresses/
6. Joint statement，Anthropic / OpenAI，2026-12-05 — https://www.anthropic.com/news/joint-statement-cryptography
7. Bitcoin and Quantum Computing，Chaincode Labs，2025-05 — https://chaincode.com/bitcoin-post-quantum.pdf
8. Reused address warning，Nunchuk，2026-12-23 — https://nunchuk.io/blog/reused-address-warning
9. Trezor，2026-05-11 — https://trezor.io/blog/news/Google-just-changed-the-quantum-deadline-Heres-what-it-means-for-your-bitcoin
10. The Block，2026-12-08 — https://www.theblock.co/news/web3/2026-12-08-anthropic-openai-weakness-elliptic-curve-cryptography-nyt-451185
11. Upbit warns of quantum wallet scams，Blockonomi，2026-12-11 — https://blockonomi.com/upbit-warns-of-quantum-wallet-scams-after-moving-bitcoin-to-new-cold-wallets/
