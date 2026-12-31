# 筆電本機 AI 該拿來做什麼：研究彙整

研究日期：2026-12-31。

## 選題

- 分類由網站輪替決定：future。
- 乾貨候選：筆電本機 AI 的用法（採用）、資料中心與家用電費。
- X 熱門候選：筆電可跑的開放模型落後前沿約 11 個月（與採用題合併）、日本辭典年度詞彙「ギュられる」。
- 引人思考候選：「失控 AI」事件是否都由人下的指令造成、AI 伴侶與孤獨。
- 採用理由：Epoch AI 有完整方法與數據，模型卡與論文可查證，讀者當天就能照做。

## 重點

1. 40B 參數以下的開放權重模型，平均 11.2 個月後追上前沿（90% CI 9.8–12.2）。[1]
2. 依基準差很多：FrontierCode 2.0 落後 5.0 個月、Terminal-Bench 4.1 落後 6.4 個月、SimpleQA Verified 落後 28.5 個月。[1]
3. 離線背事實的能力跟參數量走，跟發布日期幾乎無關（參數量解釋約 73% 變異，日期 R²=0.02）。[1]
4. gpt-oss-20b 不能上網時，SimpleQA 答對 6.7%、答錯 91.4%。[2]
5. 4B 的 Jan-nano 接上 Google 搜尋與網頁擷取工具，同一套 SimpleQA 答對 80.7%；未調校的 Qwen3-4B 接工具 59.2%。[3]
6. 三個 3.8B–8B 模型：明講可以不答時，資料缺答案，仍作答的比例不超過 3%；資料被改成支持錯誤答案時，仍答 41.6%，其中 63% 照抄假答案。[4]
7. Gemma 4 12B：Google 稱可在 16GB 記憶體的消費級筆電執行，Apache 2.0。[5]
8. LM Studio 可離線與文件對話；短文件整份放入，很長的文件只撈相關片段。[6][7]

## 數據

- Epoch 實測：48GB MacBook Pro（M5 Pro），約一小時的 coding agent 任務，三個模型都完成程式部分；38.3–157.4 tokens/s。[1]
- SimpleQA Verified 最佳小模型 Qwen4 35B-A3B 答對 12.9%，略高於 2024 年 2 月的 Claude 3 Opus（12.6%），低於 GPT-4o 的 26.0%。[1]
- 預測：約 2027 年中（CI 5–11 月）小模型追上 Claude Fable 5 的 ECI。[1]
- LM Studio 建議 16GB 以上記憶體，8GB Mac 只適合較小模型。[8]
- Ollama 在 VRAM 低於 24 GiB 時預設脈絡 4k tokens。[9]
- OpenAI：個人方案內容可能用於訓練，可在設定關閉。[10]

## 正反觀點

- 支持本機：文件不離開電腦、可離線、程式與推理差距小、有資料可查時小模型表現好。
- 反對本機：知識與查證仍輸雲端；雲端免費方案夠用；記憶體在漲價；Epoch 的趨勢線顯示差距在擴大（2024 年 1 月 6.3 個月、2026 年 12 月 16.2 個月）。

## 不確定之處

- 28.5 個月與 5–6.4 個月的對比只有 Epoch 一個來源；「知識量跟參數量走」另有獨立論文支持（arXiv 2604.24827、2605.18732）。
- 部分前沿模型缺 FrontierCode 分數，該落後是下限。
- SimpleQA 是公開題庫，搜尋時可能查到答案，80.7% 可能偏高。
- 小模型可能針對基準調校，實際落後可能更久。
- 沒有找到「同一個筆電模型不給資料、給資料」與 2026 年前沿模型的直接對照。
- 16GB 筆電能跑的模型不是 Epoch 實測的那三個，不能直接套用落後月數。

## 鉤子素材

- 寫程式落後約半年，背知識落後超過兩年。[1]
- 答錯 91.4% 的模型大五倍，接上搜尋的 4B 模型同一套題答對 80.7%。[2][3]
- 給它一份動過手腳的文件，它會照抄假答案。[4]
- 常見建議「裝個本機 AI 取代聊天機器人」。

## Sources

1. Frontier AI performance arrives in laptop-sized open models approximately 11 months later，https://epoch.ai/data-insights/laptop-open-models-eci-gap ，2026-12-22
2. gpt-oss-120b & gpt-oss-20b Model Card，https://arxiv.org/abs/2508.10925 ，2025-08
3. Jan-nano Technical Report，https://arxiv.org/abs/2506.22760 ，2025-06
4. Prompt-Based Abstention Fails Under Misleading Context，https://arxiv.org/abs/2608.22228 ，2026-08-23（v2 2026-11-12）
5. Introducing Gemma 4 12B，https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemma-4-12b/ ，2026-06-03
6. LM Studio Offline Operation，https://lmstudio.ai/docs/app/offline
7. LM Studio Chat with Documents，https://lmstudio.ai/docs/app/basics/rag
8. LM Studio System Requirements，https://lmstudio.ai/docs/app/system-requirements
9. Ollama Context length，https://docs.ollama.com/context-length
10. How your data is used to improve model performance，https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance
