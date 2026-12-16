![封面：一张正被探测的发光节点网络图](https://media.aamon.cc/images/5c0e280e-d445-43ca-829a-18a29506f4d0.jpg)

一行 `nmap scanme.nmap.org`，就会探测 1,000 个 TCP 端口，告诉你哪些有响应。但对多数新手来说，这也是错误的第一步。

先对你自己的网段跑 `nmap -sn`。它只列出谁在线，不扫端口，所以你先知道哪些值得扫，再决定要不要对准它。能不能扫一台主机，取决于有没有授权，因此本文的示例只用 `scanme.nmap.org`（Nmap 项目提供给大家练习的主机）或你自己的机器。这篇在 Linux 上操作，内容包括找出主机、扫描端口、识别服务、保存结果。

## Nmap 是什么

《Nmap Book》把它形容成一套用于网络探测与安全审计的免费开源工具。管理员也拿它来盘点资产，以及确认主机与服务是否持续运行。它能找出在线主机、主机上运行的服务、服务版本，以及操作系统。

Nmap 其实是一组工具。Nmap 本体是命令行扫描器，Zenmap 是图形界面，Ncat 负责传输数据，Ndiff 用来对比两次扫描结果，Nping 用来生成数据包。

截至 2026 年 10 月，最新版本是 7.993，官方 changelog 标注的日期为 2026-10-23。实际版本请到 nmap.org/download 确认。

许可证是 Nmap Public Source License，以 GPLv2 为基础，但条款不同。自己使用 Nmap 免费。若要把它内嵌到商业产品或 appliance 里，需要另外取得 OEM 许可。

## 第一次扫描

用发行版的包管理器安装 Nmap：

```
sudo apt install nmap
sudo dnf install nmap
```

第一行适用于 Debian 与 Ubuntu，第二行适用于 Fedora 与 RHEL。接着运行最简单的扫描：

```
nmap scanme.nmap.org
```

默认情况下，Nmap 会扫描目标的 1,000 个 TCP 端口，并报告每个端口的状态。状态共有六种：

- **open**：有应用程序正在接受连接
- **closed**：端口有响应，但没有程序在监听
- **filtered**：数据包过滤让 Nmap 无法判断
- **unfiltered**：可以访问到，但无法判断是 open 还是 closed（只有 ACK 扫描会报告这个状态）
- **open|filtered**：Nmap 无法判断是哪一种；常见于 UDP、FIN、NULL 与 Xmas 扫描
- **closed|filtered**：Nmap 无法判断是哪一种；只有 IP ID idle 扫描会报告这个状态

你看到的大多是 open、closed 或 filtered。filtered 通常表示防火墙丢掉了你的探测包。

![示意图：扫描器向主机发出探测包，收到 open、closed 与 filtered 的响应](https://media.aamon.cc/images/bac1357d-e7da-43f0-83e5-cc6c094d524e.jpg)

## 找出自己网络里的主机

扫描端口之前，先搞清楚网络里有什么。`-sn` 选项只做主机发现，不扫端口：

```
nmap -sn 192.168.1.0/24
```

先查出自己的网段，再放进命令：

```
ip -br addr
ip route
```

把 `192.168.1.0/24` 换成查到的网段。在局域网的 Ethernet 上用 `sudo` 运行 `-sn`，Nmap 会用 ARP。其他情况下，使用 `sudo` 时的默认探针是 ICMP echo、发往 443 端口的 TCP SYN、发往 80 端口的 TCP ACK，以及 ICMP timestamp 请求。不用 `sudo` 时，Nmap 只会向 80 与 443 端口发送 SYN。如果主机挡掉了以上所有探测，但你确定它在线，可以用 `-Pn` 跳过发现，把每个目标都当成在线。

`-sn` 会发出哪些探针，可能因版本而异。请以你实际安装的版本为准，连这篇文章也一样。

## 选择扫描类型

新手最常用到三种扫描类型。

`-sS` 是 SYN 扫描，也叫半开扫描。用 `sudo` 运行 Nmap（具备 raw packet 权限）时，它是默认选项，而且速度快。`-sT` 是 TCP connect 扫描，不用 `sudo` 时的备选。它请操作系统建立完整连接，因此会在目标的日志里留下更多痕迹。`-sU` 扫描 UDP，速度很慢，因为许多主机会限制 ICMP unreachable 响应的速率。Nmap 文档举过一个例子：在每秒只允许 1 个数据包的限制下，完整扫描 65,536 个 UDP 端口要超过 18 小时。

```
sudo nmap -sS scanme.nmap.org
nmap -sT scanme.nmap.org
sudo nmap -sU -p 53 your-own-host
```

想自己指定端口，用 `-p`，例如 `-p 22,80,443` 或 `-p 1-1024`。

## 服务、版本与操作系统

开放的端口号只是线索，不是答案。`-sV` 会探测开放的端口，识别服务与它的版本：

```
nmap -sV scanme.nmap.org
```

`--version-intensity` 选项的范围是 0 到 9，默认为 7。`--version-light` 等于 2，`--version-all` 等于 9。操作系统检测用 `-O`，它会把目标的 TCP/IP 行为与 `nmap-os-db` 指纹库比对；找不到完全吻合的结果时，`--osscan-guess` 会给出最接近的猜测与置信度百分比。

`-A` 一次开启操作系统检测、版本检测、脚本扫描与 traceroute。官方的快速示例是：

```
nmap -v -A scanme.nmap.org
```

![带标注的终端输出，显示端口、服务与版本](https://media.aamon.cc/images/f10c4e33-96c8-4919-90c0-d890f4712f46.jpg)

## 速度、时序与保存输出

Nmap 有六种时序模板，从 `-T0` 到 `-T5`，也可以用名称指定，由 paranoid 到 insane。`-T3`（normal）是默认值。`-T0` 每次探测之间等 5 分钟，`-T1` 等 15 秒，这是为了躲避入侵检测，不适合日常使用。`-T4` 适合快速且稳定的网络。`-T5` 可能牺牲准确度。

```
nmap -T4 -A -oA scan_result scanme.nmap.org
```

其中的 `-oA scan_result` 负责保存结果。`-oN` 输出普通文本，`-oX` 输出 XML，文档称它是提供给其他程序处理的首选格式。`-oG` 已被弃用。`-oA` 会用同一个基础文件名同时输出三种格式，所以默认就用它。

## 用 NSE 跑脚本

Nmap Scripting Engine 会对你的目标运行脚本。脚本分成 14 个类别，包括 `default`、`safe`、`discovery`、`vuln`、`brute` 与 `intrusive`。`-sC` 选项等于 `--script=default`。

```
nmap -sC scanme.nmap.org
nmap --script "default and safe" scanme.nmap.org
nmap --script "not intrusive" scanme.nmap.org
nmap --script-help "http-*"
```

部分默认脚本具有侵入性，所以对不属于你的目标运行前，必须先取得授权。脚本也不在沙箱中运行，只跑你信任或自己看过的脚本。

![示意图：脚本模块插进扫描器](https://media.aamon.cc/images/ce3276e0-9d15-4022-8afc-88d0eabf36f4.jpg)

## 合法性

先取得授权；如果是别人的机器，要有书面同意。单纯的端口扫描在美国属于灰色地带，《Nmap Book》也说，意图是从你接下来做的事推断出来的。2000 年，佐治亚州的联邦法院在 Moulton v. VC3 一案认定，未经授权的端口扫描没有造成损害，所以不违反 CFAA。别拿这个当靠山：那只是一个地方法院的判决，扫描的人还是丢了合同、付出高额诉讼费，而且各州、各国的法律都不一样。更常见的下场是被 ISP 警告或断网。

`scanme.nmap.org` 只允许 Nmap 扫描，不得进行漏洞利用或拒绝服务测试，《Nmap Book》建议每天扫描不要超过约 12 次。想自建实验环境，Rapid7 表示 Metasploitable 2 应放在 host-only 或 NAT 网络中。TryHackMe 的 Nmap room 与 HTB Academy 的 Nmap 模块也是练习的好地方。

## 接下来

要快速扫一大段范围，masscan 就是为速度设计的。它的 README 说它没有默认端口、不支持 DNS 名称，而且只做 SYN 扫描。常见做法是先用更快的工具找出开放的端口，再交给 Nmap 获取服务与脚本的细节。博客上的速度数字彼此矛盾，请在自己的网络上实测。

面对一个新网络，先对你的网段运行 `nmap -sn`，再对你拥有的每台主机运行 `nmap -T4 -A -oA`，并在改动任何设置之前先读完保存下来的输出。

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
