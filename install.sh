#!/usr/bin/env bash
set -euo pipefail

echo "==> Installing dependencies…"
npm install --no-audit --no-fund

echo "==> Generating search index…"
node scripts/generate-search-index.mjs

echo "==> Building the Next.js app…"
npm run build

echo ""
echo "Setup complete. To start the dev server:"
echo "  npm run dev"
echo ""
echo "Or for production:"
echo "  npm run start"
