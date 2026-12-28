![透明玻璃掛鎖裡封著一枚比特幣金幣，後面露出一把鑰匙](https://media.aamon.cc/images/376652e1-b94d-444d-97ac-3a182ab01573.jpg)

幣安（Binance）從 12 月 6 日開始，把約 506,400 枚比特幣搬進新的冷錢包。幣還是幣安的，只是換到了全新的地址。負責看守這筆錢的公鑰，在新地址上還沒有公開過。

你可以花五分鐘左右，查查自己的比特幣有沒有同樣的問題。公鑰已經露出來，就把那些幣搬到新地址；還藏著，就放著別動。這兩件事都不用等比特幣升級。

## 交易所在怕什麼

12 月 5 日，Anthropic 和 OpenAI 表示，兩家的研究人員各自發現[部分網路密碼學有弱點](https://www.anthropic.com/news/joint-statement-cryptography)。他們說這對大眾沒有立即威脅，也沒有公開細節。接著《紐約時報》報導，問題出在橢圓曲線密碼學，比特幣的簽章就屬於這一類。至於有多嚴重，[匿名消息來源的說法互相矛盾](https://www.theblock.co/news/web3/2026-12-08-anthropic-openai-weakness-elliptic-curve-cryptography-nyt-451185)。

目前沒有人公開證明比特幣用的那條曲線已經被破解。九位比特幣開發者 12 月 3 日發文，說他們不知道有任何具體攻擊，但仍認為「現在就該行動」。

量子電腦則是更早就有的擔憂。Google 帶領的團隊今年 3 月估計，一台不到 50 萬個實體量子位元的機器，看到公鑰後大約 9 到 12 分鐘就能算出私鑰。這種機器還不存在。

這兩種攻擊都要先拿到你的公鑰。公鑰還藏著，攻擊者就無從下手。

## 新格式的地址，反而藏得少

先看你的地址開頭是什麼。

bc1p 開頭的是 Taproot 地址，比特幣 2021 年才加入的格式。Taproot 會把公鑰直接寫在區塊鏈上，所以你一收到幣，公鑰就公開了。

bc1q、1 或 3 開頭的地址，鏈上只存公鑰的雜湊值，類似指紋。等你花錢時，公鑰才會亮出來。如果只花掉地址裡的一部分，剩下的幣從此就暴露了。一個從沒花過錢的 bc1q 地址，多收幾筆款並不會洩漏公鑰。

![牆上的一排木盒，其中一個正面是玻璃，看得到裡面的黃銅鑰匙](https://media.aamon.cc/images/87b46d26-2138-45c5-bf31-b64f32f44b3c.jpg)

Glassnode 統計，12 月 26 日有 545 萬枚比特幣的公鑰已經公開，占總供給量的 27.1%。其中約 359 萬枚是重複使用地址造成的。另外 186 萬枚放在本來就會露出公鑰的地址格式裡，包括比特幣最初幾年的老地址。

## 查一下你的地址

1. 打開錢包，列出還有餘額的地址。有些錢包把這個功能叫 coin control 或 UTXO。一個錢包通常有很多地址，有錢的每個都要查。
2. 把 bc1p 開頭的標出來，這些已經露出公鑰。
3. 在瀏覽器輸入 mempool.space，貼上其他地址。只需要貼地址，絕對不要輸入助記詞或私鑰。
4. 比較「Total received」（收到總額）和「Confirmed balance」（已確認餘額）。兩個數字一樣，代表這個地址沒花過錢。如果收到總額比較大，裡面又還有餘額，公鑰就已經公開了。

假設某個地址總共收過 0.5 BTC，現在剩 0.2 BTC。少掉的 0.3 是花出去的，那次花費已經讓所有人看到看守這 0.2 的公鑰。

有些情況網站查不到。如果你把 xpub（帳戶的主公鑰）交給資產追蹤 App，那家公司就能推算出你各個地址的公鑰。同一批舊幣在 Bitcoin Cash 上花過，公鑰也會公開。另外，網站會知道你查了哪些地址，有自己的節點就用自己的。

![放大鏡和一枚比特幣金幣，放在有橫線的帳本上](https://media.aamon.cc/images/b95a752d-64ad-4aac-aec2-2449999cc73b.jpg)

## 只搬露出來的

在錢包裡產生一個 bc1q 開頭的新收款地址；有硬體錢包的話，在它的螢幕上核對一次。先轉一小筆測試，再把舊地址剩下的餘額全部轉走，一點都別留。之後每次收款都換新地址。

現在手續費很低。12 月 28 日 [mempool.space](https://mempool.space/) 建議的費率是每 vByte 1 到 2 聰（satoshi），一筆簡單轉帳最多幾百聰。

要把好幾個地址的幣併成一個，先想清楚。這樣比較省錢，但看得到區塊鏈的人都能猜出這些地址是同一個人的。拿來付手續費的幣，在你的國家也可能有稅務規定。

如果你的比特幣放在交易所，就沒有東西要搬，因為私鑰在交易所手上。

![戴手套的手把一枚比特幣金幣從玻璃罐移到小型鋼製保險箱](https://media.aamon.cc/images/351841b4-af5c-4920-a655-5011a70bf1f4.jpg)

## 換新地址也擋不住的事

你每次花錢都會亮出公鑰，等待確認的那段時間，誰都看得到。攻擊者夠快的話，就能利用這幾分鐘。這個問題換地址解決不了，比特幣需要新的簽章方式。那九位開發者打算在 2027 年 1 月底前提出草案。目前最知名的提案 BIP-360 也還是草案，它新增一種類似 Taproot、但會把公鑰藏起來的地址，新簽章則留到以後處理。

等到真的升級，你可能還得再搬一次。想等到那時候也有道理，硬體錢包廠商 Trezor 5 月就說[不需要立刻行動](https://trezor.io/blog/news/Google-just-changed-the-quantum-deadline-Heres-what-it-means-for-your-bitcoin)。不過現在搬一次花不了多少錢，而公鑰一旦露出，只要幣還在原地，就會一直暴露。

詐騙集團也盯上了這件事。韓國交易所 Upbit [提醒用戶](https://blockonomi.com/upbit-warns-of-quantum-wallet-scams-after-moving-bitcoin-to-new-cold-wallets/)，有人發訊息推銷「量子升級」，或叫你「搬到量子安全錢包」。比特幣現在沒有這種升級可以裝。要搬，就只搬到你自己錢包產生的地址。

## Sources

- [Bitcoin quantum exposure dashboard (Glassnode, December 26, 2026)](https://quantum.glassnode.com/)
- [Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities (Google Quantum AI and co-authors, March 2026)](https://arxiv.org/abs/2603.28846)
- [BIP-360: Pay-to-Merkle-Root, draft (Bitcoin Improvement Proposals)](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
- [Joint statement on post-quantum signature prioritization (Delving Bitcoin, December 3, 2026)](https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166)
- [1.56 million BTC leaves quantum-exposed addresses (GNcrypto, December 2026)](https://www.gncrypto.news/news/1-56-million-btc-leaves-quantum-exposed-addresses/)
