#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "用法：keywords.sh hn <英文關鍵字> | suggest <en|zh|zh-TW> <關鍵字> | gsc" >&2
  exit 2
}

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

base64url() {
  openssl base64 -A | tr '+/' '-_' | tr -d '='
}

gsc_token() {
  local key now header claims signature
  key=$(printf %s "$GSC_SERVICE_ACCOUNT_KEY" | base64 -d)
  now=$(date +%s)
  header=$(printf '{"alg":"RS256","typ":"JWT"}' | base64url)
  claims=$(jq -cj --argjson now "$now" '{
    iss: .client_email,
    scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: $now,
    exp: ($now + 600)
  }' <<<"$key" | base64url)
  signature=$(printf %s "$header.$claims" | openssl dgst -sha256 -sign <(jq -r .private_key <<<"$key") | base64url)
  curl --silent --show-error --fail --max-time 20 https://oauth2.googleapis.com/token \
    -d grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer \
    --data-urlencode assertion@<(printf %s "$header.$claims.$signature") |
    jq -er .access_token
}

gsc() {
  : "${GSC_SERVICE_ACCOUNT_KEY:?未設定 GSC_SERVICE_ACCOUNT_KEY}"
  local token
  token=$(gsc_token)
  jq -n --arg start "$(date -u -d '90 days ago' +%F)" --arg end "$(date -u +%F)" \
    '{startDate: $start, endDate: $end, dimensions: ["query", "page"], rowLimit: 1000}' |
    curl --silent --show-error --fail --max-time 20 \
      -H @<(printf 'Authorization: Bearer %s' "$token") -H "Content-Type: application/json" --data-binary @- \
      https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Aaamon.cc/searchAnalytics/query |
    jq -c '[.rows[]? | {query: .keys[0], page: .keys[1], impressions, clicks, position: (.position * 10 | round / 10)}
      | select(.query | test("aamon|^site:"; "i") | not)] | sort_by(-.impressions) | .[:30][]'
}

case "${1:-}" in
  hn) [ $# -eq 2 ] && [ -n "$2" ] || usage; hn "$2" ;;
  suggest) [ $# -eq 3 ] && [ -n "$3" ] || usage; suggest "$2" "$3" ;;
  gsc) [ $# -eq 1 ] || usage; gsc ;;
  *) usage ;;
esac
