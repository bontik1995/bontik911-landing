#!/usr/bin/env bash
# Сборка презентационных роликов по услугам.
#
#   ./build.sh            — все четыре ролика
#   ./build.sh 2          — только ролик 2
#   ./build.sh 3 stills   — стоп-кадры ролика 3 для проверки вёрстки (out/v3_stills)
#
# Что происходит:
#   1. футажи из ../../assets режутся в кадры 30 к/с (cache/), лендинг снимается скриншотами;
#   2. render.mjs покадрово снимает v<N>.html в Chromium → out/v<N>.video.mp4 + звуковые метки;
#   3. audio.py синтезирует музыку и эффекты по меткам → out/v<N>.wav;
#   4. ffmpeg сводит картинку и звук → out/<имя>.mp4.
set -euo pipefail
cd "$(dirname "$0")"

NAMES=([1]="01-saity-i-lendingi" [2]="02-telegram-boty" [3]="03-ii-agenty-i-avtomatizaciya" [4]="04-ai-reklama")
WHICH=${1:-"1 2 3 4"}
MODE=${2:-full}

# 1. исходники
for v in hero ai bg2; do
  [ -d cache/$v ] || { mkdir -p cache/$v; ffmpeg -v error -i ../../assets/$v.mp4 -vf "fps=30,scale=1920:-2" -q:v 3 cache/$v/f_%04d.jpg; }
done
[ -d cache/about ] || { mkdir -p cache/about; ffmpeg -v error -i ../../assets/about.mp4 -vf "fps=30,scale=-2:1080" -q:v 3 cache/about/f_%04d.jpg; }
[ -f cache/site/desktop_full.jpg ] || { mkdir -p cache/site; node shoot_site.mjs; }

mkdir -p out video
for n in $WHICH; do
  if [ "$MODE" = "stills" ]; then
    node render.mjs v$n.html out/v$n.mp4 --stills 3,8,12,18,22,27,35,45,57,69,81,93,105,116,123,130
    continue
  fi
  echo "▶ ролик $n — ${NAMES[$n]}"
  node render.mjs v$n.html out/v$n.mp4
  python3 audio.py out/v$n.cues.json out/v$n.wav
  ffmpeg -v error -y -i out/v$n.video.mp4 -i out/v$n.wav -map 0:v -map 1:a \
    -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -profile:v high -tune animation \
    -c:a aac -b:a 192k -movflags +faststart -shortest "video/${NAMES[$n]}.mp4"
  rm -f out/v$n.video.mp4
  echo "  готово → video/${NAMES[$n]}.mp4 ($(du -h "video/${NAMES[$n]}.mp4" | cut -f1))"
done
