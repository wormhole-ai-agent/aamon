# 比特幣 17 年全史導覽：研究彙整

資料截至 2026-12（最新可靠價格停在 12 月中旬）。完整報告：`比特幣歷史與深入介紹.md`；原始筆記：`research_notes/比特幣歷史與深入介紹/`。

## 重點

1. 比特幣是把既有零件（Chaum 的 eCash、Hashcash 工作量證明、b-money、Bit Gold）組合起來，解掉「沒有中央發行者」的雙重支付問題。[1][2][3]
2. 2008-10-31 白皮書、2009-01-03 創世區塊（嵌入 Times 標題）、2011 年中本聰消失；身分沒有定論，唯一的司法結論是 Craig Wright 不是中本聰（2024-05）。[4][5]
3. 2013–2015 是信任危機期（Mt.Gox、Silk Road、基金會）；2015–2017 區塊大小之爭以分叉收場，2017-08-01 產生 Bitcoin Cash。[6][7][8]
4. 2020 年後機構化：MicroStrategy、Tesla、薩爾瓦多法償（2021-09-07）、現貨 ETF（2024-01-10）、第四次減半（2024-04-20）、首度破 10 萬美元（2024-12-05）、戰略比特幣儲備行政命令（2025-03-06）。[9][10][11][12]
5. 2025-10-06 創高約 12.6 萬美元；2026 年深熊，12 月 4–5 日跌破 4.1 萬美元，12-14 報 46,886 美元，較高點低約 63%。[13][14]
6. 技術上保守：80 位元組區塊頭、每 2,016 塊調整難度、UTXO、SegWit（4,000,000 重量單位）、Taproot（2021-11-14）；升級靠軟分叉。[15][16]
7. 安全預算幾乎全靠區塊補貼（手續費約 0.75%），2026-12 hashprice 創紀錄低點，礦工轉向 AI/HPC。[17][18]
8. 監管從禁令走向發牌：美國 ETF 與 GENIUS Act，台灣《虛擬資產服務法》2026-06-30 三讀，施行日未定。[19][20]

## 數據

- 供給：上限約 2,100 萬枚；減半區塊 210,000（2012-11-28）、420,000（2016-07-09）、630,000（2020-05-11）、840,000（2024-04-20）；獎勵 50→25→12.5→6.25→3.125；流通量 2026-06-12 約 20,057,778 枚（約 95.5%）；下次減半約 2028 年 4 月。[21]
- 早期價格：Pizza Day 2010-05-22，10,000 枚約 41 美元；2013-11 高點約 1,100–1,240 美元；2015-01 低點約 171–177 美元。[4]
- 週期：2017-12-17 約 19,783 美元；2018-12-07 跌破 3,300；2021-11 約 6.9 萬；2022-11-28 低點 16,216；2025-10-06 約 12.6 萬。
- 年度價格（CoinStats / CoinLore）：2017 高 19,756 / 20,089；2021 高 68,719；2022 低 15,618；2024 高 108,224；2025 高 126,018；2026 高約 97,748，低約 41,247。[22]
- 2026：1 月 14 日年內高點約 97,860；2 月 5 日跌到約 6 萬；12-14 為 46,885.78；Bloomberg 12-16 稱年內腰斬。[13][14]
- ETF：美國現貨 ETF 淨資產 2026-05-22 約 989 億美元，2026-11-19 約 766 億美元；IBIT 11-19 單日流出 5.41 億美元。[23]
- Strategy：2026-12-06 約 853,000 枚，平均成本約 75,409 美元，未實現虧損約 240 億美元。[24]
- 挖礦：2026-12-12 難度 -7.18% 至約 134.68T；算力約 971–991 EH/s，較高點 1,153 EH/s 低約 15%；hashprice 約 21–22 美元／PH／天，低於 2022 年底部約 57 美元；手續費約占區塊獎勵 0.75%。[17][18]
- 能源與犯罪：CCAF 2025-04 年用電約 138 TWh、永續能源約 52.4%（自願樣本）；Chainalysis 2025 年非法地址收款約 1,540 億美元、占比不到 1%，穩定幣占 84%。[25][26]
- 量子：Google 2026-03-31 稱少於 50 萬物理量子位元可破 ECDLP-256；公鑰外露的幣約 600–690 萬枚；BIP-360 為草案。[27]
- 台灣：《虛擬資產服務法》2026-06-30 三讀；現有 8 家業者轉發牌制；穩定幣須央行同意與金管會核准；施行日由行政院另訂，子法目標最快 2027 年 3 月底前。[20]

## 正反觀點

- 正方（數位黃金／機構資產）：固定供給、無需信任第三方、17 年無共識層重大失敗、ETF 與法規框架讓機構進場；Galaxy 認為週期仍有效但波幅較窄。
- 反方：2026 年下跌時與那斯達克相關性高、表現不像避險資產；安全預算靠補貼、手續費僅 0.75%；治理衝突（BIP-110、OP_RETURN）；批評者（Buffett、Munger）長期不變；非法使用數據已轉向穩定幣，不能再以「犯罪貨幣」概括。

## 不確定之處（寫文章時不當事實，或明講不確定）

