#!/bin/bash
# Join v3 segments with 0.8s crossfades, then apply planters/trash/grip text.
set -e
W=~/workspace/your_files/swrl-website-ideas/.hero-v2
V=$W/v3
OUT=~/workspace/your_files/swrl-website-ideas/home-hero-video-new-text-v3.mp4

echo "== join (xfade 0.8s) =="
ffmpeg -v error -y \
  -i $V/seg1.mp4 -i $V/seg2.mp4 -i $V/seg3.mp4 -i $V/seg4.mp4 -i $V/seg5.mp4 -i $V/seg6.mp4 \
  -filter_complex "[0][1]xfade=transition=fade:duration=0.8:offset=4.2[x1];[x1][2]xfade=transition=fade:duration=0.8:offset=8.4[x2];[x2][3]xfade=transition=fade:duration=0.8:offset=12.6[x3];[x3][4]xfade=transition=fade:duration=0.8:offset=16.8[x4];[x4][5]xfade=transition=fade:duration=0.8:offset=21.0[joined]" \
  -map "[joined]" -c:v libx264 -pix_fmt yuv420p -r 60 -an $V/joined.mp4
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration -of csv=p=0 $V/joined.mp4

echo "== text overlays (planters/trash/grip) =="
ffmpeg -v error -y -i $V/joined.mp4 -filter_complex_script $V/textfilter-v3.txt \
  -map "[vout]" -c:v libx264 -pix_fmt yuv420p -r 60 -an -movflags +faststart $OUT
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration,codec_name -of default=noprint_wrappers=1 $OUT
ls -la $OUT
echo "== contact sheet =="
ffmpeg -v error -y -i $OUT -vf "select='eq(n\,30)+eq(n\,240)+eq(n\,600)+eq(n\,840)+eq(n\,1140)+eq(n\,1380)',tile=2x3" -frames:v 1 -q:v 3 ~/workspace/your_files/swrl-website-ideas/home-hero-video-text-v3-contact-sheet.jpg
ls -la ~/workspace/your_files/swrl-website-ideas/home-hero-video-text-v3-contact-sheet.jpg
echo done
