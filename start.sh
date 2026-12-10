#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

if [ ! -d "node_modules" ]; then
  echo ">>> Installing dependencies..."
  npm install
fi

echo ">>> Building ScieneWiki..."
npm run build

echo ">>> Starting preview server on http://localhost:5173 ..."
npx vite preview --host --port 5173
