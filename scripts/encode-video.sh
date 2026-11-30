#!/usr/bin/env bash
# Make a small, web-ready copy of a video for the site:
#   H.264 + AAC (plays in every browser), up to 1080p on the short side,
#   capped at about 2.5 Mbit/s so it starts quickly on mobile data,
#   "faststart" so it begins playing before it has fully downloaded,
#   plus a small WebP poster frame for the card.
#
# Always run it on the ORIGINAL export, not on an already-compressed copy.
#
# usage: scripts/encode-video.sh "<source file>" <slug>
#   → public/assets/work/<slug>.mp4 and public/assets/work/<slug>.webp
#   (set OUT=some/folder to write somewhere else, FFMPEG=path to pick an ffmpeg)
set -euo pipefail
SRC="$1"; SLUG="$2"
FF="${FFMPEG:-ffmpeg}"
OUT="${OUT:-public/assets/work}"
mkdir -p "$OUT"

# scale so the SHORT side is 1080 px, never upscaling smaller videos (works for 9:16, 16:9, 4:3)
SCALE="scale='if(gt(iw,ih),-2,min(1080,iw))':'if(gt(iw,ih),min(1080,ih),-2)':flags=lanczos"

"$FF" -nostdin -y -v error -i "$SRC" \
  -map 0:v:0 -map 0:a:0? \
  -vf "$SCALE" -c:v libx264 -preset slow -crf 26 -maxrate 2500k -bufsize 5000k -g 60 \
  -pix_fmt yuv420p -profile:v high -movflags +faststart \
  -c:a aac -b:a 112k -ac 2 \
  "$OUT/$SLUG.mp4"

# poster: a frame 1.5 s in, 540 px on the short side
"$FF" -nostdin -y -v error -ss 1.5 -i "$SRC" -frames:v 1 \
  -vf "scale='if(gt(iw,ih),-2,min(540,iw))':'if(gt(iw,ih),min(540,ih),-2)':flags=lanczos" \
  -c:v libwebp -quality 74 -pix_fmt yuv420p "$OUT/$SLUG.webp"

echo "done $SLUG $(du -h "$OUT/$SLUG.mp4" | cut -f1) poster $(du -h "$OUT/$SLUG.webp" | cut -f1)"
