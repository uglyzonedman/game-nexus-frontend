#!/bin/sh
# Запуск next dev в контейнере. По умолчанию по HTTPS; HTTPS=false — обычный HTTP.
set -e

# npm install на старте — быстро, если зависимости не менялись, и подтягивает новые после git pull
npm install --no-audit --no-fund

set -- --hostname 0.0.0.0 --port 3000

if [ "${HTTPS:-true}" = "true" ]; then
  KEY=certificates/localhost-key.pem
  CERT=certificates/localhost.pem
  if [ -f "$KEY" ] && [ -f "$CERT" ]; then
    # Сертификаты, выпущенные на хосте через mkcert: браузер им доверяет
    set -- "$@" --experimental-https --experimental-https-key "$KEY" --experimental-https-cert "$CERT"
  else
    # Нет своих сертификатов: Next.js выпустит самоподписанный, браузер покажет предупреждение
    echo "[dev] certificates/ не найдены — используется самоподписанный сертификат (см. README)"
    set -- "$@" --experimental-https
  fi
fi

exec npm run dev -- "$@"
