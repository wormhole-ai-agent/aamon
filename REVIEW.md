# Review rules

## Treat as Important (blocking)

- Access JWT verification removed or weakened in `proxy.ts`, `lib/access.ts`, `lib/require-admin.ts` or the admin API middleware (lint only checks that admin entry points call it).
- Markdown output as HTML without rehype-sanitize (`lib/markdown.ts`, `lib/x-article.ts`).
- Loosened Origin or content-type check on admin API write paths.
- Markdown images loosened to sources other than own R2.
- `safeRedirect` loosened to accept control characters, backslashes or off-site paths.
- Allowing slug changes on published posts.
- Lint rule in `oxlint.config.ts` or `lint/` disabled, or its scope narrowed.

## Noise reduction

- Report a Nit only if fixing it changes behavior or reader understanding; keep few so blocking findings stand out.
- Skip style issues already covered by lint and formatting.
- Skip: `migrations/meta/**`, `package-lock.json`, `components/ui/**` (shadcn-generated).
