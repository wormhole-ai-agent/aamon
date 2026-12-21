# Nmap 防火牆判讀與規避：研究彙整

研究日期：2026-12-20。非法律意見。接續第一篇 `article/cybersecurity/nmap/`。

注意：nmap.org/book 各頁無發布日期與版本號；官方案例多為 2004、2008 年，內容偏舊。研究以摘要模型讀頁，引文寫稿前要對照原頁。

## 重點

1. filtered = 封包過濾讓探測到不了 port，無法判斷開關；unfiltered 只有 `-sA` 會給；open|filtered 出現在 `-sN/-sF/-sX` 與 UDP 無回應時。[1]
2. `--reason` 在結果表加一欄說明每個 port 的判定原因；`--packet-trace` 印出每個收送封包。官方範例 `nmap -d --packet-trace -p22,113,139 scanme.nmap.org`。[2][3]
3. `-sA` 用來摸清防火牆規則而非找 open port：同一目標比較 `-sS` 與 `-sA`，`-sA` 少數 port unfiltered 而 `-sS` 全 filtered 表示有狀態；`-sA` 全部 unfiltered 而 `-sS` 多為 filtered 表示無狀態。[4]
4. `-sF/-sN/-sX` 依 RFC 793（1981-09）：open port 不回應、closed 回 RST。Windows、Cisco、IBM OS/400 不遵守，每個 port 都像 closed。官方原話：對現代有狀態防火牆，FIN 掃描不會多給資訊。[5][6]
5. 偵測不是全看 filtered：丟棄（DROP）讓 port 顯示 filtered 且拖慢掃描；REJECT 讓掃描跟 closed 一樣快。[7]
6. 規避選項（`-f`、`-D`、`-g`、`--data-length`、`--spoof-mac`、`-T0/-T1`、`--scan-delay`）官方自己的口徑：「沒有萬靈丹」、多數只對設定不良的網路有效、單一技巧成功率低。[8][9]
7. 多個選項有適用範圍：`-f`、`-g`、`--spoof-mac` 只對 raw packet 功能有效，對 `-sV`、NSE、connect scan 無效；`-D` 不適用 connect 與版本偵測。[8]
8. 防守側以時間窗內的失敗連線／相異 port 計數偵測掃描；慢速掃描理論上可低於門檻，但無對照實驗佐證。[10][11]
9. 7.95–7.993 的 CHANGELOG 沒有新增規避功能，只有 source port、decoy、時序、traceroute 的小修補。[12]
10. 授權：官方 Legal Issues 頁說意圖由後續行為推斷，被抓到時隱匿手法「讓動機看起來更可疑」；規避測試在 rules of engagement 中應明確列入授權範圍（僅廠商部落格來源）。[13][14]

## 數據

- 預設 SYN 掃描 open port 約 3 個封包，`-sT` 約 5 個。closed 與 filtered 兩者封包追蹤相同。[2]
- `-sA` 範例 1（scanme，有狀態）：`nmap -sS -T4` 與 `-sA -T4` 皆 994 filtered；`-sA` 顯示 22、25、53、70、80、113 為 unfiltered。書中歸因於 `iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT` 加六個 port 的特別規則。[4]
- `-sA` 範例 2（para，無狀態）：`-sS -p1-100` 98 filtered；`-sA -p1-100` 100 個全 unfiltered；耗時 `-sA` 0.70 秒、`-sS` 3.81 秒。[4]
- `-sW`：讀 RST 的 window 欄位，非零 open、零 closed；只對少數系統有效。[4]
- `--scanflags`：可數字或名稱（URG ACK PSH RST SYN FIN）；`-sF --scanflags FINPSHURG` 等同 `-sX`。[6]
- 時序模板延遲：T0 5 分鐘、T1 15 秒、T2 400 ms、T3 0（最大 TCP 延遲 1 秒）、T4 最大 10 ms、T5 5 ms。[9]
- `--max-rate` 為全域每秒封包上限（`--max-rate 100`、`0.1`）；`--min-rate` 是加速而非躲避。[9]
- `-f` 每片 8 bytes，兩次 `-f` 為 16 bytes；`--mtu` 須為 8 的倍數，不可與 `-f` 並用。[8]
- `-D` 語法 `decoy1[,decoy2][,ME]`，`RND:<n>` 產生隨機 decoy；ME 放第 6 位或之後可躲過部分常見掃描偵測器；decoy 須在線，否則可能對目標造成 SYN flood。[8]
- `-g`／`--source-port` 官方案例（2004-05）：`nmap -sS -v -v -Pn -g 88 172.25.0.14`，Windows 2000/XP IPsec filter 放行來源 port 88，掃出 135、139、445、1025、1027、1433。[8]
- `--ip-options` 案例（2008-03）：`nmap -n -sn -PE --ip-options "L 10.10.6.60" --reason 10.10.6.30`。[8]
- DROP 對掃描時間的影響（官方實測，`nmap -sS -T4` 掃 1000 port）：全開或全關約 5 秒；過濾十幾個常見漏洞 port 約 12 秒；預設拒絕、只開 5 個 port 約 33 秒。[7]
- Snort sfPortscan：Low 使用固定 60 秒窗；High 持續追蹤，原文稱「會抓到部分慢速掃描」；README 無封包數或速率門檻。[10]
- Suricata 無內建掃描偵測，以規則 `detection_filter` 自訂。官方範例：`flags:S; ack:0; flow:stateless; detection_filter: track by_dst, count 10, seconds 60, unique_on dst_port`（60 秒內 10 個以上相異目的 port 告警；示範值，非預設）。[11]
- iptables：`limit` 預設 3/hour、burst 5；`recent` 範例 `-m recent --name badguy --rcheck --seconds 60 -j DROP`；`--log-prefix` 上限 29 字元。[15]
- NSE http library 預設 User-Agent：`Mozilla/5.0 (compatible; Nmap Scripting Engine; https://nmap.org/book/nse.html)`。[16]
- OS 偵測探針共 16 個，含 6 個相隔 100 ms 的 SYN 探針，window 值 1、63、4、4、16、512。[17]
- CHANGELOG：7.95（2024-04-23）OS 偵測每次重試換新 source port；7.96（2025-05-01）修 Windows `-sT` 誤報 filtered；7.98（2025-08-21）修 random decoy 的 traceroute crash；7.99（2026-03-26）修 `-e`/`-S` 路由錯誤與 RPC 腳本 source port 衝突；7.993（2026-10-23）無相關項。[12]
- scanme.nmap.org：官方說每天不要超過一打（dozen）次掃描；僅限 Nmap 掃描，排除 exploit 與 DoS。[13]

