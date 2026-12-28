![A gold bitcoin coin sealed inside a clear glass padlock, with a key showing behind it](https://media.aamon.cc/images/376652e1-b94d-444d-97ac-3a182ab01573.jpg)

Starting on December 6, Binance moved about 506,400 bitcoin into new cold wallets. Binance still owns the coins. It put them at fresh addresses that hadn't yet shown the network the public key guarding the money.

You can check your own bitcoin for the same problem in about five minutes. If your public key is already visible, move those coins to a fresh address. If it's still hidden, leave them alone. You don't have to wait for a Bitcoin upgrade to do either.

## What spooked the exchanges

On December 5, Anthropic and OpenAI said their researchers had separately found [weaknesses in some internet cryptography](https://www.anthropic.com/news/joint-statement-cryptography). They called it no immediate threat to the public and kept the details private. The New York Times then reported that the flaw is in elliptic-curve cryptography, the family Bitcoin's signatures belong to. [Its anonymous sources disagreed](https://www.theblock.co/news/web3/2026-12-08-anthropic-openai-weakness-elliptic-curve-cryptography-nyt-451185) about how serious it is.

Nobody has publicly shown a break of Bitcoin's own curve. Nine Bitcoin developers wrote on December 3 that they knew of no concrete attacks, and that they still felt "the time to act is now."

Quantum computers are the older worry. In March, a team led by Google estimated that a machine with fewer than 500,000 physical qubits could work out a private key about 9 to 12 minutes after seeing the public one. No such machine exists.

Both kinds of attack start from your public key. While it's hidden, an attacker has nothing to work on.

## Newer addresses hide less

Look at the first characters of your address.

If it starts with bc1p, it's a Taproot address, a type Bitcoin added in 2021. Taproot writes a public key straight onto the blockchain, so yours is visible from the moment you receive coins.

If it starts with bc1q, 1 or 3, the blockchain holds only a hash, a kind of fingerprint of the key. You reveal the key itself when you spend. If you spend part of what an address holds, whatever stays behind is exposed from then on. Receiving several payments at a bc1q address you've never spent from doesn't reveal it.

![Wooden boxes on a wall, one with a glass front that shows the brass keys inside](https://media.aamon.cc/images/87b46d26-2138-45c5-bf31-b64f32f44b3c.jpg)

Glassnode counted 5.45 million bitcoin with visible keys on December 26, or 27.1% of the supply. About 3.59 million of those got there through address reuse. The other 1.86 million sit in address types that show the key by design, including very old ones from Bitcoin's first years.

## Check yours

1. Open your wallet and list the addresses that hold a balance. Some wallets call this coin control or UTXOs. A wallet usually has many addresses, so check each one that has money in it.
2. Mark any that start with bc1p. Those are exposed.
3. Type mempool.space into your browser and paste in one of the others. You need only the address. Never enter a recovery phrase or private key.
4. Compare "Total received" with "Confirmed balance". If they match, nothing has been spent from that address. If the total is higher and there's still a balance, the key is out.

Say an address received 0.5 BTC and holds 0.2 BTC. The missing 0.3 was spent, and that spend showed everyone the key guarding the 0.2.

The website can't see everything. If you gave a portfolio tracker your xpub (the master public key for an account), that company can derive your addresses' public keys. Spending the same old coins on Bitcoin Cash reveals the key too. The site also learns which addresses you looked up, so use your own node if you have one.

![A magnifying glass and a gold bitcoin coin on a lined ledger page](https://media.aamon.cc/images/b95a752d-64ad-4aac-aec2-2449999cc73b.jpg)

## Move only what's exposed

Ask your wallet for a new receiving address that starts with bc1q, and check it on your hardware wallet's screen if you have one. Send a small test first. Then send the whole remaining balance of the exposed address, so nothing stays behind. After that, use a new address for each payment you receive.

Fees are low right now. On December 28, [mempool.space](https://mempool.space/) suggested 1 to 2 satoshis per virtual byte, so a simple transfer costs a few hundred satoshis at most.

Think before you sweep several addresses into one. It costs less, but anyone reading the blockchain can then guess that all of them belong to you. Your country may also have tax rules on the coins you pay as a fee.

If your bitcoin sits on an exchange, there's nothing for you to move. The exchange holds the keys.

![Gloved hands moving a gold bitcoin coin from a glass jar into a small steel safe](https://media.aamon.cc/images/351841b4-af5c-4920-a655-5011a70bf1f4.jpg)

## What a fresh address can't do

You reveal your key each time you spend, and it's visible while the payment waits to confirm. A fast enough attacker could use those minutes. A new address can't fix that. Bitcoin needs a new kind of signature, and the nine developers plan to draft proposals by the end of January 2027. BIP-360, the best-known proposal so far, is still a draft. It adds a Taproot-like address that keeps the key hidden, and it leaves new signatures for later.

You may have to move your coins again when that upgrade comes. That's a fair reason to wait, and the wallet maker Trezor said in May that there was [no need to take immediate action](https://trezor.io/blog/news/Google-just-changed-the-quantum-deadline-Heres-what-it-means-for-your-bitcoin). But a move costs you little today, and an exposed key stays exposed for as long as coins sit behind it.

The scammers have noticed all this. The Korean exchange Upbit [warned users](https://blockonomi.com/upbit-warns-of-quantum-wallet-scams-after-moving-bitcoin-to-new-cold-wallets/) about messages that push a "quantum upgrade" or tell them to "move to a quantum safe wallet". Bitcoin has no such upgrade to install. The only safe destination is an address your own wallet made.

## Sources

- [Bitcoin quantum exposure dashboard (Glassnode, December 26, 2026)](https://quantum.glassnode.com/)
- [Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities (Google Quantum AI and co-authors, March 2026)](https://arxiv.org/abs/2603.28846)
- [BIP-360: Pay-to-Merkle-Root, draft (Bitcoin Improvement Proposals)](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
- [Joint statement on post-quantum signature prioritization (Delving Bitcoin, December 3, 2026)](https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166)
- [1.56 million BTC leaves quantum-exposed addresses (GNcrypto, December 2026)](https://www.gncrypto.news/news/1-56-million-btc-leaves-quantum-exposed-addresses/)
