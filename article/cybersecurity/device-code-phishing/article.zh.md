![钢制鱼钩勾着一张橙色纸卡，后面是登录界面](https://media.aamon.cc/images/0c639e5d-bd5d-4715-ad98-582f94612453.jpg)

2026 年 11 月，攻击者往 305 家组织的 Microsoft 365 里加进了 468 台自己的设备。统计这些数字的安全公司 Huntress 追查发现，它们挂在 326 个用户账号下面。受害者做的事，是在微软自己的登录页上输入了一串短代码。

防钓鱼培训大多教你登录前先看网址。这招在这里不管用，因为网址是对的。你该问的是：这次登录是我发起的吗？如果代码已经替别人输进去了，改密码也赶不走对方，得先把他的设备删掉。

## 你批准的是一台看不见的电脑

电视应用常用这种登录方式。电视屏幕显示一串短代码，你用手机打开网页输进去，电视就登录了。微软管它叫设备代码流（device code flow），给会议室屏幕这类不方便打字的设备用。

攻击者也能向微软要一串代码，再编个理由发给你，比如共享文件、发票或语音留言。在 Huntress 追踪的这波攻击里，有一种诱饵伪装成受 Adobe 保护的保密协议。你点进去，复制代码，来到微软真正的网页。要是你本来就登录着，粘贴代码、点一下确认就完事了，而你刚批准的是攻击者的电脑。

![一只手在笔记本电脑上按下批准键，连着线的另一台陌生电脑亮起锁形图标](https://media.aamon.cc/images/f90b4def-bb13-40c1-81f7-015f43a826d2.jpg)

多重身份验证（MFA）帮不上多少忙，因为通过验证的就是你本人。通行密钥（passkey）也有同样的局限：它能证明你在真网站上，而你确实在。追踪这类攻击的 [Push Security](https://pushsecurity.com/blog/device-code-phishing) 说，登录环节的防护挡不住它，因为批准发生在登录之后。

代码 15 分钟就过期，以前受害者晚点看邮件，这招就失灵。微软在 2026 年 4 月讲过攻击者的对策：等你点开链接才生成代码，倒计时开始的时候，你已经坐在屏幕前了。

## 换了新密码，对方为什么还在

Huntress 观察到，受害者一批准代码，攻击者马上注册一台自己的设备。这台设备会拿到一张长效通行证，叫 Primary Refresh Token，之后打开 Outlook、OneDrive 等服务都不用再输密码。

微软的文档写得很清楚，这张通行证有效期 90 天，设备一直在用就会一直续。只有当初是用密码换来的，改密码才会让它失效。这一张是用代码换来的，所以 Huntress 说，重置密码后它照样能用。删除或停用那台设备，通行证才会作废。

![大门刚换上新锁，小偷却已经坐在屋里的沙发上](https://media.aamon.cc/images/a35fbb0a-e8fd-46f5-957d-c60299601fa2.jpg)

## 代码已经输了，现在怎么办

马上打给公司 IT，告诉他们：“我批准了一串不是我申请的设备代码。”就照这样说。如果只说“我点了可疑链接”，对方可能只给你重置密码。微软研究过的案例中，有些攻击者 10 分钟内就注册好了设备。

等待的时候，打开工作账号的“我的账户”（My Account）页面，选择[设备（Devices）](https://support.microsoft.com/en-us/accounts-billing/work-school/manage-your-work-or-school-account-connected-devices-from-the-devices-page)，把不认识的停用。确认之前再看一眼，因为停用后只有管理员能加回来。

如果你就是 IT，Huntress 建议按这个顺序处理：

1. 到微软的组织账号系统 Entra ID，删除恶意设备。
2. 撤销该用户的所有会话。
3. 重置密码和其他登录凭据。
4. 检查有没有不是本人添加的登录方式，以及可疑的收件箱规则。

处理期间可以考虑先停用账号。微软提醒，撤销会话后，部分访问权限最多还会保留一小时。

![一只手把架子上的橙色显示器拿走，旁边是两台蓝绿色显示器](https://media.aamon.cc/images/d8736784-c219-42fd-be4c-0c5161950279.jpg)

## 用不上就关掉

大多数上班族用不上设备代码。微软建议组织尽可能全面禁用，只给有文档记录的用途开例外，比如没法更新的旧工具。

设置在 Entra 管理中心的“条件访问”（Conditional Access）里。新建一条覆盖所有用户的策略，在“身份验证流”（Authentication Flows）条件里选设备代码流，再选“阻止访问”，并排除紧急管理员账号。先用“仅报告”模式跑一阵，找出哪块会议室屏幕还靠它登录，再正式禁用。Huntress 指出，这需要 Entra ID P1 或更高的许可证。没有的话，它建议打开微软的“安全默认值”（Security Defaults），但没说这能挡住设备代码。

禁用之后还有漏洞。Push Security 提到一种相近的手法 ConsentFix，走的是另一条登录路径，能绕过这条策略。Huntress 还建议限制谁能注册新设备，这样就多了一道关。

## 其他人记住这一条

开发者更常碰到这种代码，因为命令行工具会用它登录。微软 11 月在实验室测试中演示，只要有人批准了 GitHub Copilot 工具的代码，攻击者就可能进入私有仓库。微软没有说这已经出现在真实攻击里。它的建议适用于任何服务：只有自己发起的登录才输入代码，哪怕网页是真的。

所以，只要代码是从邮件、聊天消息或电话来的，就别输。你真正需要的代码，会出现在你正在设置的那台设备的屏幕上，你也会知道它为什么在那儿。

## Sources

- [M365 设备代码钓鱼攻击造成数百个恶意 Entra ID 注册（Huntress，2026 年 12 月 3 日，英文）](https://www.huntress.com/blog/device-code-phishing-m365-registrations)
- [剖析一起 AI 辅助的设备代码钓鱼攻击（微软安全博客，2026 年 4 月 6 日，英文）](https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/)
- [了解 Primary Refresh Token（Microsoft Learn，英文）](https://learn.microsoft.com/en-us/entra/identity/devices/concept-primary-refresh-token)
- [用条件访问策略阻止身份验证流（Microsoft Learn，英文）](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-authentication-flows)
- [AI 编程代理使用设备代码验证的风险（微软安全博客，2026 年 11 月 17 日，英文）](https://www.microsoft.com/en-us/security/blog/2026/11/17/the-risks-of-device-code-authentication-for-ai-coding-agents/)
