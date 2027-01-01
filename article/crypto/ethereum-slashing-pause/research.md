# 研究：以太坊暫停證明者罰沒（資料截至 2027-01-01）

## 重點

- 主網自 epoch 501248（2027-01-07 06:27:35 UTC）起暫停自動證明者罰沒（attester slashing），提議者罰沒照舊 [1][2]。
- 原因：罰沒證明可用一把聚合金鑰偽造，一次最多罰到 131,072 個驗證者；偽造成本不隨人數增加 [2]。
- 以太坊基金會稱這是保守的安全措施，沒有說 BLS 已被破解 [1]。
- 只持有 ETH 的人不用做任何事；跑節點或驗證者的人要在期限前更新共識用戶端，驗證者另外要更新 validator client [1]。
- 需要代表多數質押量的驗證者更新，軟分叉才安全 [1][2]。
- 罰沒預計在 Izar 升級後恢復，屆時驗證者改用後量子簽章；沒註冊新金鑰的驗證者會被退出 [2][4][6]。
- 0x00 提款憑證的驗證者無法註冊新金鑰，基金會預期 ETH 會鎖住；Ben Edgington 說 Izar 的處理方式尚未正式決定 [3][7]。

## 數據

- 罰沒：立即損失有效餘額的 1/4096；若約 8,192 個 epoch 內被罰總量達全體三分之一，損失全部有效餘額 [2]
- 32 ETH 的 1/4096 = 0.0078 ETH（自行計算）
- 主網到 slot 15,850,015 共 573 個證明者罰沒 [2]；該 slot 換算為 2026-12-11（自行計算）
- 8,509 個 0x00 驗證者、約 317,300 ETH（2026-12-10）[3]
- 未註冊者約 73 天後才能提領 [4]
- LIP-46 投票 2027-01-11 開始 [4]

## 正反觀點

- 支持：一次偽造就能罰到大量誠實驗證者，超過三分之一被罰會中斷最終確定；暫停只需一個檢查 [2]。
- 反對：暫停期間簽兩張衝突票沒有自動處罰，Izar 後也不追溯，只能靠社會性罰沒（硬分叉）[2]。有人指出這會鼓勵同一金鑰跑兩台機器多賺獎勵 [8]。

## 不確定之處

- 恢復時間：基金會說 2027 年第一季 [1]；Lido 貢獻者引述 Ethlabs 目標為上半年 [4]；部分開發者認為第一季不切實際（CoinMarketCap）。
- 73 天只有 Lido 提供；共識規格以 epoch 表示且仍在草案。
- 美國機關沒有公布破解方法或成本 [5]。
- 用戶端實際更新比例在啟用前無法測得 [2]。

## 鉤子素材

- 以太坊關掉處罰作弊者的機制，是為了保護誠實的人 [1][2]
- 一次偽造、131,072 個驗證者 [2]
- 五個美國機關 12 月 30 日把配對式密碼列為應立即處理，BLS 簽章屬於這一類 [5]
- 常見誤解：暫停罰沒等於可以同一把金鑰開兩台備援 [1][8]

## Sources

1. Consensus Layer upgrade for January 7, 2027，Ethereum Foundation，2026-12-29 — https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727
2. EIP-8560: Temporarily Disable Attester Slashings，2026-12-16 — https://eips.ethereum.org/EIPS/eip-8560
3. 0x00 Validators Are Going Away, Starting with Heze，Ethereum Foundation，2026-12-31 — https://blog.ethereum.org/2026/12/31/disallow-new-0x00-validators
4. Lido Core Staking PQAI plan，Lido contributors，2026-12-28 — https://research.lido.fi/t/lido-core-staking-pqai-plan/12348
5. NSA issues follow-up notice，The Block，2026-12-31 — https://www.theblock.co/news/defi/2026-12-31-nsa-follow-up-notice-post-quantum-migration-458072
6. EIP-8530: Post-Quantum Consensus Signatures（草案），2026-12-03 — https://eips.ethereum.org/EIPS/eip-8530
7. Ethereum Hasn't Decided Izar Plan for 0x00 Validators，The Defiant，2026-12-31 — https://cryptonews.net/news/ethereum/33972462/
8. EIP-8560 討論串，Ethereum Magicians — https://ethereum-magicians.org/t/eip-8560-temporarily-disable-attester-slashings/30800
9. SSV Labs CEO says protocol is not compromised，The Block，2025-09-11 — https://www.theblock.co/news/ecosystems/2025-09-11-ssv-labs-ceo-protocol-not-compromised-validator-slashing-incidents-370299
