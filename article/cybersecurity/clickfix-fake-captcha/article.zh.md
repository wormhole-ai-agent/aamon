![巨大的打勾方块夹在两排钢制捕兽夹锯齿之间，光标正要点下去](https://media.aamon.cc/images/5d7277ce-e014-4d78-a11e-3d77a2682167.jpg)

按 Windows 键加 R，按 Ctrl 加 V，再按回车。网页说，做完这三步就能证明你是真人。2026 年 2 月到 5 月初，微软看到超过 110 万台设备执行了这类命令。

安全圈管这招叫 ClickFix。假网页长什么样，你用不着一个个去认，记住一条就行：网页让你粘贴命令来证明自己是真人，那就是攻击。要是已经照做了，先拿另一台设备把账号全部退出，再回头清理电脑。

## 那三步到底干了什么

第一组按键会打开“运行”，也就是 Windows 里用来启动程序的小窗口。第二组粘贴一段命令，那是你看网页的时候，网页悄悄塞进剪贴板的。一按回车，命令就跑起来了。

程序是你亲手启动的，所以你看不到什么可疑的下载文件，也就少了一个起疑心的机会。如果你用的是 Mac，网页会换个说法，让你打开“终端”。

![一只手按下几个空白的大按键，底下拉出一条发亮的橙色引线](https://media.aamon.cc/images/873e2677-df30-40d3-91e3-3943b6f7d55e.jpg)

微软在 12 月 8 日公布了一个新案例。有人想查加密货币价格，结果进了一个被黑的网站，弹出假的 reCAPTCHA。粘贴的命令会装上一个叫 PDF Viewer 的浏览器扩展，可它压根打不开 PDF。它能读 cookie、最多 5,000 条浏览记录，还有你在表单里填的内容，也能给当前标签页截图。

攻击者还装了 OpenCode。这是个正规的 AI 编程代理，他们给它下指令，让它复制 Chrome 和 Edge 的 cookie 文件。微软没有说有多少人中招。

## 看它让你干什么

盗用的标志跟真的一模一样，而在这个案例里，连网站本身都是真的。挑错别字、看排版，帮不上多大忙。

看它提了什么要求，反倒好判断。真的 CAPTCHA 在浏览器里就能做完，顶多勾个方块、选出红绿灯。[美国联邦贸易委员会（FTC）](https://consumer.ftc.gov/consumer-alerts/2026/06/how-spot-captcha-scam)说，真的验证不会让你在设备上执行命令，微软也是这么说的。碰到就关掉标签页。如果只是复制了、还没执行，随便复制一段普通文字盖过去就好。

电脑不一定会拦你。新版 macOS 可能会弹出“Possible malware, Paste blocked”（可能是恶意软件，已阻止粘贴）的警告，但苹果说，这是给平时不怎么用终端的人看的，而且旁边就有“Paste Anyway”（仍要粘贴）按钮。骗子完全可以让你把这个也点了。

## 正规软件也会让你粘贴命令

要是规矩定成“一律别粘贴”，开发者会反对，而且反对得有道理。Mac 上很多人用的 [Homebrew](https://brew.sh/)，官方安装方式就是把一行命令粘贴进终端。[Claude Code](https://code.claude.com/docs/en/terminal-guide) 也一样。

区别在于这事是谁起的头。你去找 Homebrew，是因为你本来就想装东西。没人是为了装软件才去看币价，所以那里冒出来的命令没有理由存在。

就算真要装，也得看你是怎么走到那个网页的。[Push Security](https://pushsecurity.com/blog/installfix) 发现有人仿造 Claude Code 的安装页，把命令换成恶意版本，再买 Google 广告推上去。搜索结果里的赞助链接请跳过，自己输入网址，或者从项目的官方文档点进去。

## 电脑清干净了，为什么还不够

登录之后，网站会给浏览器一个 cookie，省得每换一页都问一遍密码。小偷复制了这个 cookie，就能像刚登录的你一样用这个账号。

Google 的 Chrome 团队在 2024 年说得很直白：盗取发生在登录之后，所以两步验证拦不住；而且恶意程序就算被查出来、删掉了，偷走的 cookie 照样能用。

![扫帚把虫子扫出笔记本电脑，小偷却戴着发光的通行手环从门口离开](https://media.aamon.cc/images/298c7ca1-b2e5-46ba-af40-b79a95f228e8.jpg)

恶意程序本身也可能比看上去难清。12 月那个案例里，有一项计划任务每小时跑一次，把扩展修复回来。微软说，扩展、AI 任务执行器和计划任务，三样都得删掉。

## 已经按了回车，怎么办

各国官方建议的顺序不一样。FTC 把扫描排在改密码前面，[德国的网络安全主管机构](https://www.bsi.bund.de/EN/Themen/Verbraucherinnen-und-Verbraucher/Cyber-Sicherheitslage/Methoden-der-Cyber-Kriminalitaet/Botnetze/Steckbriefe-aktueller-Botnetze/Steckbriefe/StealC/StealC.html)则是先改密码。下面的顺序先顾账号，因为你还在扫描的时候，小偷就能拿账号去用了：

1. 让电脑断网。关掉 Wi-Fi，或者拔掉网线。
2. 用手机或另一台电脑，先改主要邮箱的密码，再改银行和其他跟钱有关的账号。
3. 在同一台干净的设备上，退出其他所有会话。Google 账号到“安全性和登录”，选[管理所有设备](https://support.google.com/accounts/answer/3067630?hl=en)。微软个人账户到“其他安全选项”，用 Sign out everywhere（全部退出）。
4. 备份文件，然后重置或重装电脑。弄好之前，不要在上面登录任何账号。

![有人坐在桌前用手机处理事情，笔记本电脑放在一旁没有碰](https://media.aamon.cc/images/1dba372c-bfdf-4475-ab6c-31d53fd228c8.jpg)

第 3 步不一定马上生效。微软说退出最多要 24 小时，所以越早做越好，这段时间也留意有没有不是你付的款、不是你发的消息。如果是公司的电脑，做第 1 步之前先打给 IT，告诉他们：“我从网页复制了一段命令，粘贴执行了。”

命令没准没跑成功，那重装就白忙了。只是光看屏幕看不出来，扫描没查到东西，也不能证明电脑是干净的。

## Sources

- [ClickFix 攻击利用 AI 编程代理瞄准加密货币用户（微软安全博客，2026 年 12 月 8 日，英文）](https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/)
- [2026 年微软数字防御报告（微软，2026 年 10 月，英文）](https://www.microsoft.com/en-us/security/security-insider/threat-landscape/2026-digital-defense-report)
- [Mac 阻止粘贴终端命令或脚本时的说明（Apple 支持，2026 年 6 月 15 日，英文）](https://support.apple.com/en-us/127377)
- [用设备绑定会话对抗 cookie 盗取（Chromium 博客，2024 年 4 月 2 日，英文）](https://blog.chromium.org/2024/04/fighting-cookie-theft-using-device.html)
- [如何在所有地方退出 Microsoft 账户（微软支持，英文）](https://support.microsoft.com/en-gb/accounts-billing/manage/how-to-sign-out-of-your-microsoft-account-everywhere)
