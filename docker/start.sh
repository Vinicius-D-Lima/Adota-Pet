#!/bin/sh
set -eu

echo "▶ Preparando banco (migrations + seed inicial)"
node /app/docker/init-db.mjs

echo "▶ Subindo frontend (:5173) e API (:3002)"
exec npm run start:docker
