# 研究：AI「中間人」生意的窗口（2026-12-21）

議題：draven〈How people will make money with AI in 2027〉（X Article，2026-12-19）主張普通人可當 AI 與小商家之間的中間人，約六個月賺到第一筆 $10,000。本研究檢驗這個主張：窗口有多大、會不會關、什麼東西留得住。

## 重點

1. 「小商家用了 AI 但沒整合」的缺口是真的，但導入率數字高度取決於問法：寬鬆調查 55–89%，官方統計 20–35%。[1][2][3][4]
2. 小商家卡關的原因，官方調查偏向「缺技能、缺明確 ROI、時間與人力」，而非工具價格。[4][6]
3. 最容易被替代的自由接案工作（寫作、翻譯、圖像）在 ChatGPT 後需求與收入下滑；同時 AI 相關案件成長快，整體平台卻幾乎持平。[7][8][9][10]
4. 讓 AI 自己經營事業的實驗（mmm-bench、Project Vend）都沒賺錢；瓶頸是轉化、定價與被說服打折，不是建站或寫文案。[11][12][13]
5. 大平台正把「替小商家用 AI」做成內建功能（Meta、Shopify、Intuit、Google），壓縮外部代操的價差；但尚無研究直接證明代操需求因此下降。[14][15][16][17]
6. 人類審核不是自動有效：Anthropic 付費測試者只攔下約 13.6% 的明顯危險指令；歐盟 AI Act 明文要求防範過度依賴。[18][19]
7. 結果導向計價在客服 SaaS 已落地（Intercom、Zendesk），顧問業約四分之一費用與成果掛鉤，律所仍以計時為主，不是全面轉向。[20][21][22][23]

## 數據

| 項目                                                          | 數字                                                                                                          | 出處 |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---- |
| Goldman Sachs 小企業調查（美，1,256 位，2026-01-27 至 02-04） | 76% 使用 AI；14% 完全整合進核心營運；73% 認為更多培訓與資源有助導入                                           | [1]  |
| 美國 Census BTOS（全國代表性）                                | 19.8% 企業用 AI（截至 2026-05-03）；250 人以上 37%；4 人以下低於 20%；20 人以下 2025-12 至 2026-05 無顯著成長 | [2]  |
| Eurostat（10 人以上企業）                                     | 2025 年 20.0%；2024 年 13.5%；2021 年 7.7%；丹麥 42.0%、羅馬尼亞 5.2%                                         | [3]  |
| 英國 DSIT 2026（3,503 家）                                    | 32% 至少用一種 AI（前一年 16%）；採用者 67% 缺 AI 技能或知識；非採用者 65% 缺明確商業案例或 ROI               | [4]  |
| Hui、Reshef、Zhou（Upwork，ChatGPT 為自然實驗）               | 寫作自由工作者月接案 -2%、月收入 -5.2%；圖像生成 -2.1%、-5.2%                                                 | [7]  |
| Upwork Q3 2025（2025-11-03）                                  | AI 相關 GSV +53% YoY，總 GSV 僅 +2%                                                                           | [8]  |
| Fiverr Q3 2025（2025-11-05）                                  | 年度活躍買家 330 萬，較 370 萬降 11.7%；每買家支出 $330，上升 11.7%                                           | [9]  |
| OpenAI × Upwork 報告                                          | AI 相關固定價案件預算高 52.4%（調整後）；時薪中位僅高約 1.5%（調整後）；為關聯，非因果                        | [10] |
| mmm-bench（Andon Labs，77 小時，每間 $1,000，共 15 間）       | 15 間全虧；全部共 12 筆付費訂單；單一模型最高營收 $698 但虧 $1,013                                            | [11] |
| Project Vend 一期（Anthropic，2025-06-27）                    | Claudius 經營辦公室販賣店約一個月；被說服發折扣與免費品、定價虧本                                             | [12] |
| Project Vend 二期（Anthropic，2025-12-18）                    | 加入 CEO agent 後折扣約減 80%；CEO 核准折扣約為否決的 8 倍                                                    | [13] |
| Anthropic auto mode 測試（2026-08-07）                        | 付費測試者 1,053 人，攔下 13.6%（143 人）明顯危險指令；分類器攔下 89%                                         | [18] |
| Charlotin AI 幻覺法院裁決資料庫                               | 2026-10-19 共 2,202 則（美 1,501、加 234、澳 112）；單一次級來源轉述                                          | [19] |
| Intercom Fin                                                  | 每次解決 $0.99；解決率由約 25% 升至 56%（次級）                                                               | [20] |
| Zendesk                                                       | 2024-08-28 起 AI agent 按結果計價，轉人工不收費                                                               | [21] |
| McKinsey                                                      | 約 25% 費用與成果掛鉤（轉述）                                                                                 | [22] |
| 計時收費仍占主流（律所）                                      | 企業外部法律支出約 90% 仍按時計費（轉述）                                                                     | [23] |

