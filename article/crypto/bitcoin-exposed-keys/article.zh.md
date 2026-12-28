![透明玻璃挂锁里封着一枚比特币金币，后面露出一把钥匙](https://media.aamon.cc/images/376652e1-b94d-444d-97ac-3a182ab01573.jpg)

从 12 月 6 日起，币安（Binance）把约 506,400 枚比特币转进了新的冷钱包。币还是币安的，只是换到了全新的地址。看守这笔钱的公钥，在新地址上还没有公开过。

你可以花五分钟左右，查查自己的比特币有没有同样的问题。公钥已经露出来，就把那些币转到新地址；还藏着，就放着别动。这两件事都不用等比特币升级。

## 交易所在怕什么

12 月 5 日，Anthropic 和 OpenAI 表示，两家的研究人员各自发现[部分互联网密码学存在弱点](https://www.anthropic.com/news/joint-statement-cryptography)。他们说这对公众没有直接威胁，也没有公开细节。随后《纽约时报》报道，问题出在椭圆曲线密码学，比特币的签名就属于这一类。至于有多严重，[匿名消息人士的说法互相矛盾](https://www.theblock.co/news/web3/2026-12-08-anthropic-openai-weakness-elliptic-curve-cryptography-nyt-451185)。

目前没有人公开证明比特币用的那条曲线已被破解。九位比特币开发者 12 月 3 日发文，说他们不知道有任何具体攻击，但仍认为“现在就该行动”。

量子计算机是更早就有的担忧。谷歌牵头的团队今年 3 月估计，一台不到 50 万个物理量子比特的机器，看到公钥后大约 9 到 12 分钟就能算出私钥。这种机器还不存在。

这两种攻击都得先拿到你的公钥。公钥还藏着，攻击者就没处下手。

## 新格式的地址，反而藏得少

先看你的地址开头是什么。

bc1p 开头的是 Taproot 地址，比特币 2021 年才加入的格式。Taproot 会把公钥直接写在区块链上，所以你一收到币，公钥就公开了。

bc1q、1 或 3 开头的地址，链上只存公钥的哈希值，类似指纹。等你花钱时，公钥才会亮出来。要是只花掉地址里的一部分，剩下的币从此就暴露了。一个从没花过钱的 bc1q 地址，多收几笔款并不会泄露公钥。

![墙上的一排木盒，其中一个正面是玻璃，能看到里面的黄铜钥匙](https://media.aamon.cc/images/87b46d26-2138-45c5-bf31-b64f32f44b3c.jpg)

据 Glassnode 统计，12 月 26 日有 545 万枚比特币的公钥已经公开，占总供应量的 27.1%。其中约 359 万枚是重复使用地址造成的。另外 186 万枚放在本来就会露出公钥的地址格式里，包括比特币最初几年的老地址。

## 查一下你的地址

1. 打开钱包，列出还有余额的地址。有些钱包把这个功能叫 coin control 或 UTXO。一个钱包通常有很多地址，有钱的每个都要查。
2. 把 bc1p 开头的标出来，这些已经露出公钥。
3. 在浏览器里输入 mempool.space，粘贴其他地址。只需要地址，千万别输入助记词或私钥。
4. 比较“Total received”（收到总额）和“Confirmed balance”（已确认余额）。两个数一样，说明这个地址没花过钱。如果收到总额更大，里面又还有余额，公钥就已经公开了。

假设某个地址总共收过 0.5 BTC，现在剩 0.2 BTC。少掉的 0.3 是花出去的，那次花费已经让所有人看到看守这 0.2 的公钥。

有些情况网站查不出来。如果你把 xpub（账户的主公钥）交给资产追踪应用，那家公司就能推算出你各个地址的公钥。同一批旧币在 Bitcoin Cash 上花过，公钥也会公开。另外，网站会知道你查了哪些地址，有自己的节点就用自己的。

![放大镜和一枚比特币金币，放在有横线的账本上](https://media.aamon.cc/images/b95a752d-64ad-4aac-aec2-2449999cc73b.jpg)

## 只转露出来的

在钱包里生成一个 bc1q 开头的新收款地址；有硬件钱包的话，在它的屏幕上核对一遍。先转一小笔试试，再把旧地址剩下的余额全部转走，一点都别留。以后每次收款都换新地址。

现在手续费很低。12 月 28 日 [mempool.space](https://mempool.space/) 建议的费率是每 vByte 1 到 2 聪（satoshi），一笔简单转账最多几百聪。

要把好几个地址的币并成一个，先想清楚。这样更省钱，但看得到区块链的人都能猜出这些地址是同一个人的。拿来付手续费的币，在你所在的国家也可能有税务规定。

如果你的比特币放在交易所，就没什么要转的，因为私钥在交易所手里。

![戴手套的手把一枚比特币金币从玻璃罐移到小型钢制保险箱](https://media.aamon.cc/images/351841b4-af5c-4920-a655-5011a70bf1f4.jpg)

## 换新地址也挡不住的事

你每次花钱都会亮出公钥，等待确认的那段时间，谁都看得到。攻击者够快的话，就能利用这几分钟。这个问题换地址解决不了，比特币需要新的签名方式。那九位开发者打算在 2027 年 1 月底前拿出草案。目前最有名的提案 BIP-360 也还是草案，它新增一种类似 Taproot、但会把公钥藏起来的地址，新签名则留到以后处理。

等到真的升级，你可能还得再转一次。想等到那时候也有道理，硬件钱包厂商 Trezor 5 月就说[不需要立刻行动](https://trezor.io/blog/news/Google-just-changed-the-quantum-deadline-Heres-what-it-means-for-your-bitcoin)。不过现在转一次花不了多少钱，而公钥一旦露出，只要币还在原地，就会一直暴露。

骗子也盯上了这件事。韩国交易所 Upbit [提醒用户](https://blockonomi.com/upbit-warns-of-quantum-wallet-scams-after-moving-bitcoin-to-new-cold-wallets/)，有人发消息推销“量子升级”，或者叫你“转到量子安全钱包”。比特币现在没有这种升级可装。要转，就只转到你自己钱包生成的地址。

## Sources

- [Bitcoin quantum exposure dashboard (Glassnode, December 26, 2026)](https://quantum.glassnode.com/)
- [Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities (Google Quantum AI and co-authors, March 2026)](https://arxiv.org/abs/2603.28846)
- [BIP-360: Pay-to-Merkle-Root, draft (Bitcoin Improvement Proposals)](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
- [Joint statement on post-quantum signature prioritization (Delving Bitcoin, December 3, 2026)](https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166)
- [1.56 million BTC leaves quantum-exposed addresses (GNcrypto, December 2026)](https://www.gncrypto.news/news/1-56-million-btc-leaves-quantum-exposed-addresses/)
