![墙上的 npm 标志，一侧是等候的包裹，另一侧是大沙漏](https://media.aamon.cc/images/7f72549d-4e5e-4e71-9ef8-55b4a06423c5.jpg)

2026 年 5 月 14 日，有人在 npm 上发布了三个恶意版本的 node-ipc，这个包每周约有 822,000 次下载。三个版本都没有安装脚本。应用一加载这个包，偷 SSH 密钥和云凭证的代码就开始运行。

npm 12 在 7 月发布，默认不再执行依赖的安装脚本，但这招拦不住 node-ipc。npm 还有一个设置，能让新版本先放几天再装，只是默认关着。建议每个项目都设成 7 天，并且现在就想好，遇到紧急安全补丁时怎么放行。

## npm 12 拦下了什么

在 npm 12 里，依赖的 `preinstall`、`install`、`postinstall` 脚本要你同意才会运行。拿 esbuild 来说，安装时会弹出警告，说它的 `postinstall` 被拦下了，但安装仍然显示成功。以后要是哪个包出了毛病，先回头看这些警告。

先列出被拦的脚本，再放行你信任的包：

```bash
npm install-scripts ls
npm install-scripts approve esbuild
npm rebuild
```

这就堵住了“一安装就中招”这条路。藏在包本体里的代码，npm 12 管不着。你的应用、测试或构建流程第一次导入它，它就用你的权限运行。

![桌上打开的包裹，包装纸下藏着发红光的装置](https://media.aamon.cc/images/e9377c05-bde8-4e9d-a1c1-b8f44938eab7.jpg)

## 为什么等一周管用

被劫持的版本通常很快就会被发现。恶意版 node-ipc 上架大约两个半小时后，安全公司 SafeDep 就发布了分析。

一篇 2026 年 10 月修订的预印本，还原了 npm 和 PyPI 上 12 起盗用凭证的攻击，共 41 个恶意版本。这些版本在线时间的中位数是 3.1 小时，已知最长的是 2.5 天。严格等 1 天，41 个里能拦下 36 个；等 7 天能拦下 40 个，剩下那一个，作者没查到下架时间。

12 起事件的样本很小，其中不少下架时间也是估计值。有耐心的攻击者同样可以潜伏一周以上。等待期对付的是最常见的情况：有人盗走维护者的账号，几天内 npm 或 PyPI 就把版本撤下。

## 打开设置，再确认它真的生效

在项目目录里执行：

```bash
npm config set min-release-age=7 --location=project
```

这会在项目的 `.npmrc` 里加上 `min-release-age=7`，单位是天。把文件提交进仓库，队友和构建服务器才会一起生效。设好之后，npm 12.2.3 会跳过前一天刚发布的 pnpm，改装较旧的版本。

接着到每一台会安装依赖的机器上跑 `npm -v`。12 月 26 日实测，npm 10.9.9 读到同一份 `.npmrc`，没有任何警告，照样装了前一天的版本。如果执行上面的命令时看到“not a valid npm option”，说明你的 npm 太旧，不认识这个设置。请用 `npm install -g npm@12` 更新。

npm 12 也有空子。`npm ci` 完全照 lockfile 安装，哪怕里面的版本才发布一天。只要有一个队友没开设置就更新 lockfile，太新的版本就会传到所有人手里。评审时要看 lockfile 的改动，会自动提更新 PR 的机器人也要设同样的天数。

[pnpm 11](https://pnpm.io/blog/releases/11.0) 和目前的 [Yarn](https://yarnpkg.com/features/security) 已经默认等 1 天，[Bun](https://bun.sh/docs/runtime/bunfig) 要自己配置才会等。别把同一个数字照搬到其他工具，pnpm 按分钟算，Bun 按秒算。

## 先想好怎么开例外

2025 年 12 月 3 日，React Server Components 的严重漏洞 React2Shell 公开。AWS 在几小时内就看到有人尝试攻击。碰上这种日子，7 天等待期会把补丁也挡在门外。

npm 不会悄悄替你处理。如果补丁版本太新，`npm audit fix` 会留着有漏洞的版本，打印警告，然后报错退出。这时先读安全公告，确认修好的版本号，再单独放行那个包：

```bash
npm install <package>@<fixed-version> --min-release-age-exclude=<package>
```

如果它是依赖的依赖，`npm audit fix` 也能加同一个选项。其他包照样要等。补丁要是需要另一个包的新版，就把那个名字也加进去。别图省事把整次安装的等待天数改成 0，否则其他刚发布的版本也会趁机混进来。

![包裹在关着的闸门后排队，一个印着白色十字的包裹从旁边小门通过](https://media.aamon.cc/images/880d5645-2795-4eea-81ec-4f34dc431e51.jpg)

## 反对的人说得有道理

开发者 Cal Paterson [认为](https://calpaterson.com/deps.html)，等待就是搭便车：没配置的人成了没有报酬、也不知情的测试员，替配置了的人踩雷。他主张由包仓库先扣住并扫描新版本，再开放给大家安装。

那样确实更好，因为从来没打开过 `.npmrc` 的人也能受到保护。只是你的项目没法要求 npm 这么做。SafeDep 这类安全公司也会自己拆解新版本，你在等的时候，他们的工作照常进行。

先从能接触生产环境凭证的项目开始。设好等待天数，检查构建服务器的 npm 版本，再把放行命令写进 README，让值班的人找得到。

## Sources

- [npm install-time security and GAT bypass2fa deprecation (GitHub Changelog, July 8, 2026)](https://github.blog/changelog/2026-07-08-npm-install-time-security-and-gat-bypass2fa-deprecation/)
- [Config: min-release-age and min-release-age-exclude (npm Docs, v12)](https://docs.npmjs.com/cli/v12/using-npm/config)
- [Compromised node-ipc on npm: Credential Stealer via DNS Exfiltration (SafeDep, May 14, 2026)](https://safedep.io/blog/malicious-node-ipc-npm-compromise)
- [A Difference Without a Distinction: A Measurement Study of Release Trust Evidence in Package Registries (arXiv, revised October 24, 2026)](https://arxiv.org/html/2606.22593)
- [China-nexus cyber threat groups rapidly exploit React2Shell vulnerability (AWS Security Blog, December 4, 2025)](https://aws.amazon.com/blogs/security/china-nexus-cyber-threat-groups-rapidly-exploit-react2shell-vulnerability-cve-2025-55182/)
