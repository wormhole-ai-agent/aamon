#!/usr/bin/env bash
set -euo pipefail

property=https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Aaamon.cc

base64url() {
  openssl base64 -A | tr '+/' '-_' | tr -d '='
}

access_token() {
  : "${GSC_SERVICE_ACCOUNT_KEY:?未設定 GSC_SERVICE_ACCOUNT_KEY}"
  local key now header claims signature
  key=$(printf %s "$GSC_SERVICE_ACCOUNT_KEY" | base64 -d)
  now=$(date +%s)
  header=$(printf '{"alg":"RS256","typ":"JWT"}' | base64url)
  claims=$(jq -cj --argjson now "$now" --arg scope "https://www.googleapis.com/auth/$1" '{
    iss: .client_email,
    scope: $scope,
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

api() {
  local token
  token=$(access_token "$1")
  shift
  curl --silent --show-error --fail --max-time 20 -H @<(printf 'Authorization: Bearer %s' "$token") "$@"
}

queries() {
  jq -n --arg start "$(date -u -d '90 days ago' +%F)" --arg end "$(date -u +%F)" \
    '{startDate: $start, endDate: $end, dimensions: ["query", "page"], rowLimit: 1000}' |
    api webmasters.readonly -H "Content-Type: application/json" --data-binary @- "$property/searchAnalytics/query" |
    jq -c '[.rows[]? | {query: .keys[0], page: .keys[1], impressions, clicks, position: (.position * 10 | round / 10)}
      | select(.query | test("aamon|^site:"; "i") | not)] | sort_by(-.impressions) | .[:30][]'
}

submit_sitemap() {
  api webmasters -X PUT -H "Content-Length: 0" "$property/sitemaps/https%3A%2F%2Fwww.aamon.cc%2Fsitemap.xml"
}

case "${1:-}" in
  queries) queries ;;
  submit-sitemap) submit_sitemap ;;
  *)
    echo "用法：gsc.sh queries | submit-sitemap" >&2
    exit 2
    ;;
esac
