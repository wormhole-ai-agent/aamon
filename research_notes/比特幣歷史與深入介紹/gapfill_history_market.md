# Bitcoin 研究補洞：減半、年度價格、里程碑事件、Mt.Gox/FTX、中本聰候選人、市場結構（截至 2026-12）

注意：多數來源經 WebFetch 小模型摘要，非逐字原文；已標示需複核之處。

## 1. 減半日期、區塊高度、當時價格、供給

### Takeaway

四次減半日期與高度可確認（2012-11-28 / 210,000；2016-07-09 / 420,000；2020-05-11 / 630,000；2024-04-20 / 840,000），獎勵 50→25→12.5→6.25→3.125 BTC。減半當日價格各來源不一，只能給區間。2026-06-12 流通量約 20,057,778 BTC（約 95.5%）。

### Cited Findings

- 區塊高度與日期：210,000＝2012-11-28；420,000＝2016-07-09；630,000＝2020-05-11；840,000＝2024-04-20 — [WebSearch 彙整（Blockworks/Kraken 等）](https://blockworks.com/news/history-of-bitcoin-halvings)（僅取自搜尋摘要）
- 2024-04-20 減半於 block 840,000，獎勵降至 3.125 BTC；下次減半預計 2028 年 — [Wikipedia: Bitcoin protocol](https://en.wikipedia.org/wiki/Bitcoin_protocol)
- 獎勵序列：50（起始）、25（2012 年底）、12.5（2016 夏）、6.25（2020）、3.125（2024） — [Wikipedia: Bitcoin protocol](https://en.wikipedia.org/wiki/Bitcoin_protocol)
- 減半當日價格（來源互相衝突，僅為區間）：2012 約 $11–12.39；2016 約 $640–663；2020 約 $8,500–9,000（一說 $8,572）；2024 約 $66,500（僅單一來源）— [WebSearch 彙整：Blockworks/Kraken/Benzinga/Yahoo](https://blockworks.com/news/history-of-bitcoin-halvings)；報告撰寫時請避免寫單一精確值
- 流通量約 20,057,778 BTC（2026-06-12），上限 21,000,000；目前區塊獎勵 3.125 BTC；預計 2140 年左右發完 — [Wikipedia: Bitcoin](https://en.wikipedia.org/wiki/Bitcoin)

### Inferences

- 20,057,778 / 21,000,000 ≈ 95.5%（自行計算）。到 2026-12 約再增 ~8 萬 BTC（每日約 450 區塊 × 3.125，估計），故約 20.14M、約 95.9%，為推算非來源值。
- 下次減半在 block 1,050,000，依 10 分鐘出塊約 2028 年 4 月前後（推算；Wikipedia 僅稱 2028；算力下滑時可能略延後）。

### Gaps

- 減半當日價格無單一可信資料源（需 CoinGecko/CMC 歷史日價複核）。
- Wikipedia 頁面把 2028 後獎勵誤寫為 1.625 BTC（正確應為 1.5625），勿引用該數字。

## 2. 2013–2026 年度 OHLC 價格表

### Takeaway

CoinStats 與 CoinLore 兩源的年度表大致吻合但略有差異（時區/交易所不同）。2026 為 YTD，高點約 $97.7k、低點約 $41.2k，最新約 $46.4k。

### Cited Findings

CoinStats（Open/Close 為 00:00 UTC；2013 開盤為 6/24 起算；2026 close＝最新價）— [CoinStats](https://coinstats.app/coins/bitcoin/price-history/)（頁面同時寫「to December 20, 2026」與「Last revised: December 2, 2026」，as-of 日期矛盾）：

| 年              | Open      | High       | Low       | Close     |
| --------------- | --------- | ---------- | --------- | --------- |
| 2013（自 6/24） | 107.98    | 1,143.82   | 66.68     | 761.59    |
| 2014            | 761.59    | 961.68     | 303.54    | 320.44    |
| 2015            | 320.44    | 464.22     | 183.13    | 430.72    |
| 2016            | 430.72    | 975.13     | 366.68    | 963.66    |
| 2017            | 963.66    | 19,756.02  | 775.18    | 14,112.20 |
| 2018            | 14,112.20 | 17,527.30  | 3,163.93  | 3,694.45  |
| 2019            | 3,694.45  | 13,964.64  | 3,366.27  | 7,189.97  |
| 2020            | 7,189.97  | 29,286.35  | 4,055.19  | 28,937.95 |
| 2021            | 28,937.95 | 68,718.90  | 28,820.72 | 46,215.68 |
| 2022            | 46,215.68 | 48,162.89  | 15,618.46 | 16,536.94 |
| 2023            | 16,536.94 | 44,624.00  | 16,509.28 | 42,276.60 |
| 2024            | 42,276.60 | 108,223.66 | 38,584.33 | 93,575.21 |
| 2025            | 93,575.21 | 126,017.91 | 74,657.83 | 87,620.84 |
| 2026（YTD）     | 87,620.84 | 97,747.64  | 41,247.39 | 46,348.76 |

CoinLore（交叉比對；High/Low 為其 Max/Min，Open 取自其「Yearly Returns」表）— [CoinLore](https://www.coinlore.com/coin/bitcoin/historical-data)：

- 2013：open 135.30 / high 1,156 / low 65.53 / close 754.01
- 2014：754.97 / 1,017 / 289.30 / 320.19
- 2015：320.43 / 495.56 / 171.51 / 430.57
- 2016：430.72 / 979.40 / 354.91 / 963.74
- 2017：963.66 / 20,089 / 755.76 / 14,156
- 2018：14,112 / 17,712 / 3,163 / 3,746
- 2019：3,745 / 13,971 / 3,375 / 7,201
- 2020：7,196 / 29,276 / 3,870 / 28,977
- 2021：28,993 / 68,743 / 28,768 / 46,266
- 2022：46,266 / 48,127 / 15,549 / 16,536
- 2023：16,538 / 44,344 / 16,506 / 42,233
- 2024：42,264 / 108,143 / 38,607 / 93,647
- 2025：93,563 / 126,021 / 74,612 / 87,640
- 2026 YTD：87,642 / 97,710 / 41,203 / 46,439
- 衝突：2013 開盤兩源不同（CoinStats 6/24 起算 107.98；CoinLore 135.30）；2019 開盤 3,694 vs 3,745；2020 低點 4,055 vs 3,870；2017 高點 19,756 vs 20,089（交易所/聚合方式差異）。報告引用整數級或「約」即可。
- 歷史最高：$126,017.91（2025-10-06，CoinStats）；CoinLore $126,021；StatMuse 各頁 2025 高點 $109,115–126,198 不一致 — [WebSearch 摘要](https://statmuse.com/money/ask/bitcoin-year)

### Inferences

- 2026 年報酬約 -47%（87.6k → ~46.4k，自行計算）。2022 為 -64%、2018 為 -74%（以 close/open 計，自行計算）。

### Gaps

- 未取得 CoinMarketCap/CoinGecko 原始頁面；2026 數字為 YTD 隨時變動。

## 3. 里程碑事件

### Takeaway

SegWit 實際啟用於 2017-07-21（block 477,120），不是 8 月；2017-08-01 BCH 分叉（block 478,559）。2021-11-10 ATH 約 $69k。中國禁挖使算力數週內大跌約 38–50%。Tesla 於 2021-02-08 披露 $15 億買入。Ordinals 2023 年上線（日期未取得）。

### Cited Findings

- SegWit：礦工以 BIP 91 於 2017-07-21 啟用，高度 477,120；BCH 於 2017-08-01 在 block 478,559 分叉，當日 BTC 約 $2,700、BCH 約 $240 — [Wikipedia: Bitcoin Cash](https://en.wikipedia.org/wiki/Bitcoin_Cash)。與 Wikipedia: Bitcoin 的「2017 年 8 月啟用」說法衝突 — [Wikipedia: Bitcoin](https://en.wikipedia.org/wiki/Bitcoin)（可能指 8 月鎖定/鏈上啟動；本筆記未驗證，建議寫「2017 年 7–8 月」並註明 7/21 為 BIP 91 啟用點）
- 2021-11-10 達成當時 ATH：約 $69,000（Coinbase $69,225；CoinGecko $69,044），同日美國通膨創 30 年高；2024-03 才再被超越 — [Axios](https://www.axios.com/2024/03/05/bitcoin-btc-all-time-high-record-69000), [Business Standard](https://www.business-standard.com/amp/article/international/bitcoin-hits-new-all-time-high-above-69-000-multiple-factors-drive-gains-121111100022_1.html), [Cointelegraph](https://cointelegraph.com/markets/bitcoin-price-briefly-hits-69k-ath-before-plummeting-back-to-earth)
- 中國：2021 年禁止加密貨幣交易與挖礦；2025-10 中國仍佔約 14% 挖礦 — [Wikipedia: Bitcoin](https://en.wikipedia.org/wiki/Bitcoin)
- 算力影響：Cambridge CBECI 估 2021-06 全網算力降 38%；鏈上數據顯示 5 月中高點約 180 EH/s 降至 6 月底不到 90 EH/s（-50% 以上）；中國佔比 2019-09 75.5% → 2021-04 46% → 2021-06 34.3% → 2021-07 0% — [Cambridge](https://www.jbs.cam.ac.uk/insight/2021/geographic-shift/), [The Block](https://www.theblock.co/post/111475/cambridge-china-bitcoin-mining-fading-crackdown)（經搜尋摘要；兩個降幅衡量方式不同）
- Tesla：2021-02-08 向 SEC 申報披露 2021 年 1 月起共投資 $15 億 BTC，BTC 當日漲約 7% 至 $40,000 以上 — [TechCrunch](https://techcrunch.com/2021/02/08/tesla-buys-1-5b-in-bitcoin-may-accept-the-cryptocurrency-as-payment-in-the-future), [The Block](https://theblock.co/news/ecosystems/2021-02-08-tesla-has-bought-1-5-billion-bitcoin-btc-94155)
- Square：2020 年投資 $5,000 萬 BTC（Wikipedia 僅此，無日期）— [Wikipedia: Bitcoin](https://en.wikipedia.org/wiki/Bitcoin)
- Ordinals：2023 年上線 — [Wikipedia: Bitcoin](https://en.wikipedia.org/wiki/Bitcoin)
- 美國首批 11 檔現貨 BTC ETF 於 2024 年 1 月開始交易 — [Wikipedia: Bitcoin](https://en.wikipedia.org/wiki/Bitcoin)

### Gaps

- Square 購買精確日期（外界普遍稱 2020-10-08，$50M，約 4,709 BTC）本次未取得來源，勿直接寫；Tesla 2022 年賣出多數持倉亦未查證。
- Ordinals 確切日期（常見說法 2023-01-21 主網首個 inscription、Casey Rodarmor）未取得來源（Wikipedia 專頁 404）。
- 中國 2021-05-21 國務院金融穩定委員會表態、6 月四川/內蒙古清退之確切日期未取得原文。

## 4. Mt.Gox 與 FTX

### Takeaway

Mt.Gox 2014 年破產，丟失約 85 萬 BTC（後尋回 20 萬，淨約 65 萬）；償付一再延期，最新 2026-10-16 公告延至 2027-10-31，鏈上仍歸屬約 34,400 BTC。FTX 2022-11-11 聲請破產，2024-10 重整計畫獲准，小額客戶全額賠付。

### Cited Findings

- Mt.Gox 損失：約 75 萬客戶 BTC + 10 萬自有，約佔全部比特幣 7%，申報時約 $4.73 億；2014-03-20 在舊錢包尋獲 199,999.99 BTC，損失從 85 萬降至 65 萬；WizSec 2015 年結論多數或全部遭竊（自 2011 年底起自熱錢包）— [Wikipedia: Mt. Gox](https://en.wikipedia.org/wiki/Mt._Gox)
- 時間線：2014-02-28 東京申請民事重整；2014-03-09 美國破產保護；2014-04-16 放棄重建、申請清算；2021-10-20 重整計畫獲 99% 債權人（83% 表決權）接受，2021-11-16 正式核准 — [Wikipedia: Mt. Gox](https://en.wikipedia.org/wiki/Mt._Gox)
- 受託人 2022-07-06 持有近 142,000 BTC — [Wikipedia: Mt. Gox](https://en.wikipedia.org/wiki/Mt._Gox)
- 延期：2023-09-21 延至 2024-10-31，後續延至 2025、2026；2026-10-16 公告延至 2027-10-31，原因為部分債權人未完成程序及付款處理問題；Arkham 歸屬錢包約 34,400 BTC（約 $28 億，與頁面顯示 BTC 約 $45.9k 的價格不吻合，USD 數字存疑）；受託人未披露剩餘待分配量 — [Cointelegraph, 2026-10-20](https://cointelegraph.com/news/mt-gox-creditor-repayment-deadline-extended-2027), [Decrypt](https://decrypt.co/381392/mt-gox-pushes-repayment-deadline-to-2027-with-2-8b-in-bitcoin-still-to-distribute)
- 延期次數說法衝突：Cointelegraph 標題「第六次」、內文「自 2023-09 起第四次」 — 同上
- FTX：2022-11-02 CoinDesk 報導 Alameda 資產多為 FTT；11-06 CZ 宣布出售 FTT；11-08 Binance 簽非約束性收購意向書；11-09 撤出；11-11 FTX、FTX.US、Alameda 及逾 100 家關係企業在 Delaware 聲請破產；三日擠兌提領約 $60 億；NYT 報導欠款最多 $80 億；11-11 約 $4.73 億「未經授權交易」被盜；2024-10-07 法官 Dorsey 核准重整計畫，餘額低於 $5 萬的客戶全額賠付（以崩盤日幣價計）— [Wikipedia: FTX](https://en.wikipedia.org/wiki/FTX)

### Gaps

- SBF 的判決（常見：2023-11 定罪、2024-03 判刑 25 年）本次未取得來源。
- Mt.Gox 實際已償付 BTC 總量與 2024-07 起分發細節未取得。

## 5. 中本聰候選人：已確立 vs 推測

### Takeaway

無任何候選人被證實，且皆否認。唯一有法院裁決的是 Craig Wright「不是」中本聰（2024-05-20）。

### Cited Findings

- 全部：未證實 — [Wikipedia: Satoshi Nakamoto](https://en.wikipedia.org/wiki/Satoshi_Nakamoto)
- Hal Finney（1956–2014）：早期密碼龐克，第一位使用軟體者；住處離 Dorian Nakamoto 數個街區；Forbes 委託的文風分析顯示其與中本聰最接近；Greenberg 會面並查驗電郵與錢包後相信他說實話；Finney 否認；2026 紀錄片 _Finding Satoshi_ 提出 Finney 與 Len Sassaman 合作說（單一紀錄片主張，屬推測）— 同上
- Nick Szabo：Bit Gold 作者；2013-12 Skye Grey 文風分析；Frisby 承認僅為間接證據；Szabo 2014-07 否認；NYT 2015 稱最具說服力證據指向 Szabo — 同上
- Adam Back：Hashcash 作者、白皮書引用；2018 McAfee、2020 YouTube 指稱；2024 HBO _Money Electric_ 提及（文風相近、2013-04-17 Bitcointalk 現身與中本聰持幣曝光同日）；2026-04 Carreyrou（NYT）報導，Back 多次否認稱巧合 — 同上
- Peter Todd：HBO _Money Electric_（2024-10，導演 Cullen Hoback）依聊天訊息時間點、加拿大英語用法及 Todd 一句「犧牲」比特幣的話推論；Todd 稱「荒謬」「grasping at straws」— 同上（紀錄片證據屬推測，無技術性證明）
- Dorian Nakamoto：2014-03 Newsweek 指認，當天否認，報導方法遭批評 — 同上
- Craig Wright：2024-05-20 英國高等法院（COPA 案，法官 Mellor）裁定他不是中本聰，證據為偽造；2024-12-19 因藐視法庭判一年有期徒刑緩刑兩年 — 同上

### Gaps

- Wikipedia 頁面末段 11k 字元未讀；Carreyrou 2026-04 報導與 _Finding Satoshi_ 皆為二手摘要，未查原文。

## 6. 現今市場結構

### Takeaway

BTC 價格約 $45.9–46.4k（2026-12 中旬）。公司/ETF 持倉資料可得，但市值排名與 24h 成交量未取得 2026-12 資料。

### Cited Findings

- IBIT：2026-12-15 NAV 約 $25.68，YTD 總報酬約 -46.8%；2026-12-08 流通股 1,249,560,000（NAV $26.97）；12-04 為 1,273,360,000 股 — [iShares/BlackRock IBIT 頁](https://www.blackrock.com/us/individual/products/333011/ishares-bitcoin-trust-etf?asofDt=2026-11-30)（搜尋摘要）
- BitcoinTreasuries（頁面未標日期，BTC 價 $45,913，約 2026-12 中）：上市公司合計 1,233,648 BTC（約 $566 億）；Strategy 853,500；Strive 44,310；Twenty One 44,035；Metaplanet 44,000；Bullish 22,000；MARA 20,415；SpaceX 18,712；Coinbase 18,000；Trump Media 15,649；Tesla 11,509；Block 第 11 名 9,237；Riot 第 29 名 2,418；私人公司 201,884；政府 645,663；ETF 與交易所 1,589,940；DeFi 等 373,360 — [BitcoinTreasuries](https://bitcointreasuries.net/)
- 衝突：Q1 2026 報告 Metaplanet 40,177 BTC（成本均價 $104,106）、MARA 38,689 BTC（年初 53,822，賣幣後）— [Bloomberg Government 轉述搜尋摘要](https://news.bgov.com/crypto/second-biggest-bitcoin-hoarder-metaplanet-weighs-crypto-sales)；與 BitcoinTreasuries 的 Metaplanet 44,000、MARA 20,415 不同期，MARA 數字下降可能反映後續再度出售，未驗證。Metaplanet 2026-12-04 報導考慮出售約 15% BTC 並放棄年底 10 萬 BTC 目標（同上來源）
- 2025-07-24 快照（過時）：BTC 排名第 1，市值約 $2.36T，24h 量約 $726 億 — [CoinMarketCap historical](https://coinmarketcap.com/historical/20250724)
- 既有筆記：ETF 總淨資產 2026-11-19 約 $766 億（見 economics_market.md）

### Inferences

- 市值約 20.14M × $46k ≈ $0.93T（推算，非來源）。排名仍應為第 1（無反證，亦無 2026-12 來源）。
- IBIT 淨資產約 $320–340 億（1.25B 股 × ~$26–27，自行推算，勿當作來源值）。

### Gaps

- 2026-12 市值、排名、24h 成交量、現貨 ETF 總 AUM、IBIT 官方 AUM：未取得（CMC/CoinGecko/Farside 頁未能抓到）。
- Bitcoin Standard Treasury 等持倉未列於來源。
