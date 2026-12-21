![封面：探测光束被挡在发光的防火墙前](https://media.aamon.cc/images/d23af058-ac3f-4da8-abda-400deeb52fd9.jpg)

运行 `nmap -sS -T4 scanme.nmap.org`，Nmap 官方书里的同一个扫描示例报告 994 个端口是 filtered。同一台主机改跑 `nmap -sA -T4`，同样是 994 个 filtered，另外多出六个标成 unfiltered 的端口。目标一样、防火墙一样，读数却不同。两边对照，比任何隐蔽选项都能告诉你更多。

扫描结果一整排 filtered 时，很容易想把分片、decoy、伪造源端口这些规避选项一股脑加上去。先读懂防火墙。`--reason`、`--packet-trace` 和 ACK 扫描能让你看出防火墙在做什么，而且 Nmap 官方书说，多数规避技巧只对配置不当的网络有效。这是 Nmap 系列的第二篇，第一篇讲了安装、端口状态和法律底线，这里的底线同样适用。请只扫 `scanme.nmap.org`（一天最多约一打次）或你自己的机器，其他目标一律先取得书面授权。

## filtered 是什么意思

包过滤挡住了 Nmap 的探测、探测到不了端口，Nmap 就把它标成 filtered，因为无法判断端口是否开着。SYN 探测重发后仍没有响应，会得到这个标签；收到 ICMP unreachable 回复也一样。

两个选项能让你看到原因。`--reason` 会在结果里多加一列，说明每个端口为什么是这个状态。`--packet-trace` 会打印 Nmap 收发的每个数据包，所以只对少数几个端口开：

```
nmap -d --packet-trace -p22,113,139 scanme.nmap.org
```

Nmap 官方书给出的这条命令的输出如下：

```
SENT (0.1340s) TCP krad:63517 > scanme:113 S iplen=40 seq=10438635
RCVD (0.1460s) TCP scanme:113 > krad:63517 RA iplen=40 seq=0 ack=10438636
RCVD (0.1510s) TCP scanme:22 > krad:63517 SA iplen=44 seq=75897108 ack=10438636
SENT (1.2550s) TCP krad:63518 > scanme:139 S iplen=40 seq=10373098 win=3072
```

端口 113 回了 RST/ACK，所以是 closed。端口 22 回了 SYN/ACK，所以是 open。端口 139 一直没有响应，Nmap 约一秒后又发了一次 SYN，最后放弃并标成 filtered。

![示意图：扫描器的光束遇到 open、closed 与 filtered 三种响应](https://media.aamon.cc/images/0b10960e-f0be-4201-877a-56af7fb52749.jpg)

## 用 ACK 扫描读防火墙

ACK 扫描发出的数据包只设 ACK 标志，永远不会报告 open。回 RST 的端口是 unfiltered，意思是能连到，但不知道开还是关。没有响应或收到 ICMP 错误，就是 filtered。对同一个目标比较 `-sS` 和 `-sA`，就能看出规则集的样子。

```
nmap -sS -T4 scanme.nmap.org
nmap -sA -T4 scanme.nmap.org
```

有状态（stateful）防火墙会丢掉不属于任何连接的 ACK。书中的 `scanme` 示例里，两种扫描下几乎所有端口都保持 filtered，只有六个有专属放行规则的端口（22、25、53、70、80、113）显示 unfiltered。书中把这个结果归因于一条放行 established 与 related 流量的 iptables 规则。

无状态（stateless）过滤器的结果不同。书中第二个示例是一台叫 `para` 的主机，对 1 到 100 号端口跑 `-sS` 有 98 个 filtered，跑 `-sA` 却是 100 个全部 unfiltered。`-sA` 下大量端口是 unfiltered、`-sS` 下却是 filtered，说明规则是无状态的。ACK 扫描只花 0.70 秒，SYN 扫描花 3.81 秒，因为前者不用等超时。

![示意图：有状态闸门逐个检查数据包，无状态闸门直接放行](https://media.aamon.cc/images/08e3f1ea-ec9b-4d8b-b057-09633ec63942.jpg)

## FIN、NULL 与 Xmas 扫描

`-sF`、`-sN`、`-sX` 会发出怪异的标志组合。1981 年的 RFC 793 规定，open 的端口应该忽略这类数据包，closed 的端口则回 RST，所以没有响应就报成 open|filtered。Windows、许多 Cisco 设备和 IBM OS/400 不遵守这份 RFC，不管端口状态都回 RST，结果每个端口看起来都是 closed。

这几种扫描可以绕过只拦“有 SYN 没 ACK”数据包的无状态过滤器。碰到现代的有状态防火墙，Nmap 官方书说 FIN 扫描不会多给任何信息。

`--scanflags` 让你自定义标志组合，要搭配一种基础扫描类型，由它决定怎么解读响应。书中提到，结果很少和标准的 FIN、NULL、Xmas 扫描不同。

## 规避选项

以下选项出自 Nmap 官方书谈防火墙与 IDS 的章节。书里的总结是：没有万灵药，多数技巧只对配置不当的网络有效，单个技巧的成功率都不高。先看限制，再看语法。

- `-f` 把 TCP 头切成 8 字节的分片（用两次就是 16 字节），`--mtu` 以 8 的倍数设置大小。它只适用于 raw packet 功能，所以对 `-sV` 和 NSE 没用，而且把所有分片排队重组的过滤器就挡得住它。
- `-D RND:5` 在扫描中混入随机的 decoy 地址，`ME` 标示你真实地址的位置。decoy 必须在线，否则你可能反过来用 SYN 灌爆目标。书中说 decoy 可以靠追踪路径或丢弃响应来破解，而且不适用于 `-sV` 与 connect 扫描。
- `-g 53` 或 `--source-port 53` 从指定的源端口发出探测。它针对只凭源端口就信任流量的防火墙，书中称这是出奇常见的配置错误。书中的实例是 2004 年对一台 Windows 主机用 `-g 88` 的扫描。它对 connect 扫描、`-sV`、NSE 都没有效果。
- `--data-length` 在数据包后面补随机数据。书中说这能让扫描稍微不那么显眼。
- `--spoof-mac` 更换 MAC 地址，只影响 raw packet 扫描。
- `-T0` 和 `-T1` 把探测间隔拉得很开，好压在 IDS 的阈值之下。书中说这样扫一大段范围可能要好几周。

书中的示例都很旧，是 2004 与 2008 年的案例，而且查阅的来源里，也找不到近年拿这些选项对付当前版本 Snort、Suricata 或商用防火墙的对照实验。任何说其中某个选项能“击败”现代防火墙的说法，都先当成没有证据。Nmap 官方书还说，一旦被抓到，隐藏行踪会让你的动机看起来更可疑，所以规避测试要明确写进书面授权范围。

## 防守方看得到什么

Snort 的 sfPortscan 会在一个时间窗内观察失败的连接。它的低灵敏度模式使用固定的时间窗，所以理论上，速度比时间窗更慢的扫描可以躲过。README 说只有高灵敏度模式能抓到部分慢速扫描。Suricata 没有内置的对应功能，要自己用 `detection_filter` 写规则，统计在指定秒数内碰到多少个不同的端口。

日志是另一半。多数系统日志只记录完整的 TCP 连接，所以默认的 SYN 扫描常常没有记录，`-sT` 扫描比较容易留下痕迹。书中补充，像样的 IDS 两种都抓得到。

防守方最能发挥的地方，是防火墙怎么响应。用 DROP 的话，Nmap 得等超时再重发，扫描会慢很多。用 REJECT 的话，扫描速度跟端口全部是 closed 时一样快。Nmap 官方书量过 `nmap -sS -T4` 扫 1,000 个端口的时间：全开或全关时约 5 秒；过滤了十几个常见有漏洞的端口时约 12 秒；改成默认拒绝、只开 5 个端口时约 33 秒。

![示意图：一边的数据包被丢弃后超时，另一边被立刻拒绝](https://media.aamon.cc/images/83c32e5c-dda3-4492-b3aa-30337f157cd2.jpg)

## Sources

- [Nmap Book: ACK scan](https://nmap.org/book/scan-methods-ack-scan.html)
- [Nmap Book: SYN scan and packet trace](https://nmap.org/book/synscan.html)
- [Nmap Book: Bypassing firewalls and IDS](https://nmap.org/book/man-bypass-firewalls-ids.html)
- [Nmap Book: Firewall subversion](https://nmap.org/book/firewall-subversion.html)
- [Nmap Book: Defenses, firewalls](https://nmap.org/book/nmap-defenses-firewalls.html)
