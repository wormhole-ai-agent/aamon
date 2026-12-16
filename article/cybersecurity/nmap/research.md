# nmap 介紹與新手教學：研究彙整

研究日期：2026-12-16。非法律意見。

## 重點

1. Nmap 是免費開源的網路探索與安全稽核工具，也用於資產盤點與監控主機／服務可用性；能辨識存活主機、服務與版本、作業系統。[1]
2. 套件包含 Nmap（命令列掃描器）、Zenmap（圖形介面）、Ncat、Ndiff、Nping；Windows 封包擷取用獨立專案 Npcap。[2]
3. 授權為 NPSL（以 GPLv2 為基礎、條款不同）；終端使用者免費，內嵌或再散布於商業產品需 OEM 授權。[3]
4. 截至 2026-10 的最新版為 7.993（2026-10-23）；近年為小版本穩定更新（Npcap 升級、安全修補、並行 DNS、新增 NSE 腳本）。[4][2]
5. 預設 `nmap <target>` 掃描 1,000 個 TCP 埠；埠有六種狀態：open、closed、filtered、unfiltered、open|filtered、closed|filtered。[5]
6. 新手核心指令：`-sn` 主機探索、`-sS`／`-sT`／`-sU` 掃描類型、`-sV` 服務版本、`-O` OS 偵測、`-A` 綜合、`-T0`–`-T5` 時序、`-oN/-oX/-oA` 輸出、`-sC`／`--script` NSE。[5][6][7][8][9]
7. 單純 port scan 在美國沒有聯邦法明文禁止，屬灰色地帶；風險主要來自「未經授權」加「損害或意圖」，更常見的後果是 ISP 警告或斷線。底線：先取得書面授權。[10][11]
8. 合法練習：scanme.nmap.org（僅限 nmap 掃描、量要少）、自架 lab（Metasploitable，僅 host-only 或 NAT）、TryHackMe Nmap room、HTB Academy 的 Nmap 模組。[10][12][13]

## 數據

- 版本與日期（官方 CHANGELOG）：7.95 = 2024-04-23；7.96 = 2025-05-01；7.97 = 2025-05-12；7.98 = 2025-08-21；7.99 = 2026-03-26；7.991 = 2026-08-06；7.992 = 2026-10-15；7.993 = 2026-10-23。[4]
- 7.96：並行正向 DNS 解析（大幅加速主機名稱掃描）、Zenmap 深色模式。[4]
- 7.992：新增 NSE 執行時間與記憶體限制；新增 8 個 DICOM 腳本，腳本總數 620（單一來源）。[4]
- 預設掃 1,000 個 TCP 埠。[5]
- `-sn` 特權使用者預設探針：ICMP echo、TCP SYN 到 443、TCP ACK 到 80、ICMP timestamp；區網 Ethernet 改用 ARP。非特權使用者只送 SYN 到 80 與 443。`-Pn` 跳過主機探索。[6]
- `-sS` 有特權時為預設；`-sT` 在無 raw packet 權限時為預設；`-sU` 很慢，官方舉例每秒 1 個封包限制下掃 65,536 埠超過 18 小時。[7]
- `-sV`：`--version-intensity 0-9`，預設 7；`--version-light` = 2、`--version-all` = 9。[8]
- `-O`：以 TCP/IP 指紋比對 nmap-os-db；`--osscan-guess` 可給近似結果。[9]
- `-A` = OS 偵測 + 版本偵測 + 腳本掃描 + traceroute。[5]
- 時序模板：0 paranoid（探針間隔 5 分鐘）、1 sneaky（15 秒）、2 polite（0.4 秒）、3 normal（預設）、4 aggressive、5 insane（可能犧牲準確度）。[14]
- 輸出：`-oN` 一般、`-oX` XML（官方稱為與程式整合的首選格式）、`-oG` 已棄用、`-oA <basename>` 同時輸出三種。[15]
- NSE 14 個分類：auth、broadcast、brute、default、discovery、dos、exploit、external、fuzzer、intrusive、malware、safe、version、vuln。`-sC` = `--script=default`；部分預設腳本具侵入性，需有授權。[16]
- scanme.nmap.org：只允許 nmap 掃描，不含 exploit 或 DoS；官方 Book 建議每天不超過約 12 次。[10]
- masscan（官方 README）：預設速率 100 pps，需 `--rate` 提高；無預設埠、需 `-p`；不支援 DNS 名稱；只做 SYN 掃描。[17]

## 官方範例指令

```
nmap -v -A scanme.nmap.org
nmap -v -sn 192.168.0.0/16 10.0.0.0/8
nmap -sC example.com
nmap --script "default and safe"
nmap --script "not intrusive"
```

依選項說明組合（非官方原句）：

```
nmap -sn 192.168.1.0/24
nmap -sV --version-light <target>
nmap -O --osscan-guess <target>
nmap -T4 -A -oA scan_result <target>
```

## 正反觀點

