#!/usr/bin/env bash
# Publish nami-studio.com.au to GitHub Pages (free; replaced Netlify in Dec 2026).
# Builds the static site, converts it for GitHub Pages, and force-pushes it to the
# gh-pages branch, which GitHub serves at the custom domain (DNS at VentraIP:
# four A records 185.199.108-111.153 and www CNAME 7373ura-design.github.io).
# Usage (from nami-website/): bash scripts/deploy-ghpages.sh
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf .next out
STATIC_EXPORT=1 NEXT_PUBLIC_SITE_URL=https://nami-studio.com.au NEXT_PUBLIC_GA_ID=G-EJGHQXCYWG npx next build
node scripts/write-redirects.mjs
node scripts/write-ghpages.mjs out
tmp="$(mktemp -d)"
cp -r out/. "$tmp"
rm -f "$tmp/_redirects" "$tmp/_headers"
cd "$tmp"
git init -q -b gh-pages
git add -A
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "Publish site"
git push -f -q https://github.com/7373ura-design/-.git gh-pages
echo "Pushed to gh-pages. GitHub Pages updates in about a minute."
