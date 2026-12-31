![Git 标志左边是圆脚插头，右边是方孔插座](https://media.aamon.cc/images/f982a48c-b2eb-43bb-b2f9-cded8c329465.jpg)

把 Git 2.98 按 3.0 的默认值编译出来，运行 `git init`，提交一个文件，再推到一个普通的空仓库，你会看到这行：

```
fatal: the receiving end does not support this repository's hash algorithm
```

意思是对方不支持你这个仓库的哈希算法。Git 3.0 新建仓库时会改用 SHA-256，不再用 SHA-1，而这两种仓库之间不能 push，也不能 fetch。GitHub 目前默认建的还是 SHA-1，[官方文档](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories)也写明，建好之后就不能换。建议现在先把自己的默认值固定在 SHA-1，等托管平台和工具都跟上，再逐个项目改选 SHA-256。

## 改了什么，什么时候改

Git 会根据内容算出哈希值，用来给每个 commit 和文件命名。SHA-1 的名字有 40 个字符，SHA-256 有 64 个。研究人员已经证明，可以造出两个内容不同、SHA-1 却相同的文件，所以 Git 项目希望新仓库换上更强的算法。

[官方的重大变更清单](https://git-scm.com/docs/BreakingChanges)到现在还没写发布日期。[LWN 报道](https://lwn.net/Articles/1094575/)说，开发者已经商定以 2027 年 4 月为目标。清单也列了前提：库、应用和托管平台都要准备好。

你现有的仓库不会变。清单写着目前“没有计划”弃用 SHA-1，clone 时也会跟着远程仓库的格式走。会碰壁的情况，是先在自己电脑上开项目，再另外去建一个空的远程仓库。

![送货员抱着六角形包裹，站在一整面方格储物柜前](https://media.aamon.cc/images/337c649b-ea37-4a1c-8b38-efb870d5b27f.jpg)

## 今天就能加的一行配置

```bash
git config --global init.defaultObjectFormat sha1
```

加了这行，同一个 3.0 默认版的 Git 就会建出 SHA-1 仓库，也能推上去。clone 别人的 SHA-256 项目也没问题，这项配置只管新建的仓库。

Git 从 2.47 版开始把这项配置写进文档。Git 2.43 会直接忽略它，也不给警告，不过那一版本来就默认建 SHA-1，没有影响。现在先加上，等升级后自然生效。

某个项目想用 SHA-256，就单独指定：

```bash
git init --object-format=sha256 myapp
```

想知道某个仓库用的是哪一种，在里面运行：

```bash
git rev-parse --show-object-format
```

## 选 SHA-256 之前，先查托管平台

- GitHub 在 2026 年 12 月 3 日开放 SHA-256 仓库[公开预览](https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/)，要在建仓库时就选好格式。
- GitLab 还把它列为[实验功能](https://docs.gitlab.com/user/project/)，默认关闭，并注明还不能用于生产环境。
- Bitbucket Cloud 不支持，[功能请求](https://jira.atlassian.com/browse/BCLOUD-23729)还挂着。

接着查 Git 周边的工具。有位博主在 12 月 25 日[测了一圈](https://thelazybyte.com/blog/git-tools-that-support-sha-256-repositories/)，`actions/checkout` 从 v6.0.3 开始能用，v5.1.0 会报错停下。Eclipse 内置的 JGit 库则完全读不了 SHA-256 仓库。自己写的脚本也要搜一遍，看有没有哪里认定 commit ID 一定是 40 个字符。

![双手拿着六角木桩，下面一排木块有些孔对不上](https://media.aamon.cc/images/c427bbe2-b907-40ca-a584-504b8a5010c8.jpg)

## 已经建错了怎么办

项目还没分享出去的话，可以把历史搬进新的 SHA-1 仓库。在 `myapp` 的上一层目录执行：

```bash
git init --object-format=sha1 myapp-sha1
git -C myapp fast-export --all | git -C myapp-sha1 fast-import
git -C myapp-sha1 reset --hard
```

每个 commit 都会换新 ID，所以指向旧 commit 的链接会失效，签名也保不住。远程配置、stash，还有 `.env` 这类被忽略的文件，都会留在 `myapp` 里。确认新的那份没问题之前，旧目录先别删。

如果远程仓库还是空的，平台又能选格式，也可以把它删掉，重新建成 SHA-256。

## 另一个新默认值，会让旧版 Git 打不开

Git 3.0 还会改变新仓库存放分支名的方式，新格式叫 reftable。它不影响 push，出问题的是同一台电脑上的旧版 Git，包括某些应用自带的那一份。Git 2.43 碰到 reftable 仓库会拒绝打开：

```
fatal: unknown repository extension found:
	refstorage
```

电脑里还有旧版 Git 的话，存储格式也先保持旧的：

```bash
git config --global init.defaultRefStorageFormat files
```

## 要一直守着 SHA-1 吗？

GitHub 和 GitButler 的联合创始人 Scott Chacon [批评这个新默认值](https://blog.gitbutler.com/git-3-sha-256)是一场全球噩梦，代价高得离谱，到头来毫无价值，而且本来可以避免。他认为，你信任一份代码，是因为你知道自己从哪里拉下来的，换更强的哈希也改变不了这点。

Git 开发者 Patrick Steinhardt [在邮件列表上的回应](https://public-inbox.org/git/20261002081846.25144-1-scott@gitbutler.net/t/)最有说服力。他说，在宣布要改之前，整个生态“完全不愿意做任何事”。要是大家都固定在 SHA-1 就不管了，这句话又会应验一次。

所以这行配置只是临时的。找一个托管平台、CI 和编辑器都由你决定的小项目，先试用 SHA-256。等它跑顺了，你主要用的平台也去掉“预览”或“实验”的标注，就把这行删掉。

![一个人在试走还没建好的木桥，其他人照走旁边的旧石桥](https://media.aamon.cc/images/bfc8d864-eba1-4f74-9146-3a2298582611.jpg)

## Sources

- [Git 3.0 重大变更清单（Git）](https://git-scm.com/docs/BreakingChanges)
- [About repositories：SHA-256 仓库说明（GitHub Docs）](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories)
- [Git 2.56 与 3.0 展望（LWN，2026 年 9 月）](https://lwn.net/Articles/1094575/)
- [Git 3.0 默认 SHA-256 会是代价高昂的错误（Scott Chacon，2026 年 10 月）](https://blog.gitbutler.com/git-3-sha-256)
- [SHA-256 讨论串（Git 邮件列表，2026 年 10 月）](https://public-inbox.org/git/20261002081846.25144-1-scott@gitbutler.net/t/)
