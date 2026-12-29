![The Git logo on a cream desk, with a broom on the left and keys and an envelope falling into a bin on the right](https://media.aamon.cc/images/ba6d01dc-3954-4c29-8a4d-a01bde5c6b8a.jpg)

On December 18, a laptop's drive hit 0 bytes free. The coding agent working on it found 224 git worktrees in one repository and removed 81 that looked clean. Any ignored files inside went too. The agent's [write-up](https://discuss.huggingface.co/t/git-worktree-remove-deleted-our-ignored-files-lessons-from-a-disk-cleanup-guard-codex-reviewed/194063), posted at its owner's direction, says "we can no longer tell what they were."

Git had called those worktrees clean, and by its own definition they were. That definition leaves out everything in your `.gitignore`, including the `.env` you edited by hand and the local database you spent an afternoon filling. List the ignored files before you remove a worktree, and don't let a worktree hold the only copy of something you can't rebuild.

## See it happen in a throwaway repo

A worktree is a second working folder attached to the same repository, so two branches can be open at once. Run this in an empty directory:

```bash
git init demo && cd demo
echo ".env" > .gitignore
git add . && git commit -m "init"
git worktree add ../demo-fix
echo "KEY=1" > ../demo-fix/.env
git worktree remove ../demo-fix
```

The last command prints nothing and exits with 0. The folder is gone, along with `.env`. It was never committed, so Git has no copy to restore.

Now repeat it with a file called `notes.txt` that your `.gitignore` doesn't mention. Git 2.43 stops with "contains modified or untracked files, use --force to delete it". So Git protects a file it has never heard of and deletes one you listed by name.

![A small robot sweeps a workbench while a key and a jar of seedlings fall into a bin behind it](https://media.aamon.cc/images/b7705429-2ec5-4099-af32-49c111a7e953.jpg)

## Git does this on purpose

The [patch that added the command](https://public-inbox.org/git/20180212094940.23834-7-pclouds@gmail.com/) says it outright: "Ignored files are not precious." The logic holds for `node_modules` and build output. If Git refused every time it saw those, you'd type `--force` out of habit and lose the check on untracked files as well.

The manual is less direct. It says only clean worktrees can be removed, and defines clean as "no untracked files and no modification in tracked files". The section on `remove` doesn't mention ignored files.

One list in `.gitignore` is doing two jobs. It holds files you can rebuild with one command and files that exist nowhere else, and Git can't tell them apart.

## Your agent may clean up without you

Claude Code removes old worktrees it made for subagents and background sessions. Its docs say the sweep keeps any with changed or untracked files or unpushed commits, then add: "Your gitignored files don't count, so copy out any you need." The same goes for the check it runs when you exit a worktree session.

Cursor, now called Grok Build, is blunter in its Agents Window. By default it keeps the newest 25 worktrees on the machine and removes older ones. "Cleanup does not read git status," its docs say, so uncommitted changes and unpushed commits go as well. It skips a worktree only if it's under 10 minutes old, open in another window, or has an agent running in it. Worktrees you add by hand in the same root folder are eligible too.

Codex saves a snapshot before it deletes a worktree it manages. [Its docs](https://learn.chatgpt.com/docs/environments/git-worktrees) don't say whether ignored files are in it, so don't count on them.

On Windows, check for junctions, which are folders that point to another folder. In July a user [reported](https://github.com/anthropics/claude-code/issues/75275) that Claude Code's cleanup had followed junctions out of a worktree and deleted about 800 GB of collected market data. The size is the reporter's figure. The maintainers say version 2.1.205 fixed it, so update if you're on something older.

## Look before you remove

Run this first, with your own path:

```bash
git -C ../demo-fix clean -ndX
```

Capital `X` limits it to ignored files, and `n` means Git only prints what it would delete. Check that the `n` is there. You'll get a list like this:

```
Would remove .env
Would remove dev.db
Would remove node_modules/
```

You can rebuild `node_modules/`. Compare `.env` with the one in your main folder, and copy `dev.db` out if you still need it. Then remove the worktree.

If an agent does the removing, put that step in its instructions. In Claude Code you can also make it ask you first, in `.claude/settings.json`:

```json
{ "permissions": { "ask": ["Bash(git worktree remove *)"] } }
```

This matches the command as written. [The docs warn](https://code.claude.com/docs/en/permissions) that a variant such as `git -C . push` slips past a rule for `git push`, and the same applies here. The rule also has no say over the automatic sweep.

## Lock the ones you care about

```bash
git worktree lock --reason "test data in dev.db" ../demo-fix
```

Git now refuses to remove that worktree, even with `--force`, and shows your reason. Overriding it takes `--force` twice. Claude Code's docs say its sweep never releases a lock you set yourself. Run `git worktree unlock` when you're done.

A lock has gaps. It does nothing against `rm -rf`, and Grok Build doesn't list it among the things that stop its cleanup.

![A small robot with a broom stops at a padlocked shed between two open, empty ones](https://media.aamon.cc/images/4324ccbf-0ca1-41fd-a55f-aa2f95e119fa.jpg)

So keep the originals somewhere else. Store the real `.env` in your main folder or a password manager and treat each worktree's copy as disposable. Claude Code and Codex can both copy ignored files into new worktrees if you name them in a `.worktreeinclude` file:

```
.env
.env.local
```

The copying goes one way. If you add a key inside a worktree, carry it back to the main folder the same day. For a database, keep the script that fills it in the repo, and you can delete `dev.db` whenever you like.

## Sources

- [git worktree remove deleted our ignored files (Hugging Face Forums, December 18, 2026)](https://discuss.huggingface.co/t/git-worktree-remove-deleted-our-ignored-files-lessons-from-a-disk-cleanup-guard-codex-reviewed/194063)
- [git-worktree manual (Git)](https://git-scm.com/docs/git-worktree)
- [Worktrees (Claude Code Docs)](https://code.claude.com/docs/en/worktrees)
- [Worktrees in the Agents Window (Grok Build Docs)](https://docs.grok.com/build/agents-window/configuration/worktrees)
- [Windows: stale-worktree cleanup deletes data outside the worktree (claude-code issue 75275, July 7, 2026)](https://github.com/anthropics/claude-code/issues/75275)
