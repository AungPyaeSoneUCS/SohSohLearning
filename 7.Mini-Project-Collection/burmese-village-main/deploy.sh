#!/usr/bin/env bash
# Deploy the site to Cloudflare Pages (burmese-village.pages.dev).
#
# `wrangler pages deploy` uploads a directory as-is and has no ignore file,
# so the public files are staged into dist/ first and that is what ships.
# Everything not listed below is served publicly, so add new excludes here
# rather than relying on Pages to skip anything.
set -euo pipefail
cd "$(dirname "$0")"

rm -rf dist
mkdir dist
rsync -a \
  --exclude '.*' \
  --exclude 'dist/' \
  --exclude 'brand/' \
  --exclude 'wrangler.jsonc' \
  --exclude 'skills-lock.json' \
  --exclude 'deploy.sh' \
  ./ dist/

npx wrangler pages deploy
