#!/usr/bin/env bash
# Build the site as plain files and publish it to Netlify (site: studio-nami).
# Run from the repository root:  bash nami-website/scripts/deploy-netlify.sh "message"
set -euo pipefail
cd "$(dirname "$0")/.."
SITE_URL=$(grep -oP 'NEXT_PUBLIC_SITE_URL = "\K[^"]+' ../netlify.toml)
GA_ID=$(grep -oP 'NEXT_PUBLIC_GA_ID = "\K[^"]*' ../netlify.toml || true)
rm -rf .next out .netlify
STATIC_EXPORT=1 NEXT_PUBLIC_SITE_URL="$SITE_URL" NEXT_PUBLIC_GA_ID="$GA_ID" npx next build
node scripts/write-redirects.mjs
cd ..
NODE_USE_ENV_PROXY=1 NETLIFY_AUTH_TOKEN="${NETLIFY_AUTH_TOKEN:-proxy-injected}" \
  npx -y netlify-cli@17 deploy --prod --dir=nami-website/out --message "${1:-Update}"
