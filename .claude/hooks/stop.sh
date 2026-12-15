#!/usr/bin/env bash
# Stop：型別檢查與受影響測試；失敗以 exit 2 擋下結束
cd "$CLAUDE_PROJECT_DIR" || exit 0
out=$(npm run --silent typecheck 2>&1) || { echo "$out" >&2; exit 2; }
out=$(npx vitest run --changed --passWithNoTests 2>&1) || { echo "$out" >&2; exit 2; }
