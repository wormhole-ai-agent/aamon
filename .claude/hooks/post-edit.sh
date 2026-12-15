#!/usr/bin/env bash
# PostToolUse(Edit|Write)：對變更檔跑 oxlint 與 vitest related；失敗以 exit 2 回報
file=$(jq -r '.tool_input.file_path // empty')
case "$file" in
  *.ts | *.tsx) ;;
  *) exit 0 ;;
esac
cd "$CLAUDE_PROJECT_DIR" || exit 0
out=$(npx oxlint "$file" 2>&1) || { echo "$out" >&2; exit 2; }
out=$(npx vitest related --run --passWithNoTests "$file" 2>&1) || { echo "$out" >&2; exit 2; }
