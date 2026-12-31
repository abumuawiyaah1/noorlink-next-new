#!/usr/bin/env bash
# NYE spiritual Umrah Reel — 5×6s vertical slides for Instagram (max quality, no music).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORKDIR="${TMPDIR:-/tmp}/nye-reel-$$"
OUT="${1:-/opt/cursor/artifacts/nye-umrah-spiritual-reel.mp4}"
mkdir -p "$WORKDIR" "$(dirname "$OUT")"

imgs=(
  "$ROOT/public/images/pilgrimage/pilgrim-preparation.webp"
  "$ROOT/public/images/traveler.jpg"
  "$ROOT/public/images/sim-card.jpg"
  "$ROOT/public/images/pilgrimage/makkah-haram.webp"
  "$ROOT/public/images/ramadan-feature.webp"
)
texts=(
  "Umrah on your heart this new year?"
  "Between home and ihram is travel."
  "Settle small things before you fly."
  "May your arrival be made easy."
  "Install eSIM at home on Wi-Fi · INSIDER-UMRAH27"
)

FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
if [[ ! -f "$FONT" ]]; then
  FONT="$(find /usr/share/fonts -name 'DejaVuSans-Bold.ttf' 2>/dev/null | head -1)"
fi

i=0
seg_files=()
for img in "${imgs[@]}"; do
  base="$WORKDIR/slide_${i}.mp4"
  # Ken Burns zoom on 1080x1920 canvas
  ffmpeg -y -loop 1 -i "$img" -t 6 \
    -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,zoompan=z='min(zoom+0.0008,1.08)':d=180:s=1080x1920:fps=30,\
drawtext=fontfile=${FONT}:text='${texts[$i]}':fontsize=42:fontcolor=white:borderw=3:bordercolor=0x05191A:x=(w-text_w)/2:y=h*0.78" \
    -c:v libx264 -pix_fmt yuv420p -r 30 "$base" 2>/dev/null
  seg_files+=("$base")
  i=$((i + 1))
done

list="$WORKDIR/concat.txt"
: >"$list"
for f in "${seg_files[@]}"; do
  echo "file '$f'" >>"$list"
done

ffmpeg -y -f concat -safe 0 -i "$list" -c copy "$OUT"
echo "Wrote $OUT"