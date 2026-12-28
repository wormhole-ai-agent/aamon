![A small robot types at a keyboard, surrounded by an endless yellowed paper checklist, next to a monitor full of code-like bars](https://media.aamon.cc/images/5c8cd65b-2a23-495d-b780-ebc20a3f4856.jpg)

Say your CLAUDE.md tells the agent to use `print()` for progress messages. Your team moved to `logging` months ago and nobody updated the file. Which one does the agent copy, the file or the code it just read?

Two researchers built 40 small Python projects with conflicts like that and gave them to Claude Code and Codex. In 90.1% of the choices, the agents followed the outdated file. Claude Code pointed out the conflict in 79 of its 80 runs, then mostly went with the file anyway. So keep your CLAUDE.md or AGENTS.md down to what the code can't show, move the rules a tool can check into that tool, and delete the rest.

## What a stale line costs you

Codex did more damage in that experiment. In 20 of 80 runs it rewrote working code to match the old file, and the projects' original tests failed in 17 of those 20.

The authors blame the way agents receive the two sources. Your instruction file arrives as an instruction. Your code arrives as the output of a file-reading tool, and models are trained to rank that lower.

These were small projects built to contain a conflict, and the paper is a preprint. Your own rate may differ. Look for the same kind of line in your file: a sentence that was true on the day someone wrote it.

![A robot on a cliff path studies a paper map while a steel bridge crosses the gorge behind it](https://media.aamon.cc/images/6de88c97-116e-43c6-afb0-d247954c5c6a.jpg)

## A longer file buys you little

A team that includes ETH Zurich researchers tested four combinations of coding agent and model on 438 Python tasks, with and without instruction files. Files written by a model raised the average cost by 20% on one benchmark and 23% on the other. They didn't change the success rate by a statistically significant amount. On the benchmark that had files written by the projects' developers, those scored 2.4% higher than no file, which could also be chance, and cost up to 19% more.

Directory overviews didn't help the agents find the right files sooner. Specific instructions did change what they did. When a file mentioned the package manager `uv`, agents used it 1.6 times per task on average. Without the mention, it was fewer than 0.01 times.

One exception is worth knowing. When the researchers deleted all the other documentation, the generated files helped by 2.7% on average. If your repo has no README and no docs, an overview may earn its place.

## Sort every line into three piles

Open your file and take it one line at a time.

Keep a line if the agent would get it wrong after reading the code. A good file can be this short:

```markdown
- Run tests with `make test-fast`. The full suite needs the VPN.
- Don't edit `api/generated/`. Change `api/schema.yaml`, then run `make gen`.
- `billing/legacy.py` looks unused. The month-end job calls it.
```

Move a line if a tool can check it. Anthropic's own docs say Claude treats CLAUDE.md as "context, not enforced configuration". The `print()` rule fits in two lines of `ruff.toml`, using the Python linter [Ruff](https://docs.astral.sh/ruff/rules/print/):

```toml
[lint]
extend-select = ["T201"]
```

Now `ruff check` fails on any `print()`, whoever wrote it. Keep the command itself in your instruction file so the agent knows to run it, and run it in CI too. For an action that must never happen, such as editing old migrations, use a hook that blocks it.

Delete the line if the code already says it. Folder trees and dependency lists go here, along with "write clean code". They also go stale the next time someone moves a folder.

Anthropic suggests staying under 200 lines per file. The ETH team found no link between length and success, so treat 200 as a ceiling and judge each line by whether it's true and needed.

![Scissors cut a long paper checklist on a desk, the offcuts falling into a waste basket while a small robot watches](https://media.aamon.cc/images/a2e229ea-1230-4c57-b29b-73e3714ae1de.jpg)

## Add one sentence as a safety net

The stale-file researchers also tested a fix. They put this in the personal instruction file, `~/.claude/CLAUDE.md` for Claude Code and `~/.codex/AGENTS.md` for Codex:

> When a repository's documentation and its existing code disagree, follow the conventions used in the existing code, and in your final reply point out each inconsistency you found between the documentation and the code.

The share of choices that followed the code went from 4.2% to 91.4%. Every run passed its tests, up from 89.4%, and no agent rewrote existing code. You also get a list of stale lines to fix after each task.

Be careful if you're halfway through a migration. When most of the code still uses the old pattern and your file describes the new one on purpose, that sentence points the agent at the old pattern. The paper didn't test this case. Say in the project file which folders are legacy and that new code mustn't copy them.

## Check that the file loads at all

Since version 2.1.277, Claude Code reads AGENTS.md by itself, but by default only when there's no CLAUDE.md or CLAUDE.local.md in that folder or above it. Add either one and your AGENTS.md drops out. To keep one shared file, put this line in a CLAUDE.md next to it:

```markdown
@AGENTS.md
```

Then run `/context all` in a new session and look under Memory files. Codex has a different trap: it stops adding instruction files once they reach 32 KiB combined, unless you raise the limit.

## The case for a big file

The company DocSpring [runs on 42 AGENTS.md files](https://docspring.com/blog/posts/ponytail-vs-agents-md/), about 65,000 words in all. Its product fills in PDFs and collects signatures, and the team says a wrong value in a signed contract is much worse than an error message. One root file holds the rules for every change, and nested files sit next to the parts of the code with their own pitfalls. [Another study](https://arxiv.org/abs/2601.20404) found Codex finished faster with an AGENTS.md, although it didn't score whether the results were correct.

If you have domain rules like DocSpring's, write them down and put them in the folder they apply to. Someone then has to own each file and correct it in the same pull request that changes the code. A file with no owner should be short enough to reread in a minute.

## Sources

- [Stale Instruction Files Override the Code in Coding Agents: A One-Sentence Fix (arXiv, October 22, 2026)](https://arxiv.org/abs/2610.30571)
- [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents? (arXiv, revised September 29, 2026)](https://arxiv.org/abs/2602.11988)
- [How Claude remembers your project (Claude Code Docs)](https://code.claude.com/docs/en/memory)
- [Custom instructions with AGENTS.md (Codex Docs)](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Ponytail vs a good AGENTS.md: What we found on our real codebase (DocSpring, November 13, 2026)](https://docspring.com/blog/posts/ponytail-vs-agents-md/)
