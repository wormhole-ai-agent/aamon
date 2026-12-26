#!/usr/bin/env bash
# 用法：aamon.sh draft <draft.json> | update <id> <draft.json> | image <cover|inline> <prompt> | upload <圖檔> | publish <id> | next-category
# 需要環境變數：AAMON_ACCESS_CLIENT_ID、AAMON_ACCESS_CLIENT_SECRET；AAMON_BASE_URL 預設正式站
set -euo pipefail

base="${AAMON_BASE_URL:-https://www.aamon.cc}"
: "${AAMON_ACCESS_CLIENT_ID:?未設定 AAMON_ACCESS_CLIENT_ID}"
: "${AAMON_ACCESS_CLIENT_SECRET:?未設定 AAMON_ACCESS_CLIENT_SECRET}"

send() {
  local path=$1
  shift
  curl --silent --show-error --fail-with-body --max-time 180 -X "${METHOD:-POST}" \
    -H "CF-Access-Client-Id: $AAMON_ACCESS_CLIENT_ID" \
    -H "CF-Access-Client-Secret: $AAMON_ACCESS_CLIENT_SECRET" \
    "$@" "$base/admin/api/$path"
}

post() {
  send "$1" -H "Content-Type: application/json" --data-binary @-
}

# draft.json 帶 categoryNames 時，分類不存在就先建立（已存在則不動）
ensure_category() {
  jq -e '.categoryNames' "$1" >/dev/null || return 0
  jq '{slug: .category, names: .categoryNames, sortOrder: 0}' "$1" | METHOD=POST post categories >&2
  echo >&2
}

case "${1:-}" in
  draft)
    [ -f "${2:-}" ] || { echo "用法：aamon.sh draft <draft.json>" >&2; exit 2; }
    ensure_category "$2"
    post drafts <"$2"
    ;;
  update)
    [[ "${2:-}" =~ ^[1-9][0-9]*$ && -f "${3:-}" ]] || { echo "用法：aamon.sh update <id> <draft.json>" >&2; exit 2; }
    ensure_category "$3"
    METHOD=PUT post "drafts/$2" <"$3"
    ;;
  image)
    [ -n "${3:-}" ] || { echo "用法：aamon.sh image <cover|inline> <prompt>" >&2; exit 2; }
    jq -n --arg kind "$2" --arg prompt "$3" '{kind: $kind, prompt: $prompt}' | post images
    ;;
  upload)
    [ -f "${2:-}" ] || { echo "用法：aamon.sh upload <圖檔>" >&2; exit 2; }
    send upload --form "file=@\"$2\""
    ;;
  publish)
    [[ "${2:-}" =~ ^[1-9][0-9]*$ ]] || { echo "用法：aamon.sh publish <id>" >&2; exit 2; }
    post "drafts/$2/publish" <<<'{}'
    ;;
  next-category)
    METHOD=GET send categories/next
    ;;
  *)
    echo "用法：aamon.sh draft <draft.json> | update <id> <draft.json> | image <cover|inline> <prompt> | upload <圖檔> | publish <id> | next-category" >&2
    exit 2
    ;;
esac
echo
