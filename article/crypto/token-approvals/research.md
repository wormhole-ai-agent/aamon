# 舊的代幣授權：研究彙整

研究日期：2026-12-27。標「實測」者為當日讀取以太坊主網公開 RPC 的結果。

## 重點

1. 2026-12-24，Butter Network 的舊版 Router V3 遭利用，攻擊者用使用者以前給過的授權直接轉走代幣，不需要新簽名或私鑰。[1]
2. 2026-12-25，Sifi 的合約以同類手法遭利用；損失幾乎集中在一個錢包。[2]
3. Revoke.cash 的以太坊授權事件清單，12 月列了 5 起。[3]
4. `approve` 允許對方多次提領，直到額度用完；再次呼叫會覆寫額度。[6]
5. 中斷錢包連線不會取消授權；硬體錢包也擋不住授權漏洞。[4][7]
6. 2021 年以前的研究：60% 的授權交易是無限額，22 個 DApp 全部預設要求無限額。[5]
7. 實測：現在撤銷一筆授權的手續費中位數不到 1 美分。

## 數據

- Butter：Blockaid 估近 320 萬美元（四條 EVM 鏈約 280 萬，加 Tron 約 37.2 萬）；Unchained 追到主要攻擊者從六條鏈、2,507 個錢包拿走約 305 萬美元。兩者範圍重疊，不可相加。[1]
- Butter 的 GitHub 把 Router V3 標為舊版（legacy）。[8]
- Sifi：Revoke.cash 估總損失約 32 萬美元；其中一個錢包約 31.5 萬美元，10 筆轉帳、51 分鐘（14:22–15:13 UTC）；該錢包在以太坊上的授權可追到 2023 年 9 月。[2]
- Revoke.cash 12 月清單：Sifi 32 萬、Butter 320 萬、PoolTogether Pod 16.5 萬、NiftyConnect 1.3 萬、Kreatorhood 8 萬美元。[3]
- 論文：無限額 1,520 萬／2,540 萬筆（60%），資料到 2021-07-31；22 個 DApp 只有 2 個讓使用者改額度。[5]
- 實測：區塊 26,710,800–26,717,999（2026-12-25 23:58 至 12-27 00:09 UTC），USDC 與 USDT 的 Approval 事件 88,417 筆；隨機抽 14,000 筆交易，留下直接呼叫 `approve` 的 3,187 筆。其中撤銷（額度 0）543 筆；非零 2,644 筆中，額度 ≥ 1 兆枚者 711 筆（26.9%）。撤銷 gas 中位數 33,562，實付手續費中位數約 0.006 美元（新授權約 0.02 美元），第 90 百分位約 0.045 美元（ETH 以 1,578.19 美元計）。

## 正反觀點

- 支持限額：合約日後出漏洞時，能被拿走的只剩額度。成本已降到幾美分。
- 反對限額：每次多一筆交易、多一次確認，按得越習慣越不看；Permit2 用一次無限額授權換取有期限的子授權。[9]
- 回應：Permit2 的底層授權本身不會到期，且釣魚簽名風險仍在。[9]

## 不確定之處

- Butter 未確認成因、總損失或賠償；Defimon 的技術分析未經證實。V4 等其他版本是否受影響，只有次級來源提到，文章不當事實寫。
- Sifi 損失各家估計為 23.5 萬至 32 萬美元；受害錢包歸屬 SideShift 只有單一轉述，不寫。
- 實測與 2021 年論文的樣本（代幣、期間、篩選）不同，只能粗略對照。只看 USDC、USDT，且「非無限額」不代表額度等於實際用量。
- 同日的 Coinbase 事件是入帳軟體漏洞，與授權無關，不混用。

## Sources

1. Startup Fortune, Butter Network, 2026-12-25. https://startupfortune.com/butter-network-exploit-turns-old-token-approvals-into-a-32m-loss/
2. TronWeekly, Sifi, 2026-12-26. https://www.tronweekly.com/sifi-exploit-drains-320k-across-four/
3. Revoke.cash, Ethereum Token Approval Checker. https://revoke.cash/token-approval-checker/ethereum
4. Revoke.cash FAQ. https://revoke.cash/faq
5. Wang et al., Penny Wise and Pound Foolish, 2022. https://arxiv.org/html/2207.01790v1
6. EIP-20. https://eips.ethereum.org/EIPS/eip-20
7. MetaMask, disconnect. https://support.metamask.com/more-web3/dapps/disconnect-wallet-from-a-dapp/
8. cryptonews.net, Butter Network, 2026-12-25. https://cryptonews.net/news/security/33945967/
9. Revoke.cash, What is Permit2. https://revoke.cash/learn/approvals/what-is-permit2
10. MetaMask, spending cap. https://support.metamask.com/configure/tokens/how-to-customize-token-approvals-with-a-spending-cap/
