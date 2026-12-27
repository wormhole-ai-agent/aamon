![棕色皮夹侧面装着生锈的水龙头，金币不停往外流](https://media.aamon.cc/images/e55a043a-92fc-4e2c-ad6b-b961df1dc4de.jpg)

圣诞节当天 14:22（UTC），一个加密货币钱包里的稳定币开始往外流。51 分钟、10 笔转账之后，大约 31.5 万美元没了。小偷手里没有私钥，也没让钱包主人签任何东西。原来钱包主人几年前用过交易服务 Sifi，允许它动用自己的代币。以太坊上的那笔授权，可以追溯到 2023 年 9 月。

你的钱包里多半也躺着几笔这样的授权。很多应用一上来就要无限额度，以前这样确实能省下不少手续费，如今在以太坊上只省几美分。以后要用多少就授权多少，不再用的旧授权全部撤掉。

## 你当初同意了什么

拿 USDC 这类代币去兑换时，要先经过你同意，应用的合约才能从钱包取款。兑换前那一步“授权”（approve）就是干这个的。你指定代币、合约和金额上限，额度用完之前，合约想取几次都行。

如果上限是无限，你现在持有的 USDC 和以后存进来的都算在内，而且没有到期日。三年后要是有人在合约里找到漏洞，就可能冒用合约的身份，动用你给过的授权。

12 月 24 日，跨链服务 Butter Network 的用户就碰上了。攻击者利用旧版路由合约的漏洞，从授权过它的钱包里把代币转走。安全公司 Blockaid 估计损失接近 320 万美元，Unchained 则追查到主要攻击者从 2,507 个钱包拿走约 305 万美元。截至 12 月 25 日的报道，Butter 还没证实原因，也没公布赔偿方案。

撤销授权的工具 Revoke.cash 列了一份清单，光是 12 月，以太坊上就有 5 起这类事件。

![旧抽屉里塞满挂着标签的钥匙，其中一把发着光，飘向漆黑的门口](https://media.aamon.cc/images/4fea04d7-e77f-45dd-a148-b6696a5ac38e.jpg)

## 这两招挡不住

点了“断开连接”，网站只是看不到你的地址。授权记在区块链上，照样有效。[MetaMask 的帮助页](https://support.metamask.com/more-web3/dapps/disconnect-wallet-from-a-dapp/)也写了，断开之后，应用仍可能动得了你的代币。

硬件钱包保护的是私钥，这类盗窃却用不着私钥。当初兑换时，是你自己在设备上签下授权的。

## 省手续费的理由过期了

每授权一次就是一笔交易，要另付手续费，所以大家习惯一次给到无限额度。有研究人员翻遍以太坊截至 2021 年 7 月的记录，发现 60% 的授权都是无限额度。他们检查的 22 个应用全都默认要求无限额度，只有 2 个允许你改数字。

后来手续费大跌。为了这篇文章，我们抽查了 2026 年 12 月 26 日到 27 日最初几分钟（UTC）之间，钱包在以太坊上为 USDC 和 USDT 发出的 3,187 笔授权交易。撤销一笔授权的手续费中位数约 0.006 美元，十笔里有九笔不到 0.05 美元。新授权一笔则约 0.02 美元。

同一批样本里，新给的授权有 27% 是无限额度。这里只看两种代币、一天左右的数据，不能直接拿去和 2021 年比。但如果你当年就在换币，最好假设自己有些旧授权没设上限。

![托盘上的玻璃量杯装着金币，旁边是一大袋敞开的金币](https://media.aamon.cc/images/7d5b4024-66a6-4f26-bc1c-b1661ba5deb4.jpg)

## 把旧的清掉

1. 自己在浏览器里输入 revoke.cash，或用 Etherscan 的授权检查工具。别点评论或私信里的链接，那可能是骗你签名的假网站。
2. 粘贴你的公开地址，不连钱包也能查。正经工具不会找你要助记词。
3. 先处理手里还有的代币，看哪些给了无限额度，再处理已经不用的应用。
4. 连接钱包，点撤销，再到钱包里确认。手续费要用该网络自己的币支付，比如 ETH，记得留一点。
5. 切换到其他网络，再做一遍。在以太坊上撤销，不影响你在 Base 或 Polygon 上给过的授权。

用过 Butter 或 Sifi 的人，先撤这两个。撤销能挡住下一次取款，已经被转走的代币追不回来。

![一只手关上皮夹侧面的黄铜水龙头，后面还有一整排水龙头](https://media.aamon.cc/images/62451bc5-b6bc-4d3e-8fd5-b8c2d1a917d9.jpg)

## 下次自己填数字

应用要求授权时，MetaMask 会显示支出上限（spending cap）。在浏览器扩展里，点铅笔图标就能[填入这次要用的数量](https://support.metamask.com/configure/tokens/how-to-customize-token-approvals-with-a-spending-cap/)。要换 200 USDC，就填 200。兑换完成，额度也正好用完，没有东西要清理。

代价是每次多点一下、多等一会儿，嫌麻烦很合理。如果你整天都在交易，确认窗口弹个不停，最后可能看都不看。有些应用改用 Permit2 合约，给每个应用的授权都有期限。不过你还是得先授权 Permit2 本身，通常是无限额度，而且[这笔授权不会到期](https://revoke.cash/learn/approvals/what-is-permit2)。钓鱼网站也可能骗你签下 Permit2 消息。

交易频繁的话，另开一个钱包，只放要拿来交易的钱。长期存放的资产，放在从来没给过授权的钱包里。

如果应用从一开始就是骗局，设上限也救不了你填的那笔钱。放在交易所的币，也不在它的保护范围内。

## Sources

- [Butter Network exploit turns old token approvals into a $3.2M loss (Startup Fortune, December 2026)](https://startupfortune.com/butter-network-exploit-turns-old-token-approvals-into-a-32m-loss/)
- [Sifi Exploit Drains $320K Across Four Blockchains (TronWeekly, December 26, 2026)](https://www.tronweekly.com/sifi-exploit-drains-320k-across-four/)
- [Ethereum Token Approval Checker and exploit list (Revoke.cash)](https://revoke.cash/token-approval-checker/ethereum)
- [Frequently Asked Questions (Revoke.cash)](https://revoke.cash/faq)
- [Penny Wise and Pound Foolish: Quantifying the Risk of Unlimited Approval of ERC20 Tokens on Ethereum (arXiv, 2022)](https://arxiv.org/html/2207.01790v1)
