# Bitcoin Technical Foundations (notes as of 2026-12-21)

Data-freshness warning: BTC price was about $46.7k on 2026-12-14 (Hashrate Index) vs about $65k on 2026-08-08 (The Block). Several network statistics below are mid/late-2026 snapshots, not December. Lightning figures in particular differ by tracker.

## 1. Blockchain structure, blocks, Merkle trees, 10-minute target, size/weight limits

### Takeaway

A block is an 80-byte header committing to the previous header and to a Merkle root of all transactions. Headers are chained by hash. The difficulty target is retuned every 2016 blocks to hold about 10 minutes per block. SegWit replaced the 1 MB size cap with a 4,000,000 weight-unit cap.

### Cited Findings

- Block header is 80 bytes: version (4), previous block header hash (32), Merkle root (32), time (4), nBits (4), nonce (4). — [Bitcoin Developer Reference: Block Chain](https://developer.bitcoin.org/reference/block_chain.html)
- The target is a 256-bit integer and the header hash must be at or below it. nBits stores it in compact form. Difficulty 1 is nBits 0x1d00ffff. — [Developer Reference](https://developer.bitcoin.org/reference/block_chain.html)
- Merkle tree: the coinbase txid comes first. Pairs of txids are double-SHA256 hashed upward. If a row has an odd count, the last hash is duplicated. A block with only a coinbase has that txid as its root. — [Developer Reference](https://developer.bitcoin.org/reference/block_chain.html)
- Pre-SegWit rule: a block over 1 MB serialized is invalid. — [Developer Reference](https://developer.bitcoin.org/reference/block_chain.html) (page is old and does not mention weight)
- SegWit: max block 4,000,000 weight units. Non-witness bytes cost 4 WU each and witness bytes cost 1 WU each. This lets blocks exceed 1 MB without a hard fork. — [Bitcoin Wiki: SegWit](https://en.bitcoin.it/wiki/Segregated_Witness)
- Timestamp rules: block time must exceed the median of the previous 11 blocks. Nodes reject headers more than 2 hours ahead of local clock. — [Developer Reference](https://developer.bitcoin.org/reference/block_chain.html)
- The coinbase must be the first transaction and may claim at most subsidy plus fees. BIP34 requires block height in the coinbase. — [Developer Reference](https://developer.bitcoin.org/reference/block_chain.html)
- Supply: cap is under 21 million (practical asymptote 20,999,999.9769 BTC). The subsidy halves every 210,000 blocks. Subsidy was 6.25 BTC from block 630,000 (2020-05-11) and 3.125 BTC from block 840,000 (2024-04-20). The next halving is at block 1,050,000, projected for 2028. — [Bitcoin Wiki: Controlled supply](https://en.bitcoin.it/wiki/Controlled_supply)
- Difficulty is recalculated every 2016 blocks, aiming for a 10-minute interval (about 2 weeks per period). — [Bitcoin Wiki: Controlled supply](https://en.bitcoin.it/wiki/Controlled_supply)
- The 2026-12-12 adjustment (block 979,776, per one outlet) cut difficulty 7.18% to 134.68T, erasing the prior +7.61% increase of Nov 27. — [Bitcoin.com News](https://news.bitcoin.com/mining/bitcoins-mining-difficulty-drops-7-18-as-miners-fight-for-survival/), [Hashrate Index](https://hashrateindex.com/blog/hashrate-index-roundup-december-14-2026/). Another outlet lists the block as 976,776, which looks like a typo (see [CryptoBriefing](https://cryptobriefing.com/bitcoin-mining-difficulty-falls-hashprice-low/)).
- Hashrate: 7-day average 991 EH/s, 30-day average 1,012 EH/s (week to Dec 14). Average block time that epoch was 9 min 1 s. — [Hashrate Index](https://hashrateindex.com/blog/hashrate-index-roundup-december-14-2026/)
- Estimated next adjustment is about +10.8% around Dec 24 (early estimate, unconfirmed). — [Hashrate Index](https://hashrateindex.com/blog/hashrate-index-roundup-december-14-2026/)

### Inferences

- Block 979,776 sits near 2016 x 486, consistent with difficulty periods starting at block multiples of 2016 (979,776 / 2016 = 486 exactly), so the 979,776 figure is arithmetically plausible and 976,776 is not a multiple.
- Average block time of 9:01 in the epoch shows hashrate grew faster than difficulty, which is the mechanism that drives the next upward adjustment.

### Gaps

- Exact current block height and total mined supply (about 19.9M+ expected) were not retrieved from a live source.
- Source for the "off-by-one" bug in the 2016-block window (it actually uses 2015 intervals) not retrieved.

## 2. Proof of Work, mining, difficulty, 51% attack economics, security model

### Takeaway

Miners double-SHA256 the header, varying the nonce and other fields, until the hash falls below the target. Security rests on honest hashpower making a rewrite of history prohibitively costly. Miner revenue is about 99% subsidy, so the long-run fee-funded security budget is an open question.

### Cited Findings

- A majority attacker can privately mine a longer fork containing a double-spend and release it later. More confirmations do not make the attack impossible with a hashrate majority but raise its cost. With 10% of hashrate and 6 confirmations, success is roughly 0.1%. No successful majority attack on Bitcoin has occurred. — [Bitcoin Wiki: Majority attack](https://en.bitcoin.it/wiki/Majority_attack) (page last edited 2018)
- A 51% attacker cannot, per that page, change consensus rules or steal coins without keys. It only reorders or double-spends their own payments. (The page stresses double-spend and the failure case wasting work.) — [Bitcoin Wiki: Majority attack](https://en.bitcoin.it/wiki/Majority_attack)
- Hashprice (miner revenue per PH/s per day) was $21.82 on Dec 14, 2026 and had been near record lows (one source cites $22.67 as the record low, now exceeded by $21.82/$20.90 figures). — [Hashrate Index](https://hashrateindex.com/blog/hashrate-index-roundup-december-14-2026/), [Bitcoin.com News](https://news.bitcoin.com/mining/bitcoins-mining-difficulty-drops-7-18-as-miners-fight-for-survival/)
- Fees were 0.75% of block rewards (7-day) and about 23 BTC per week in total versus about 3,057 BTC per week of total rewards. — [Hashrate Index](https://hashrateindex.com/blog/hashrate-index-roundup-december-14-2026/)
- Revenue per MWh by fleet efficiency: $77 (<14 J/TH), $56 (14-19), $42 (19-25), $29 (25-38). — [Hashrate Index](https://hashrateindex.com/blog/hashrate-index-roundup-december-14-2026/)
- Hashrate fell from 1,040 EH/s (Nov 23) to about 961 EH/s before the Dec 12 retarget. — [Bitcoin.com News](https://news.bitcoin.com/mining/bitcoins-mining-difficulty-drops-7-18-as-miners-fight-for-survival/)

### Inferences

- With roughly 1 ZH/s of SHA-256 hashrate, a majority attack needs more than hardware: it needs new ASIC supply and power at national-infrastructure scale. No source I retrieved quantified a dollar cost, so do not quote a number.
- Fees at under 1% of revenue mean security today is almost entirely funded by inflation (subsidy), which halves every four years.

### Gaps

- No reliable sourced dollar-cost estimate for a 51% attack in 2026 (e.g., from Crypto51 or academic papers). Treat any figure from memory as unsourced.
- Mining pool concentration (top pools' share) not retrieved.
- SHA-256 / selfish-mining / orphan-rate background was not sourced.

## 3. UTXO model, transactions, Script, fees, mempool

### Takeaway

Bitcoin has no accounts. Coins are unspent outputs that a transaction consumes whole, creating new outputs plus change. Any surplus is the fee. Locking conditions are written in a deliberately limited stack language with no loops.

### Cited Findings

- UTXO: a wallet balance is the sum of UTXOs it controls. A UTXO must be spent in full, with surplus going to change or to the miner as fee. — [Developer Guide: Transactions](https://developer.bitcoin.org/devguide/transactions.html)
- Script is stack-based, Forth-like, stateless, not Turing complete (no loops). Validation runs the signature script then the pubkey script. — [Developer Guide](https://developer.bitcoin.org/devguide/transactions.html)
- P2PKH checks pubkey hash plus signature. P2SH commits to a hash of a redeem script revealed at spend time. — [Developer Guide](https://developer.bitcoin.org/devguide/transactions.html)
- Fees depend on transaction byte size and block-space demand, not on the amount sent. Miners pick their minimum. — [Developer Guide](https://developer.bitcoin.org/devguide/transactions.html)
- Locktime is a 4-byte field. Values under 500 million are block heights and the rest are Unix times. It is only enforced if some input's sequence number is below 0xffffffff. — [Developer Guide](https://developer.bitcoin.org/devguide/transactions.html)
- Dust: an output must be worth at least a third of the cost to spend it. For P2PKH/P2SH at default relay fee this is 546 sat. (Developer Guide text is dated; limits differ per script type.) — [Developer Guide](https://developer.bitcoin.org/devguide/transactions.html)
- Standardness is a node policy, not consensus. Nodes with default settings reject non-standard outputs. — [Developer Guide](https://developer.bitcoin.org/devguide/transactions.html)
- Weekly fee revenue was only about 23 BTC (about $1.08M) in the week to Dec 14, 2026, i.e. fee demand was very low. — [Hashrate Index](https://hashrateindex.com/blog/hashrate-index-roundup-december-14-2026/)
- CryptoQuant reported microtransactions making up about 80% of daily transactions (date not confirmed in the snippet, article 2026). — [The Block](https://www.theblock.co/post/405340/cryptoquant-bitcoin-micro-transactions-btc)

### Inferences

- Low fee revenue and the 80% microtransaction share point to many small transactions occupying little weight rather than congestion.

### Gaps

- The Developer Guide did not describe the mempool, RBF, CPFP, or package relay. Not sourced.
- Current typical fee rate (sat/vB) and mempool size not retrieved; mempool.space live data would be needed.
- Current Core dust and minimum relay fee defaults (1 sat/vB in recent versions) not sourced.

## 4. Keys, addresses, wallets, address formats, custody

### Takeaway

Wallets derive a tree of keys from one seed using BIP32. Address formats evolved from Base58 (1..., 3...) to Bech32 (bc1q...) to Bech32m (bc1p...). Taproot outputs expose the key on-chain, which matters for the quantum discussion.

### Cited Findings

- BIP32: seed of 128-512 bits (256 advised) goes through HMAC-SHA512 with key "Bitcoin seed". The left half is the master private key and the right half is the chain code. Indexes of 2^31 and above are hardened. — [Bitcoin Wiki: BIP 0032](https://en.bitcoin.it/wiki/BIP_0032)
- Extended keys are 78 bytes, shown as xprv/xpub in Base58Check. Default layout m/iH/0/k is receive and m/iH/1/k is change. A non-hardened child private key plus the xpub reveals the parent xprv. — [Bitcoin Wiki: BIP 0032](https://en.bitcoin.it/wiki/BIP_0032)
- Native SegWit addresses are Bech32 and start with `bc1`. Nested SegWit wraps in P2SH and starts with `3`. Core 0.16.0 (Feb 2018) added wallet support for Bech32. — [Bitcoin Wiki: SegWit](https://en.bitcoin.it/wiki/Segregated_Witness)
- P2MR (BIP-360) outputs would be SegWit v2 with addresses beginning `bc1z`. P2TR is SegWit v1. — [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
- Legacy P2PKH addresses are Base58Check with a version number, hash and checksum. — [Developer Guide](https://developer.bitcoin.org/devguide/transactions.html)

### Inferences

- Prefix map from sourced fragments: `1` legacy P2PKH, `3` P2SH (incl. nested SegWit), `bc1q` native SegWit v0, `bc1p` Taproot (v1), `bc1z` proposed P2MR (v2). The `1` and `bc1p` prefixes are standard knowledge but were not confirmed by a fetched page.

### Gaps

- BIP39 mnemonic (12/24 words, 2048-word list), passphrases, hardware wallets, multisig custody, exchange custody and ETF custody share: not sourced.
- Bech32m (BIP350) not sourced.

## 5. Upgrades: SegWit, Taproot, soft vs hard forks, BIP process

### Takeaway

Bitcoin upgrades by soft fork (tightening rules, backward compatible). SegWit (2017) was a politically contested activation. Taproot (2021) activated smoothly through Speedy Trial. A 2026 attempt (BIP-110) split off a minority chain.

### Cited Findings

- SegWit: BIP141 signalling ran 15 Nov 2016 to 15 Nov 2017. It activated soon after 1 Aug 2017 after BIP91 (269 of 336 blocks) made non-signalling blocks invalid. Code first shipped in Core 0.13.1 (Oct 2016). It fixes transaction malleability and was needed to make Lightning safe. — [Bitcoin Wiki: SegWit](https://en.bitcoin.it/wiki/Segregated_Witness)
- Taproot: activated at block 709,632 on 14 Nov 2021 via Speedy Trial (BIP9 variant). Signalling ran 24 Apr to 11 Aug 2021 and needed 1,815 of 2,016 blocks (90%). BIP340 Schnorr, BIP341 MAST/SegWit v1 rules, BIP342 Tapscript. — [Bitcoin Wiki: Taproot](https://en.bitcoin.it/wiki/Taproot)
- Taproot claims: improved privacy (multisig can look like ordinary spends) and up to 25% smaller multisig transactions. — [Bitcoin Wiki: Taproot](https://en.bitcoin.it/wiki/Taproot)
- BIP-110 (proposed one-year temporary rules): caps certain data fields at 256 bytes, OP_RETURN at 83 bytes, restricts some Taproot functions. Lock-in threshold 55% (1,109 of 2,016 blocks), lock-in height 963,648, active at 965,664 for 52,416 blocks. It grew out of BIP-444 (Oct 2025). — [The Block, 2026-08-08](https://theblock.co/news/ecosystems/2026-08-08-bitcoins-bip-110-supporters-split-onto-minority-chain-as-main-network-pulls-ahead-411213)
- On 8 Aug 2026 BIP-110 nodes split at block 961,632 when AntPool mined a non-signalling block. The last period showed 2.53% signalling (51 blocks). Backers include Ocean's Luke Dashjr and opponents include Michael Saylor. — [The Block](https://theblock.co/news/ecosystems/2026-08-08-bitcoins-bip-110-supporters-split-onto-minority-chain-as-main-network-pulls-ahead-411213)
- Block 840,000 halving (2024-04-20) and BIP-360 (draft) status: see sections 1 and 8.

### Inferences

- BIP-110 is a user-activated-style soft fork with miner-signalling that failed on hashpower, which shows miners hold effective veto power over activation while economic nodes hold veto over validity.

### Gaps

- BIP-1/BIP-2 process description (Draft/Proposed/Final statuses), hard-fork vs soft-fork definitions, 2017 UASF/BIP148 and the block-size war: not sourced.
- Whether the BIP-110 minority chain still existed in December 2026 is unknown.

## 6. Layer 2 and extensions: Lightning, Ordinals/inscriptions

### Takeaway

Lightning moves payments into off-chain channels secured by on-chain 2-of-2 multisig and HTLCs. Its public capacity peaked around Dec 2025 (about 5,600 BTC) and fell through 2026. Inscriptions store data in witness data via Taproot-style scripts, and OP_RETURN policy fights drove 2025-26 governance conflict.

### Cited Findings

- Lightning mechanics: channels are funded by an on-chain 2-of-2 multisig output. Parties update signed commitment transactions off-chain. HTLCs (hash lock plus time lock) allow trustless multi-hop routing using Sphinx onion packets (BOLT4). Only open, close and disputes touch the chain. — [Bitcoin Wiki: Lightning Network](https://en.bitcoin.it/wiki/Lightning_Network)
- Limitations: need on-chain txs to open/close, channel liquidity exhaustion, privacy leaks in multipath and swaps, online monitoring requirement. — [Bitcoin Wiki: Lightning Network](https://en.bitcoin.it/wiki/Lightning_Network)
- Public capacity: about 3,456 BTC on 2026-10-27 (down 7.7% in 30 days) per Coinglass. Another report gives 15,899 nodes and 3,203 BTC on 2026-10-21. — [Spark research summary of Coinglass/mempool data](https://www.spark.money/research/lightning-network-2026-state), [Coinglass](https://www.coinglass.com/pro/onchain/bitcoin-lightning-network-total-capacity)
- mempool.space crawl 2026-05-30: 40,986 channels, 17,436 nodes, about 4,871 BTC, down 17% from the 2025-12-28 peak. Nodes peaked around 20,700 in early 2022. — [Spark: Lightning growth metrics](https://www.spark.money/research/lightning-channel-capacity-growth-metrics-2026), [mempool.space Lightning dashboard](https://bitcoin.mempool.space/lightning)
- 1ML crawl 2026-05-31 reported only 6,176 nodes, 20,624 channels and about 2,977 BTC, so trackers differ strongly. — [Spark: Lightning growth metrics](https://www.spark.money/research/lightning-channel-capacity-growth-metrics-2026)
- Glassnode capacity Gini about 0.977 (2026-03-05), meaning very high concentration. — [Glassnode](https://studio.glassnode.com/charts/lightning.GiniCapacityDistribution?a=BTC)
- Payment volume: a vendor source claims over $1B per month. Treat as unverified. — [Spark: State of Lightning 2026](https://www.spark.money/research/lightning-network-2026-state)
- Core v30 made oversized and multiple OP_RETURN outputs standard (default OP_RETURN limit raised from about 80 bytes to 100,000 bytes, sources vary on the old figure). mempool.space found non-standard OP_RETURN counts did not increase after v30. — [mempool.space OP_RETURN Report](https://research.mempool.space/opreturn-report/), [Cointelegraph](https://cointelegraph.com/news/bitcoin-core-v30-controversial-op-return-function-now-live)
- OP_RETURN usage near record highs in 2026. — [Cointelegraph](https://cointelegraph.com/news/bitcoin-activity-nears-record-highs-on-microtransaction-surge)

### Inferences

- Public capacity understates real use because private channels are excluded (one unverified estimate puts total above 12,000 BTC). Compare trackers only against themselves over time.
- The capacity fall coincides with a price fall from about $65k (Aug) to about $47k (Dec); in BTC terms capacity declining 2026 is not a pure price effect, but I did not find analysis assigning cause.

### Gaps

- No December 2026 Lightning figures found (latest is late Oct). Check mempool.space/lightning for the current number.
- Ordinals: launch (Jan 2023), inscription mechanics (witness envelope), BRC-20, Runes (April 2024), and current share of block space not sourced. Glassnode/Coinglass charts exist but values were not readable.
- Other L2s and extensions (Liquid, RGB, Ark, sidechains, BitVM, covenants/OP_CTV) not researched.

## 7. Full nodes, decentralization, Bitcoin Core vs Knots

### Takeaway

Core is the dominant client. Knots, a Core fork with stricter relay policy, rose to a sizable minority of reachable nodes in 2025. Node-count claims are disputed and I found no December 2026 data.

### Cited Findings

- Knots held about 13% of reachable nodes (2,938) on 2025-06-24 per Coin Dance, and about 21.5% in October 2025 per BitRef. A comparison page says roughly 20-25% Knots versus about 75% Core. — [CryptoSlate](https://cryptoslate.com/bitcoins-cold-war-nearly-3000-nodes-at-risk-as-policy-tensions-escalate-ahead-of-core-v30/), [Spark comparison](https://www.spark.money/tools/bitcoin-core-vs-bitcoin-knots-comparison)
- Core v30 supporters claimed Knots trackers double-count about 40% of nodes. This is disputed. — [CryptoSlate](https://cryptoslate.com/bitcoins-cold-war-nearly-3000-nodes-at-risk-as-policy-tensions-escalate-ahead-of-core-v30/)
- Knots tracks the v29.x policy and keeps tighter OP_RETURN limits (one source says a 42-byte default). — [Cointelegraph](https://cointelegraph.com/news/bitcoin-core-v30-controversial-op-return-function-now-live)
- Timestamp rule: full nodes reject headers more than 2 hours ahead. Nodes validate all block rules independently. — [Developer Reference](https://developer.bitcoin.org/reference/block_chain.html)

### Inferences

- The BIP-110 split (section 5) shows node operators can fork themselves off the main chain without miners, but with 2.53% hashpower signalling the minority chain is economically marginal.

### Gaps

- Current total node count (Bitnodes), Knots share in Dec 2026, initial block download size / blockchain size (about 600+ GB, unsourced), pruning, and Core release cadence not sourced.
- Other implementations (btcd, libbitcoin, Bitcoin Core alternatives like Floresta) not researched.

## 8. Open issues: quantum, scalability, privacy

### Takeaway

BIP-360 (P2MR) is a Draft removing Taproot's key-path spend so that outputs do not expose a public key, as a first step toward post-quantum signatures. Roughly 6-7M BTC sit in outputs with exposed public keys. Quantum estimates fell in 2026 but no machine is near break capability.

### Cited Findings

- BIP-360 "Pay-to-Merkle-Root (P2MR)", status Draft (v0.13.0), authors Hunter Beast, Ethan Heilman, Isabel Foxen Duke. New SegWit v2 output whose 32-byte witness program is a Merkle script-tree root, no key path, addresses `bc1z`, script path witnesses 32-34 bytes smaller than P2TR. — [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
- It was formerly named P2QRH. It does not add post-quantum signatures itself: those need a future BIP via the OP_SUCCESSx upgrade path. It does not protect against short-exposure attacks (in mempool). — [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
- BIP-360 merged to the BIPs repo in Feb 2026 (sources give Feb 11 or 13) as a Draft. A BIP-361 by Jameson Lopp and others (April 2026) proposes a more aggressive migration timeline. Draft status is not activation. — [Cointelegraph](https://cointelegraph.com/features/bitcoin-s-quantum-upgrade-path-what-bip-360-changes-and-what-it-does-not), [Bitcoin Magazine](https://bitcoinmagazine.com/news/bitcoin-advances-toward-quantum-resistance) (BIP-361 claim from a single secondary source, unverified)
- Exposed-key estimates: about 6M BTC (about 30%) per Chaincode Labs (May 2025). About 6.4M BTC per a Quantum Alliance (Oct 2026). About 6.9M per another Google-related figure. About 1M Satoshi-era coins in P2PK. — [Galaxy Research](https://www.galaxy.com/insights/research/bitcoin-quantum-computing-risk), [FXStreet](https://www.fxstreet.com/cryptocurrencies/news/the-estimates-keep-falling-why-bitcoins-quantum-countdown-is-accelerating-202610221331), [CoinGecko](https://www.coingecko.com/learn/quantum-computing-bitcoin)
- Google Quantum AI (March 2026) lowered the estimate for breaking ECDSA to under 500,000 physical qubits. An aggressive unproven design says under 10,000. An arXiv paper gives 1,200-2,330 logical qubits. Best 2026 machines have about 1,000-1,200 physical qubits. — [arXiv 2603.28846](https://arxiv.org/pdf/2603.28846), [FXStreet](https://www.fxstreet.com/cryptocurrencies/news/the-estimates-keep-falling-why-bitcoins-quantum-countdown-is-accelerating-202610221331) (secondary reporting of these numbers; verify against the paper)
- Privacy: Taproot key-path spends hide script use, and P2MR script-path spends reveal that a script tree exists (a privacy trade-off). — [BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
- Scalability: Lightning is the main scaling path, with the limits listed in section 6. — [Bitcoin Wiki: Lightning](https://en.bitcoin.it/wiki/Lightning_Network)

### Inferences

- Coins at risk are those whose public key is already on-chain (old P2PK, reused addresses, Taproot outputs). Hash-protected, never-spent addresses are exposed only briefly at spend time.
- Any migration requires owner action, and unclaimed or lost coins (e.g., Satoshi-era) are the hard policy question (freeze vs leave vulnerable). That debate is what BIP-361-style proposals address, but I could not confirm details.

### Gaps

- No evidence retrieved for any BIP-360 activation timeline or developer consensus as of Dec 2026.
- Privacy topics beyond Taproot (CoinJoin, Silent Payments BIP352, address reuse and chain analysis, Dandelion) not sourced.
- Scalability beyond Lightning (block size debate, cut-through, covenants) not sourced.
- One search result (fourweekmba.com) carried unverifiable December 2026 claims and was excluded.