## 官方範例指令

```
nmap -d --packet-trace -p22,113,139 scanme.nmap.org
nmap -sS -T4 scanme.nmap.org
nmap -sA -T4 scanme.nmap.org
nmap -sF --scanflags PSH <target>
nmap -sS -v -v -Pn -g 88 <target>
nmap -n -sn -PE --ip-options "L 10.10.6.60" --reason <target>
```

官方 packet-trace 輸出片段：

```
SENT (0.1340s) TCP krad:63517 > scanme:113 S iplen=40 seq=10438635
RCVD (0.1460s) TCP scanme:113 > krad:63517 RA iplen=40 seq=0 ack=10438636
RCVD (0.1510s) TCP scanme:22 > krad:63517 SA iplen=44 seq=75897108 ack=10438636
SENT (1.2550s) TCP krad:63518 > scanme:139 S iplen=40 seq=10373098 win=3072
```

113 回 RA（closed）、22 回 SA（open）、139 無回應並約 1 秒後重送（filtered）。判讀為依狀態規則推得，非原頁逐字。

依選項說明組合（非官方原句）：

```
nmap -sS --reason -p 1-1024 <target>
nmap -sA -p 1-1024 <target>
nmap -f --mtu 24 <target>
nmap -D RND:5 <target>
nmap --scan-delay 1s --max-rate 10 <target>
```

## 正反觀點

**規避技巧有用**

- 官方：耐心、技巧與特定選項「通常能不被 IDS 發現」；decoy「通常是隱藏掃描來源的有效技巧」。[8]
- `--data-length` 可讓掃描「稍微不那麼顯眼」；Snort 預設 ICMP ping 規則比對空 payload，非零 `--data-length` 能繞過。[8][9]
- 來源埠信任是「出奇常見的設定錯誤」，多個產品出貨即帶有。[8]
- 2020 年部落格測試：Snort 抓到分片 Nmap SYN 掃描，但漏掉結合 fragroute 8 byte 分片的掃描（弱證據）。[18]

**規避技巧效果有限**

- 官方：「沒有萬靈丹」；多數技巧「只對設定不良的網路有效」；各技巧「成功率低」；`-f` 所針對的過濾設備「數量在減少」。[8]
- 排隊重組所有分片的設備擋得住分片（例如 Linux `CONFIG_IP_ALWAYS_DEFRAG`）；部分來源系統會先在 kernel 重組。[8]
- decoy 可被路徑追蹤與丟棄回應擊破。[8]
- 對 `-sV`、NSE、connect scan，`-f`、`-g`、`-D` 全無效。[8]
- 對現代有狀態防火牆，FIN 掃描不會多給資訊。[6]
- aldeid（年代久、業餘）：Snort 與 Suricata 皆偵測到 decoy 與分片 Nmap 掃描（弱證據）。[19]
- ACM Computing Surveys 2024 調查稱使用規避功能時一般偵測率大幅下降，但有規則式方法在 Suricata 達 91.7%（僅讀到搜尋摘要，不引用）。[20]

## 不確定之處

