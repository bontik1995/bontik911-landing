#!/usr/bin/env bash
# Сборка презентационных роликов по услугам.
#
#   ./build.sh               — все ролики: 4 про услуги (v1–v4) и 5 разборов скилов (s1–s5)
#   ./build.sh "s2 s3"       — только выбранные (s3s, s4s — короткие версии на 40 с)
#   ./build.sh s3 stills     — стоп-кадры для проверки вёрстки (out/s3_stills)
#
# Что происходит:
#   1. футажи из ../../assets режутся в кадры 30 к/с (cache/), лендинг снимается скриншотами;
#   2. render.mjs покадрово снимает v<N>.html в Chromium → out/v<N>.video.mp4 + звуковые метки;
#   3. audio.py синтезирует музыку и эффекты по меткам → out/v<N>.wav;
#   4. ffmpeg сводит картинку и звук → out/<имя>.mp4.
set -euo pipefail
cd "$(dirname "$0")"

declare -A NAMES=([v1]="01-saity-i-lendingi" [v2]="02-telegram-boty" [v3]="03-ii-agenty-i-avtomatizaciya" [v4]="04-ai-reklama"
  [s1]="skill-01-hyperframes" [s2]="skill-02-remotion" [s3]="skill-03-taste-skill" [s4]="skill-04-impeccable" [s5]="skill-05-emil-kowalski"
  [s3s]="skill-03-taste-skill-40s" [s4s]="skill-04-impeccable-40s")
WHICH=${1:-"v1 v2 v3 v4 s1 s2 s3 s4 s5 s3s s4s"}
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
    node render.mjs $n.html out/$n.mp4 --stills 3,8,12,18,22,27,35,45,57,69,81,93,105,116,123,130
    continue
  fi
  echo "▶ ролик $n — ${NAMES[$n]}"
  node render.mjs $n.html out/$n.mp4
  python3 audio.py out/$n.cues.json out/$n.wav
  ffmpeg -v error -y -i out/$n.video.mp4 -i out/$n.wav -map 0:v -map 1:a \
    -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -profile:v high -tune animation \
    -c:a aac -b:a 192k -movflags +faststart -shortest "video/${NAMES[$n]}.mp4"
  rm -f out/$n.video.mp4
  echo "  готово → video/${NAMES[$n]}.mp4 ($(du -h "video/${NAMES[$n]}.mp4" | cut -f1))"
done
