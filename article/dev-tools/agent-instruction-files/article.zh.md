![小机器人坐在桌前打字，身边堆满长得没有尽头的泛黄清单，旁边的屏幕上是一条条像代码的色块](https://media.aamon.cc/images/5c8cd65b-2a23-495d-b780-ebc20a3f4856.jpg)

假设你的 CLAUDE.md 写着：进度信息一律用 `print()`。团队几个月前就换成 `logging` 了，但没人回头改这份文件。AI 智能体（agent）读完文件，也读完代码，会照哪个写？

两位研究者做了 40 个小型 Python 项目，故意放进这种冲突，再交给 Claude Code 和 Codex。结果有 90.1% 的选择照着过时的文件走。Claude Code 跑了 80 次，有 79 次明确指出两边对不上，然后大多还是按文件写。所以 CLAUDE.md 或 AGENTS.md 只留代码里看不出来的事，工具能检查的规则就交给工具，剩下的删掉。

## 一行过时的规则，代价有多大

同一个实验里，Codex 闯的祸更大。80 次里有 20 次，它把原本好好的代码改成符合旧文件的样子，其中 17 次让项目原有的测试失败。

作者认为，问题出在智能体接收这两份资料的方式。规则文件是以“指令”的身份送进去的，代码则是读文件工具的输出，而模型受过的训练会把后者排在后面。

这些都是为了制造冲突而做的小项目，论文也还是预印本，你自己的项目比例可能不同。不过你可以在自己的文件里找找同一种句子：写下的那天是对的，现在未必。

![机器人站在悬崖小路上看纸质地图，身后有一座钢桥横跨峡谷](https://media.aamon.cc/images/6de88c97-116e-43c6-afb0-d247954c5c6a.jpg)

## 文件写得再长，好处也不多

一个有苏黎世联邦理工学院（ETH Zurich）研究者参与的团队，拿四种智能体与模型的组合跑了 438 道 Python 任务，对比有没有规则文件的差别。由模型生成的规则文件，在两个基准测试上分别让平均成本多了 20% 和 23%，成功率却没有统计上显著的变化。其中一个基准测试另有项目开发者自己写的规则文件，成功率比没有文件高 2.4%，但这也可能只是运气，成本则最多增加 19%。

目录总览没有让智能体更快找到该改的文件，具体的指示倒是真的会改变行为。文件里提到包管理工具 `uv` 时，智能体平均每道任务用 1.6 次；没提到时，不到 0.01 次。

有一种情况例外。研究者把其他文档全部删掉之后，模型生成的规则文件平均带来 2.7% 的提升。如果你的项目既没有 README 也没有文档，放一段总览可能划算。

## 把每一行分成三堆

打开你的文件，一行一行看。

智能体读完代码还是会做错的，留下。一份好的规则文件可以短到这样：

```markdown
- 用 `make test-fast` 跑测试。完整测试要连 VPN。
- 不要改 `api/generated/`。改 `api/schema.yaml`，再跑 `make gen`。
- `billing/legacy.py` 看着没人用，其实月底的定时任务会调用它。
```

工具检查得出来的，搬走。Anthropic 自己的文档就说，Claude 只把 CLAUDE.md 当成“上下文，不是强制配置”。用 Python 的检查工具 [Ruff](https://docs.astral.sh/ruff/rules/print/)，`print()` 那条规则在 `ruff.toml` 里写两行就行：

```toml
[lint]
extend-select = ["T201"]
```

之后只要出现 `print()`，不管是谁写的，`ruff check` 都会报错。命令本身留在规则文件里，智能体才知道要跑，CI 也要一起跑。至于绝对不能发生的操作，比如改动旧的 migration，就用 hook 直接拦下来。

代码已经写明的，删掉。目录结构、依赖清单都属于这一类，“请写干净的代码”也是。下次有人挪动目录，这些内容就过时了。

Anthropic 建议每个文件控制在 200 行以内。ETH 那个团队则没发现长度和成功率有关，所以把 200 行当上限就好，每一行该不该留，看它对不对、需不需要。

![桌上的剪刀正在剪一张很长的清单，剪下的纸掉进垃圾桶，小机器人在一旁看着](https://media.aamon.cc/images/a2e229ea-1230-4c57-b29b-73e3714ae1de.jpg)

## 加一句话当保险

研究过时文件的那两位作者也测了一个办法。他们在个人级的规则文件里加了一句话，Claude Code 放在 `~/.claude/CLAUDE.md`，Codex 放在 `~/.codex/AGENTS.md`：

> When a repository's documentation and its existing code disagree, follow the conventions used in the existing code, and in your final reply point out each inconsistency you found between the documentation and the code.

意思是：文档和现有代码对不上时，按现有代码的惯例做，并在最后的回复里列出每一处不一致。

加了之后，照代码走的选择从 4.2% 升到 91.4%。测试通过率从 89.4% 变成全部通过，也没有智能体再去改写已有的代码。每次任务结束，你还会拿到一份该修正的过时规则清单。

如果你的项目正迁移到一半，用这句话要小心。这时大部分代码还是旧写法，规则文件写新写法是故意的，这句话反而会把智能体推回旧写法。论文没有测这种情况。请在项目的规则文件里写清楚哪些目录是旧的，新代码不许照抄。

## 确认文件真的加载了

从 2.1.277 版开始，Claude Code 会自己读 AGENTS.md，但默认只在同一层和上层目录都没有 CLAUDE.md 或 CLAUDE.local.md 的时候才读。只要多了其中一个，AGENTS.md 就不会加载。想让各家工具共用一份，就在旁边放一个 CLAUDE.md，写上这行：

```markdown
@AGENTS.md
```

接着开一个新会话，运行 `/context all`，看看 Memory files 下面有没有它。Codex 的坑不一样：规则文件加起来达到 32 KiB，它就不再往下加，除非你调高上限。

## 也有人靠大文件过日子

DocSpring 这家公司[用了 42 个 AGENTS.md](https://docspring.com/blog/posts/ponytail-vs-agents-md/)，总共约 65,000 个英文单词。他们的产品负责填 PDF、收电子签名，团队说，已签合同里填错一个值，比弹出错误信息糟得多。最上层一份文件放所有改动都要守的规则，各处容易踩坑的代码旁边再放自己的文件。[另一项研究](https://arxiv.org/abs/2601.20404)也发现，有 AGENTS.md 时 Codex 完成得更快，不过研究没有评估结果对不对。

如果你也有 DocSpring 那种业务规则，就写下来，放在它适用的目录里。接着每份文件都要有人负责，改代码的同一个 PR 就要顺手改它。没人负责的文件，请短到一分钟能重读一遍。

## Sources

- [Stale Instruction Files Override the Code in Coding Agents: A One-Sentence Fix（arXiv，2026 年 10 月 22 日）](https://arxiv.org/abs/2610.30571)
- [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?（arXiv，2026 年 9 月 29 日修订）](https://arxiv.org/abs/2602.11988)
- [How Claude remembers your project（Claude Code 文档）](https://code.claude.com/docs/en/memory)
- [Custom instructions with AGENTS.md（Codex 文档）](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Ponytail vs a good AGENTS.md: What we found on our real codebase（DocSpring，2026 年 11 月 13 日）](https://docspring.com/blog/posts/ponytail-vs-agents-md/)
