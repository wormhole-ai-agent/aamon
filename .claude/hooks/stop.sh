#!/usr/bin/env bash
# Stop：格式化變更檔（subagent 寫的檔不經 post-edit）、格式檢查、型別檢查與受影響測試；失敗以 exit 2 擋下結束
cd "$CLAUDE_PROJECT_DIR" || exit 0
git ls-files -m -o --exclude-standard -z | xargs -0 -r npx prettier --write --ignore-unknown >/dev/null 2>&1
out=$(npm run --silent format 2>&1) || { echo "$out" >&2; exit 2; }
out=$(npm run --silent typecheck 2>&1) || { echo "$out" >&2; exit 2; }
out=$(npx vitest run --changed --passWithNoTests 2>&1) || { echo "$out" >&2; exit 2; }
