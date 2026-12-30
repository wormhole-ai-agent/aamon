# 📰 Aamon Blog

A multilingual Cloudflare Workers blog: write in Markdown, manage in `/admin`, share in one click.

[Features](#-features) · [Quick start](#-quick-start) · [Structure](#-structure) · [Scripts](#-scripts) · [Skills](#-skills) · [Hooks](#-hooks) · [Plugins](#-plugins)

## ✨ Features

| Name                 | Purpose                                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| Markdown posts       | Write in an admin textarea with live preview; output is sanitized                                      |
| Multilingual UI      | Traditional Chinese, Simplified Chinese and English with URL prefixes; follows the browser, switchable |
| Post translations    | Each post can have several languages; a missing one shows the original with a notice                   |
| AI translation draft | Generate drafts in other languages with Workers AI in one click, then proofread and save               |
| Dark theme           | A single dark theme across the site                                                                    |
| Categories           | One per post, with category pages and a header menu; managed in admin                                  |
| Admin panel          | Manage drafts and publishing at `/admin`, protected by Cloudflare Access                               |
| Image upload         | Images go to R2 and their links are inserted into the Markdown                                         |
| Reader accounts      | Sign in with Google, GitHub or an emailed link and save posts to favorites                             |
| X export             | Copy a post in a format the X editor accepts, with its cover and inline images listed                  |
| Sharing              | Copy the link from a post page, or share to X, Facebook or LINE                                        |

## 🚀 Quick start

```sh
npm install
npx cf auth login
npx cf d1 migrations apply 803b17cc-80f6-412e-a54f-fe9cbf14dbc3 --local
npm run dev
```

The D1 id comes from `cloudflare.config.ts`. Local development skips Access verification. `npm run dev` and `npm run start` connect to remote Workers AI at startup, so log in to your Cloudflare account first. Reader sign-in uses the secrets declared in `cloudflare.config.ts`; set them in `.env.local`.

## 📁 Structure

```text
aamon/
├── .claude/               # hooks, skills
├── .github/               # CI
├── app/
├── article/               # post drafts
├── components/
├── db/                    # D1 schema
├── lib/
├── lint/                  # custom lint rules
├── migrations/
├── research_notes/        # research notes
├── server/                # Admin API
├── test/
├── up-design/             # design audit records
├── .gitignore
├── .prettierignore
├── .prettierrc
├── CLAUDE.md
├── DESIGN.md
├── PRODUCT.md
├── README.md
├── REVIEW.md
├── SECURITY.md
├── cloudflare.config.ts
├── components.json
├── drizzle.config.ts
├── logo.png
├── next.config.ts
├── oxlint.config.ts
├── package.json
├── postcss.config.mjs
├── proxy.ts
├── skills-lock.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

## 📜 Scripts

| Script              | Purpose                                               |
| ------------------- | ----------------------------------------------------- |
| `npm run dev`       | Local development                                     |
| `npm run build`     | Build the Worker output                               |
| `npm run lint`      | Generate cf types, run oxlint and repo rules          |
| `npm run lint:repo` | Check comments, Cloudflare commands and test commands |
| `npm run format`    | Check prettier formatting                             |
| `npm run typecheck` | Generate cf types and run `tsc --noEmit`              |
| `npm run test`      | Run vitest (no watch mode)                            |
| `npm run start`     | Preview the build                                     |
| `npm run deploy`    | Deploy the Worker (CI runs it automatically on main)  |

## 🧩 Skills

| Name              | Purpose                                                                       |
| ----------------- | ----------------------------------------------------------------------------- |
| `article-writing` | Write long-form articles, tutorials and newsletters in a given voice          |
| `humanizer`       | Remove AI tone from English text while keeping its meaning                    |
| `humanizer-zh`    | Remove filler and templated phrasing from Chinese text                        |
| `research-post`   | Research a topic into trilingual post drafts; scheduled mode can auto-publish |
| `shadcn`          | Add, search, debug and compose shadcn components                              |
| `speak-human-tw`  | Rewrite Traditional Chinese to remove AI tone and fix wording                 |
| `stop-slop`       | Remove predictable AI writing patterns                                        |

## 🪝 Hooks

| Script                       | Event       | Purpose                                                                  |
| ---------------------------- | ----------- | ------------------------------------------------------------------------ |
| `.claude/hooks/post-edit.sh` | PostToolUse | Run prettier, oxlint and vitest related on changed files                 |
| `.claude/hooks/stop.sh`      | Stop        | Check format, types, lint, related tests and migration drift before stop |
| `.claude/hooks/pre-bash.sh`  | PreToolUse  | Block wrangler commands; use cf for Cloudflare                           |

## 🔌 Plugins

| Name         | Purpose                                                                           |
| ------------ | --------------------------------------------------------------------------------- |
| `cloudflare` | Cloudflare platform guidance skills and Cloudflare MCP for building and deploying |
