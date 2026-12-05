#!/bin/bash
# Join v4 segments (7) with 0.8s crossfades, then apply planters/trash/grip
# text + watermark. Total = 25.2 + 3.0 = 28.2s.
set -e
W=~/workspace/your_files/swrl-website-ideas/.hero-v2
V=$W/v4
OUT=~/workspace/your_files/swrl-website-ideas/home-hero-video-new-text-v4.mp4

echo "== gen text filter =="
~/workspace/.venv-tools/bin/python $V/gen_filter_v4.py

echo "== join (xfade 0.8s, 7 segs) =="
ffmpeg -v error -y \
  -i $V/seg1.mp4 -i $V/seg2.mp4 -i $V/seg3.mp4 -i $V/seg4.mp4 -i $V/seg5.mp4 -i $V/seg6.mp4 -i $V/seg7.mp4 \
  -filter_complex "[0][1]xfade=transition=fade:duration=0.8:offset=4.2[x1];[x1][2]xfade=transition=fade:duration=0.8:offset=8.4[x2];[x2][3]xfade=transition=fade:duration=0.8:offset=12.6[x3];[x3][4]xfade=transition=fade:duration=0.8:offset=16.8[x4];[x4][5]xfade=transition=fade:duration=0.8:offset=21.0[x5];[x5][6]xfade=transition=fade:duration=0.8:offset=25.2[joined]" \
  -map "[joined]" -c:v libx264 -pix_fmt yuv420p -r 60 -an $V/joined.mp4
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration -of csv=p=0 $V/joined.mp4

echo "== text overlays + watermark =="
ffmpeg -v error -y -i $V/joined.mp4 -loop 1 -i $V/watermark.png \
  -filter_complex_script $V/textfilter-v4.txt \
  -map "[vout]" -c:v libx264 -pix_fmt yuv420p -r 60 -an -movflags +faststart -t 28.2 $OUT
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration,codec_name -of default=noprint_wrappers=1 $OUT
ls -la $OUT
echo "== contact sheet =="
ffmpeg -v error -y -i $OUT -vf "select='eq(n\,30)+eq(n\,240)+eq(n\,600)+eq(n\,840)+eq(n\,1140)+eq(n\,1380)+eq(n\,1620)',tile=2x4" -frames:v 1 -q:v 3 ~/workspace/your_files/swrl-website-ideas/home-hero-video-text-v4-contact-sheet.jpg
ls -la ~/workspace/your_files/swrl-website-ideas/home-hero-video-text-v4-contact-sheet.jpg
echo done
