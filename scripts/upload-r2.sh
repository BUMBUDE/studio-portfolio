#!/usr/bin/env bash
# Upload the compressed videos in r2-upload/work/ to a Cloudflare R2 bucket.
# Sign in first with:  npx wrangler@4 login
#
# usage: scripts/upload-r2.sh <bucket> [slug ...]
#   no slugs = upload every video;  with slugs = only those (e.g. donn tovan)
#
# Replacing a video later? Give it a new name (donn-v2.mp4) and update
# src/data/site.js, because browsers keep the old file for up to a week.
set -euo pipefail
BUCKET="${1:?usage: scripts/upload-r2.sh <bucket> [slug ...]}"; shift
DIR="r2-upload/work"

if [ "$#" -gt 0 ]; then files=(); for s in "$@"; do files+=("$DIR/$s.mp4"); done
else files=("$DIR"/*.mp4); fi

for f in "${files[@]}"; do
  [ -f "$f" ] || { echo "missing: $f" >&2; exit 1; }
  key="work/$(basename "$f")"
  echo "uploading $key ($(du -h "$f" | cut -f1))"
  npx --yes wrangler@4 r2 object put "$BUCKET/$key" --remote --file "$f" \
    --content-type video/mp4 --cache-control "public, max-age=604800"
done
echo "uploaded ${#files[@]} file(s) to $BUCKET"
