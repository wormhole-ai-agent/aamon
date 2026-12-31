#!/usr/bin/env bash
command=$(jq -r '.tool_input.command // empty')
start='(^|[;&|(`])[[:space:]]*'
env='[A-Za-z_][A-Za-z0-9_]*=[^[:space:]]*[[:space:]]+'
wrapper='(then|do|else|elif|if|while|until|!|\{|time|timeout|exec|command|nohup|nice|env|sudo|xargs)([[:space:]]+(-[^[:space:]]*|[0-9][^[:space:]]*))*[[:space:]]+'
shell='(ba|z|da)?sh[[:space:]]+-[a-z]*c[[:space:]]+["'\''][[:space:]]*'
prefix="($env|$wrapper|$shell)*"
runner='((npx|pnpx|bunx|bun x|pnpm dlx|pnpm exec|npm exec|yarn dlx|yarn)([[:space:]]+-[^[:space:]]*)*[[:space:]]+)?'
bin='([^[:space:]"'\'']*node_modules/\.bin/)?wrangler(@[^[:space:]]+)?([[:space:];&|)`"'\'']|$)'
if printf '%s' "$command" | grep -Eq "$start$prefix$runner$bin"; then
  echo "此專案使用 cf（npx cf ...），不使用 wrangler" >&2
  exit 2
fi
