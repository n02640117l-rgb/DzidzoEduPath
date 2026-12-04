#!/usr/bin/env bash
set -e

cd "$(dirname "$0")/.."

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required to run DzidzoEduPath."
  echo "Install Node.js 18 or newer, then run this launcher again."
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

URL="http://localhost:3000"
echo "Starting DzidzoEduPath at $URL"

if command -v open >/dev/null 2>&1; then
  (sleep 3 && open "$URL") >/dev/null 2>&1 &
elif command -v xdg-open >/dev/null 2>&1; then
  (sleep 3 && xdg-open "$URL") >/dev/null 2>&1 &
fi

npm run dev
