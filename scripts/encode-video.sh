#!/usr/bin/env bash
# Make a web-ready copy of a video for the site:
#   H.264 + AAC (plays in every browser), max 1080p on the short side,
#   "faststart" so it begins playing before it has fully downloaded,
#   plus a JPG poster frame for the card.
#
# usage: scripts/encode-video.sh "<source file>" <slug>
#   → public/assets/work/<slug>.mp4 and public/assets/work/<slug>.jpg
set -euo pipefail
SRC="$1"; SLUG="$2"
FF="${FFMPEG:-ffmpeg}"
OUT="public/assets/work"
mkdir -p "$OUT"

# scale so the SHORT side is 1080 px, never upscaling smaller videos (works for 9:16, 16:9, 4:3)
SCALE="scale='if(gt(iw,ih),-2,min(1080,iw))':'if(gt(iw,ih),min(1080,ih),-2)':flags=lanczos"

"$FF" -y -v error -i "$SRC" \
  -vf "$SCALE" -c:v libx264 -preset slow -crf 22 -maxrate 6M -bufsize 12M \
  -pix_fmt yuv420p -profile:v high -movflags +faststart \
  -c:a aac -b:a 160k -ac 2 \
  "$OUT/$SLUG.mp4"

# poster: a frame 1.5 s in, 720 px on the short side
"$FF" -y -v error -ss 1.5 -i "$OUT/$SLUG.mp4" -frames:v 1 \
  -vf "scale='if(gt(iw,ih),-2,720)':'if(gt(iw,ih),720,-2)'" -q:v 3 "$OUT/$SLUG.jpg"

echo "done $SLUG $(du -h "$OUT/$SLUG.mp4" | cut -f1)"