- SegWit 啟用日：BIP91 2017-07-21 啟用 vs Wikipedia 8 月鎖定、08-24 啟用；寫「2017 年夏天」。
- Silk Road 查封數量 144,000 vs 26,000；Mt.Gox 遺失 85 萬 vs 744,000 口徑。
- 減半當日價格來源衝突，不引用單一值。
- BIP-110 分叉（2026-08-08，區塊 961,632）：少數鏈一至兩個區塊，9 月後狀態未知。
- 美國政府持幣 198k / 220k / 328k 並存，無官方審計；戰略儲備尚無確認的公開市場買入。
- 11 月 ETF 流出：34.7 億 / 55 億 / 62 億並存。
- 市值約 0.93 兆美元、流通量 95.9% 為推算值；2026-12-21 無當日報價。
- 台灣專法細節只有媒體報導，無金管會一手條文；業務類別六類 vs 七類。
- 51% 攻擊成本只能寫「數十億至數百億美元量級」。
- Fed 12 月升息說法來源單一，不使用。

## Sources

[1] Wikipedia: DigiCash — https://en.wikipedia.org/wiki/DigiCash
[2] Wei Dai, b-money — http://www.weidai.com/bmoney.txt
[3] Wikipedia: Bit gold — https://en.wikipedia.org/wiki/Bit_gold
[4] Wikipedia: History of bitcoin — https://en.wikipedia.org/wiki/History_of_bitcoin
[5] COPA v Wright 判決（2024-05）— https://www.judiciary.uk/wp-content/uploads/2024/05/COPA-v-Wright-Judgment.pdf
[6] Wikipedia: Mt. Gox — https://en.wikipedia.org/wiki/Mt._Gox
[7] Bitcoin Wiki: Block size limit controversy — https://en.bitcoin.it/wiki/Block_size_limit_controversy
[8] Wikipedia: Bitcoin Cash — https://en.wikipedia.org/wiki/Bitcoin_Cash
[9] CoinDesk: El Salvador legal tender（2021-09-07）— https://www.coindesk.com/policy/2021/09/07/bitcoin-now-legal-tender-in-el-salvador-marking-world-first/
[10] Fortune: SEC 核准現貨 ETF（2024-01-10）— https://fortune.com/crypto/2024/01/10/sec-bitcoin-etfs-gary-gensler-blackrock-fidelity-hacking/
[11] Reuters via Kitco: 首度破 10 萬（2024-12-05）— https://www.kitco.com/news/off-the-wire/2024-12-05/bitcoin-storms-above-100000-trump-20-fuels-crypto-euphoria
[12] Federal Register: Strategic Bitcoin Reserve — https://www.federalregister.gov/documents/2025/03/11/2025-03992/establishment-of-the-strategic-bitcoin-reserve-and-united-states-digital-asset-stockpile
[13] Crypto Briefing: 跌破 4.1 萬（2026-12）— https://www.cryptobriefing.com/bitcoin-falls-below-41000-first-time-since-2024/
[14] Bloomberg Government: 年內腰斬（2026-12-16）— https://news.bgov.com/banking-law/bitcoins-50-rout-in-2026-deals-blow-to-its-hedging-credentials
[15] Bitcoin Developer Reference: Block chain — https://developer.bitcoin.org/reference/block_chain.html
[16] Bitcoin Optech: Taproot 啟用（2021-11-17）— https://bitcoinops.org/en/newsletters/2021/11/17/
[17] Hashrate Index roundup（2026-12-14）— https://hashrateindex.com/blog/hashrate-index-roundup-december-14-2026/
[18] The Block: hashprice 低於 2022（2026-12-11）— https://theblock.co/news/ecosystems/2026-12-11-bitcoin-miners-face-revenue-squeeze-hashprice-falls-63-below-2022-bear-market-lows-454729
[19] SEC 通用上市標準（2025-09-17）— https://www.sec.gov/newsroom/press-releases/2025-121-sec-approves-generic-listing-standards-commodity-based-trust-shares
[20] 聯合新聞網：虛擬資產服務法三讀（2026-06-30）— https://udn.com/news/story/7239/9598149；科技新報 — https://technews.tw/2026/06/30/virtual-asset-services-act/
[21] Blockworks: History of bitcoin halvings — https://blockworks.com/news/history-of-bitcoin-halvings
[22] CoinStats — https://coinstats.app/coins/bitcoin/price-history/；CoinLore — https://www.coinlore.com/coin/bitcoin/historical-data
[23] The Block: ETF 11 月流出（2026-11-20）— https://theblock.co/news/markets/2026-11-20-us-spot-bitcoin-etfs-see-582-million-in-daily-net-outflows-as-november-total-nears-3-5-billion-444217
[24] The Block: Strategy 持倉（2026-12-07）— https://theblock.co/news/business/2026-12-07-michael-saylor-strategy-buys-more-bitcoin-despite-billions-in-unrealized-losses-ai-fears-450894
[25] Cambridge JBS: 永續能源（2025-04）— https://www.jbs.cam.ac.uk/2025/cambridge-study-sustainable-energy-rising-in-bitcoin-mining/
[26] The Block: Chainalysis 2025 犯罪報告（2026-01-08）— https://www.theblock.co/news/regulation/2026-01-08-crypto-crime-150-billion-usd-2025-state-actors-scale-onchain-chainalysis-384753
[27] Google Research: quantum（2026-03-31）— https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/
