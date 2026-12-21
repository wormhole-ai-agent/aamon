#!/usr/bin/env bash
command=$(jq -r '.tool_input.command // empty')
if printf '%s' "$command" | grep -Eq '(^|[;&|(]|&&|\|\||npx|bunx|pnpm dlx|pnpm exec|npm exec)[[:space:]]*(-y[[:space:]]+)?wrangler([[:space:]]|$)'; then
  echo "此專案使用 cf（npx cf ...），不使用 wrangler" >&2
  exit 2
fi
