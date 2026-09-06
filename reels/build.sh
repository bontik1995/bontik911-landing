#!/usr/bin/env bash
# Сборщик рилса в стиле "AI-монтаж под бит" (реф 4).
# Берёт папку с клипами, режет их на куски кратные биту, кропает в 9:16,
# накладывает единый грейд и музыку, отдаёт готовый вертикальный mp4.
#
#   ./build.sh -i clips/ -b 133 -m track.mp3 -d 12 -o out.mp4
#
#   -i  папка с исходными клипами (mp4/mov), по алфавиту = порядок в ролике
#   -b  BPM музыки (по умолчанию 133)
#   -m  аудиофайл; если не задан — соберётся бит-гайд (метроном) для проверки синка
#   -d  длина ролика в секундах (по умолчанию 12)
#   -o  выходной файл
#   -p  паттерн длин планов в долях бита (по умолчанию "3 3 2 3 4 2 3 3")
#   -g  грейд: film (тёплый плёночный, по умолчанию) | none
set -euo pipefail

IN=""; BPM=133; MUSIC=""; DUR=12; OUT="reel.mp4"; PATTERN="3 3 2 3 4 2 3 3"; GRADE="film"
while getopts "i:b:m:d:o:p:g:" o; do case $o in
  i) IN=$OPTARG;; b) BPM=$OPTARG;; m) MUSIC=$OPTARG;; d) DUR=$OPTARG;;
  o) OUT=$OPTARG;; p) PATTERN=$OPTARG;; g) GRADE=$OPTARG;;
esac; done
[ -z "$IN" ] && { echo "нужна папка с клипами: -i clips/"; exit 1; }

W=1080; H=1920; FPS=30
BEAT=$(python3 -c "print(60/$BPM)")
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT

if [ "$GRADE" = "film" ]; then
  # тёплый плёночный: чуть контраста, приглушённая насыщенность, тёплые света, холодные тени
  GRADE_F="eq=contrast=1.09:saturation=0.90:gamma=0.98,colorbalance=rs=0.045:bs=-0.045:rm=0.02:bm=-0.03:rh=0.03:bh=-0.02"
else
  GRADE_F="null"
fi
# кроп в 9:16 по центру + масштаб + грейд
VF="scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},${GRADE_F},fps=${FPS},format=yuv420p"

CLIPS=(); while IFS= read -r l; do CLIPS+=("$l"); done < <(find "$IN" -maxdepth 1 -type f \( -iname "*.mp4" -o -iname "*.mov" -o -iname "*.m4v" \) | sort)
[ ${#CLIPS[@]} -eq 0 ] && { echo "в $IN нет видеофайлов"; exit 1; }

# сколько уже взяли из каждого клипа
declare -a HEAD; for i in "${!CLIPS[@]}"; do HEAD[$i]=0.2; done
declare -a LEN;  for i in "${!CLIPS[@]}"; do
  LEN[$i]=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "${CLIPS[$i]}")
done

read -ra PAT <<< "$PATTERN"
acc=0; n=0; ci=0; pi=0
: > "$TMP/list.txt"
while (( $(python3 -c "print(1 if $acc < $DUR else 0)") )); do
  beats=${PAT[$((pi % ${#PAT[@]}))]}
  seg=$(python3 -c "print(round($BEAT*$beats,3))")
  # если остаток ролика короче — подрезаем последний план
  rest=$(python3 -c "print(round($DUR-$acc,3))")
  seg=$(python3 -c "print(min($seg,$rest))")
  # хвост короче 0.4 с не делаем отдельным планом — доливаем в текущий
  seg=$(python3 -c "print($rest if $rest-$seg < 0.4 else $seg)")
  (( $(python3 -c "print(1 if $seg < 0.25 else 0)") )) && break

  i=$((ci % ${#CLIPS[@]}))
  # если клип кончился — мотаем в начало
  if (( $(python3 -c "print(1 if ${HEAD[$i]}+$seg > ${LEN[$i]} else 0)") )); then HEAD[$i]=0.2; fi
  ss=${HEAD[$i]}

  printf "  план %02d | %ss | %s @ %ss\n" "$((n+1))" "$seg" "$(basename "${CLIPS[$i]}")" "$ss"
  ffmpeg -v error -y -ss "$ss" -t "$seg" -i "${CLIPS[$i]}" \
    -vf "$VF" -an -c:v libx264 -preset veryfast -crf 18 -r $FPS "$TMP/seg_$(printf %03d $n).mp4"
  echo "file '$TMP/seg_$(printf %03d $n).mp4'" >> "$TMP/list.txt"

  HEAD[$i]=$(python3 -c "print(round(${HEAD[$i]}+$seg+0.15,3))")
  acc=$(python3 -c "print(round($acc+$seg,3))"); n=$((n+1)); ci=$((ci+1)); pi=$((pi+1))
done

echo "  склеиваю $n планов, $acc с"
ffmpeg -v error -y -f concat -safe 0 -i "$TMP/list.txt" -c copy "$TMP/video.mp4"

if [ -n "$MUSIC" ]; then
  ffmpeg -v error -y -i "$TMP/video.mp4" -i "$MUSIC" -map 0:v -map 1:a \
    -c:v copy -c:a aac -b:a 192k -shortest "$OUT"
else
  # бит-гайд: кик на каждую долю — чтобы глазами проверить попадание склеек в бит
  ffmpeg -v error -y -i "$TMP/video.mp4" \
    -f lavfi -i "aevalsrc='0.7*sin(2*PI*52*t)*exp(-11*mod(t,$BEAT))+0.25*sin(2*PI*180*t)*exp(-40*mod(t,$BEAT))':s=44100:d=$DUR" \
    -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$OUT"
fi
echo "готово: $OUT"
