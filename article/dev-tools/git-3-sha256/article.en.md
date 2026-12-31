![The Git logo between a round-pin plug and a wall socket with square holes](https://media.aamon.cc/images/f982a48c-b2eb-43bb-b2f9-cded8c329465.jpg)

Compile Git 2.98 with its 3.0 defaults switched on, run `git init`, commit a file, and push to an ordinary empty repository. You get this:

```
fatal: the receiving end does not support this repository's hash algorithm
```

Git 3.0 will create new repositories with SHA-256 instead of SHA-1, and the two kinds can't push to or fetch from each other. GitHub still creates SHA-1 repositories unless you choose otherwise, and [its docs](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories) say you can't change the format later. Set your own default to SHA-1 now, then pick SHA-256 project by project once your host and tools can handle it.

## What changes, and when

Git names every commit and file by a hash of its contents. SHA-1 names are 40 characters long and SHA-256 names are 64. Researchers have shown they can make two different files with the same SHA-1 hash, so the Git project wants new repositories on something stronger.

The [official list of breaking changes](https://git-scm.com/docs/BreakingChanges) still gives no release date. [LWN reports](https://lwn.net/Articles/1094575/) that the developers have agreed to aim for April 2027. The same list makes the switch depend on libraries, apps and hosts being ready.

Your existing repositories stay as they are. The list says there is "no plan to deprecate" SHA-1, and cloning follows whatever the remote uses. You hit the problem when you start a project on your own machine and create the empty remote separately.

![A delivery worker holds a six-sided parcel in front of a wall of square lockers](https://media.aamon.cc/images/337c649b-ea37-4a1c-8b38-efb870d5b27f.jpg)

## Set one line today

```bash
git config --global init.defaultObjectFormat sha1
```

With that line set, the same 3.0-style build creates a SHA-1 repository and the push goes through. Cloning a SHA-256 project still works, because the setting only affects new repositories.

Git has documented this setting since version 2.47. Git 2.43 ignores it without a warning, but that version creates SHA-1 repositories anyway. You can add the line now and forget it until you upgrade.

To use SHA-256 for one project, override it:

```bash
git init --object-format=sha256 myapp
```

To see what a repository uses, run this inside it:

```bash
git rev-parse --show-object-format
```

## Check your host before you choose SHA-256

- GitHub opened SHA-256 repositories as a [public preview](https://blog.github.com/changelog/2026-12-03-sha-256-git-repositories-are-now-in-public-preview/) on December 3, 2026. Choose the format when you create the repository.
- GitLab calls it an [experiment](https://docs.gitlab.com/user/project/), off by default and "not ready for production use".
- Bitbucket Cloud doesn't support it. The [request](https://jira.atlassian.com/browse/BCLOUD-23729) is still open.

Then check what sits around Git. A blogger [tested a range of tools](https://thelazybyte.com/blog/git-tools-that-support-sha-256-repositories/) on December 25 and found that `actions/checkout` works from v6.0.3, while v5.1.0 stops with an error. JGit, the library inside Eclipse, couldn't read SHA-256 repositories at all. Search your own scripts for anything that expects a commit ID to be 40 characters.

![Two hands hold a six-sided wooden peg over a row of blocks, some with holes that don't match](https://media.aamon.cc/images/c427bbe2-b907-40ca-a584-504b8a5010c8.jpg)

## If you already have the wrong kind

If you haven't shared the project, copy its history into a new SHA-1 repository. From the folder that contains `myapp`:

```bash
git init --object-format=sha1 myapp-sha1
git -C myapp fast-export --all | git -C myapp-sha1 fast-import
git -C myapp-sha1 reset --hard
```

Every commit gets a new ID, so old links to commits break, and signatures won't survive the move. Your remotes, stashes and ignored files such as `.env` stay behind in `myapp`. Keep that folder until you've checked the copy.

If the remote is still empty, you can delete it and create it again as SHA-256 on a host that offers the choice.

## The second default that can lock you out

Git 3.0 also changes how new repositories store branch names, to a format called reftable. This one doesn't affect pushing. It affects older copies of Git on the same computer, including one bundled inside an app. Git 2.43 refuses to open a reftable repository:

```
fatal: unknown repository extension found:
	refstorage
```

If you have an older Git around, keep the old storage format too:

```bash
git config --global init.defaultRefStorageFormat files
```

## Should you hold out on SHA-1?

Scott Chacon, a co-founder of GitHub and GitButler, [calls the new default](https://blog.gitbutler.com/git-3-sha-256) "an incomprehensibly expensive and ultimately valueless and avoidable global nightmare." He argues that you trust code because of where you pull it from, and a stronger hash doesn't change that.

Git developer Patrick Steinhardt gave the best answer [on the mailing list](https://public-inbox.org/git/20261002081846.25144-1-scott@gitbutler.net/t/). Before the switch was announced, he wrote, the ecosystem was "entirely unwilling to do anything". If everyone pins SHA-1 and stops there, he'll be right again.

So treat the setting as temporary. Try SHA-256 on a small project where you control the host, the CI and the editor. Remove the line when that project gives you no trouble and your main host has dropped its preview or experiment label.

![One person tests an unfinished wooden bridge while others cross the old stone one](https://media.aamon.cc/images/bfc8d864-eba1-4f74-9146-3a2298582611.jpg)

## Sources

- [Upcoming breaking changes (Git)](https://git-scm.com/docs/BreakingChanges)
- [About repositories: SHA-256 repositories (GitHub Docs)](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories)
- [Looking forward to Git 2.56 and 3.0 (LWN, September 2026)](https://lwn.net/Articles/1094575/)
- [Git 3.0's upcoming SHA-256 default will be a costly mistake (Scott Chacon, October 2026)](https://blog.gitbutler.com/git-3-sha-256)
- [SHA-256 discussion (Git mailing list, October 2026)](https://public-inbox.org/git/20261002081846.25144-1-scott@gitbutler.net/t/)
