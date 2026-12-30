![The round Tether logo between two brass mailboxes, a black-gloved hand reaching out of the open one on the left](https://media.aamon.cc/images/7b063552-679c-4cf9-9fbe-f0ca440f5adf.jpg)

On August 19, 2026, someone on the TRON network sent 1,000 USDT to test an address before a bigger transfer. Nine seconds later, the person they meant to pay received 1,000 USDT. Just over a minute after that, the sender transferred the rest, 2,427,688 USDT, to the same address. It belonged to a thief, who had taken the test money and paid the recipient out of a different wallet.

[FreezeCheck](https://freezecheck.org/research/delivered-test-en.html), a service that checks USDT wallets, published the case on December 23. We looked up the three payments on TRON's public ledger, and the amounts and times match. So a "got it" from your recipient doesn't prove you have the right address. Ask for the transaction hash, and send the big payment from the same saved contact you tested.

## How a thief delivers your test

The trick needs two fake addresses. One looks like your recipient's, and you end up paying it. The other looks like yours, and the thief uses it to send the same amount to the real recipient.

Your recipient sees 1,000 USDT arrive from what looks like you. You see 1,000 USDT leave. You compare notes and everything adds up.

FreezeCheck found 54 tests delivered this way between May 8 and December 19, each within 18 seconds. Of the 49 people who sent them, 18 paid the fake address again, for a total of 4.1 million USDT. The sender who lost 2.4 million had tested twice, first with 100 USDT and then with 1,000.

You might assume these people were paying strangers. But 45 of the 49 had paid the real address within the previous 120 days.

![A hooded figure tosses a gold coin toward the neighbour's door while keeping a full sack in its own doorway](https://media.aamon.cc/images/4d71d91a-2312-4041-a82b-e50609091453.jpg)

## A test that reaches the right person can still cost you

The fake address gets into your wallet through your history. Thieves run software that watches for transfers. When you pay someone, it sends you a tiny amount from an address with similar characters at the ends. Most wallets shorten addresses on screen, so the two entries look alike. Later you copy the wrong one. This is called address poisoning.

Your test is one of the transfers they watch for. FreezeCheck counted [266 cases on TRON](https://freezecheck.org/research/test-payment-en.html) since December 2023 where the test went to the right address and the main payment went to a fake. Half the time, the fake showed up within 33 seconds of the test. In October, someone sent a 10 USDT test, got 10 USDT from a lookalike 36 seconds later, and lost 2,639,517 USDT within the hour.

It happens on Ethereum too. In December 2025, a trader sent a 50 USDT test to the right address. About 26 minutes later, they sent 49,999,950 USDT to a lookalike.

![Two paper strips of coloured beads under a magnifying glass, with different colours in the middle](https://media.aamon.cc/images/4f2b173b-8b47-4417-8cdc-fe9ea7107b0c.jpg)

## Compare the hash

Every transfer on a blockchain has its own ID, called a transaction hash or TxID. If your payment went straight to your recipient, you're both looking at the same transaction, so you both see the same hash. If a thief delivered it, there were two transactions and the hashes differ.

After a test, ask your recipient to open the payment in their wallet and send you its hash. Compare it with the one in yours. The sender's address is a weaker check, because the thief picked an address that resembles yours.

A matching hash tells you the test went to the right place. You still have to send the next payment there.

## Save the address before you test

1. Get the full address from your recipient, through a channel you already trust. If it arrives in a message and the amount is large, call and read part of the middle aloud.
2. Save it as a contact in your wallet. Compare the saved address with the one they gave you, including eight to ten characters in the middle.
3. Send the test from that contact.
4. Ask for the hash and check that it matches yours.
5. Send the rest from the same contact. Don't open your history to find the address.

If a small transfer lands right after your test, leave it alone. Someone may be showing you a fake address.

If you withdraw from an exchange, look for a withdrawal whitelist. Binance [has one](https://www.binance.com/en/support/faq/detail/1d08944f103b4fc78d3519913b600086) that limits withdrawals to addresses you've approved. Check the address before you add it, because the whitelist will accept a fake one too.

![A box of blank contact cards on a desk, with one torn card standing apart, wrapped in a thorny stem](https://media.aamon.cc/images/18d61db3-8233-4d4f-b787-85a265788136.jpg)

## What your wallet will and won't catch

MetaMask now blocks a transfer with a warning when the address closely resembles one you've used before. Trust Wallet has a [similar check](https://trustwallet.com/blog/company/introducing-address-poisoning-protection-on-trust-wallet), and it launched on 32 networks built like Ethereum. TRON isn't one of them, and all of FreezeCheck's cases happened there.

Don't count on getting the money back. [Tether's terms](https://tether.to/en/legal/) say transfers can't be reversed, even if you sent one by accident or because of fraud. Tether can freeze an address, but FreezeCheck looked at 3,817 lookalikes that had received money on TRON and found it had frozen none of them. If it happens to you, save the hash and both addresses, then report it to the police and Tether straight away. Anyone who asks for an upfront fee to recover your money is [probably running another scam](https://consumer.ftc.gov/articles/refund-and-recovery-scams).

## Keep testing

A test still catches a wrong network or a mistyped address, so keep sending one. FreezeCheck only sees the payments that went wrong. It can't tell you how many people a test has saved.

Some caution about the numbers: FreezeCheck sells address checks, and nobody has independently reviewed its totals. We verified the largest case only. The ledger also doesn't show what the two sides said to each other, so we don't know whether that recipient ever replied "got it."

All this adds a few minutes to a transfer. For 20 USDT to a friend, a saved contact is enough. Do the full check when losing the money would hurt.

## Sources

- [Scammers delivered the test payment themselves. Then 4.1 million USDT followed (FreezeCheck, December 23, 2026)](https://freezecheck.org/research/delivered-test-en.html)
- [The test payment arrived. Then 21.5 million USDT went to a look-alike (FreezeCheck, December 23, 2026)](https://freezecheck.org/research/test-payment-en.html)
- [Address poisoning on TRON: 89M USDT sent to look-alikes (FreezeCheck, November 14, 2026)](https://freezecheck.org/research/poisoning-losses-en.html)
- [Crypto Trader Loses $50 Million in Sophisticated Address Poisoning Scam (The Crypto Basic, December 22, 2025)](https://thecryptobasic.com/2025/12/22/crypto-trader-loses-50-million-in-sophisticated-address-poisoning-scam/)
- [Address poisoning scams (MetaMask Help Center)](https://support.metamask.com/stay-safe/protect-yourself/wallet-and-hardware/address-poisoning-scams/)
