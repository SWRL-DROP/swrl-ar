#!/bin/bash
# Build hero video v2 segments in the persistent workspace dir.
set -e
W=~/workspace/your_files/swrl-website-ideas/.hero-v2
SRC=$W/src

echo "== seg1 planters (scene, cover) =="
ffmpeg -v error -y -loop 1 -framerate 60 -i $SRC/planters.jpg \
  -vf "zoompan=z='min(zoom+0.0004,1.12)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x700:fps=60" \
  -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $W/seg1.mp4

echo "== seg2 trash (scene, cover) =="
ffmpeg -v error -y -loop 1 -framerate 60 -i $SRC/trash.jpg \
  -vf "zoompan=z='min(zoom+0.0004,1.12)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x700:fps=60" \
  -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $W/seg2.mp4

echo "== seg3 bulb eater (product, fit+white pad) =="
ffmpeg -v error -y -loop 1 -framerate 60 -i $SRC/seg3-bulbeater.jpg \
  -vf "scale=1920:620:force_original_aspect_ratio=decrease,pad=1920:700:(ow-iw)/2:(oh-ih)/2:white,zoompan=z='min(zoom+0.00025,1.08)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x700:fps=60" \
  -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $W/seg3.mp4

echo "== seg4 dog house (product, fit+white pad) =="
ffmpeg -v error -y -loop 1 -framerate 60 -i $SRC/seg4-doghouse.jpg \
  -vf "scale=1920:620:force_original_aspect_ratio=decrease,pad=1920:700:(ow-iw)/2:(oh-ih)/2:white,zoompan=z='min(zoom+0.00025,1.08)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x700:fps=60" \
  -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $W/seg4.mp4

echo "== seg5 get-a-grip (scene, cover) =="
ffmpeg -v error -y -loop 1 -framerate 60 -i $SRC/seg5-grip.jpg \
  -vf "zoompan=z='min(zoom+0.0004,1.12)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x700:fps=60" \
  -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $W/seg5.mp4

echo "== seg6 ez reacher (product, fit+white pad) =="
ffmpeg -v error -y -loop 1 -framerate 60 -i $SRC/seg6-ezreacher.jpg \
  -vf "scale=1920:620:force_original_aspect_ratio=decrease,pad=1920:700:(ow-iw)/2:(oh-ih)/2:white,zoompan=z='min(zoom+0.00025,1.08)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x700:fps=60" \
  -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $W/seg6.mp4

echo "== stage 1 done =="
for f in $W/seg*.mp4; do
  printf "%s " "$(basename $f)"
  ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration -of csv=p=0 "$f"
done
