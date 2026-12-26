![The npm logo on a wall between a shelf of waiting parcels and a large hourglass](https://media.aamon.cc/images/7f72549d-4e5e-4e71-9ef8-55b4a06423c5.jpg)

On May 14, 2026, someone published three malicious versions of node-ipc, an npm package with about 822,000 weekly downloads. None of them had an install script. The code that stole SSH keys and cloud credentials ran when an app loaded the package.

npm 12 came out in July and stopped running dependencies' install scripts by default. That default wouldn't have stopped node-ipc. npm has a second setting that makes it wait before accepting a new release, and it's off until you turn it on. Set it to seven days in every project, and decide now how you'll let an urgent security fix through.

## What npm 12 blocks

Under npm 12, a dependency's `preinstall`, `install` and `postinstall` scripts don't run unless you allow them. Install esbuild, for example, and you get a warning that its `postinstall` was blocked. The install still finishes with a success code, so read the warnings if a package breaks later.

You can list what was blocked, then approve the packages you trust:

```bash
npm install-scripts ls
npm install-scripts approve esbuild
npm rebuild
```

This closes the route where installing a package is enough to infect you. It does nothing about code inside the package, which runs with your permissions the first time your app, test or build imports it.

![An open parcel on a desk with a glowing red device hidden under the packing paper](https://media.aamon.cc/images/e9377c05-bde8-4e9d-a1c1-b8f44938eab7.jpg)

## Why waiting a week works

Hijacked releases tend to get caught fast. The security company SafeDep published its node-ipc analysis about two and a half hours after the bad versions went up.

A preprint revised in October 2026 reconstructed 12 attacks on npm and PyPI that used stolen credentials, covering 41 malicious releases. The median release stayed online for 3.1 hours, and the longest known stayed up for 2.5 days. A strict one-day wait would have kept out 36 of the 41. Seven days would have kept out 40, and the author couldn't find a removal time for the last one.

Twelve incidents is a small sample, and many of the removal times are estimates. A patient attacker can also outlast a week. The wait covers the common case, where someone steals a maintainer's account and the registry pulls the release within days.

## Turn it on, then check that it works

Run this inside your project:

```bash
npm config set min-release-age=7 --location=project
```

It adds `min-release-age=7` to the project's `.npmrc`. Commit that file so your teammates and your build server get it too. The number is in days. With it set, npm 12.2.3 skipped a pnpm version published the day before and installed an older one.

Then run `npm -v` on every machine that installs packages. In a test on December 26, npm 10.9.9 read the same `.npmrc`, printed no warning and installed the day-old version. If you see "not a valid npm option" when you run the command above, your npm is too old for the setting. Update it with `npm install -g npm@12`.

There's a gap in npm 12 as well. `npm ci` installs whatever your lockfile says, even if that version is a day old. If a teammate without the setting updates the lockfile, the young version reaches everyone. Look at lockfile changes in review, and set the same wait in any bot that opens update pull requests.

[pnpm 11](https://pnpm.io/blog/releases/11.0) and the current [Yarn](https://yarnpkg.com/features/security) already wait one day by default. [Bun](https://bun.sh/docs/runtime/bunfig) doesn't wait unless you configure it. Don't copy the number between tools, because pnpm counts in minutes and Bun in seconds.

## Plan the exception before you need it

React2Shell, a critical hole in React Server Components, went public on December 3, 2025. AWS saw attackers trying to exploit it within hours. On a day like that, a seven-day wait holds back the patch.

npm won't quietly solve this for you. If a fix is too new, `npm audit fix` keeps the vulnerable version, prints a warning and exits with an error. Read the security advisory, confirm the fixed version number, then let that one package through:

```bash
npm install <package>@<fixed-version> --min-release-age-exclude=<package>
```

`npm audit fix` accepts the same option when the package is a dependency of a dependency. The rest of the tree still has to wait. If the fix needs a new version of another package, exclude that one by name too. Avoid setting the wait to zero for the whole install, since that opens the door to every other fresh release at the same moment.

![Parcels waiting behind a closed gate while one with a white cross goes through a small side door](https://media.aamon.cc/images/880d5645-2795-4eea-81ec-4f34dc431e51.jpg)

## The fair complaint

Developer Cal Paterson [argues](https://calpaterson.com/deps.html) that waiting is free-riding: the people who didn't configure a delay become "unpaid, inadvertent beta testers" for everyone who did. He'd rather have the registry hold and scan new uploads before anyone can install them.

That would be better, because it would protect people who never open an `.npmrc`. Your project can't make npm do it, though. Security companies like SafeDep also pick new releases apart themselves, and that work goes on while you wait.

Start with the project that has access to your production credentials. Set the wait, check the npm version on its build server, and put the exception command in the README where the person on call will find it.

## Sources

- [npm install-time security and GAT bypass2fa deprecation (GitHub Changelog, July 8, 2026)](https://github.blog/changelog/2026-07-08-npm-install-time-security-and-gat-bypass2fa-deprecation/)
- [Config: min-release-age and min-release-age-exclude (npm Docs, v12)](https://docs.npmjs.com/cli/v12/using-npm/config)
- [Compromised node-ipc on npm: Credential Stealer via DNS Exfiltration (SafeDep, May 14, 2026)](https://safedep.io/blog/malicious-node-ipc-npm-compromise)
- [A Difference Without a Distinction: A Measurement Study of Release Trust Evidence in Package Registries (arXiv, revised October 24, 2026)](https://arxiv.org/html/2606.22593)
- [China-nexus cyber threat groups rapidly exploit React2Shell vulnerability (AWS Security Blog, December 4, 2025)](https://aws.amazon.com/blogs/security/china-nexus-cyber-threat-groups-rapidly-exploit-react2shell-vulnerability-cve-2025-55182/)
