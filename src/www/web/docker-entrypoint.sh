#!/bin/sh
set -e

cd /app

if [ ! -f package.json ]; then
  echo "[web] No package.json found. Bootstrapping a new Nest project into /app ..."
  nest new app --directory . --skip-git --skip-install --strict --package-manager npm
fi

if [ -f package-lock.json ]; then
  npm ci
else
  npm install
fi

export PORT="${PORT:-3000}"


echo "[web] Starting Nest in dev mode on port ${PORT} ..."
exec npm run start:dev

