#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "用法：keywords.sh hn <英文關鍵字> | suggest <en|zh|zh-TW> <關鍵字>" >&2
  exit 2
}

[ $# -ge 2 ] || usage

fetch() {
  curl --silent --show-error --fail --retry 2 --max-time 20 --get "$@"
}

hn() {
  local since=$(($(date +%s) - 7 * 24 * 60 * 60))
  fetch https://hn.algolia.com/api/v1/search \
    --data-urlencode "query=$1" \
    --data-urlencode "numericFilters=created_at_i>$since,points>=20" \
    -d tags=story -d hitsPerPage=10 -d typoTolerance=false -d restrictSearchableAttributes=title |
    jq -c '.hits[] | {title, points, comments: .num_comments, url, discussion: "https://news.ycombinator.com/item?id=\(.objectID)"}'
}

suggest() {
  local language country
  case "$1" in
    en) language=en country=us ;;
    zh) language=zh-CN country=cn ;;
    zh-TW) language=zh-TW country=tw ;;
    *) usage ;;
  esac
  fetch https://suggestqueries.google.com/complete/search \
    -d client=firefox -d ie=utf8 -d oe=utf8 -d "hl=$language" -d "gl=$country" \
    --data-urlencode "q=$2" |
    jq -r '.[1][]'
}

case "$1" in
  hn) [ $# -eq 2 ] && [ -n "$2" ] || usage; hn "$2" ;;
  suggest) [ $# -eq 3 ] && [ -n "$3" ] || usage; suggest "$2" "$3" ;;
  *) usage ;;
esac
