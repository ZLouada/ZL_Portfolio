#!/usr/bin/env bash
# Requires libepoxy, EGL with OpenGL 3.3, a C++ compiler and FFmpeg.
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
g++ -O3 render.cpp -o "$tmp/render" -lepoxy
export EGL_PLATFORM=surfaceless
source_opts=(-loglevel error -y -f rawvideo -pix_fmt rgba -s 2304x2304 -r 30 -i -)
"$tmp/render" 2304 2304 0 1 1 black | ffmpeg "${source_opts[@]}" \
  -frames:v 1 -vf scale=1296:1296:flags=lanczos -quality 92 ../../public/orbit.webp
encode() {
  local target="../../public/$1"
  shift
  local opts=(-an -c:v libx264 -threads 3 -g 60 -pix_fmt yuv420p -movflags +faststart
    -colorspace bt709 -color_trc bt709 -color_primaries bt709)
  "$tmp/render" 2304 2304 0 1 360 "$@" | ffmpeg "${source_opts[@]}" \
    -vf scale=1152:1152:flags=lanczos:out_color_matrix=bt709 -crf 22 "${opts[@]}" -preset fast "$tmp/master.mp4" \
    -vf scale=672:672:flags=lanczos:out_color_matrix=bt709 -crf 24 "${opts[@]}" -preset fast "$target-small.mp4"
  ffmpeg -loglevel error -y -i "$tmp/master.mp4" -vf scale=1024:1024:flags=spline \
    "${opts[@]}" -preset medium -crf 24 "$target.mp4"
}
encode orbit
encode orbit-black black
