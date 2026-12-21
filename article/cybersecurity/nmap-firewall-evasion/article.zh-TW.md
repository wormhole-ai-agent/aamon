![封面：探測光束被擋在發光的防火牆前](https://media.aamon.cc/images/d23af058-ac3f-4da8-abda-400deeb52fd9.jpg)

執行 `nmap -sS -T4 scanme.nmap.org`，Nmap 官方書裡的同一個掃描範例回報 994 個 port 是 filtered。同一台主機改跑 `nmap -sA -T4`，一樣是 994 個 filtered，另外多出六個標成 unfiltered 的 port。目標一樣、防火牆一樣，讀數卻不同。兩邊對照，比任何隱蔽選項都能告訴你更多。

掃描結果一整排 filtered 時，很容易想把分片、decoy、偽造來源 port 這些規避選項一股腦加上去。先讀懂防火牆。`--reason`、`--packet-trace` 和 ACK 掃描能讓你看出防火牆在做什麼，而且 Nmap 官方書說，多數規避技巧只對設定不良的網路有效。這是 Nmap 系列的第二篇，第一篇講了安裝、port 狀態和法律底線，這裡的底線一樣適用。請只掃 `scanme.nmap.org`（一天最多約一打次）或你自己的機器，其他目標一律先取得書面授權。

## filtered 是什麼意思

封包過濾擋住了 Nmap 的探測、探測到不了 port，Nmap 就把它標成 filtered，因為無法判斷 port 是否開著。SYN 探測重送後仍沒有回應，會得到這個標籤；收到 ICMP unreachable 回覆也一樣。

兩個選項能讓你看到原因。`--reason` 會在結果多加一欄，說明每個 port 為什麼是這個狀態。`--packet-trace` 會印出 Nmap 收發的每個封包，所以只對少數幾個 port 開：

```
nmap -d --packet-trace -p22,113,139 scanme.nmap.org
```

Nmap 官方書給的這個指令的輸出如下：

```
SENT (0.1340s) TCP krad:63517 > scanme:113 S iplen=40 seq=10438635
RCVD (0.1460s) TCP scanme:113 > krad:63517 RA iplen=40 seq=0 ack=10438636
RCVD (0.1510s) TCP scanme:22 > krad:63517 SA iplen=44 seq=75897108 ack=10438636
SENT (1.2550s) TCP krad:63518 > scanme:139 S iplen=40 seq=10373098 win=3072
```

port 113 回了 RST/ACK，所以是 closed。port 22 回了 SYN/ACK，所以是 open。port 139 一直沒回應，Nmap 約一秒後又送了一次 SYN，最後放棄並標成 filtered。

![示意圖：掃描器的光束遇到 open、closed 與 filtered 三種回應](https://media.aamon.cc/images/0b10960e-f0be-4201-877a-56af7fb52749.jpg)

## 用 ACK 掃描讀防火牆

ACK 掃描送出的封包只設 ACK 旗標，永遠不會回報 open。回 RST 的 port 是 unfiltered，意思是連得到，但不知道開或關。沒有回應或收到 ICMP 錯誤，就是 filtered。對同一個目標比較 `-sS` 和 `-sA`，就能看出規則集的樣子。

```
nmap -sS -T4 scanme.nmap.org
nmap -sA -T4 scanme.nmap.org
```

有狀態（stateful）防火牆會丟掉不屬於任何連線的 ACK。書中的 `scanme` 範例裡，兩種掃描下幾乎所有 port 都維持 filtered，只有六個有專屬放行規則的 port（22、25、53、70、80、113）顯示 unfiltered。書中把這個結果歸因於一條放行 established 與 related 流量的 iptables 規則。

無狀態（stateless）過濾器的結果不同。書中第二個範例是一台叫 `para` 的主機，對 1 到 100 號 port 跑 `-sS` 有 98 個 filtered，跑 `-sA` 卻是 100 個全部 unfiltered。`-sA` 下大量 port 是 unfiltered、`-sS` 下卻是 filtered，代表規則是無狀態的。ACK 掃描只花 0.70 秒，SYN 掃描花 3.81 秒，因為前者不用等逾時。

![示意圖：有狀態閘門逐一檢查封包，無狀態閘門直接放行](https://media.aamon.cc/images/08e3f1ea-ec9b-4d8b-b057-09633ec63942.jpg)

## FIN、NULL 與 Xmas 掃描

`-sF`、`-sN`、`-sX` 會送出怪異的旗標組合。1981 年的 RFC 793 規定，open 的 port 應該忽略這類封包，closed 的 port 則回 RST，所以沒有回應就報成 open|filtered。Windows、許多 Cisco 設備和 IBM OS/400 不遵守這份 RFC，不管 port 狀態都回 RST，結果每個 port 看起來都是 closed。

這幾種掃描可以繞過只擋「有 SYN 沒 ACK」封包的無狀態過濾器。碰到現代的有狀態防火牆，Nmap 官方書說 FIN 掃描不會多給任何資訊。

`--scanflags` 讓你自訂旗標組合，要搭配一種基礎掃描類型，由它決定怎麼解讀回應。書中提到，結果很少和標準的 FIN、NULL、Xmas 掃描不同。

## 規避選項

以下選項出自 Nmap 官方書談防火牆與 IDS 的章節。書裡的總結是：沒有萬靈丹，多數技巧只對設定不良的網路有效，單一技巧的成功率都不高。先看限制，再看語法。

- `-f` 把 TCP header 切成 8 byte 的分片（用兩次就是 16 byte），`--mtu` 以 8 的倍數設定大小。它只適用於 raw packet 功能，所以對 `-sV` 和 NSE 沒用，而且把所有分片排隊重組的過濾器就擋得住它。
- `-D RND:5` 在掃描中混入隨機的 decoy 位址，`ME` 標示你真實位址的位置。decoy 必須在線，否則你可能反過來用 SYN 灌爆目標。書中說 decoy 可以靠追蹤路徑或丟棄回應來破解，而且不適用於 `-sV` 與 connect 掃描。
- `-g 53` 或 `--source-port 53` 從指定的來源 port 送出探測。它針對只憑來源 port 就信任流量的防火牆，書中稱這是出奇常見的設定錯誤。書中的實例是 2004 年對一台 Windows 主機用 `-g 88` 的掃描。它對 connect 掃描、`-sV`、NSE 都沒有效果。
- `--data-length` 在封包後面補隨機資料。書中說這能讓掃描稍微不那麼顯眼。
- `--spoof-mac` 更換 MAC 位址，只影響 raw packet 掃描。
- `-T0` 和 `-T1` 把探測間隔拉得很開，好壓在 IDS 的門檻之下。書中說這樣掃一大段範圍可能要好幾週。

書中的範例都很舊，是 2004 與 2008 年的案例，而且查閱的來源裡，也找不到近年拿這些選項對付目前版本 Snort、Suricata 或商用防火牆的對照實驗。任何說其中某個選項能「擊敗」現代防火牆的說法，都先當成沒有證據。Nmap 官方書還說，一旦被抓到，隱藏行蹤會讓你的動機看起來更可疑，所以規避測試要明確寫進書面授權範圍。

## 防守方看得到什麼

Snort 的 sfPortscan 會在一個時間窗內觀察失敗的連線。它的低靈敏度模式使用固定的時間窗，所以理論上，速度比時間窗更慢的掃描可以躲過。README 說只有高靈敏度模式能抓到部分慢速掃描。Suricata 沒有內建的對應功能，要自己用 `detection_filter` 寫規則，計算在指定秒數內碰到多少個不同的 port。

日誌是另一半。多數系統日誌只記錄完整的 TCP 連線，所以預設的 SYN 掃描常常沒有紀錄，`-sT` 掃描比較容易留下痕跡。書中補充，像樣的 IDS 兩種都抓得到。

防守方最能發揮的地方，是防火牆怎麼回應。用 DROP 的話，Nmap 得等逾時再重送，掃描會慢很多。用 REJECT 的話，掃描速度跟 port 全部是 closed 時一樣快。Nmap 官方書量過 `nmap -sS -T4` 掃 1,000 個 port 的時間：全開或全關時約 5 秒；過濾了十幾個常見有漏洞的 port 時約 12 秒；改成預設拒絕、只開 5 個 port 時約 33 秒。

![示意圖：一邊的封包被丟棄後逾時，另一邊被立刻拒絕](https://media.aamon.cc/images/83c32e5c-dda3-4492-b3aa-30337f157cd2.jpg)

## Sources

- [Nmap Book: ACK scan](https://nmap.org/book/scan-methods-ack-scan.html)
- [Nmap Book: SYN scan and packet trace](https://nmap.org/book/synscan.html)
- [Nmap Book: Bypassing firewalls and IDS](https://nmap.org/book/man-bypass-firewalls-ids.html)
- [Nmap Book: Firewall subversion](https://nmap.org/book/firewall-subversion.html)
- [Nmap Book: Defenses, firewalls](https://nmap.org/book/nmap-defenses-firewalls.html)
