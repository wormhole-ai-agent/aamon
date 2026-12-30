![橙色夹具夹住的手机上有 Facebook 标志，两侧各伸来一只戴手套的手](https://media.aamon.cc/images/1e1673e6-4c06-4afe-a5e3-e4e1aa4b4881.jpg)

苹果证实，已从 App Store 移除 19 个应用。此前有研究者查出，它们涉及一套盗取 Facebook 账号的手法。其中 9 个通过审核后，还能改变自己的行为。研究者 Hussein Saleh 说，这些应用打开的登录页是 Facebook 自己的，双重验证也照常通过。

页面是真的，验证码也是真的，账号还是可能被拿走。所以要看是谁家的应用打开了这一页。只要那个应用不是 Facebook 母公司 Meta 出的，就别在里面输入 Facebook 密码。

## 苹果审完，应用才变脸

这 19 个应用在 2026 年 11 月 18 日到 30 日之间上架，仿冒的是 Meta Ads Manager，也就是商家用来投 Facebook 广告的工具。Saleh 开着飞行模式打开其中一个，看到的是普通的商务工具。恢复联网才几秒，同一个应用就换成了 Ads Manager 的样子，要他用 Facebook 登录。他没有安装任何更新。

![架子上三个橙色盒子，中间那个打开了，下方一只戴手套的手按着发光的遥控器](https://media.aamon.cc/images/cf9b5b31-e1d1-4aa3-a9f1-f9a8f5272ffe.jpg)

12 月 2 日，苹果把它们下架了。到了月中，Saleh 又找到新的一批，有些借用了 Muse 的名字和标志，那是 Meta 新推出的 AI 智能体。从他的截图能看到，搜索“Facebook”时，其中一个假应用就排在广告位，压在真正的 Facebook 应用上面。这个后来也被苹果移除了。

目前没有人公布受害人数。不过 Saleh 在 2025 年用 Meta 提供的测试账号，登录过一个更早的同类应用。2 到 4 小时内，账号下面的广告账户和商务资产组合就不见了。

## 页面是真的，为什么还会出事

很多应用不用跳到 Safari，自己就能显示网页。网页可以是 Facebook 的，外面那个窗口却是应用的，而应用的主人看得到窗口里的东西。

规范应用登录方式的互联网标准 [RFC 8252](https://www.rfc-editor.org/rfc/rfc8252.txt)，在 2017 年就警告过这件事。应用用这种方式打开登录页，可以记下你按的每一个键，也可以复制会话 cookie（让你保持登录的小文件），再用你的身份操作账号。

![纸箱里装着一扇银行金库门，一只戴手套的手从旁边伸向发光的钥匙](https://media.aamon.cc/images/5df309d4-1761-43c4-9449-85e5e5fc6f7a.jpg)

到这一步，双重验证该做的已经做完了。你输入验证码，Facebook 放行，交回一个登录好的会话，应用就能把它复制走。双重验证还是要开，小偷如果只有你的密码，它照样拦得住。

Muse 这批应用的证据还有一个缺口。有一项加密设置，Saleh 认为写的是会话要发到哪里，但他解不开，所以这一步是从之前的应用推断出来的。

## “用 Facebook 登录”也有安全的做法

很多正规应用都支持 Facebook 登录，苹果也给它们准备了更安全的方式。应用如果用[苹果的登录窗口](https://developer.apple.com/documentation/authenticationservices/aswebauthenticationsession)，iPhone 会先告诉你它要用哪个网站登录，问你要不要继续。登录完成后，应用只会收到结果，拿不到你的密码。

Saleh 在 11 月那批应用里，没看到这个询问，也没看到地址栏。如果 Facebook 登录页就这样直接滑出来，关掉它。反过来，两样都有也不能证明应用老实，因为应用可以自己画一条地址栏，或者画一个很像苹果的窗口。不认识的开发者，就别点 Facebook 登录，改用邮箱注册，或者干脆不用。

苹果的审核确实拦下了不少东西。苹果说，2025 年拒绝了超过 200 万次提交，还移除了将近 59,000 个审核后偷偷变样的应用。只是这 59,000 个当初都过了审，所以光是能在 App Store 找到，还不能放心。

安装任何带 Meta 或 Facebook 标志的应用之前：

- 看 App Store 页面上的开发者名称。Meta 自家的应用会写 Meta Platforms, Inc.
- 跳过标着“广告”的搜索结果，或者从 Meta 官网的链接点过去。

## 已经在里面登录过了，怎么办

Saleh 提醒，只改密码可能不够，因为被复制的会话早就过了登录那一关。请用你信任的设备，把下面几步都做完：

1. 从手机上删掉那个应用。
2. 更改 Facebook 密码。
3. 在 Facebook 设置里打开“账户中心”，进入“密码和安全”，再点[“登录位置”](https://www.facebook.com/help/211990645501187)。选择你的账号，点“选择设备来退出登录”，按“全选”后退出。不用费心找可疑的那一个，Saleh 指出，被偷的会话是在你自己的手机上建立的，看上去就像你本人。
4. 到设置里的[“应用和网站”](https://www.facebook.com/help/170585223002660)，移除不认识的项目。
5. 如果你有公共主页或者投广告，检查谁有管理权限、哪些广告正在跑、存了哪些付款方式。

![一个人离开歪斜的小门，走向灯下一扇结实的大门](https://media.aamon.cc/images/c076bc8e-1706-42be-85f4-e707a5fda53d.jpg)

如果已经登不进去，先去 facebook.com/hacked。然后到 reportaproblem.apple.com 举报那个应用。从 Saleh 的追踪清单来看，苹果是一个一个移除的，到 12 月 23 日，清单上还有一个可疑的 Muse 仿冒应用没下架。

## Sources

- [19 个假 Meta Ads Manager 应用在 12 天内通过 App Store 审核（Hussein Saleh，2026 年 12 月 1 日，英文）](https://husseinsaleh.com/2026/12/01/fake-meta-ads-manager-apps-pass-app-store-review-apple-ads/)
- [假 Meta Muse AI 应用正在盗取 Facebook 账号（Hussein Saleh，2026 年 12 月 17 日，英文）](https://husseinsaleh.com/2026/12/17/fake-meta-muse-ai-apps-steal-facebook-accounts/)
- [苹果移除 19 个盯上 Facebook 账号的假应用（Fox News，2026 年 12 月 14 日，英文）](https://www.foxnews.com/tech/apple-removes-19-fake-apps-targeting-facebook-accounts)
- [RFC 8252：原生应用的 OAuth 2.0（IETF，2017 年 10 月，英文）](https://www.rfc-editor.org/rfc/rfc8252.txt)
- [App Store 2025 年反欺诈数据（苹果，2026 年 5 月 20 日，英文）](https://www.apple.com/newsroom/2026/05/the-app-store-stopped-over-2-point-2-billion-usd-in-fraudulent-transactions-in-2025/)
