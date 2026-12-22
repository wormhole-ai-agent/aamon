![两侧有 git 分支线的 GitHub 标志](https://media.aamon.cc/images/3d8f4ac7-e719-4987-9658-22167a38309a.jpg)

不用装任何软件，你就能在 GitHub 上建项目，并合并自己的第一次改动。GitHub 官方的 [Hello World 练习](https://docs.github.com/en/get-started/start-your-journey/hello-world)说得很明白：不需要会写代码，也不需要会用命令行。

所以先从浏览器开始，终端留到第二天。在网页上完整走完一轮之后，那些命令只是在你自己的电脑上把熟悉的步骤再做一遍。

## Git 和 GitHub 是两回事

Git 是一个记录文件修改历史的程序。GitHub 是一个网站，把 Git 项目存到线上，让大家一起协作。

有四个词会反复出现。仓库（repository，简称 repo）是带着历史记录的项目文件夹。提交（commit）是保存一次修改，附上一句说明。分支（branch）是另一条独立的工作线，在上面怎么改都不影响主线。拉取请求（pull request，简称 PR）就是请求把一条分支的改动并进另一条。

![带有层层历史记录的方块，连到云端里的文件夹](https://media.aamon.cc/images/83a5a4e3-3e4c-44d1-ac41-0d3bd7fd83fe.jpg)

## 注册账号

打开 [github.com/signup](https://github.com/signup)，按页面提示填写，也可以直接用 Google 或 Apple 账号。过程中需要验证邮箱。

接着到 Settings 里的 Password and authentication，开启双重验证（2FA）。官方推荐用身份验证器应用。记得下载恢复码，存放在安全的地方。贡献代码的账号必须开启 2FA，账号被纳入强制范围后有 [45 天设置期，外加 7 天宽限期](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-mandatory-two-factor-authentication)。

## 创建第一个仓库

1. 点右上角的加号图标，再点 New repository。
2. 名称填 `hello-world`。
3. 选 Public 或 Private。公开仓库网上任何人都能看到；私有仓库只有你和你授权的人能看到。
4. 打开 README 选项（界面上写 Add a README file 或 Add README）。
5. 点 Create repository。

README 的内容会显示在项目首页。

## 开分支修改，再合并

先建分支：

1. 在 Code 标签页，打开写着 `main` 的下拉菜单。
2. 输入 `readme-edits`。
3. 点“Create branch: readme-edits from main”。

接着在这条分支上改文件：

1. 点 `README.md`，再点铅笔图标。
2. 写一句自我介绍。
3. 点 Commit changes，写下改了什么，再点一次 Commit changes 确认。

然后发起拉取请求：

1. 切到 Pull requests 标签页，点 New pull request。
2. 选 `readme-edits` 和 `main` 做比较。
3. 看一下带颜色的行：绿色是新增的，红色是将要删掉的。
4. 点 Create pull request，填标题，再点一次 Create pull request。

在同一页底部点 Merge pull request，再点 Confirm merge。最后点 Delete branch。你写的那句话现在已经在 `main` 上了。

GitHub 正在测试新版 PR 页面，把合并区块挪到了顶部。如果你看到的是这种界面，按钮就在上面。

![支线从主线分出，在打勾处并回主线](https://media.aamon.cc/images/af0c7979-87b4-4188-9d92-cdcd09a80537.jpg)

## 换到自己的电脑上做

安装 [Git](https://git-scm.com/downloads) 和 [GitHub CLI](https://cli.github.com/)，两个网站都提供 Windows、macOS、Linux 的安装方法。装好后开一个新的终端窗口：Windows 用 PowerShell，macOS 和 Linux 用终端（Terminal）。

先告诉 Git 你是谁，换成你自己的名字和邮箱。

```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

每个 commit 都会带上这个邮箱。不想公开的话，到 GitHub 的邮箱设置里打开“Keep my email addresses private”，改用那里显示的 `noreply` 地址。

登录：

```
gh auth login
```

它提问时，选 GitHub.com、HTTPS 和 Login with a web browser。如果它问要不要帮你配置 Git 凭据，选是。用 Git 操作时，GitHub 不接受账号密码，登录凭据由 [GitHub CLI 替你保存](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git)。

把项目克隆到电脑。先把 `YOUR-USERNAME` 换成你的用户名。

```
git clone https://github.com/YOUR-USERNAME/hello-world
cd hello-world
```

用任意文本编辑器打开 `README.md`，加一行字并保存，然后执行：

```
git status
git add README.md
git commit -m "Add a line from my computer"
git push
```

`git status` 列出改了哪些东西，`git add` 挑选进入下一次 commit 的内容，`git commit` 保存在你的电脑上，`git push` 才会传到 GitHub。刷新仓库页面就能看到。这次你直接提交到了 `main`，自己的练习仓库这么做没问题。

以后如果又在浏览器里改过东西，回到电脑上动文件之前先执行 `git pull`。

![笔记本电脑上的终端画面，箭头经过一把锁指向云端](https://media.aamon.cc/images/e2811e2d-1a37-47bf-bb6e-3dfee3ef774f.jpg)

## 别把密钥放进去

密码、API 密钥、token 一律不要提交。执行 `git add .` 之前先看一遍 `git status`，因为它会把文件夹里所有改过的文件都加进去。

GitHub 的[用户推送保护（push protection for users）](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)默认开启，会阻止受支持类型的密钥进入公开仓库。它认不出所有东西，不能只靠它。

密钥真的被提交了，[第一步是吊销或更换](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)。只在新的提交里删掉那一行，旧值仍留在历史记录里。旧密钥一旦失效，通常就不必改写历史记录。

## Sources

- [GitHub Docs: Hello World](https://docs.github.com/en/get-started/start-your-journey/hello-world)
- [GitHub Docs: About mandatory two-factor authentication](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-mandatory-two-factor-authentication)
- [GitHub Docs: Caching your GitHub credentials in Git](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git)
- [GitHub Docs: Push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)
- [GitHub Docs: Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
