#!/usr/bin/env bash
cd "$CLAUDE_PROJECT_DIR" || exit 0
git ls-files -m -o --exclude-standard -z | xargs -0 -r npx prettier --write --ignore-unknown >/dev/null 2>&1
out=$(npm run --silent format 2>&1) || { echo "$out" >&2; exit 2; }
out=$(npm run --silent typecheck 2>&1) || { echo "$out" >&2; exit 2; }
out=$(npx oxlint . 2>&1) || { echo "$out" >&2; exit 2; }
out=$(npm run --silent lint:repo 2>&1) || { echo "$out" >&2; exit 2; }
if [ -n "$(git status --porcelain -- db migrations)" ]; then
  out=$(npx drizzle-kit check 2>&1) || { echo "$out" >&2; exit 2; }
  scratch=$(mktemp -d)
  trap 'rm -rf "$scratch"' EXIT
  cp -r migrations "$scratch/m"
  npx drizzle-kit generate --dialect sqlite --schema ./db/schema.ts --out "$(realpath --relative-to=. "$scratch/m")" --name drift >/dev/null 2>&1
  if [ "$(find "$scratch/m" -maxdepth 1 -name '*.sql' | wc -l)" -ne "$(find migrations -maxdepth 1 -name '*.sql' | wc -l)" ]; then
    echo "db/schema.ts 與 migrations/ 不一致：請執行 npx drizzle-kit generate 並提交 migrations/" >&2
    exit 2
  fi
fi
out=$(npx vitest run --changed --passWithNoTests 2>&1) || { echo "$out" >&2; exit 2; }
