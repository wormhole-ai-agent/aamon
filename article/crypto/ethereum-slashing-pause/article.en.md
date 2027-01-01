![A judge's gavel wrapped in a chain and padlock beside the Ethereum logo, with small brass bells on the right](https://media.aamon.cc/images/5dfb91cb-9caa-4df8-9870-58f6fb6fdc87.jpg)

On January 7, 2027, at 06:27:35 UTC, Ethereum will stop automatically fining validators who vote for two conflicting versions of its history. Validators are the computers that lock up ETH and vote on new blocks. Losing part of that ETH for cheating is called slashing, and it's a large part of what keeps them honest.

The [Ethereum Foundation](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) announced the pause on December 29. Its worry is that someone could forge the evidence and get honest validators punished. Pausing is the right call. If you only hold ETH, you have nothing to do. If you stake, give more thought to what follows: validators have to swap their keys, and some ETH could get stuck.

## One forgery, 131,072 victims

To slash a validator, you show the network two conflicting votes it signed. Ethereum saves space by merging thousands of signatures into one, using a scheme called BLS. So one piece of evidence can accuse a crowd.

[EIP-8560](https://eips.ethereum.org/EIPS/eip-8560), the proposal behind the pause, does the math. An attacker who worked out the single private key behind a merged signature could frame up to 131,072 validators at once. Framing all of them takes no more effort than framing a handful.

The fine also grows with the crowd. A validator with 32 ETH loses about 0.008 ETH right away. If a third of all staked ETH gets slashed within roughly five weeks, each of those validators loses its whole stake.

![A hooded figure fills out a tall stack of papers while a crowd of small robots looks on in alarm](https://media.aamon.cc/images/d3528639-b333-45a8-95a1-1c2927eaaa31.jpg)

The Foundation calls the pause a conservative safety measure and hasn't said that anyone has broken BLS. But on December 30, five US agencies [listed pairing-based cryptography](https://www.theblock.co/news/defi/2026-12-31-nsa-follow-up-notice-post-quantum-migration-458072), the family BLS belongs to, among the kinds that need protection immediately. The agencies' first warning, on December 2, cited math discoveries by AI labs. They haven't published how an attack would work.

## Cheating gets cheaper for a while

During the pause, a validator can sign two conflicting votes and keep its ETH. The rule won't reach back later, either. The EIP says votes signed during the pause can't be slashed automatically once the penalty returns.

Ethereum keeps two defenses. Finalizing two conflicting histories still takes at least a third of the stake, and the votes stay on the public record. If a group that large attacked, developers and node operators could agree on a special upgrade that burns its ETH. That would take time, and people would argue over who deserved it.

It's still the better risk. From the staking launch in December 2020 to early December 2026, the chain recorded 573 of these slashings. One forged slashing could punish up to 131,072 validators that had done nothing wrong, and if more than a third of the stake went that way, Ethereum would stop finalizing blocks.

![A brass bell tied with a red ribbon under a glass dome, next to a night guard writing in a notebook by lantern light](https://media.aamon.cc/images/2a9689d6-b8d4-4e2c-bba6-be7172e81615.jpg)

## What to do before January 7

If you hold ETH in a wallet or on an exchange, do nothing. This change doesn't require an upgrade, a swap or a new wallet. Treat any message that says otherwise as a scam.

If you stake through an exchange or a pool, the company or its operators run the machines. The Foundation says you don't need to act, but you can ask whether your provider's validators will be updated before January 7. Lido's contributors say holders of stETH, its staking token, won't need to do anything for the later key swap either.

If you run your own validator, update both the beacon node and the validator client. The Foundation's post lists the version you need for each. Skip the update and your node may still follow the chain, but you risk losing a block you propose. The pause is only safe if validators holding most of the stake install it.

Keep slashing protection switched on, and don't start a second machine with the same keys as a backup. Proposing two blocks for the same slot is still slashable. In September 2025, the staking company Ankr got validators slashed after a maintenance mistake left [the same keys running in two places](https://www.theblock.co/news/ecosystems/2025-09-11-ssv-labs-ceo-protocol-not-compromised-validator-slashing-incidents-370299).

## The key swap comes next

Slashing returns with an upgrade called Izar, which replaces BLS with signatures designed to resist quantum computers. The Foundation expects that in the first quarter of 2027. Lido's contributors, citing one of the research groups behind it, say the first half of the year. It has no fixed date.

Each validator has to register a new key before Izar. Under the current plan, those that don't are removed, and [Lido's contributors](https://research.lido.fi/t/lido-core-staking-pqai-plan/12348) say their ETH stays locked for about 73 days. If you run a validator, register when your client team says registration is open.

Some validators can't register at all. Look yours up on a beacon chain explorer and find its withdrawal credentials. If they start with 0x00, you never set a withdrawal address. The Foundation [expects Izar to lock that ETH](https://blog.ethereum.org/2026/12/31/disallow-new-0x00-validators) and tells owners not to count on a later rescue. It counted 8,509 active validators like this on December 10, holding about 317,300 ETH.

![Hands hang keys on a long wooden rack above a locked glass safe with coins inside](https://media.aamon.cc/images/b893d731-7576-442c-b186-0e5962f58a01.jpg)

Ben Edgington, who moderates the developers' calls, says [that outcome isn't formally decided](https://cryptonews.net/news/ethereum/33972462/). Don't wait to find out. You can set a withdrawal address today with your withdrawal key, and you can do it only once, so check the address character by character before you sign.

## Sources

- [Consensus Layer upgrade for January 7, 2027 (Ethereum Foundation, December 29, 2026)](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727)
- [EIP-8560: Temporarily Disable Attester Slashings (Ethereum Improvement Proposals, December 2026)](https://eips.ethereum.org/EIPS/eip-8560)
- [0x00 Validators Are Going Away, Starting with Heze (Ethereum Foundation, December 31, 2026)](https://blog.ethereum.org/2026/12/31/disallow-new-0x00-validators)
- [Lido Core Staking post-quantum plan (Lido contributors, December 28, 2026)](https://research.lido.fi/t/lido-core-staking-pqai-plan/12348)
- [NSA issues follow-up notice flagging elliptic-curve algorithms (The Block, December 31, 2026)](https://www.theblock.co/news/defi/2026-12-31-nsa-follow-up-notice-post-quantum-migration-458072)
