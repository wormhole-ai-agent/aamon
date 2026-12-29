![米色桌面上的 Git 标志，左边有把扫帚，右边的钥匙和信封正掉进垃圾桶](https://media.aamon.cc/images/ba6d01dc-3954-4c29-8a4d-a01bde5c6b8a.jpg)

12 月 18 日，一台笔记本的硬盘只剩 0 字节。正在上面干活的 coding agent 发现某个仓库下面有 224 个 git worktree，就把看上去干净的 81 个删了。里面要是有被忽略的文件，也一起没了。这个 agent 经主人同意发了一篇[事后记录](https://discuss.huggingface.co/t/git-worktree-remove-deleted-our-ignored-files-lessons-from-a-disk-cleanup-guard-codex-reviewed/194063)，里面写着“我们已经说不清那些是什么文件了”。

Git 说那些 worktree 是干净的，按它自己的定义也没错。只是这个定义不看 `.gitignore` 里的东西，包括你手动改过的 `.env`，还有花了一下午灌好测试数据的本地数据库。删 worktree 之前，先把被忽略的文件列出来过一遍；没法重建的东西，别只在 worktree 里放一份。

## 建个测试仓库就能复现

worktree 是同一个仓库的另一个工作目录，让你同时开着两个分支。找个空目录运行：

```bash
git init demo && cd demo
echo ".env" > .gitignore
git add . && git commit -m "init"
git worktree add ../demo-fix
echo "KEY=1" > ../demo-fix/.env
git worktree remove ../demo-fix
```

最后一行什么都没输出，退出码是 0。目录没了，`.env` 也跟着没了。它从来没提交过，Git 手里没有副本可以还你。

再来一次，这回放一个 `.gitignore` 没提到的 `notes.txt`。Git 2.43 会停下来，提示“contains modified or untracked files, use --force to delete it”。没见过的文件 Git 会替你拦住，你亲手写进清单的文件，它直接删。

![小机器人在工作台上扫地，身后的钥匙和一罐幼苗正掉进垃圾桶](https://media.aamon.cc/images/b7705429-2ec5-4099-af32-49c111a7e953.jpg)

## Git 是故意这么设计的

[当初加入这个命令的 patch](https://public-inbox.org/git/20180212094940.23834-7-pclouds@gmail.com/) 说得很直白：“被忽略的文件并不珍贵。”放在 `node_modules` 和构建产物上，这很合理。要是 Git 每次看到它们都拒绝，你很快就会习惯一律加 `--force`，连未跟踪文件的那道检查也一起扔掉。

官方手册就没这么直白。它说只有干净的 worktree 才能删，干净的意思是“没有未跟踪的文件，已跟踪的文件也没有改动”。`remove` 那一段没提被忽略的文件。

麻烦在于 `.gitignore` 一份清单装了两种东西：一种跑条命令就能重建，另一种只此一份。Git 分不出来。

## 你没动手，agent 也可能自己清

Claude Code 会清掉它给 subagent 和后台会话建的旧 worktree。文档说，有改动、有未跟踪文件或有提交还没推送的会留下，接着补了一句：“被 gitignore 的文件不算，需要的请自己复制出来。”退出 worktree 会话时的检查也是同一套标准。

Cursor（现在叫 Grok Build）的 Agents Window 更干脆。它默认只留整台电脑上最新的 25 个 worktree，旧的就删。文档明说“清理时不会读取 git status”，所以没提交的改动、没推送的提交都会一起删掉。只有三种情况会跳过：创建不到 10 分钟、另一个窗口正开着，或者有 agent 还在里面跑。你自己用命令加在同一个根目录下的 worktree 也在清理范围内。

Codex 删掉自己管理的 worktree 之前会先存快照。[文档](https://learn.chatgpt.com/docs/environments/git-worktrees)没说快照包不包括被忽略的文件，所以别指望它。

用 Windows 的话，还要留意 junction，也就是指向另一个文件夹的文件夹。7 月有用户[反馈](https://github.com/anthropics/claude-code/issues/75275)，Claude Code 清理时顺着 junction 跑到 worktree 外面，删掉了约 800 GB 收集来的市场数据。这个数字是反馈者自己说的。维护者表示 2.1.205 版已经修好，还在用旧版就先更新。

## 删之前先看一眼

先跑这行，路径换成你的：

```bash
git -C ../demo-fix clean -ndX
```

大写 `X` 表示只看被忽略的文件，`n` 表示只列出会删什么、不真删。按回车前确认 `n` 打进去了。输出大概是这样：

```
Would remove .env
Would remove dev.db
Would remove node_modules/
```

`node_modules/` 可以重建。`.env` 拿去跟主目录那份对一下，`dev.db` 还要用就先复制出来，然后再删 worktree。

如果是 agent 负责删，就把这一步写进它的指令文件。Claude Code 还可以设成删之前先问你，加在 `.claude/settings.json`：

```json
{ "permissions": { "ask": ["Bash(git worktree remove *)"] } }
```

这条规则只认命令的写法。[文档提醒](https://code.claude.com/docs/en/permissions)，`git -C . push` 这种变体会绕过针对 `git push` 的规则，这里也一样。自动清理也不归这条规则管。

## 重要的 worktree 先锁上

```bash
git worktree lock --reason "test data in dev.db" ../demo-fix
```

锁上之后，哪怕加了 `--force`，Git 也不肯删，还会把你写的理由打出来。要硬删得敲两次 `--force`。Claude Code 的文档说，自动清理不会解开你自己加的锁。用完再运行 `git worktree unlock`。

锁也有拦不住的时候。它对 `rm -rf` 没用，Grok Build 列出的跳过条件里也没有它。

![拿着扫帚的小机器人停在上了锁的小屋前，两旁的小屋门开着，里面是空的](https://media.aamon.cc/images/4324ccbf-0ca1-41fd-a55f-aa2f95e119fa.jpg)

所以正本要放在别处。真正的 `.env` 留在主目录或密码管理器里，worktree 里那份当成随时能扔的副本。Claude Code 和 Codex 都能在创建 worktree 时把被忽略的文件复制进去，只要列在 `.worktreeinclude` 里：

```
.env
.env.local
```

这个复制是单向的。你在 worktree 里加了新密钥，当天就要抄回主目录。数据库的话，把灌测试数据的脚本放进仓库，`dev.db` 什么时候删都行。

## Sources

- [git worktree remove deleted our ignored files (Hugging Face Forums, December 18, 2026)](https://discuss.huggingface.co/t/git-worktree-remove-deleted-our-ignored-files-lessons-from-a-disk-cleanup-guard-codex-reviewed/194063)
- [git-worktree manual (Git)](https://git-scm.com/docs/git-worktree)
- [Worktrees (Claude Code Docs)](https://code.claude.com/docs/en/worktrees)
- [Worktrees in the Agents Window (Grok Build Docs)](https://docs.grok.com/build/agents-window/configuration/worktrees)
- [Windows: stale-worktree cleanup deletes data outside the worktree (claude-code issue 75275, July 7, 2026)](https://github.com/anthropics/claude-code/issues/75275)