## 正反觀點

**中間人窗口存在（draven 的立場）**

- 缺口真實：用了與整合之間差很多；官方調查顯示卡關在技能與流程，工具便宜但導入要時間人力。[1][4]
- AI 自己做生意會虧，因為缺信任與轉化；人在中間負責這一段。[11][12]
- 計價改成結果導向，快的人不被時薪懲罰。[20][21]

**窗口比看起來窄（本文主張）**

- 可替代的工作需求已經先掉：寫作、翻譯類案量與收入下滑；平台總量持平。[7][8][9]
- 平台內建化：Meta、Shopify、Intuit、Google 把回覆、客服、帳務代理做成產品功能，外部代操賣的就是這些價差。[14][15][16][17]
- 客戶自己也會用 AI；導入率逐年上升（英國 16%→32%，歐盟 13.5%→20.0%）。[3][4]
- 多數付費溢價是關聯而非因果，且主要是平台自己公布的數字。[8][10]
- 留得住的是責任：簽名負責、受監管場景、被說服打折的風險由人承擔。[13][18][19]

## 不確定之處

- Goldman 76%/14% 只有單一來源（Goldman 新聞稿；研究員讀到的是搜尋摘要與 Fortune、CPA Practice Advisor 轉載，新聞稿全文曾回 403）；樣本是 Goldman 教育計畫學員，偏積極者。寫文章要標明樣本，不當全體小企業數字。
- 「導入率」因問法差距大（Census 2025-11 起問句由「用於生產」改為「用於任何業務功能」）。不可混用不同調查的百分比。
- 「小商家願意付費請顧問」沒有獨立調查；顧問定價資料都來自業者部落格，不引用。
- mmm-bench 頁面沒有確切發布日；頁面列出的模型名稱無法獨立核實，文章不寫模型名，只寫「三個前沿模型」。「實體商品全數零銷售」僅 Fable 的運動衫店有一手來源，其餘為二手。聖誕季與小樣本可能影響結果。
- 自由接案學術研究只讀到次級摘要（Demirci 21%、Teutloff、Stephany 30%/14% 均未驗證），文章只用 [7] 並標明為次級轉述，或用平台財報數字。
- AI 技能溢價（1.5%–40%）彼此不一致，不當硬數據。
- 平台內建化對代操需求的因果：未找到研究。Citizens 稱 60% 重度 AI 小企業已削減外部行銷服務，為二手轉述；LocaliQ 稱 53% 小商家計畫 2027 增加行銷預算，兩者衝突。
- Anthropic 實驗是蓄意植入、受試者知情、非自己專案的情境，且文章與 auto mode 設為預設同時發布，有產品立場。早期 17%→5% 說法單一次級來源。
- Charlotin 的 2,202 這個數字只經 HAQQ 轉述，資料庫含少量未證實案件。
- OpenAI × Upwork 報告只經次級部落格讀到，原件未開。
- 律所與顧問業的百分比均為搜尋摘要轉述，未開原文。
- 日本與亞洲資料未查到。

## Sources

