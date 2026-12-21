# Bitcoin 前史與早期歷史（1980s–2016）

注意：多數數據來自 Wikipedia 等次級來源（已盡量標註）；WebFetch 為小模型摘要，部分細節未能以原始文件逐字驗證，已列於 Gaps。

## 1. 前身技術：Chaum eCash、Hashcash、b-money、Bit Gold、RPOW

### Takeaway

Bitcoin 把既有零件組合起來：Chaum 的匿名電子現金（但依賴中央發行者）、Hashcash 的工作量證明、b-money 與 Bit Gold 的去中心化「算力造幣」構想（皆未真正落地或需信任），Finney 的 RPOW（可重複使用 PoW）。Bitcoin 的新意是以 PoW 鏈式帳本在無須信任第三方下解決雙花。

### Cited Findings

- David Chaum 1982 年的盲簽章研究讓銀行能驗證鈔票而無法連結提領者，1983 年申請專利；1989 年成立 DigiCash — [Wikipedia: DigiCash](https://en.wikipedia.org/wiki/DigiCash)
- eCash：1994 公開試驗（cyberbucks）；1995 年 Mark Twain Bank（聖路易）成為首家接受 eCash 的銀行；1998 年約 5,000 用戶、300 商家；Microsoft 曾洽談納入 Windows 95 但授權未完全談成；Visa 據報曾提出 4,000 萬美元入股 — [Wikipedia: DigiCash](https://en.wikipedia.org/wiki/DigiCash)
- eCash 限制：仍依賴可被施壓或關閉的中央銀行/發行者；Chaum 稱進場時電子商務尚未成熟、難向用戶解釋隱私價值；DigiCash 1998 年申請 Chapter 11 破產，資產出售，eCash Technologies 2002 年被 InfoSpace 收購 — [Wikipedia: DigiCash](https://en.wikipedia.org/wiki/DigiCash)
- Dwork & Naor：以計算謎題賦予成本的想法 1992 年提出（參考文獻標 1993）— [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
- Hashcash（Adam Back，1997）：以 PoW 抑制垃圾郵件與 DoS，寄件者算出郵戳、收件者低成本驗證。限制：難調整難度（太高排除低階設備，太低擋不住敵意者）、摩爾定律迫使難度持續上升、殭屍網路可放大垃圾郵件發送者算力、ASIC 可比一般 CPU 快約三個數量級；Hashcash 本身不是貨幣（無共識帳本）— [Wikipedia: Hashcash](https://en.wikipedia.org/wiki/Hashcash)
- b-money（Wei Dai）：任何人可透過廣播某未解計算題的解來造幣，造幣量等於該計算成本（原文例：100 小時運算成本 3 籃商品→3 單位）。作者自承：第一協定依賴同步、無法干擾的匿名廣播頻道（不切實際），故提出第二協定；伺服器需一定程度被信任，用保證金、罰款、獎勵揭發來嚇阻；各帳戶管理者需對運算成本達成共識，但此資訊可能不可得/不準/過時，附錄改以拍賣解決 — [Wei Dai, b-money 原文](http://www.weidai.com/bmoney.txt)（原文無發表日期，通說 1998 年，見 Gaps）
- Bit Gold（Nick Szabo）：1998 年設計，2005 年 12 月部落格發表；參與者解密碼謎題，解答記錄於拜占庭容錯的公共登記簿並連結解題者公鑰，每個解成為下一題的一部分，形成鏈；目標是不依賴可信中央權威；從未實作，被稱為 Bitcoin 架構的直接前身 — [Wikipedia: Bit gold](https://en.wikipedia.org/wiki/Bit_gold)
- RPOW（Hal Finney，2004）：「第一個可重複使用的工作量證明系統」，以 Hashcash 為 PoW 演算法 — [Wikipedia: Hal Finney](<https://en.wikipedia.org/wiki/Hal_Finney_(computer_scientist)>); [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)

### Inferences

- 各方案的缺口：Chaum=中央發行者單點；Hashcash=PoW 不可轉讓/無共識帳本；b-money=需同步廣播與可信伺服器；Bit Gold=未實作且登記簿共識機制含糊；RPOW=（依一般認知）依賴可信硬體/伺服器，但本次未取得來源。
- 此處「Bitcoin 結合上述零件」為推論，非單一來源明文。

### Gaps

- RPOW 具體限制（IBM 4758 安全協處理器、中央伺服器）未取得可引用來源。
- b-money 發表日期（通說 1998 年 11 月）原文無日期，未驗證。
- Bitcoin 白皮書引用 Hashcash、b-money 的原文引用清單未直接讀取（PDF 無法解析）；Chaum 1980s 論文原文未讀。

## 2. 中本聰：白皮書、創世區塊、Hal Finney、通訊與消失

### Takeaway

2008-08-18 註冊 bitcoin.org，2008-10-31 發佈白皮書，2009-01-03 挖出創世區塊（嵌入 Times 標題），2009-01-12 首筆轉帳給 Hal Finney；2010 年中把原始碼庫與警報金鑰交給 Gavin Andresen，最後公開發言 2010 年 12 月，最後已知電郵 2011-04-23。

### Cited Findings

- 2008-08-18 註冊 bitcoin.org 域名並建站 — [Wikipedia: Satoshi Nakamoto](https://en.wikipedia.org/wiki/Satoshi_Nakamoto)
- 2008-10-31 白皮書《Bitcoin: A Peer-to-Peer Electronic Cash System》發佈到密碼學郵件列表 — [Wikipedia: Satoshi Nakamoto](https://en.wikipedia.org/wiki/Satoshi_Nakamoto)；白皮書全文 [bitcoin.org/bitcoin.pdf](https://bitcoin.org/bitcoin.pdf)
- 創世區塊（block 0）：獎勵 50 BTC，coinbase 嵌入文字 "The Times 03/Jan/2009 Chancellor on brink of second bailout for banks"，日期 2009-01-03 — [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)。Wikipedia 的 Satoshi 條目則把創世區塊與 v0.1 SourceForge 釋出併寫於 2009-01-09（兩條目日期表述略有出入；創世區塊時間戳 2009-01-03 為通說）— [Wikipedia: Satoshi Nakamoto](https://en.wikipedia.org/wiki/Satoshi_Nakamoto)
- 2009-01-09 第一個開源客戶端（v0.1）於 SourceForge 釋出 — [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
- 2009-01-12 Hal Finney 自中本聰收到 10 BTC，為首筆比特幣轉帳（block 170）— [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
- Hal Finney（1956-05-04 生，2014-08-28 因 ALS 逝於 Phoenix，由 Alcor 冷凍保存）：首位除中本聰外使用軟體、回報 bug 並改進者，否認自己是中本聰 — [Wikipedia: Satoshi Nakamoto](https://en.wikipedia.org/wiki/Satoshi_Nakamoto); [Wikipedia: Hal Finney](<https://en.wikipedia.org/wiki/Hal_Finney_(computer_scientist)>)
- 2010 年中：中本聰把原始碼庫與網路警報金鑰交給 Gavin Andresen，並將數個相關域名移交其他社群成員；2010 年 12 月前仍活躍 — [Wikipedia: Satoshi Nakamoto](https://en.wikipedia.org/wiki/Satoshi_Nakamoto)
- 最後已知電郵：2011-04-23 寄給 Mike Hearn，稱已「moved on to other things」，專案交在 Gavin 等人「good hands」；最後公開訊息為 2010-12-12（來源為二手報導）。電郵真偽未獨立驗證 — [Tom's Hardware 等彙整搜尋結果](https://www.tomshardware.com/tech-industry/cryptocurrency/bitcoin-creator-satoshi-disappeared-on-this-day-15-years-ago-leaving-a-final-public-message-ive-moved-on-to-other-things-true-identity-of-satoshi-nakamoto-entity-remains-unknown); [The Defiant](https://thedefiant.io/news/people/bitcoin-creator-satoshi-nakamoto-sent-final-email-to-mike-hearn-on-april-23-2011-6735013c)；Wikipedia 資訊框將活躍期結束標為 2011-04-26，與之略異 — [Wikipedia: Satoshi Nakamoto](https://en.wikipedia.org/wiki/Satoshi_Nakamoto)
- 持幣估計：自 2010 年起未動用的錢包約 110 萬 BTC；2021 年估計範圍 75 萬至 110 萬 BTC — [Wikipedia: Satoshi Nakamoto](https://en.wikipedia.org/wiki/Satoshi_Nakamoto)
- 身分至今未確認 — [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)

### Inferences

- 中本聰在 2010 年下半至 2011 年 4 月間逐步退場，並先行交接開發權，使專案去人格化。

### Gaps

- 白皮書摘要原文與頁數未能解析（PDF 壓縮）；請寫作時直接引用 bitcoin.org。
- Finney 2009-01-11 推文 "Running bitcoin"、Satoshi 在 metzdowd/bitcointalk 的原始貼文未直接讀取。
- Patoshi 模式（約 1.1M BTC 的挖礦特徵）未取得可靠來源。

## 3. 重要早期事件：Pizza Day、Mt.Gox、Silk Road、基金會、首次減半

### Takeaway

2010 Pizza（10,000 BTC）；2010-07 Mt.Gox 上線，2014-02 崩潰（約 85 萬 BTC）；Silk Road 2011-02 至 2013-10 被 FBI 查封；基金會 2012-09 成立後陷入醜聞與財務困境；首次減半 2012-11-28。

### Cited Findings

- Pizza Day：2010-05-22 Laszlo Hanyecz 以 10,000 BTC 購買兩個 Papa John's 披薩，當時價值約 41 美元 — [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
- 價格：2010-05 低於 0.01 美元；2011-02～04 約 1 美元（與美元平價）— [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
- Mt.Gox：Jed McCaleb 2006 年底構想 Magic: The Gathering 卡牌交易站，2007-01 買下 mtgox.com；2010-07-18 轉為比特幣交易所；2011-03 賣給 Mark Karpelès；2013-04 前後起處理全球逾 70% 比特幣交易 — [Wikipedia: Mt. Gox](https://en.wikipedia.org/wiki/Mt._Gox)
- 2011-06-19 Mt.Gox 遭入侵，名目價格瞬間跌至 0.01 美元，逾 875 萬美元帳戶受影響；2011-10 約 2,609 BTC 送至無效位址而遺失 — [Wikipedia: Mt. Gox](https://en.wikipedia.org/wiki/Mt._Gox)
- 2014 崩潰：2014-02-07 暫停提領；2014-02-24 暫停交易、網站下線；2014-02-28 於東京申請民事再生；2014-03-09 申請美國破產保護；2014-04-16 申請清算。總計遺失約 85 萬 BTC（約 75 萬為客戶、約 10 萬為公司，當時約佔流通量 7%）；2014-03-20 在舊錢包發現約 20 萬 BTC，淨損失降至約 65 萬 — [Wikipedia: Mt. Gox](https://en.wikipedia.org/wiki/Mt._Gox)。History of bitcoin 條目寫「報導稱 744,000 BTC 被盜」— [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)（數字與 85 萬並不矛盾，口徑不同，需註明）
- Mt.Gox 後續：2019-03-14 東京地方法院判 Karpelès 偽造資料（虛增 3,350 萬美元）有罪，30 個月徒刑緩刑 4 年，其餘（含業務侵占）無罪；2022-07 受託人仍持約 14.2 萬 BTC — [Wikipedia: Mt. Gox](https://en.wikipedia.org/wiki/Mt._Gox)
- Silk Road：2011-02 上線（約半年開發）；2013-05 遭持續 DDoS；2013-10-01 Ross Ulbricht 於舊金山被捕，FBI 關站；2013-10-02 查封引發閃崩至 110 美元；FBI 稱查封約 144,000 BTC（約 2,850 萬美元）；2013-11-06 Silk Road 2.0 上線，2014-11-06 被 FBI/Europol 關閉；2014-06-27 美國法警署拍賣 29,657 BTC；2015-02-04 陪審團七項罪名成立；2015-05-29 判兩個無期徒刑且不得假釋，沒收 1.83 億美元 — [Wikipedia: Silk Road](<https://en.wikipedia.org/wiki/Silk_Road_(marketplace)>)；History of bitcoin 條目另記「約 26,000 BTC」於逮捕時被查封（與 144,000 不一致，後者為 FBI 稱 Ulbricht 電腦中所見）— [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
- Silk Road 銷售：2011-02-06 至 2013-07-23 起訴書統計約 9,519,664 BTC 總銷售額，約 1.83 億美元（以交易時價），佣金約 1,300 萬美元；買家逾 10 萬 — [Wikipedia: Silk Road](<https://en.wikipedia.org/wiki/Silk_Road_(marketplace)>)
- 2025-01-21 川普赦免 Ulbricht（超出時間範圍，僅供參考）— 同上
- 比特幣基金會：2012-09 成立（仿 Linux Foundation，美國非營利）；創辦人含 Gavin Andresen、Jon Matonis、Mark Karpelès、Charlie Shrem、Peter Vessenes（Vessenes 為首任董事長）；2013-06 加州金融機構部命令其停止無照匯款業務；2014-01 副主席 Charlie Shrem 因 Silk Road 相關匯款業務被捕辭職；2014-02 Karpelès 辭職；2014-05 董事會風波、多人辭職；2015-07 揭露近乎破產、裁員 — [Wikipedia: Bitcoin Foundation](https://en.wikipedia.org/wiki/Bitcoin_Foundation); [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)（創辦人名單二者表述不同，Bitcoin Foundation 條目僅列 Vessenes 為首任主席）
- 首次減半：2012-11-28，區塊 210,000，獎勵 50→25 BTC，約此時流通量達 1,050 萬（供給上限一半）；當日價格約 12 美元 — [Bitcoin Wiki: Halving day 2012](https://en.bitcoin.it/wiki/Halving_day_2012)；價格 [TechCrunch 2016](https://techcrunch.com/2016/07/09/the-reward-for-mining-bitcoin-was-just-cut-in-half/amp/)、[Investing.com](https://ca.investing.com/news/cryptocurrency-news/bitcoins-btc-historic-first-halving-happened-12-years-ago-on-this-date-details-3727287)（二手）
- 第二次減半：2016-07（TechCrunch 文章日期 2016-07-09），獎勵 25→12.5 BTC — [TechCrunch](https://techcrunch.com/2016/07/09/the-reward-for-mining-bitcoin-was-just-cut-in-half/amp/)（僅依 URL 日期與標題；12.5 為依區塊 420000 規則推得）
- 技術危機：2010 年 CVE-2010-5139 數值溢位使單筆交易鑄出 1,840 億 BTC，礦工重組鏈移除；2013-03 v0.8 的 BerkeleyDB→LevelDB 遷移造成鏈分叉（24 區塊重組）— [Wikipedia: Bitcoin Classic](https://en.wikipedia.org/wiki/Bitcoin_Classic)（該條目附帶資訊）；[Bitcoin Wiki](https://en.bitcoin.it/wiki/Block_size_limit_controversy) 亦述 2013-03 分叉

### Inferences

- Mt.Gox 的壟斷（>70%）與崩潰，加上 Silk Road 與基金會醜聞，構成 2013–2015 的信任危機，並推動後續監管討論（交給其他研究者）。

### Gaps

- Pizza Day 的 bitcointalk 原帖日期（2010-05-18）與披薩價格約 25 美元未驗證（bitcoin.it 頁面 404）。
- Silk Road 逮捕時查封 BTC 數量兩個說法衝突，未查到法院文件原文（DOJ 公告）。
- 第一次/第二次減半當日價格非價格資料庫數據。

## 4. 早期擴容辯論 2015–2016 與 Bitcoin Core

### Takeaway

1MB 上限為中本聰 2010 年加入；2015 年隨交易量增長演變為區塊大小之爭：XT（8MB，BIP101）→ Core 2015-12 容量路線圖（SegWit 軟分叉）→ Classic（2MB）→ 2016-02 香港圓桌共識；SegWit 最終於 2017-08-24 啟用（超出範圍）。

### Cited Findings

- 2010 年中本聰以兩個「隱蔽」commit 加入 1MB 上限；2010-10-03 Jeff Garzik 發布提升至 7MB 的補丁，無人使用且中本聰建議不要 — [Bitcoin Wiki: Block size limit controversy](https://en.bitcoin.it/wiki/Block_size_limit_controversy)
- 2013-03 v0.8.0 未執行原限制導致升級節點分叉；2013-05 硬分叉移除舊限制，使 1MB 成實質約束 — [Bitcoin Wiki](https://en.bitcoin.it/wiki/Block_size_limit_controversy)
- 2014-06-10 Mike Hearn 提 BIP 64；2014-12-27 XT 客戶端 v0.10 釋出 — [Wikipedia: Bitcoin XT](https://en.wikipedia.org/wiki/Bitcoin_XT)
- 2015-06-22 Gavin Andresen 發布 BIP 101：8MB 區塊、每兩年加倍，需 1,000 區塊中 75% 發訊（2016 年起）；2015-08-06 併入 XT；媒體（Guardian）稱「比特幣面臨內戰」— [Wikipedia: Bitcoin XT](https://en.wikipedia.org/wiki/Bitcoin_XT)
- 其他提案：BIP 102（2015-11-11，2MB）；Classic 採 BIP 109 於 2016 年硬分叉至 2MB — [Bitcoin Wiki](https://en.bitcoin.it/wiki/Block_size_limit_controversy)
- XT 未獲足夠支持啟動，「導致 Mike Hearn 辭職」（無日期）；Hearn 於 2016-01 前已賣光其比特幣（價格低於 500 美元）— [Bitcoin Wiki](https://en.bitcoin.it/wiki/Block_size_limit_controversy)；[搜尋結果引述](https://www.tomshardware.com/tech-industry/cryptocurrency/bitcoin-creator-satoshi-disappeared-on-this-day-15-years-ago-leaving-a-final-public-message-ive-moved-on-to-other-things-true-identity-of-satoshi-nakamoto-entity-remains-unknown)
- Scaling Bitcoin 香港工作坊末日 2015-12-07：Pieter Wuille 提出 Segregated Witness；Gregory Maxwell 在 bitcoin-dev 發布容量路線圖（SegWit 測試網 2015-12，主網預期 2016-04 左右）；2015-12-21 Bitcoin Core 發布「Capacity increases for the Bitcoin system」聲明，簽署者據 GitHub 佔 2015 年 Core 逾 90% commits；路線圖不含硬分叉 — [Bitcoin Core roadmap](https://bitcoincore.org/en/2015/12/07/roadmap/)、[Capacity increases](https://bitcoin.org/en/bitcoin-core/capacity-increases)、[Capacity FAQ](https://bitcoincore.org/en/2015/12/23/capacity-increases-faq/)；摘要見 [CoinDesk](https://coindesk.com/segregated-witness-bitcoin-block-size-debate/)
- 香港圓桌：2016-02-21 於 Cyberport，礦池與開發者簽署協議：Core 貢獻者於 2016-07 前備妥硬分叉程式碼，若社群支持約 2017-07 啟動；簽署者承諾在硬分叉釋出時於生產環境運行 SegWit；礦工代表約 80% 算力。更早 2016-02-11 另一圓桌據報拒絕 Classic。Classic 與 02-21 協議的關聯未證實 — [Bitcoin Roundtable Consensus](https://medium.com/bitcoinroundtable/bitcoin-roundtable-consensus-266d475a61ff)、[Coinspeaker](https://coinspeaker.com/major-bitcoin-developers-and-miners-reach-consensus-on-the-block-size/amp)
- 2016-05 Antpool（吳忌寒）表示未有區塊增大硬分叉不會運行 SegWit — [Nasdaq](https://www.nasdaq.com/articles/antpool-will-not-run-segwit-without-bitcoin-block-size-increase-hard-fork-2016-05-23)
- SegWit 啟用窗口 2016-11-15 開啟，要求 95% 礦工發訊；2017-08-09 鎖定、2017-08-24（區塊 481,824）啟用；2017-08-01 Bitcoin Cash 由 1MB vs 8MB 分叉產生（範圍外，僅作結局註記）— [Wikipedia: SegWit](https://en.wikipedia.org/wiki/Segregated_Witness)；[Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
- 2016-07 CheckSequenceVerify 軟分叉啟用 — [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
- Bitcoin Classic 前八個月主張 1MB→2MB，2016-11 轉為由礦工與節點決定 — [Wikipedia: Bitcoin Classic](https://en.wikipedia.org/wiki/Bitcoin_Classic)

### Inferences

- 辯論核心是「鏈上擴容（大區塊硬分叉）vs. 分層/軟分叉優先」的治理與去中心化取捨；Core 取後者，礦工與部分企業傾向前者，延宕至 2017 才解決。

### Gaps

- XT 的 Reddit 審查、DDoS、節點占比，Classic 確切發布日（約 2016-02）、2015-08 與 2015-09 Scaling Bitcoin Montreal 細節未取得來源。
- Bitcoin Core 專案演進（Satoshi→Andresen→Wladimir van der Laan 擔任維護者，2014）未取得來源。
- 簽署香港協議者完整名單與 BIP 109 細節未取得。

## 5. 價格里程碑 2009–2016

### Takeaway

由零到 2013-11 的首個約 1,100–1,240 美元高點，2014–2015 熊市低至約 170–200 美元，2016 年底回到約 960 美元。

### Cited Findings

- 2010-05：低於 0.01 美元；2011-02～04：約 1 美元 — [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
- 2010-05-22 Pizza：10,000 BTC ≈ 41 美元（約 0.004 美元/BTC）— 同上
- 2011-06-19 Mt.Gox 名目價閃崩至 0.01 美元 — [Wikipedia: Mt. Gox](https://en.wikipedia.org/wiki/Mt._Gox)
- 2012-11-28 首次減半約 12 美元 — [TechCrunch](https://techcrunch.com/2016/07/09/the-reward-for-mining-bitcoin-was-just-cut-in-half/amp/)
- 2013-04 約 260 美元；2013-11 約 1,163 美元 — [Investing.com](https://ca.investing.com/news/cryptocurrency-news/bitcoins-btc-historic-first-halving-happened-12-years-ago-on-this-date-details-3727287)（二手）；2013-11-29 為 1,242 美元（Wikipedia）— [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)。兩來源數字不同（1,163 vs 1,242，疑為不同交易所/定義）。
- 2013-10-02 Silk Road 查封後閃崩至 110 美元 — [Wikipedia: History of bitcoin](https://en.wikipedia.org/wiki/History_of_bitcoin)
- 2013 年底約 817 美元；2014 年初約 1,000 美元；2014 年底約 302–320 美元；2015-01 低約 171.51（日資料）至 177 美元；2015 年底約 430 美元；2016-12-31 約 958–964 美元 — [Motley Fool/StatMuse/Bankrate 彙整搜尋結果](https://www.bankrate.com/investing/bitcoin-price-history)、[CoinDesk: Ends 2015 on top](https://www.coindesk.com/bitcoin-price-in-2015-doom-and-gloom-give-way-to-positive-years-end)
- 2016-02 圓桌共識後價格回升至約 450 美元 — [Finance Magnates](https://www.financemagnates.com/cryptocurrency/trading/bitcoin-price-rebounds-to-450-levels-after-consensus-is-reached/)

### Inferences

- 價格每個階段與重大事件（Silk Road、Mt.Gox、擴容之爭）有關聯，但因果未證。

### Gaps

- 2009 年無市場價格（首個公開報價 2009-10 約 1,309 BTC/美元的 New Liberty Standard 來源未取得）。
- 以上多為二手彙整，未取得交易所原始數據（建議以 CoinDesk BPI 或 Bitstamp 歷史數據覆核）。
