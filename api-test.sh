#!/usr/bin/env sh
set -eu

BASE_URL="${BASE_URL:-http://localhost:8081}"
EMAIL="qa$(date +%s)@skinsight.local"
PASSWORD="QaPassword123!"

TOKEN="$(
  curl -fsS -H 'Content-Type: application/json' \
    -d "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}" \
    "$BASE_URL/api/auth/register" |
    sed -n 's/.*"accessToken":"\([^"]*\)".*/\1/p'
)"

test -n "$TOKEN"

curl -fsS "$BASE_URL/api/products?page=0&size=5" >/dev/null
curl -fsS "$BASE_URL/api/products/3" >/dev/null
curl -fsS -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"productIds":[2,4]}' \
  "$BASE_URL/api/compatibility/check" >/dev/null
curl -fsS -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"productIds":[5,32]}' \
  "$BASE_URL/api/compatibility/swaps" >/dev/null
