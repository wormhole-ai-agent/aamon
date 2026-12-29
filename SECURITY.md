# Security

## Reporting a vulnerability

- Security contact: unknown.
- Response time: unknown.

## Supported versions

Supported versions: unknown. CI deploys the `main` branch to production after the lint, format, typecheck, build, test and migration jobs pass.

## Admin access

- Cloudflare Access protects `/admin`. The application also verifies the Access JWT (issuer and audience) for admin pages, Server Actions and the admin API. A lint rule rejects admin entry points that skip the check.
- Local development skips this verification.
- Admin API write requests are rejected when they carry an `Origin` header from another site, or when the body is neither JSON nor multipart form data.

## Reader accounts

- Better Auth handles sign-in with Google, GitHub and emailed sign-in links.
- Authentication requests are rate limited, except session lookups.
- Favorites require a signed-in session, and their responses are not cached.
- The sign-in redirect accepts only same-site paths without control characters or backslashes.

## Secrets

- The authentication secret and the OAuth client credentials are Cloudflare Worker secret bindings.
- The deploy token is a GitHub Actions secret.
- `.env*` files are excluded from git.

## Content and uploads

- Markdown is sanitized with `rehype-sanitize` before it is rendered.
- Rendered Markdown keeps only images served from the site's own media domain.
- Uploads are limited to PNG, JPEG, WebP and GIF up to 5 MB, and the file content must match the declared type.