**支持（防禦與合法用途）**

- 管理員用來找出暴露的服務與設備，廠商出貨前用來測試。[10]
- Moulton v. VC3（N.D. Ga.，2000-11）：法院認定未經授權的 port scan 未違反 CFAA，因為沒有造成「損害」。[11]
- 官方稱 Nmap 設計上偵測到掉包會降速、不送畸形封包，崩潰風險低。作者掃描數百萬台主機，投訴少於十封。[10]

**質疑（風險與攻擊偵察）**

- 掃描是攻擊的偵察階段，意圖可由後續行為推斷；官方也承認掃描後接著利用漏洞，在意圖上與單純掃描差異很大。[10]
- Moulton 案是地方法院判決，不是約束性先例；當事人仍丟了合約並付出高額訴訟費用。[11]
- 各州、各國法律不同（官方頁面提到芬蘭、加拿大、以色列案例，以及德國、英國的駭客工具立法）。[10]
- ISP 的 AUP 常禁止未授權掃描，可能警告或斷線。[10]
- 偵測：防火牆通常只記錄完成完整 TCP 連線的掃描，預設 SYN 掃描常不被記錄；Snort sfPortscan 等 IDS 可偵測掃描，慢速或分散式掃描可繞過門檻。[18]

## 不確定之處

- **作者與首發日**：Gordon Lyon（Fyodor）、1997-09-01 只有 Wikipedia 單一來源。文章不當事實使用，或以「1990 年代末」帶過。
- **最新版本**：官方 CHANGELOG 與 nmap.org 首頁為 7.993，但 GitHub tags 只到 v7.992（tag 與 changelog 有時差）；changelog 僅讀前 100000 字元，7.99x 細節為單一官方來源。文章寫「截至 2026 年 10 月為 7.993」，並請讀者以 nmap.org/download 為準。
- **「預設掃 top 1000 依頻率挑選」**：官方頁面只確認「1,000 個 TCP 埠」，頻率挑選機制未驗證，不寫。
- **NSE「以 Lua 撰寫」**：未由官方頁面直接驗證，不寫。
- **scanme.nmap.org 次數**：Book 寫約每天 12 次；首頁轉述為「幾次」且連線逾時未直接驗證。以 Book 為準。
- **台灣法律**：刑法第 358 條要件為無故輸入帳密、破解保護措施或利用漏洞而入侵；單純探測埠是否構成「入侵」未找到來源確認；法務部頁面抓取結果疑有排版錯置。文章不對台灣法律下結論，只建議取得授權。
- **Van Buren（2021）**：針對有授權者的內部濫用，非 port scan；僅讀摘要與評論。文章不引用。
- **工具速度數字**：部落格間互相矛盾（RustScan 比 nmap 快 2 倍到 100 倍），不引用。ZMap「快 1300 倍」為 Wikipedia 二手，不引用。
- **TryHackMe／HTB 價格與等級**：未確認，不寫。
- **Metasploitable 維護狀態**：未查證，只說明僅放在 host-only 或 NAT。
- **nmap.org book 頁面無日期與版本號**：`-sn` 預設探針等以實際安裝版本為準。

## Sources

1. https://nmap.org/book/intro.html — Nmap Book：Introduction（無日期）
2. https://nmap.org/ — Nmap 首頁，「Get Nmap 7.993 here」、工具清單（2026-10）
3. https://nmap.org/book/man-legal.html — Nmap 授權（NPSL）（無日期）
4. https://raw.githubusercontent.com/nmap/nmap/master/CHANGELOG — 官方 CHANGELOG（7.993 = 2026-10-23）
5. https://nmap.org/book/man-port-scanning-basics.html — 埠掃描基礎（無日期）
6. https://nmap.org/book/man-host-discovery.html — 主機探索（無日期）
7. https://nmap.org/book/man-port-scanning-techniques.html — 掃描技術（無日期）
8. https://nmap.org/book/man-version-detection.html — 版本偵測（無日期）
9. https://nmap.org/book/man-os-detection.html — OS 偵測（無日期）
10. https://nmap.org/book/legal-issues.html — Legal Issues，含 scanme.nmap.org 規範（無日期，內容含 2000–2008 年事件）
11. https://internetlibrary.com/pdf/Moulton-VC3.pdf — Moulton v. VC3 判決原文（2000-11）
12. https://docs.rapid7.com/metasploit/metasploitable-2/ — Metasploitable 2 官方文件
13. https://tryhackme.com/room/nmap01 — TryHackMe Nmap room
14. https://nmap.org/book/man-performance.html — 時序與效能（無日期）
15. https://nmap.org/book/man-output.html — 輸出格式（無日期）
16. https://nmap.org/book/nse-usage.html — NSE 用法（無日期）
17. https://github.com/robertdavidgraham/masscan — masscan 官方 README（無日期）
18. https://nmap.org/book/nmap-defenses-detection.html — Detect Nmap Scans（無日期）
