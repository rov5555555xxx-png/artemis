#!/usr/bin/env bash
# usage: prep.sh <video> <outdir>   -> transcript.txt, sheet_*.jpg, cover.jpg, flags.txt
set -e
IN=$(realpath "$1"); OUT=$(mkdir -p "$2" && realpath "$2"); D=$(dirname "$(realpath "$0")")
M=${WHISPER_DIR:-/tmp/whisper-small}
[ -f "$M/model.bin" ] || bash "$D/setup.sh"
ffprobe -v error -show_entries format=duration:stream=codec_type,width,height -of compact "$IN" | tee "$OUT/probe.txt"
ffmpeg -v error -y -i "$IN" -vn -ac 1 -ar 16000 -f f32le "$OUT/a16.raw"
ffmpeg -v error -y -i "$IN" -frames:v 1 -vf scale=720:-2 "$OUT/cover.jpg"
# contact sheets: 1 frame / 2 s, 4x3 per sheet, timestamp burned in
FONT=$(fc-match -f '%{file}' 'Noto Sans' 2>/dev/null || true)
DT="drawtext=text='%{pts\:hms}':x=8:y=8:fontsize=28:fontcolor=yellow:box=1:boxcolor=black@0.6"
[ -n "$FONT" ] && DT="$DT:fontfile=$FONT"
ffmpeg -v error -y -i "$IN" -vf "fps=1/2,scale=360:-2,$DT,tile=4x3" "$OUT/sheet_%02d.jpg" || \
ffmpeg -v error -y -i "$IN" -vf "fps=1/2,scale=360:-2,tile=4x3" "$OUT/sheet_%02d.jpg"
python3 -I "$D/transcribe.py" "$M" "$OUT/a16.raw" "" > "$OUT/transcript.txt"
python3 -I "$D/flag.py" "$OUT/transcript.txt" > "$OUT/flags.txt"
echo "done: $OUT"; cat "$OUT/flags.txt"
