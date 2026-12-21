# Gapfill: 技術基礎、BIP-110、量子估計、台灣、美國/新加坡監管、批評與區塊大小戰爭

註：以下多數引用來自 WebFetch 摘要或 WebSearch 摘要，非逐字原文；標示「搜尋摘要」者代表只見到搜尋結果摘要、未開啟原頁。

## 1. 技術基礎（mempool / RBF / CPFP / BIP39 / Bech32m / BIP 流程 / fork）

### Takeaway

RBF、BIP39、Bech32m、BIP 流程均已取得 Optech 或 BIP 原文來源。mempool 與費用市場、CPFP 的定義、硬分叉定義未取得專屬來源。

### Cited Findings

- RBF 是節點的 mempool 政策：新交易至少花費同一筆輸入且付更高費用，即可取代未確認交易。opt-in RBF（BIP125）由發送者標記可取代；full-RBF 允許取代任何未確認交易，不論有無標記。BIP125 要求取代交易同時提高費率與總手續費，並可能讓多方交易遭「transaction pinning」攻擊 — [Bitcoin Optech: Replace-by-fee](https://bitcoinops.org/en/topics/replace-by-fee/)
- CPFP（child-pays-for-parent）在 Optech 該頁僅被提及為費用加速手法，頁面未定義；亦提到 package RBF 與 v3 交易中繼（cluster mempool 可能取消 CPFP carve-out）— 同上
- BIP39：熵 128–256 位元（32 的倍數），產生 12/15/18/21/24 字；校驗碼為熵之 SHA256 前 ENT/32 位元；每 11 位元對應 2048 字詞表的索引；以 PBKDF2、HMAC-SHA512、2048 輪，密碼為助記詞，鹽為 "mnemonic"+passphrase，輸出 512 位元種子；無 passphrase 時為空字串 — [BIP-0039](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- BIP350 Bech32m：修正 Bech32 的檢查碼弱點（以 'p' 結尾時插入或刪除 'q' 仍能通過檢查）；檢查碼常數由 1 改為 0x2bc830a3；SegWit v0（P2WPKH、P2WSH）仍用 Bech32，v1 至 v16 用 Bech32m；v1 主網地址開頭 bc1p；作者 Pieter Wuille，編號分配 2020-12-16，狀態 Deployed — [BIP-0350](https://github.com/bitcoin/bips/blob/master/bip-0350.mediawiki)（「p 代表 v1」為摘要工具自行推論，原文未明說，但測試向量有 bc1p 範例）
- BIP 流程（BIP2）：類型為 Standards Track、Informational、Process；狀態 Draft、Proposed、Final；Final 需有實際採用證據，軟分叉需「礦工多數以區塊投票表態」；文件稱 BIP 流程「不是要成為強制性的比特幣治理」，採用與否為自願 — [BIP-0002](https://github.com/bitcoin/bips/blob/master/bip-0002.mediawiki)
- 軟分叉定義：「讓整體網路在並非所有節點都升級的情況下轉換到新共識規則」；軟分叉可能使節點執行不同規則而引發鏈分裂風險。Optech 頁面未正式定義硬分叉，只以 SegWit 第二階段「需要硬分叉」被放棄作對比 — [Bitcoin Optech: Soft fork activation](https://bitcoinops.org/en/topics/soft-fork-activation/)
- 啟動機制：BIP9 用區塊標頭 version 欄位當位元欄，每 2,016 區塊統計，達 95% 門檻後約兩週鎖定期再啟用；SegWit 以 BIP9 發布但礦工支持遠低於 95%；BIP148（強制啟用）與 BIP91（80% 門檻、336 區塊期間）促成 SegWit 啟用；BIP8 為 BIP148 的泛化，含 LockinOnTimeout 參數 — 同上（頁面未給確切日期）
- CoinJoin：多個持有人混合 UTXO 的無信任協議，使外部更難以交易歷史判斷誰擁有哪個幣。實作：JoinMarket（2015-01-09 公布，首個可用實作）、Wasabi 1.0（2018-10-31）、Wasabi 2.0 採 WabiSabi（2022-06-15）、Whirlpool（Samourai，2019-06-25）。Optech 頁未提及關站或逮捕事件 — [Bitcoin Optech: CoinJoin](https://bitcoinops.org/en/topics/coinjoin/)

### Inferences

- BIP 本身不具強制力，BIP-110 是否生效完全取決於節點與礦工是否採用，與下節 8 月分裂的結果相符。

### Gaps

- mempool 的權威定義、費用市場（sat/vB）現況、CPFP 的專屬定義、package relay 細節：未取得專屬來源。
- 硬分叉的正式定義、HD 錢包的 BIP44/49/84/86 路徑：未查。
- CoinJoin 相關執法案例（如 Samourai 創辦人遭起訴等）：本次未查到來源，不陳述。

## 2. Ordinals / Inscriptions / Runes / OP_RETURN 爭議 / 節點數與 Knots 占比

### Takeaway

銘文資料放在 witness 區並享有重量折扣，高峰時占區塊空間 47–60%，但占交易數僅約 4.2%。Core 30.0（2025-10-10）實質取消 OP_RETURN 預設大小限制，引發 Knots 節點成長與 BIP-110。節點占比各資料來源差異極大。

### Cited Findings

- Ordinals 交易占區塊空間曾高峰 60% 後穩定於約 47%；Glassnode 稱銘文占鏈上交易數 4.2% 卻占超過 47% 區塊空間；Glassnode 認為銘文更像「填充物」，在貨幣轉帳打包後填補剩餘空間。非 witness 資料每位元組 4 重量單位，witness 資料 1 重量單位。（舊快照，非 2026 數字）— [Cointelegraph（搜尋摘要）](https://cointelegraph.com/news/bitcoin-ordinals-have-not-displaced-money-transfers-blockspace-glassnode)、[Nasdaq/Bitcoin Magazine](https://www.nasdaq.com/articles/how-inscriptions-impact-bitcoin-block-space)
- Runes 協議於 2024-04-20 與第四次減半同一區塊上線（單一二手來源，搜尋摘要）— [Spark](https://www.spark.money/research/tokens-ordinals-inscription-fee-market-on-chain)；Runes 的區塊空間占比：未找到資料
- Bitcoin Core 30.0 於 2025-10-10 發布：`-datacarriersize` 預設提高到 100,000，「實質取消限制」；允許單一交易含多個 OP_RETURN 輸出的中繼與挖礦；可用 `-datacarriersize=83` 還原舊限制；發布說明未載明理由 — [Bitcoin Core 30.0 release notes](https://bitcoincore.org/en/releases/30.0/)
- Knots 占比：2024 年約 1%；2025-06-24 達 2,938 節點、約 13% 可連線節點；Coin Dance 2026-04-04 報導 4,746 個 Knots 節點、占 21.7%；另一計法為 23,189 公開節點中 Core 17,961、Knots 5,193（約 22%）；Smart Wicked Bitcoin 於 2026-03-23 記錄 Knots 11,997、Core v30 22,362、BIP-110 訊號節點 10,361，差異來自統計方法 — [Cointelegraph（搜尋摘要）](https://cointelegraph.com/news/bitcoin-nodes-run-bip-110-crosses-2)、[CryptoSlate](https://cryptoslate.com/power-struggle-hits-bitcoin-network-over-anti-spam-proposal-with-claims-of-faked-node-support/)
- 節點數有偽造疑慮：報導稱突增的節點可能是單一行為者偽裝成數千個 — [CryptoSlate](https://cryptoslate.com/?p=525758)（搜尋摘要）

### Inferences

- 因統計來源不同，Knots 占比寫「約兩成（依來源 20% 至更高）」並註明 2026-04 時點較安全。

### Gaps

- 2026 年 12 月最新總節點數與 Knots 占比：未取得。
- 銘文目前（2026）區塊空間占比：CoinGlass/Glassnode 頁面未載入數值。
- 2025 年 OP_RETURN 爭議的 Core 開發者原始辯論來源（mailing list、PR）：未取得。

## 3. 51% 攻擊成本

### Takeaway

公開估計從約 14 億美元（舊）到 220 億美元不等，方法與年份不同，不可互比。

### Cited Findings

- CoinMetrics 依情境估計 50 億至 220 億美元（含電費）— [Forklog 報導](https://forklog.com/en/coinmetrics-assesses-the-cost-of-a-51-attack-on-bitcoin-and-ethereum/)
- 學者 Harvey 估計控制一週約 60 億美元，硬體約 46 億 — [crypto.news](https://crypto.news/51-attack-on-the-bitcoin-network-would-cost-6-billion/)
- CryptoSlate 14 億美元估計基於較小的舊網路 — [CryptoSlate](https://cryptoslate.com/analysis-bitcoin-costs-1-4-billion-to-51-attack-consumes-as-much-electricity-as-morocco/)
- Schwab 研究指硬體供給、能源基礎設施與建置時間等現實限制，使純美元數字可能高估可行性 — [Schwab Asset Management](https://www.schwabassetmanagement.com/story/valuing-crypto-through-lens-51-attack)
- 以上均為搜尋摘要，未開啟原文核對方法

### Inferences

- 報告宜寫「數十億至數百億美元量級，且隨算力變動」，不引用單一數字。

### Gaps

- 2026-12 以約 960–1,040 EH/s 算力為基礎的重新估算：未找到可靠來源。

## 4. BIP-110 分裂（2026-08）驗證

### Takeaway

已由兩個以上獨立來源確認：2026-08-08，區塊 961,632 為分裂點。細節（少數鏈區塊數）各報導不一。

### Cited Findings

- 分裂發生於 2026-08-08 週六；BIP-110 節點自高度 961,632 起拒絕未標示支持的區塊。AntPool 在 961,632 挖出未標示的區塊，被 BIP-110 節點拒絕；競爭區塊由 Roughnecks（使用 Ocean）挖出。截至美東 18:00，BIP-110 鏈有兩個區塊（高度 961,633），主鏈已到 961,640（落後七塊）。該文結論稱「一個區塊的少數分叉」，與前述兩塊計數不完全一致 — [The Block](https://theblock.co/news/ecosystems/2026-08-08-bitcoins-bip-110-supporters-split-onto-minority-chain-as-main-network-pulls-ahead-411213)
- 分裂前最後一個期間 2,016 塊中有 51 塊（2.53%）標示支持，鎖定門檻 55%（1,109 塊）；BIP-110 為一年期規則，將非金融資料欄位限制為 256 位元組、OP_RETURN 限 83 位元組、限制部分 Taproot 功能；鎖定需 BIP-110 鏈達區塊 963,648，新規則自 965,664 起、持續 52,416 塊 — 同上
- 其他獨立報導確認同一事件（搜尋摘要）：[Forklog](https://forklog.com/en/news/bitcoin-network-splits-over-bip-110-soft-fork)、[CryptoSlate](https://cryptoslate.com/?p=553335)、[Bitcoin Magazine](https://bitcoinmagazine.com/news/bip110-stalls-bitcoin-miners-do-not-follow)；Decrypt 與 CryptoSlate 稱少數鏈僅約兩塊後停滯，KuCoin/MarsBit 稱一塊；差距數字後續報導有 57、88、111 塊等不同快照
- 反對方：Michael Saylor 7 月文章稱比特幣「不需要純粹性的守衛，需要中立性的守衛」；支持方包括 Ocean CTO Luke Dashjr — 同 The Block
- 事件當時比特幣約 65,000 美元，無明顯價格反應 — 同 The Block

### Inferences

- 少數鏈實際區塊數（1 或 2）有衝突，寫作時宜寫「僅產出一至兩個區塊後停滯」。

### Gaps

- 事後（9–12 月）BIP-110 鏈狀態與是否消失：未查。

## 5. Google 2026-03 量子估計

### Takeaway

已用 Google Research 官方部落格核實：低於 500,000 個物理量子位元可在數分鐘內破解 ECDLP-256（超導架構、特定硬體假設）。

### Cited Findings

- 文章日期 2026-03-31。論文編譯兩種 Shor 電路：少於 1,200 邏輯量子位元與 9,000 萬 Toffoli 閘，或少於 1,450 邏輯量子位元與 7,000 萬 Toffoli 閘。可在「少於 50 萬物理量子位元」的超導 CRQC 上於「數分鐘」執行，假設與 Google 部分旗艦處理器一致。Google 未公布電路，而是公布零知識證明供第三方驗證 — [Google Research blog](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/)；論文：[arXiv 2603.28846](https://arxiv.org/abs/2603.28846)（僅由部落格給出連結，未開啟論文）
- 較先前最佳（Litinski 2023，光子架構約 900 萬物理量子位元）約減少 20 倍 — [PostQuantum.com（搜尋摘要）](https://postquantum.com/security-pqc/google-quantum-bitcoin-ecdlp/)
- 評論指論文並未宣稱已有或即將有可用的 CRQC，也未預測何時能造出此規模的機器；Google 為自身設定 2029 年後量子遷移目標 — [TechRadar（搜尋摘要）](https://www.techradar.com/pro/we-want-to-raise-awareness-on-this-issue-google-warns-quantum-computers-could-break-bitcoin-encryption-much-sooner-than-expected)
- 「2032 年前 10% 機率」是個別研究員（Drake）的看法，不是 Google 估計 — [PC Gamer（搜尋摘要）](https://www.pcgamer.com/hardware/google-says-quantum-computing-will-crack-bitcoin-cryptography-sooner-than-expected-estimating-a-10-percent-chance-of-q-day-by-2032)

### Gaps

- 未開啟 arXiv 論文原文核對假設（錯誤率、週期時間）。

## 6. 台灣《虛擬資產服務法》

### Takeaway

2026-06-30 三讀通過，已有三個以上媒體來源確認（udn、科技新報、經濟日報搜尋結果）；施行日未定，由行政院另訂。FSC 官網與經濟日報頁面抓取遇 403，無一手官方文件。

### Cited Findings

- 三讀日：科技新報 2026-06-30 報導立法院「今日」三讀通過；經濟日報、聯合報、中時等同日皆有報導（搜尋結果列出）— [科技新報](https://technews.tw/2026/06/30/virtual-asset-services-act/)、[udn](https://udn.com/news/story/7239/9598149)、[經濟日報（未能開啟，僅見標題）](https://ctee.com.tw/news/20260630700788-430301)
- 業務類別：科技新報列六類（資產兌換、交易平台、移轉、保管、承銷、借貸），udn 稱七類（含「其他」）— 衝突，見 [科技新報](https://technews.tw/2026/06/30/virtual-asset-services-act/) 與 [udn](https://udn.com/news/story/7239/9598149)
- 現有 8 家業者（MaiCoin、BitoGroup、XREX、禾亞、富昇、跨鏈、拓荒、重量）施行後一年內申請；科技新報稱審查期九個月、可延三個月，合計最長約兩年 — [科技新報](https://technews.tw/2026/06/30/virtual-asset-services-act/)
- 施行日：待總統公布、行政院訂定；各報導預估最快 2027 年上路；證期局副局長黃仲豪稱最快明年第一季、3 月底前完成子法（9 部）— 搜尋摘要綜合（udn、中時、經濟日報）
- 詐欺與操縱 3–10 年徒刑、罰金 NT$1,000 萬至 2 億 — [科技新報](https://technews.tw/2026/06/30/virtual-asset-services-act/)
- 央行：穩定幣發行須央行同意並經金管會許可，準備資產十足並信託 — [udn](https://udn.com/news/story/7239/9598149)；央行總裁楊金龍稱台灣有發行新台幣穩定幣空間，發行者預期以金融機構為主，資產比照美國模式，主張穩定幣以央行貨幣定錨、傾向批發型 CBDC，無零售型 CBDC 急迫性；2026-07 稱新台幣穩定幣監管較易，美元穩定幣擬比照指定銀行外匯管理 — [數位時代 BNext](https://www.bnext.com.tw/article/89460/taiwan-stablecoin-roadmap)、[科技新報 2026-07-09](https://finance.technews.tw/2026/07/09/governor-yang-chin-long-us-dollar-stablecoins-proposed-foreign-exchange-management-nt-dollar-regulation-easier/)（搜尋摘要）

### Gaps

- 央行對比特幣本身的正式表態：未找到。
- 金管會官網一手新聞稿：抓取 403，未取得。
- 業務類別六類或七類的衝突，需官方條文釐清。

## 7. 美國稅制、SEC/CFTC；新加坡 MAS

### Takeaway

IRS 視數位資產為財產；SEC 與 CFTC 2026-03-17 聯合解釋將比特幣歸為「數位商品」；新加坡 2025-06-30 起對僅服務境外客戶的 DTSP 實施發牌。

### Cited Findings

- IRS：「數位資產一般視為聯邦所得稅上的財產」，收到可能產生應稅所得，出售或處分可能產生損益；Notice 2014-21 把一般稅則適用於可轉換虛擬貨幣（涵蓋財產處理、挖礦、薪資、資訊申報）；Notice 2023-34 修改其背景說明但答案不變；1040 等表格含數位資產是否／否問題；1099-DA 適用 2025-01-01 起完成的交易，Notice 2024-56 提供券商過渡與罰則減免 — [IRS Digital assets](https://www.irs.gov/filing/digital-assets)（1099-DA 申報期限未在該頁）
- SEC/CFTC：2026-01-29 將 Project Crypto 改為聯合推動（Atkins、Selig）；2026-03-11 簽署 MOU；2026-03-17 聯合解釋釋出五分類：數位商品、數位收藏品、數位工具、穩定幣、數位證券；Jones Day 稱該指引「確認 Bitcoin、Ether、Solana、Dogecoin 符合數位商品定義」；分析稱未取代 Howey 測試 — [Jones Day](https://www.jonesday.com/en/insights/2026/03/a-longawaited-step-sec-and-cftc-provide-interpretation-for-crypto-asset-taxonomy)（作者轉述，未讀原文）、[Willkie](https://www.willkie.com/publications/2026/05/crypto-coordination-takes-shape-an-in-depth-review-of-the-landmark-sec-and-cftc-joint-release)（搜尋摘要）
- 國會：CLARITY Act（H.R. 3633）；Senate Agriculture 於 2026-01-29 通過 Digital Commodity Intermediaries Act（搜尋摘要）— [Columbia CLS Blue Sky / MoFo](https://clsbluesky.law.columbia.edu/2026/02/20/morrison-foerster-discusses-sec-and-cftcs-joint-project-crypto-initiative/)；CLARITY 最終法律狀態：未確認
- 新加坡：FSMA 第 9 部於 2025-06-30 生效，DTSP 若僅對新加坡境外客戶提供數位支付代幣與資本市場產品代幣服務，須持牌；MAS 稱無過渡期，且僅在「極為有限情況」發牌；配套為《Financial Services and Markets (Digital Token Service Providers) Regulations 2025》；服務新加坡客戶者原已受其他法規（如 PS Act）管轄 — [MAS 新聞稿](https://www.mas.gov.sg/news/media-releases/2025/mas-clarifies-regulatory-regime-for-digital-token-service-providers)（僅見標題，未開啟）、[CMS](https://cms.law/en/sgp/legal-updates/singapore-s-june-30-hard-deadline-for-crypto-firms-serving-overseas-customers)、[Allen & Gledhill](https://www.allenandgledhill.com/sg/publication/articles/30739/regulatory-framework-for-digital-token-service-providers-under-financial-services-and-markets-act-2022-fsma-in-operation-on-30-june-2025)（搜尋摘要，律所評論）

### Gaps

- 新加坡對散戶的 PS Act 規範、個人資本利得免稅：未查。
- 1099-DA 申報期限與 2026 年最新稅制：IRS 該頁未列。
- SEC 與 CFTC 對現貨比特幣的原始聯合解釋文件：未開啟。

## 8. 批評言論與區塊大小戰爭／Bitcoin Cash

### Takeaway

Buffett 2018-05-05 「rat poison squared」、Munger 2021-05-01 「disgusting and contrary to the interests of civilization」已有時間點；央行批評未查。區塊大小戰爭只取得 2015–2016 提案時間線，BCH 分叉細節無來源。

### Cited Findings

- Buffett 在 2018-05-05 Berkshire 股東會稱比特幣「可能是 rat poison squared」，當時價格約 9,769 美元 — [Quote Investigator](https://quoteinvestigator.com/2021/02/11/rat-poison/)、[Blockworks](https://blockworks.co/news/warren-buffett-rat-poison-bitcoin)（搜尋摘要）
- Munger 2013-05 Fox Business 訪談稱比特幣為 rat poison；2021-05-01 稱加密貨幣「disgusting and contrary to the interests of civilization」— [Fox Business](https://foxbusiness.com/markets/bitcoin-is-rat-poison-berkshires-charlie-munger-says)、[Decrypt](https://decrypt.co/69684/warren-buffetts-right-hand-man-bitcoins-success-is-disgusting)（搜尋摘要）；Munger 2022-02 稱加密貨幣為「venereal disease」，2022-04 稱比特幣「stupid and evil」 — [Fortune 2022-02-17](https://fortune.com/2022/02/17/charlie-munger-calls-crypto-venereal-disease-bitcoin-warren-buffett-nubank/)、[Fortune 2022-04-30](https://fortune.com/2022/04/30/bitcoin-stupid-evil-berkshire-hathaway-vice-chair-munger-says-warren-buffett-cryptocurrency/)（僅見標題）
- 區塊大小：BIP 102（2015-11-11 提議 2 MB）；Bitcoin XT 採 BIP 101（2016-01-11 後且 75% 礦工支持將升至 8 MB），未獲足夠支持，Mike Hearn 辭職；Bitcoin Classic 提 BIP 109 2 MB；SegWit 為「最終部署方案」，無硬分叉將容量提升至 2–4 MB — [Bitcoin Wiki: Block size limit controversy](https://en.bitcoin.it/wiki/Block_size_limit_controversy)
- SegWit 啟動機制見第 1 節 Optech（BIP9 支持不足、BIP148 與 BIP91 促成）

### Gaps

- Bitcoin Cash 分叉（常見說法為 2017-08-01、區塊 478,558）：Bitcoin Wiki 頁 404 或未載，本次無來源，不應直接引用，需另查。
- SegWit 確切啟用日、Hong Kong 協議、SegWit2x 取消：未取得來源。
- 巴菲特／孟格近年（2023–2026）言論、各國央行（BIS、ECB、Fed）批評：未查。
- Dec 2026 巴菲特已退任 CEO（2025 年底），不在此陳述，未查。
