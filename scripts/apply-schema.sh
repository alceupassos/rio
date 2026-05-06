#!/bin/bash
# ================================================================
# Rio ao Vivo — Aplicar schema via Supabase Management API
# Uso: SUPABASE_ACCESS_TOKEN=sbp_xxx bash scripts/apply-schema.sh
#
# Gere seu token em:
# https://supabase.com/dashboard/account/tokens
# ================================================================

set -e

if [ -f ".env.local" ]; then
  export $(grep -E '^(SUPABASE_ID|SUPASE_ID|ProjectID)=' .env.local | xargs 2>/dev/null) || true
fi

PROJECT_ID="${SUPABASE_ID:-${SUPASE_ID:-${ProjectID:-iufvamwebihyxbrgollw}}}"
TOKEN="${SUPABASE_ACCESS_TOKEN}"

if [ -z "$TOKEN" ]; then
  echo "❌ Defina SUPABASE_ACCESS_TOKEN=sbp_... antes de rodar"
  echo "   Gere em: https://supabase.com/dashboard/account/tokens"
  exit 1
fi

if [[ "$TOKEN" != sbp_* ]]; then
  echo "❌ SUPABASE_ACCESS_TOKEN inválido para a Management API"
  echo "   Use um Personal Access Token da conta Supabase (formato sbp_...)"
  echo "   Service role, anon key e publishable key não funcionam aqui"
  exit 1
fi

SQL=$(cat "$(dirname "$0")/../supabase/migrations/20260506000000_rio_ao_vivo.sql")

echo "🚀 Aplicando schema no projeto $PROJECT_ID..."

RESPONSE=$(curl -s -X POST \
  "https://api.supabase.com/v1/projects/${PROJECT_ID}/database/query" \
  -H "Authorization: Bearer ${TOKEN}" \
  -H "Content-Type: application/json" \
  -d "{\"query\": $(echo "$SQL" | jq -Rs .)}")

echo "$RESPONSE" | python3 -m json.tool 2>/dev/null || echo "$RESPONSE"

if echo "$RESPONSE" | grep -q '"error"'; then
  echo "❌ Erro ao aplicar schema"
  exit 1
else
  echo "✅ Schema aplicado com sucesso!"
fi