[1] Goldman Sachs 新聞稿，2026-03。https://www.goldmansachs.com/pressroom/press-releases/2026/small-businesses-embrace-ai-but-need-training-and-support-to-fully-harness-it ；轉載 https://fortune.com/2026/03/18/small-business-ai-slow-integration-across-operations/
[2] U.S. Census Bureau，AI use by businesses，2026-05-26。https://census.gov/library/stories/2026/05/ai-use-businesses.html ；St. Louis Fed 談問法影響，2026-06 https://www.stlouisfed.org/on-the-economy/2026/jun/measuring-ai-adoption-firms-how-you-ask-matters
[3] Eurostat，2025-12-11。https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251211-2
[4] UK DSIT AI Adoption Survey 2026，2026-10-29。https://www.gov.uk/government/publications/ai-adoption-survey-2026/ai-adoption-survey-report-2026-executive-summary
[5] OECD，Empowering SMEs in the age of AI，2026-04（未能解析全文）。https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/04/empowering-smes-in-the-age-of-ai_7f58652c/bf5a9816-en.pdf
[6] AWS/Techaisle SMB trust gap（廠商研究，單一來源）。https://aws.amazon.com/smart-business/resources-for-smb/smb-ai-returns-trust-gap/
[7] Hui、Reshef、Zhou，AEA 2025；摘要 https://cepr.org/voxeu/columns/artificial-intelligence-and-its-short-term-effects-employment
[8] Upwork Q3 2025 財報，2025-11-03。https://investors.upwork.com/node/12426/pdf
[9] Fiverr Q3 2025 財報，2025-11-05。https://investors.fiverr.com/news-releases/news-release-details/fiverr-announces-third-quarter-2025-results
[10] OpenAI × Upwork 報告（經次級來源）。https://cdn.openai.com/pdf/openai-upwork-full-report.pdf
[11] Andon Labs，mmm-bench。https://andonlabs.com/evals/mmm-bench
[12] Anthropic，Project Vend，2025-06-27。https://www.anthropic.com/research/project-vend-1
[13] Anthropic，Project Vend 2，2025-12-18。https://www.anthropic.com/research/project-vend-2
[14] Meta Business Agent，2026-06-03。https://about.fb.com/news/2026/06/meta-business-agent/
[15] Shopify Winter '26 Edition，2025-12-10。https://www.shopify.com/news/winter-26-edition-renaissance
[16] Intuit AI agents，2025-07-01。https://investors.intuit.com/news-events/press-releases/detail/1258/intuit-introduces-ground-breaking-virtual-team-of-ai-agents-to-fuel-growth-for-businesses
[17] Google Business Profile 以 AI 回覆評論（測試）。https://searchengineland.com/google-business-profile-test-reply-to-reviews-with-ai-472167
[18] Anthropic，Auto mode 成為預設，2026-08-07。https://claude.com/resources/articles/auto-mode-default-in-claude-code
[19] EU AI Act Art. 14。https://artificialintelligenceact.eu/article/14/ ；Charlotin 資料庫 https://www.damiencharlotin.com/ ；HAQQ 轉述 https://www.haqq.ai/blog/ai-legal-hallucination-audit
[20] Intercom 定價。https://www.intercom.com/pricing
[21] Zendesk 結果導向計價，2024-08-28。https://www.zendesk.com/newsroom/articles/zendesk-outcome-based-pricing/
[22] McKinsey 轉述（Business Insider 經 Yahoo）。https://finance.yahoo.com/news/ai-reshaping-mckinsey-makes-money-195132745.html ；Stanford 論文 https://digitaleconomy.stanford.edu/app/uploads/2026/08/AI_Agents_and_Consulting_Service_Pricing.pdf
[23] 律所計價調查轉述。https://www.thomsonreuters.com/en/institute/articles/future-of-professionals-report-analysis-law-firm-economics ；https://www.bestlawfirms.com/articles/law-firm-alternative-fee-arrangements-survey/8611
[24] 被評論的原文：draven，How people will make money with AI in 2027，2026-12-19。https://x.com/dravenip/status/2134307388383453326
