#!/usr/bin/env bash
# From any directory, with EGL, OpenGL 3.3, libepoxy, a C++ compiler and FFmpeg.
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
g++ -O3 render.cpp -o "$tmp/render" -lepoxy
export EGL_PLATFORM=surfaceless
opts=(-an -c:v libx264 -threads 3 -g 90 -pix_fmt yuv420p -movflags +faststart)
"$tmp/render" 3840 1440 0 1 360 | ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba \
  -s 3840x1440 -r 30 -i - -vf scale=1920:720:flags=lanczos:out_color_matrix=bt709 \
  -preset fast -crf 20 -colorspace bt709 -color_trc bt709 -color_primaries bt709 \
  "${opts[@]}" "$tmp/loop.mp4"
encode() {
  ffmpeg -loglevel error -y -i "$tmp/loop.mp4" -vf "scale=$1:flags=spline" \
    -preset medium -crf 24 "${opts[@]}" "../../public/$2.mp4"
}
encode 1664:624 current
encode 1088:408 current-small
ffmpeg -loglevel error -y -i "$tmp/loop.mp4" -frames:v 1 -vf scale=1664:624 -quality 86 ../../public/current.webp
