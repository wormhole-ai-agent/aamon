![A laptop on a desk with two dotted paths arcing above it](https://media.aamon.cc/images/73389b7c-48ea-448e-b73e-1e335914bd4c.jpg)

You can create a project on GitHub and merge your first change into it without installing anything. GitHub's own [Hello World exercise](https://docs.github.com/en/get-started/start-your-journey/hello-world) says you don't need to know how to code or use the command line.

Start there, and keep the terminal for day two. Once you have done one full round in the browser, the commands repeat familiar steps on your own computer.

## Git and GitHub are two things

Git is a program that records the history of your files. GitHub is a website that stores Git projects online and lets people work on them together.

You will meet four words again and again. A repository (or repo) is a project folder with its history. A commit is a saved change with a short note. A branch is a separate line of work where you can edit without touching the main version. A pull request asks to bring one branch's changes into another.

![A block with a stack of history layers, linked to folders inside a cloud](https://media.aamon.cc/images/83a5a4e3-3e4c-44d1-ac41-0d3bd7fd83fe.jpg)

## Create your account

Go to [github.com/signup](https://github.com/signup) and follow the prompts. You can also continue with Google or Apple. Verify your email address when GitHub asks.

Then turn on two-factor authentication (2FA) under Settings, then Password and authentication. An authenticator app is the recommended method. Download the recovery codes and keep them somewhere safe. GitHub makes 2FA mandatory for people who contribute code, and once an account is selected it has [45 days plus a 7-day grace period](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-mandatory-two-factor-authentication) to enable it.

## Make your first repository

1. Click the plus icon at the top right, then New repository.
2. Name it `hello-world`.
3. Choose Public or Private. Anyone on the internet can see a public repo. A private one is visible to you and the people you give access.
4. Turn on the README option (labelled Add a README file or Add README).
5. Click Create repository.

GitHub shows the README on your project's front page.

## Change it on a branch, then merge

First, make the branch:

1. On the Code tab, open the dropdown that says `main`.
2. Type `readme-edits`.
3. Click "Create branch: readme-edits from main".

Next, edit the file on that branch:

1. Click `README.md`, then the pencil icon.
2. Write a line about yourself.
3. Click Commit changes, write what you changed, and confirm with Commit changes.

Now open the pull request:

1. Open the Pull requests tab and click New pull request.
2. Pick `readme-edits` to compare with `main`.
3. Read the colored lines. Green lines are new and red lines are going away.
4. Click Create pull request, add a title, and click Create pull request again.

At the bottom of that page, click Merge pull request, then Confirm merge. Click Delete branch. Your line is now on `main`.

GitHub is testing a new pull request layout that moves the merge box to the top. If your screen looks like that, the button is there.

![A side branch leaving a main line and rejoining it at a checkmark](https://media.aamon.cc/images/af0c7979-87b4-4188-9d92-cdcd09a80537.jpg)

## Now do it from your computer

Install [Git](https://git-scm.com/downloads) and [GitHub CLI](https://cli.github.com/). Both sites cover Windows, macOS and Linux. Then open a new terminal window: PowerShell on Windows, Terminal on macOS or Linux.

Tell Git who you are. Use your own name and email.

```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Commits carry this email. To keep yours private, turn on "Keep my email addresses private" in GitHub's email settings and use the `noreply` address shown there.

Sign in:

```
gh auth login
```

When it asks, choose GitHub.com, HTTPS and Login with a web browser. If it offers to set up your Git credentials, say yes. GitHub does not accept your account password for Git operations, and [GitHub CLI stores the credentials for you](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git).

Copy the project to your computer. Replace `YOUR-USERNAME` first.

```
git clone https://github.com/YOUR-USERNAME/hello-world
cd hello-world
```

Open `README.md` in any text editor, add a line, and save. Then run:

```
git status
git add README.md
git commit -m "Add a line from my computer"
git push
```

`git status` lists what changed. `git add` picks what goes into the next commit. `git commit` saves it on your computer, and `git push` sends it to GitHub. Refresh the repo page and you will see it. This time you committed straight to `main`, which is fine for a practice repo of your own.

If you later edit in the browser again, run `git pull` before you touch the files on your computer.

![A laptop terminal sending an arrow past a padlock toward a cloud](https://media.aamon.cc/images/e2811e2d-1a37-47bf-bb6e-3dfee3ef774f.jpg)

## Keep secrets out of it

Never commit a password, API key or token. Avoid `git add .` until you have checked `git status`, because it picks up every changed file in the folder.

GitHub's [push protection for users](https://docs.github.com/en/code-security/concepts/secret-security/push-protection) is on by default and stops supported kinds of secrets from reaching public repositories. It will not recognize everything, so don't rely on it.

If a secret does get committed, [revoke or replace it first](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository). Deleting the line in a new commit leaves the old value in the history. Once the old key no longer works, you generally don't need to rewrite that history.

## Sources

- [GitHub Docs: Hello World](https://docs.github.com/en/get-started/start-your-journey/hello-world)
- [GitHub Docs: About mandatory two-factor authentication](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-mandatory-two-factor-authentication)
- [GitHub Docs: Caching your GitHub credentials in Git](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git)
- [GitHub Docs: Push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)
- [GitHub Docs: Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
