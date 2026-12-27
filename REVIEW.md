# Review rules

## Treat as Important (blocking)

- `/admin` path, Server Action or route handler missing `isAdminAuthorized` / Access JWT verification.
- Markdown output as HTML without rehype-sanitize (`lib/markdown.ts`, `lib/x-article.ts`).
- Loosened Origin or content-type check on admin API write paths.
- Markdown images loosened to sources other than own R2, or reverted to native `<img>`.
- `safeRedirect` loosened to accept control characters, backslashes or off-site paths.
- Allowing slug changes on published posts.
- Hand-written UI component replacing shadcn (base).
- R2 using non-Standard storage class (IA).
- D1 / R2 tests using hand-written fake tables instead of actual migrations.
- Hooks or CI introducing watch-mode test commands.

## Noise reduction

- At most 3 Nits.
- Skip style issues already covered by lint and formatting.
- Skip: `migrations/meta/**`, `package-lock.json`, `components/ui/**` (shadcn-generated).
