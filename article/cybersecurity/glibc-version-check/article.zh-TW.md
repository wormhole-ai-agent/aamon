![Linux 企鵝 Tux 坐在牆前，左邊牆上有個破洞，右邊的洞用橘色鐵片補好了](https://media.aamon.cc/images/2a9a8530-99a6-4afe-a8bb-28db98cdd033.jpg)

Ubuntu 22.04 上的 glibc 2.35，可能已經修好了這週大家都在轉的 Linux 漏洞。換一台電腦，glibc 2.44 卻可能還沒修。這個漏洞編號是 CVE-2026-136270，只要有人能在你的電腦上執行程式，就有機會變成 root，也就是掌控整台機器的帳號。glibc 官方公告寫的受影響範圍，是 2.2 到 2.44 版。

所以別拿隨手查到的版本號下結論。要比的是完整的套件版本，看它有沒有到你的發行版修好的那一版。一行指令就能查，修補也從 2026 年 12 月 8 日起陸續推出了。

## 版本號為什麼會騙人

glibc 是多數 Linux 程式共用的函式庫，印出文字這類基本工作都靠它。glibc 的開發者把修補放進 2.45 版。不過 Ubuntu、Debian 和 Red Hat 很少替已經推出的系統換上新版 glibc，所以它們把修補搬進自己原本在用的舊版本。

會變的是版本號的尾巴。在 Ubuntu 22.04 上，`2.35-0ubuntu3.18` 有漏洞，`2.35-0ubuntu3.19` 沒有，兩個都叫 glibc 2.35。

![兩個一樣的金屬盒，一個破了洞、有老鼠探頭，另一個用鉚釘橘色鐵片補好](https://media.aamon.cc/images/754abef9-7a04-4abb-a44d-81b321df9645.jpg)

很多教學會叫你跑 `ldd --version`，結果可能更讓人糊塗。修補過的 Ubuntu 24.04 會印出這行：

```
ldd (Ubuntu GLIBC 2.39-0ubuntu8.13) 2.39
```

最後那個 2.39 看起來有漏洞，真正的答案在括號裡。

## 查你自己的電腦

Ubuntu 或 Debian：

```
dpkg-query -W libc6
```

Red Hat Enterprise Linux（RHEL）：

```
rpm -q glibc
```

查到的版本應該和下面一樣，或是同一個系統版本裡更新的：

- Ubuntu 22.04：`2.35-0ubuntu3.19`
- Ubuntu 24.04：`2.39-0ubuntu8.13`
- Ubuntu 26.04：`2.43-2ubuntu2.8`
- Ubuntu 26.10：`2.44-1ubuntu2.2`
- Debian 12：`2.36-9+deb12u15`
- Debian 13：`2.41-12+deb13u6`
- RHEL 8：`2.28-251.el8_10.55`
- RHEL 9：`2.34-290.el9_9.2`
- RHEL 10：`2.39-147.el10_3.2`

如果你的比較舊，照平常的方式更新就好。Ubuntu 和 Debian 用 `sudo apt update && sudo apt upgrade`，RHEL 用 `sudo dnf upgrade`，更新完再查一次。其他發行版就把系統更新到最新，再到它的安全公告裡搜尋這個 CVE 編號。

Ubuntu 說一般的系統更新就夠了。資安公司 Corgea 則建議順便重開機，因為正在跑的程式要重新啟動，才會換上新的函式庫。有空就重開一次。

比較麻煩的是 Ubuntu 20.04。到 1 月 1 日，Ubuntu 的頁面還是把它標成有漏洞，而研究者在它的桌面版上，大約每試 5 次就有 1 次拿到 root。還在用的話，早點規劃升級到新版。升級之前，別讓其他人的帳號和程式碼上這台機器。

## 一句錯誤訊息，怎麼交出 root

`su`、`sudo` 這類程式，就算由一般使用者執行，一啟動也握有 root 的權力。Linux 照理會在它們啟動前，先丟掉有風險的設定。有個設定叫 `OUTPUT_CHARSET`，用來決定訊息用哪種文字編碼。它在 1999 年 8 月加入，卻一直沒有人把它列進該丟掉的清單。

![柵欄擋下一堆石頭，一封發光的橘色信封卻穿了過去，旁邊的金庫門開著](https://media.aamon.cc/images/2ffd4c3a-14a8-4f28-8503-2b2745e12941.jpg)

發現漏洞的是一家叫 Wakefield 的公司。研究者故意給 `su` 一個不存在的選項，讓它用德文回報錯誤，再指定一種早年電子郵件用的編碼 UTF-7。轉換時，標示「訊息到此結束」的記號不見了，`su` 就一路往下讀，讀到研究者事先放好的文字。他們靠這一點，在 `su` 開口要密碼之前就拿到了 root。

在某些系統上，多數嘗試都會失敗。但失敗只會讓程式當掉，攻擊者可以再試。依 Wakefield 的測試，Ubuntu 24.04 和 26.04 桌面版大約要試 170 到 260 次，也就是幾秒鐘。最慢的是虛擬機上的 RHEL 9，平均約半小時。

## 誰該先處理

光靠這個漏洞，沒有人能從網路上直接打進來。攻擊者得先有辦法在你的機器上執行程式。下面這幾種，今天就更新：

- 好幾個人都有帳號的伺服器
- 會執行外部貢獻者程式碼的建置主機
- 你會裝來路不太確定的套件，或會跑 AI 代理的電腦，因為它們用的就是你帳號的權限

如果筆電只有你一個人用，惡意程式不必拿到 root，本來就讀得到你的檔案。拿到 root 之後，它還能碰其他帳號，也能改動系統本身。

![飯店走廊兩側房門緊閉，中間懸著一把發光的橘色鑰匙](https://media.aamon.cc/images/dd91b0fd-03df-4972-a100-0bc7ff139ca0.jpg)

這個攻擊需要系統裡裝有翻譯過的訊息。桌面版都有，RHEL 的 `su` 和 `umount` 也自帶。Ubuntu 的伺服器版和雲端映像沒有，除非有人另外裝了語言包，多數容器映像也沒有。Wakefield 找到的例外是官方的 `postgres` 和 `postgis` Docker 映像，資料庫使用者可以在容器裡變成 root。更新主機不會動到容器裡的 glibc，所以要拉新的映像、重建容器，再進容器跑一次 `dpkg-query`。Alpine 用的是另一套函式庫，不受影響。

沒裝翻譯可以少擔心一點，但還是要更新。Wakefield 列的是自家手法打不打得進去，glibc 的公告並沒有把這種情況排除在外。

Corgea 在 12 月 31 日提到，美國政府的「已遭利用漏洞」清單上還沒有它。不過 GitHub 上已經有人放出自稱可用的攻擊程式，情況可能會變。

## Sources

- [26 年的 glibc 漏洞，不用密碼就能拿到 root（Wakefield，2026 年 12 月 29 日更新，英文）](https://wakefield.co/research/glibc-local-privilege-escalation)
- [glibc 安全公告 GLIBC-SA-2026-0033（oss-security，2026 年 12 月 8 日，英文）](https://www.openwall.com/lists/oss-security/2026/12/08/8)
- [CVE-2026-136270 各版本修補狀態（Ubuntu，2027 年 1 月 1 日查詢，英文）](https://ubuntu.com/security/CVE-2026-136270)
- [CVE-2026-136270（Red Hat，2026 年 12 月 8 日，英文）](https://access.redhat.com/security/cve/cve-2026-136270)
- [glibc OUTPUT_CHARSET 分析，含 Debian 版本與重開機建議（Corgea，2026 年 12 月 31 日更新，英文）](https://corgea.com/research/cve-2026-136270-glibc-output-charset-setuid-format-string-december-2026)

封面的 Linux 企鵝 Tux 由 Larry Ewing、Garrett LeSage 與 IFo Hancroft 繪製。
