#!/usr/bin/env bash
set -euo pipefail

EXPRESS_URL="${EXPRESS_URL:-http://localhost:3000}"
SPRING_URL="${SPRING_URL:-http://localhost:8080}"
ANIO="${ANIO:-2024}"

echo ""
echo "=== Verificacion de Microservicios ==="
echo ""

curl -sf "$EXPRESS_URL/health" > /dev/null
echo ">> Express health OK"

curl -sf "$EXPRESS_URL/api/festivos/validar/${ANIO}-01-01" | grep -q '"esFestivo":true'
echo ">> Express validar festivo OK"

FESTIVOS_COUNT=$(curl -sf "$EXPRESS_URL/api/festivos/$ANIO" | grep -o '"festivo"' | wc -l)
if [ "$FESTIVOS_COUNT" -lt 19 ]; then
  echo "Error: se esperaban al menos 19 festivos"
  exit 1
fi
echo ">> Express listar festivos OK ($FESTIVOS_COUNT)"

curl -sf "$SPRING_URL/health" > /dev/null
echo ">> Spring health OK"

LOGIN_RESPONSE=$(curl -sf -X POST "$SPRING_URL/api/usuarios/login" \
  -H "Content-Type: application/json" \
  -d '{"usuario":"admin","clave":"123"}')

TOKEN=$(echo "$LOGIN_RESPONSE" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)
if [ -z "$TOKEN" ]; then
  echo "Error: login no devolvio token"
  exit 1
fi
echo ">> Spring login OK"

curl -sf -H "Authorization: Bearer $TOKEN" "$SPRING_URL/api/calendario/festivos/$ANIO" > /dev/null
echo ">> Spring festivos via Express OK"

curl -sf -H "Authorization: Bearer $TOKEN" "$SPRING_URL/api/calendario/generar/$ANIO" | grep -q 'true'
echo ">> Spring generar calendario OK"

curl -sf -H "Authorization: Bearer $TOKEN" "$SPRING_URL/api/calendario/listar/$ANIO" > /dev/null
echo ">> Spring listar calendario OK"

echo ""
echo "=== Todas las verificaciones pasaron ==="
echo ""
