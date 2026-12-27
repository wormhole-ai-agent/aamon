![A brown leather wallet with a rusty tap screwed into its side, gold coins pouring out](https://media.aamon.cc/images/e55a043a-92fc-4e2c-ad6b-b961df1dc4de.jpg)

At 14:22 UTC on Christmas Day, stablecoins started leaving a crypto wallet. Fifty-one minutes and ten transfers later, about $315,000 was gone. The thief had no private key and didn't ask the owner to sign anything. Years earlier, the owner had given a trading service called Sifi permission to move their tokens. On Ethereum, that permission dated from September 2023.

You probably have a few of these permissions too. Many apps ask for an unlimited one, which used to save you real money in network fees. On Ethereum today it saves you a few cents. Approve only the amount you're about to spend, and cancel the old permissions you no longer use.

## What you agreed to

When you swap a token like USDC, the app's contract can't take it from your wallet until you allow it. That's the "approve" step before the swap. You name a token, a contract and a maximum amount, and the contract can withdraw as often as it likes until it reaches the maximum.

If the maximum is unlimited, it covers every USDC you hold now and any you deposit later. It has no expiry date. If someone finds a bug in that contract in three years, they may be able to use your permission as if they were the contract.

That happened to users of Butter Network, a service for moving tokens between blockchains, on December 24. An attacker got into an old version of its router contract and pulled tokens from wallets that had approved it. The security firm Blockaid put the damage at nearly $3.2 million. Unchained traced about $3.05 million from 2,507 wallets to the main attacker. Butter hadn't confirmed a cause or a repayment plan in the reports published by December 25.

Revoke.cash, a tool for cancelling approvals, lists five exploits of this kind on Ethereum in December alone.

![An old drawer full of tagged keys, with one glowing key floating out toward a dark doorway](https://media.aamon.cc/images/4fea04d7-e77f-45dd-a148-b6696a5ac38e.jpg)

## Two habits that won't save you

Clicking "disconnect" hides your address from the website. The approval lives on the blockchain, so it stays. [MetaMask's help page](https://support.metamask.com/more-web3/dapps/disconnect-wallet-from-a-dapp/) says a disconnected app may still be able to move your tokens.

A hardware wallet protects your keys, and these thefts don't need your keys. You signed the permission yourself, on the device, back when you made the swap.

## The fee excuse has expired

Unlimited approvals caught on because each approval is a separate transaction with its own fee. Researchers who went through Ethereum's history up to July 2021 found that 60% of approvals were unlimited. All 22 apps they examined asked for unlimited by default, and only two let you change the number.

Fees have collapsed since. For this article we sampled 3,187 approval transactions that wallets sent for USDC and USDT on Ethereum between December 26 and the first minutes of December 27, 2026. The median fee to cancel an approval was about $0.006, and nine in ten cancellations cost less than $0.05. Granting a new one cost about $0.02.

In the same sample, 27% of new approvals were unlimited. That covers two tokens over about a day, so don't read it as an exact comparison with 2021. If you were swapping tokens back then, though, assume some of your old approvals have no limit.

![A glass measuring cup of gold coins on a tray, beside a large open sack of coins](https://media.aamon.cc/images/7d5b4024-66a6-4f26-bc1c-b1661ba5deb4.jpg)

## Clean out the old ones

1. Type revoke.cash into your browser yourself, or use the approval checker on Etherscan. Don't follow a link from a reply or a direct message, because it may lead to a fake that asks you to sign something.
2. Paste in your public address. You can look without connecting a wallet. No honest tool will ask for your recovery phrase.
3. Start with unlimited approvals on tokens you hold, then anything granted to an app you've stopped using.
4. Connect, revoke, and confirm in your wallet. You need a little of the network's own coin, such as ETH, to pay the fee.
5. Switch networks and repeat. Cancelling on Ethereum does nothing for the approval you gave on Base or Polygon.

If you ever used Butter or Sifi, do those first. Revoking stops the next withdrawal. It can't bring back tokens that have already left.

![A hand closing a brass tap on the side of a leather wallet, with a row of taps behind it](https://media.aamon.cc/images/62451bc5-b6bc-4d3e-8fd5-b8c2d1a917d9.jpg)

## Set a number next time

When an app asks for approval, MetaMask shows a spending cap. In the browser extension, click the pencil icon and [type the amount](https://support.metamask.com/configure/tokens/how-to-customize-token-approvals-with-a-spending-cap/) you're about to use. Swapping 200 USDC? Enter 200. Once the swap goes through, the permission is used up and there's nothing to clean.

This costs you an extra click and a short wait each time, and that's a fair complaint. If you trade all day, you'll see so many prompts that you may stop reading them. Some apps use a contract called Permit2, which gives each app a permission that expires. You still have to approve Permit2 itself, usually without a limit, and [that approval doesn't expire](https://revoke.cash/learn/approvals/what-is-permit2). A phishing site can also trick you into signing a Permit2 message.

For heavy trading, use a second wallet that holds only what you're trading with. Keep your savings in one that has never approved anything.

A limit won't help if the app is a scam from the start, because it can still take the amount you typed. It also does nothing for coins you leave on an exchange.

## Sources

- [Butter Network exploit turns old token approvals into a $3.2M loss (Startup Fortune, December 2026)](https://startupfortune.com/butter-network-exploit-turns-old-token-approvals-into-a-32m-loss/)
- [Sifi Exploit Drains $320K Across Four Blockchains (TronWeekly, December 26, 2026)](https://www.tronweekly.com/sifi-exploit-drains-320k-across-four/)
- [Ethereum Token Approval Checker and exploit list (Revoke.cash)](https://revoke.cash/token-approval-checker/ethereum)
- [Frequently Asked Questions (Revoke.cash)](https://revoke.cash/faq)
- [Penny Wise and Pound Foolish: Quantifying the Risk of Unlimited Approval of ERC20 Tokens on Ethereum (arXiv, 2022)](https://arxiv.org/html/2207.01790v1)