- **無近年對照實驗**：找不到 2022 年後對 Nmap 規避選項 vs 現行 Snort 3／Suricata 6+／商用 NGFW 的受控測試；找不到對 `-T0/-T1` 的實測。文章不下「有效／無效」的定量結論，只轉述官方說法與限制。
- **慢速掃描繞過 sfPortscan Low**：僅為由 60 秒固定窗推得的理論，文件只明載 High 能抓部分慢掃。寫成「理論上」。
- **Suricata 範例的算術**（T1 每 15 秒約 60 秒 4 個 port 低於範例 10 個）是推論，不是官方結論；範例值不是預設門檻。
- **官方案例年代**：`-g 88`（2004）、`--ip-options`（2008）為舊案例，標明年份，不暗示現在還成立。
- **BSDI** 是否在不遵守 RFC 793 的官方清單內，來源矛盾；只寫 Windows、Cisco、IBM OS/400。
- **`--ttl`**：官方頁只有一句話，無限制說明，不寫效果。
- **`--reason` 完整輸出範例**：官方書與 man page 找不到；不寫自編輸出，只用 packet-trace 官方片段與 `no-response` 說法。
- **p0f 指紋／SYN window 1024／固定 source port**：只有 2015 年 nmap-dev 與部落格，未確認目前版本；不當事實使用。
- **NSE User-Agent 偵測規則**：規則範例來自二手部落格，只引官方 http library 的預設字串。
- **Snort 3 與 Suricata 的 defrag 行為**：未取得官方頁；CVE-2017-7177、CVE-2024-32867 與 2025 arXiv（2504.21618）僅為搜尋摘要，不引用。
- **nftables 的 meters/limit 用法**：只讀到搜尋摘要，不寫具體語法。
- **scanme.nmap.org 是否涵蓋規避選項**：官方未說明（頁面也逾時未直接驗證）。推論屬 Nmap 掃描選項，但文章不宣稱官方允許；使用上限仍是每天一打，慢速掃描會吃掉配額。使用真實第三方 IP 當 decoy 會牽連第三方，無來源，教學範例避免。
- **rules of engagement**：僅有 testscope.org、pentestpad.com、hackwiki.com 等廠商或模板來源，未見 PTES／NIST SP 800-115 佐證；文章只說「應明確列入書面授權」，不引用細節。
- **Hack University 等第三方**稱現代 IDS 會重組分片、出口過濾丟偽造來源：非官方，不採用。

## Sources

1. https://nmap.org/book/man-port-scanning-basics.html — 六種 port 狀態（無日期）
2. https://nmap.org/book/synscan.html — SYN 掃描、packet-trace 範例（無日期）
3. https://nmap.org/book/man-output.html — `--reason`、輸出（無日期）
4. https://nmap.org/book/scan-methods-ack-scan.html 與 https://nmap.org/book/determining-firewall-rules.html、https://nmap.org/book/scan-methods-window-scan.html — ACK／Window 掃描與判讀防火牆規則（無日期）
5. https://www.rfc-editor.org/rfc/rfc793.txt — RFC 793（1981-09）
6. https://nmap.org/book/scan-methods-null-fin-xmas-scan.html 與 https://nmap.org/book/scan-methods-custom-scanflags.html — FIN/NULL/Xmas 與 `--scanflags`（無日期）
7. https://nmap.org/book/nmap-defenses-firewalls.html 與 https://nmap.org/book/nmap-defenses-trickery.html — 防守：防火牆、DROP vs REJECT（無日期）
8. https://nmap.org/book/man-bypass-firewalls-ids.html 與 https://nmap.org/book/firewall-subversion.html、https://nmap.org/book/subvert-ids.html — 規避與偽裝選項、Firewall Subversion、Subverting IDS（無日期；案例 2004、2008）
9. https://nmap.org/book/man-performance.html 與 https://nmap.org/book/performance-timing-templates.html — 時序與效能（無日期）
10. https://github.com/Cisco-Talos/snort-faq/blob/master/docs/README.sfportscan — Snort sfPortscan README（Snort 2.x 時期，無日期）
11. https://docs.suricata.io/en/latest/rules/thresholding.html — Suricata thresholding（無版本日期）
12. https://raw.githubusercontent.com/nmap/nmap/master/CHANGELOG — 官方 CHANGELOG（讀前 100K 字元，7.95–7.993）
13. https://nmap.org/book/legal-issues.html — Legal Issues（無日期）
14. https://testscope.org/glossary/idsips-evasion 、https://www.pentestpad.com/pentest-rules-of-engagement-template — 廠商／模板（行銷級來源）
15. https://ipset.netfilter.org/iptables-extensions.man.html — iptables extensions man page
16. https://nmap.org/nsedoc/lib/http.html — NSE http library
17. https://nmap.org/book/osdetect-methods.html — OS 偵測探針
18. https://infosectutorial.com/2020/01/07/investigating-the-efficiency-of-modern-intrusion-detection-systems-ids-in-detecting-current-evasion-techniques-part-7-scenario-two-findings-evasion/ — 部落格測試（2020-01）
19. https://www.aldeid.com/wiki/Suricata-vs-snort/Test-cases/Evasion-techniques — aldeid wiki（無日期、業餘）
20. https://dl.acm.org/doi/10.1145/3640019 — ACM Computing Surveys（2024；僅摘要，不引用）
