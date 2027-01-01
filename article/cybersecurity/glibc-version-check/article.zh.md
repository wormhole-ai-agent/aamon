![Linux 企鹅 Tux 坐在墙前，左边墙上有个破洞，右边的洞用橙色铁片补好了](https://media.aamon.cc/images/2a9a8530-99a6-4afe-a8bb-28db98cdd033.jpg)

Ubuntu 22.04 上的 glibc 2.35，可能已经补好了这周大家都在转的 Linux 漏洞。换一台电脑，glibc 2.44 却可能还没补。这个漏洞编号是 CVE-2026-136270，只要有人能在你的电脑上运行程序，就有机会变成 root，也就是掌控整台机器的账号。glibc 官方公告写的受影响范围，是 2.2 到 2.44 版。

所以别拿随手查到的版本号下结论。要比的是完整的软件包版本，看它有没有到你的发行版修好的那一版。一条命令就能查，补丁也从 2026 年 12 月 8 日起陆续推出了。

## 版本号为什么会骗人

glibc 是多数 Linux 程序共用的库，输出文字这类基本工作都靠它。glibc 的开发者把补丁放进了 2.45 版。不过 Ubuntu、Debian 和 Red Hat 很少给已经发布的系统换上新版 glibc，所以它们把补丁搬进自己原本在用的旧版本。

会变的是版本号的尾巴。在 Ubuntu 22.04 上，`2.35-0ubuntu3.18` 有漏洞，`2.35-0ubuntu3.19` 没有，两个都叫 glibc 2.35。

![两个一样的金属盒，一个破了洞、有老鼠探头，另一个用铆钉橙色铁片补好](https://media.aamon.cc/images/754abef9-7a04-4abb-a44d-81b321df9645.jpg)

很多教程会让你跑 `ldd --version`，结果可能更让人糊涂。打过补丁的 Ubuntu 24.04 会输出这行：

```
ldd (Ubuntu GLIBC 2.39-0ubuntu8.13) 2.39
```

最后那个 2.39 看着有漏洞，真正的答案在括号里。

## 查你自己的电脑

Ubuntu 或 Debian：

```
dpkg-query -W libc6
```

Red Hat Enterprise Linux（RHEL）：

```
rpm -q glibc
```

查到的版本应该和下面一样，或者是同一个系统版本里更新的：

- Ubuntu 22.04：`2.35-0ubuntu3.19`
- Ubuntu 24.04：`2.39-0ubuntu8.13`
- Ubuntu 26.04：`2.43-2ubuntu2.8`
- Ubuntu 26.10：`2.44-1ubuntu2.2`
- Debian 12：`2.36-9+deb12u15`
- Debian 13：`2.41-12+deb13u6`
- RHEL 8：`2.28-251.el8_10.55`
- RHEL 9：`2.34-290.el9_9.2`
- RHEL 10：`2.39-147.el10_3.2`

如果你的比较旧，按平常的方式更新就行。Ubuntu 和 Debian 用 `sudo apt update && sudo apt upgrade`，RHEL 用 `sudo dnf upgrade`，更新完再查一次。其他发行版就把系统更新到最新，再去它的安全公告里搜这个 CVE 编号。

Ubuntu 说普通的系统更新就够了。安全公司 Corgea 则建议顺便重启，因为正在运行的程序要重新启动，才会换上新的库。有空就重启一次。

比较麻烦的是 Ubuntu 20.04。到 1 月 1 日，Ubuntu 的页面仍把它标为有漏洞，而研究者在它的桌面版上，大约每试 5 次就有 1 次拿到 root。还在用的话，早点安排升级到新版。升级之前，别让其他人的账号和代码上这台机器。

## 一句报错，怎么交出 root

`su`、`sudo` 这类程序，哪怕由普通用户运行，一启动也握着 root 的权力。Linux 按理会在它们启动前，先丢掉有风险的设置。有个设置叫 `OUTPUT_CHARSET`，用来决定消息用哪种文字编码。它在 1999 年 8 月加入，却一直没人把它列进该丢掉的清单。

![栅栏挡下一堆石头，一封发光的橙色信封却穿了过去，旁边的金库门开着](https://media.aamon.cc/images/2ffd4c3a-14a8-4f28-8503-2b2745e12941.jpg)

发现漏洞的是一家叫 Wakefield 的公司。研究者故意给 `su` 一个不存在的选项，让它用德语报错，再指定一种早年电子邮件用的编码 UTF-7。转换时，标示“消息到此结束”的记号丢了，`su` 就一路往下读，读到研究者事先放好的文字。他们靠这一点，在 `su` 开口要密码之前就拿到了 root。

在某些系统上，多数尝试都会失败。但失败只会让程序崩溃，攻击者可以再试。按 Wakefield 的测试，Ubuntu 24.04 和 26.04 桌面版大约要试 170 到 260 次，也就是几秒钟。最慢的是虚拟机上的 RHEL 9，平均约半小时。

## 谁该先处理

光靠这个漏洞，没人能从网上直接打进来。攻击者得先有办法在你的机器上运行程序。下面这几种，今天就更新：

- 好几个人都有账号的服务器
- 会运行外部贡献者代码的构建机
- 你会装来路不太确定的软件包，或会跑 AI 智能体的电脑，因为它们用的就是你账号的权限

如果笔记本只有你一个人用，恶意程序不用拿到 root，本来就读得到你的文件。拿到 root 之后，它还能碰其他账号，也能改动系统本身。

![酒店走廊两侧房门紧闭，中间悬着一把发光的橙色钥匙](https://media.aamon.cc/images/dd91b0fd-03df-4972-a100-0bc7ff139ca0.jpg)

这个攻击需要系统里装有翻译过的消息。桌面版都有，RHEL 的 `su` 和 `umount` 也自带。Ubuntu 的服务器版和云镜像没有，除非有人另外装了语言包，多数容器镜像也没有。Wakefield 找到的例外是官方的 `postgres` 和 `postgis` Docker 镜像，数据库用户可以在容器里变成 root。更新宿主机不会动到容器里的 glibc，所以要拉新镜像、重建容器，再进容器跑一次 `dpkg-query`。Alpine 用的是另一套库，不受影响。

没装翻译可以少担心一点，但还是要更新。Wakefield 列的是自家手法打不打得进去，glibc 的公告并没有把这种情况排除在外。

Corgea 在 12 月 31 日提到，美国政府的“已遭利用漏洞”清单上还没有它。不过 GitHub 上已经有人放出自称可用的攻击代码，情况可能会变。

## Sources

- [26 年的 glibc 漏洞，不用密码就能拿到 root（Wakefield，2026 年 12 月 29 日更新，英文）](https://wakefield.co/research/glibc-local-privilege-escalation)
- [glibc 安全公告 GLIBC-SA-2026-0033（oss-security，2026 年 12 月 8 日，英文）](https://www.openwall.com/lists/oss-security/2026/12/08/8)
- [CVE-2026-136270 各版本修复状态（Ubuntu，2027 年 1 月 1 日查询，英文）](https://ubuntu.com/security/CVE-2026-136270)
- [CVE-2026-136270（Red Hat，2026 年 12 月 8 日，英文）](https://access.redhat.com/security/cve/cve-2026-136270)
- [glibc OUTPUT_CHARSET 分析，含 Debian 版本与重启建议（Corgea，2026 年 12 月 31 日更新，英文）](https://corgea.com/research/cve-2026-136270-glibc-output-charset-setuid-format-string-december-2026)

封面的 Linux 企鹅 Tux 由 Larry Ewing、Garrett LeSage 与 IFo Hancroft 绘制。
