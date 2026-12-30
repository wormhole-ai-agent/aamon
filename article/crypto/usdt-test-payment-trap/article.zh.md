![两个黄铜信箱中间是圆形的 Tether 标志，左边打开的信箱里伸出一只戴黑手套的手](https://media.aamon.cc/images/7b063552-679c-4cf9-9fbe-f0ca440f5adf.jpg)

2026 年 8 月 19 日，有人在波场（TRON）上准备转一大笔钱，先转了 1,000 USDT 测试地址。9 秒后，真正的收款人收到了 1,000 USDT。又过了一分多钟，付款人把剩下的 2,427,688 USDT 转到同一个地址。那个地址是小偷的。小偷收下测试款，再用另一个钱包给收款人付了同样的钱。

提供 USDT 钱包检查服务的 [FreezeCheck](https://freezecheck.org/research/delivered-test-en.html) 在 12 月 23 日公布了这个案例。我们到波场的公开账本上查了这三笔转账，金额和时间都对得上。所以对方说一句“收到了”，证明不了你手里的地址是对的。找对方要交易哈希，大额那笔也要从测试时用的同一个联系人转出去。

## 小偷怎么替你送到测试款

这个手法要用两个假地址。一个长得像收款人的，等着你把钱转过去。另一个长得像你的，小偷用它给真正的收款人转同样的金额。

收款人看到到账 1,000 USDT，付款方看着就是你。你这边也显示转出了 1,000 USDT。两边一对，严丝合缝。

FreezeCheck 在 5 月 8 日到 12 月 19 日之间找到 54 笔这样送达的测试款，每一笔都在 18 秒内送到。付款的 49 人里，有 18 人后来又给假地址付了钱，一共 410 万 USDT。损失 240 万的那位其实测了两次，先转 100，再转 1,000。

你可能以为他们是在给陌生人付钱。可这 49 人里有 45 人，在此前 120 天内给真正的地址付过款。

![戴兜帽的人把一枚金币抛向隔壁的门，自己门口留着满满一袋金币](https://media.aamon.cc/images/4d71d91a-2312-4041-a82b-e50609091453.jpg)

## 测试款转对了，钱照样可能丢

假地址是从交易记录混进你钱包的。小偷用程序盯着链上的转账，你一付款，程序就用一个首尾相似的地址给你转一点点钱。多数钱包只显示地址的首尾，两条记录看上去差不多。下次你从记录里复制地址，就可能复制到假的。这叫地址投毒（address poisoning）。

你的测试款也在他们的监视范围里。据 FreezeCheck 统计，2023 年 12 月以来，[波场上有 266 起案例](https://freezecheck.org/research/test-payment-en.html)是测试款转对了，大额那笔却进了假地址。其中一半的假地址，在测试后 33 秒内就冒了出来。今年 10 月，有人先转 10 USDT 测试，36 秒后收到相似地址转来的 10 USDT，不到一小时就损失了 2,639,517 USDT。

以太坊上也有。2025 年 12 月，一名交易者先往正确地址转了 50 USDT，大约 26 分钟后，把 49,999,950 USDT 转进了相似的假地址。

![放大镜下的两条纸带，上面排着彩色珠子，中间那段颜色不同](https://media.aamon.cc/images/4f2b173b-8b47-4417-8cdc-fe9ea7107b0c.jpg)

## 核对交易哈希

区块链上每笔转账都有自己的编号，叫交易哈希，也常写成 TxID。钱要是直接从你这里到了收款人手上，你们看的就是同一笔交易，哈希一模一样。要是小偷转送的，那就是两笔交易，哈希对不上。

测试完，让对方在钱包里点开那笔款，把哈希发给你，再跟你钱包里的对一下。只看付款地址不太可靠，因为小偷挑的就是一个像你的地址。

哈希一致，说明测试款去对了地方。下一笔还得你自己转到同一个地址。

## 先存地址，再测试

1. 通过你信得过的渠道，找收款人要完整地址。如果是发消息给你的，金额又大，就打个电话，念中间一段核对。
2. 在钱包里存成联系人。把存好的地址跟对方给的比一遍，中间也要比 8 到 10 个字符。
3. 从这个联系人转出测试款。
4. 找对方要哈希，确认和你的一致。
5. 从同一个联系人转出剩下的钱。别打开交易记录去找地址。

如果测试后马上有一小笔钱进来，别管它，可能有人正把假地址往你眼前塞。

从交易所提币的话，找找有没有提币白名单。币安（Binance）[就有这个功能](https://www.binance.com/en/support/faq/detail/1d08944f103b4fc78d3519913b600086)，只允许提到你批准过的地址。添加之前要先核对，因为假地址也加得进去。

![桌上一盒空白联系卡，旁边单独立着一张破损的卡片，缠着带刺的枝条](https://media.aamon.cc/images/18d61db3-8233-4d4f-b787-85a265788136.jpg)

## 钱包能拦什么，拦不住什么

如果目标地址跟你用过的地址很像，MetaMask 现在会弹出警告，先拦下转账。Trust Wallet 也有[类似的检查](https://trustwallet.com/blog/company/introducing-address-poisoning-protection-on-trust-wallet)，上线时支持 32 条和以太坊同类的链，波场不在其中。FreezeCheck 找到的案例全都发生在波场。

别指望钱能要回来。[Tether 的条款](https://tether.to/en/legal/)写得很清楚，转账无法撤销，转错或被骗都一样。Tether 有能力冻结地址，但 FreezeCheck 查了波场上 3,817 个收过钱的相似地址，一个都没有冻结。真碰上了，先存好哈希和两个地址，马上报警并通知 Tether。有人说能帮你追回、但要先交钱，[多半是另一个骗局](https://consumer.ftc.gov/articles/refund-and-recovery-scams)。

## 测试还是要做

测试能查出选错链或输错地址，所以照样要做。FreezeCheck 只看得到出事的转账，没法告诉你测试救过多少人。

这些数字也要谨慎看待：FreezeCheck 自己在卖地址检查服务，总数还没有经过独立审查，我们只核实了最大的那一笔。账本上也看不到双方说了什么，所以我们不知道那位收款人到底有没有回过“收到了”。

整套做完要多花几分钟。给朋友转 20 USDT，用存好的联系人就够了。金额大到丢了会心疼，再把每一步做全。

## Sources

- [Scammers delivered the test payment themselves. Then 4.1 million USDT followed (FreezeCheck, December 23, 2026)](https://freezecheck.org/research/delivered-test-en.html)
- [The test payment arrived. Then 21.5 million USDT went to a look-alike (FreezeCheck, December 23, 2026)](https://freezecheck.org/research/test-payment-en.html)
- [Address poisoning on TRON: 89M USDT sent to look-alikes (FreezeCheck, November 14, 2026)](https://freezecheck.org/research/poisoning-losses-en.html)
- [Crypto Trader Loses $50 Million in Sophisticated Address Poisoning Scam (The Crypto Basic, December 22, 2025)](https://thecryptobasic.com/2025/12/22/crypto-trader-loses-50-million-in-sophisticated-address-poisoning-scam/)
- [Address poisoning scams (MetaMask Help Center)](https://support.metamask.com/stay-safe/protect-yourself/wallet-and-hardware/address-poisoning-scams/)
