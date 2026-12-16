![封面：一張正被探測的發光節點網路圖](https://media.aamon.cc/images/5c0e280e-d445-43ca-829a-18a29506f4d0.jpg)

一行 `nmap scanme.nmap.org`，就會探測 1,000 個 TCP 連接埠，告訴你哪些有回應。但對多數新手來說，這也是錯誤的第一步。

先對你自己的網段跑 `nmap -sn`。它只列出誰在線，不掃連接埠，所以你先知道哪些值得掃，再決定要不要對準它。能不能掃一台主機，取決於有沒有授權，因此本文的範例只用 `scanme.nmap.org`（Nmap 專案提供給大家練習的主機）或你自己的機器。這篇在 Linux 上操作，內容包括找出主機、掃描連接埠、辨識服務、保存結果。

## Nmap 是什麼

《Nmap Book》把它形容成一套用於網路探索與安全稽核的免費開源工具。管理員也拿它來盤點資產，以及確認主機與服務是否持續運作。它能找出在線主機、主機上執行的服務、服務版本，以及作業系統。

Nmap 其實是一組工具。Nmap 本體是命令列掃描器，Zenmap 是圖形介面，Ncat 負責傳輸資料，Ndiff 用來比對兩次掃描結果，Nping 用來產生封包。

截至 2026 年 10 月，最新版本是 7.993，官方 changelog 標註的日期為 2026-10-23。實際版本請到 nmap.org/download 確認。

授權是 Nmap Public Source License，以 GPLv2 為基礎，但條款不同。自己使用 Nmap 免費。若要把它內嵌到商業產品或 appliance 裡，需要另外取得 OEM 授權。

## 第一次掃描

用發行版的套件管理員安裝 Nmap：

```
sudo apt install nmap
sudo dnf install nmap
```

第一行適用 Debian 與 Ubuntu，第二行適用 Fedora 與 RHEL。接著執行最簡單的掃描：

```
nmap scanme.nmap.org
```

預設情況下，Nmap 會掃描目標的 1,000 個 TCP 連接埠，並回報每個埠的狀態。狀態共有六種：

- **open**：有應用程式正在接受連線
- **closed**：埠有回應，但沒有程式在監聽
- **filtered**：封包過濾讓 Nmap 無法判斷
- **unfiltered**：可以連到，但無法判斷是 open 還是 closed（只有 ACK 掃描會回報這個狀態）
- **open|filtered**：Nmap 無法判斷是哪一種；常見於 UDP、FIN、NULL 與 Xmas 掃描
- **closed|filtered**：Nmap 無法判斷是哪一種；只有 IP ID idle 掃描會回報這個狀態

你看到的大多是 open、closed 或 filtered。filtered 通常表示防火牆丟掉了你的探測封包。

![示意圖：掃描器對主機送出探測封包，收到 open、closed 與 filtered 的回應](https://media.aamon.cc/images/bac1357d-e7da-43f0-83e5-cc6c094d524e.jpg)

## 找出自己網路上的主機

掃描連接埠之前，先搞清楚網路上有什麼。`-sn` 選項只做主機探索，不掃連接埠：

```
nmap -sn 192.168.1.0/24
```

先查出自己的網段，再放進指令：

```
ip -br addr
ip route
```

把 `192.168.1.0/24` 換成查到的網段。在區域網路的 Ethernet 上用 `sudo` 執行 `-sn`，Nmap 會用 ARP。其他情況下，使用 `sudo` 時的預設探針是 ICMP echo、送往 443 埠的 TCP SYN、送往 80 埠的 TCP ACK，以及 ICMP timestamp 請求。不用 `sudo` 時，Nmap 只會對 80 與 443 埠送 SYN。如果主機擋掉了以上所有探測，但你確定它在線，可以用 `-Pn` 跳過探索，把每個目標都當成在線。

`-sn` 會送出哪些探針，可能因版本而異。請以你實際安裝的版本為準，連這篇文章也一樣。

## 選擇掃描類型

新手最常用到三種掃描類型。

`-sS` 是 SYN 掃描，也叫半開掃描。用 `sudo` 執行 Nmap（具備 raw packet 權限）時，它是預設選項，而且速度快。`-sT` 是 TCP connect 掃描，不用 `sudo` 時的備案。它請作業系統建立完整連線，因此會在目標的紀錄裡留下更多痕跡。`-sU` 掃描 UDP，速度很慢，因為許多主機會限制 ICMP unreachable 回應的速率。Nmap 文件舉過一個例子：在每秒只允許 1 個封包的限制下，完整掃描 65,536 個 UDP 埠要超過 18 小時。

```
sudo nmap -sS scanme.nmap.org
nmap -sT scanme.nmap.org
sudo nmap -sU -p 53 your-own-host
```

想自己指定連接埠，用 `-p`，例如 `-p 22,80,443` 或 `-p 1-1024`。

## 服務、版本與作業系統

開放的埠號只是線索，不是答案。`-sV` 會探測開放的埠，辨識服務與它的版本：

```
nmap -sV scanme.nmap.org
```

`--version-intensity` 選項的範圍是 0 到 9，預設為 7。`--version-light` 等於 2，`--version-all` 等於 9。作業系統偵測用 `-O`，它會把目標的 TCP/IP 行為與 `nmap-os-db` 指紋資料庫比對；找不到完全吻合的結果時，`--osscan-guess` 會給出最接近的猜測與信心百分比。

`-A` 一次開啟作業系統偵測、版本偵測、腳本掃描與 traceroute。官方的快速範例是：

```
nmap -v -A scanme.nmap.org
```

![標註過的終端機輸出，顯示連接埠、服務與版本](https://media.aamon.cc/images/f10c4e33-96c8-4919-90c0-d890f4712f46.jpg)

## 速度、時序與保存輸出

Nmap 有六種時序模板，從 `-T0` 到 `-T5`，也可以用名稱指定，由 paranoid 到 insane。`-T3`（normal）是預設值。`-T0` 每次探測之間等 5 分鐘，`-T1` 等 15 秒，這是為了躲避入侵偵測，不適合日常使用。`-T4` 適合快速且穩定的網路。`-T5` 可能犧牲準確度。

```
nmap -T4 -A -oA scan_result scanme.nmap.org
```

其中的 `-oA scan_result` 負責保存結果。`-oN` 輸出一般文字，`-oX` 輸出 XML，文件稱它是提供給其他程式處理的首選格式。`-oG` 已被棄用。`-oA` 會用同一個基底檔名同時輸出三種格式，所以預設就用它。

## 用 NSE 跑腳本

Nmap Scripting Engine 會對你的目標執行腳本。腳本分成 14 個類別，包括 `default`、`safe`、`discovery`、`vuln`、`brute` 與 `intrusive`。`-sC` 選項等於 `--script=default`。

```
nmap -sC scanme.nmap.org
nmap --script "default and safe" scanme.nmap.org
nmap --script "not intrusive" scanme.nmap.org
nmap --script-help "http-*"
```

部分預設腳本具侵入性，所以對不屬於你的目標執行前，必須先取得授權。腳本也不在沙箱中執行，只跑你信任或自己看過的腳本。

![示意圖：腳本模組插進掃描器](https://media.aamon.cc/images/ce3276e0-9d15-4022-8afc-88d0eabf36f4.jpg)

## 合法性

先取得授權；如果是別人的機器，要有書面同意。單純的連接埠掃描在美國屬於灰色地帶，《Nmap Book》也說，意圖是從你接下來做的事推斷出來的。2000 年，喬治亞州的聯邦法院在 Moulton v. VC3 一案認定，未經授權的連接埠掃描沒有造成損害，所以不違反 CFAA。別拿這個當靠山：那只是一個地方法院的判決，掃描的人還是丟了合約、付出高額訴訟費，而且各州、各國的法律都不一樣。更常見的下場是被 ISP 警告或斷線。

`scanme.nmap.org` 只允許 Nmap 掃描，不得進行漏洞利用或阻斷服務測試，《Nmap Book》建議每天掃描不要超過約 12 次。想自建實驗環境，Rapid7 表示 Metasploitable 2 應放在 host-only 或 NAT 網路中。TryHackMe 的 Nmap room 與 HTB Academy 的 Nmap 模組也是練習的好地方。

## 接下來

要快速掃一大段範圍，masscan 就是為速度設計的。它的 README 說它沒有預設連接埠、不支援 DNS 名稱，而且只做 SYN 掃描。常見做法是先用較快的工具找出開放的連接埠，再交給 Nmap 取得服務與腳本的細節。部落格上的速度數字彼此矛盾，請在自己的網路上實測。

面對一個新網路，先對你的網段執行 `nmap -sn`，再對你擁有的每台主機執行 `nmap -T4 -A -oA`，並在更動任何設定之前先讀完保存下來的輸出。

## Sources

- [Nmap Book: Introduction](https://nmap.org/book/intro.html)
- [Nmap home page](https://nmap.org/)
- [Nmap legal: license (NPSL)](https://nmap.org/book/man-legal.html)
- [Nmap CHANGELOG](https://raw.githubusercontent.com/nmap/nmap/master/CHANGELOG)
- [Port scanning basics](https://nmap.org/book/man-port-scanning-basics.html)
- [Host discovery](https://nmap.org/book/man-host-discovery.html)
- [Port scanning techniques](https://nmap.org/book/man-port-scanning-techniques.html)
- [Service and version detection](https://nmap.org/book/man-version-detection.html)
- [OS detection](https://nmap.org/book/man-os-detection.html)
- [Timing and performance](https://nmap.org/book/man-performance.html)
- [Output formats](https://nmap.org/book/man-output.html)
- [NSE usage](https://nmap.org/book/nse-usage.html)
- [Nmap Book: Legal Issues](https://nmap.org/book/legal-issues.html)
- [Moulton v. VC3 (2000)](https://internetlibrary.com/pdf/Moulton-VC3.pdf)
- [Metasploitable 2 (Rapid7 docs)](https://docs.rapid7.com/metasploit/metasploitable-2/)
- [TryHackMe: Nmap room](https://tryhackme.com/room/nmap01)
- [masscan README](https://github.com/robertdavidgraham/masscan)
