#!/bin/bash
# Build hero video v3 segments.
# Scenes: stronger zoom (1.0 -> 1.28x) + slow left-to-right pan, 60fps.
# Products (bulb/dog/ez): side-by-side, left 960x700 product fit on white
# with zoom (1.0 -> 1.18x), right 960x700 deep green #166534 + text.
set -e
W=~/workspace/your_files/swrl-website-ideas/.hero-v2
SRC=$W/src
V=$W/v3
FONT=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
GOLD=0xF4AF00
GREEN=0x166534

echo "== seg1 planters (scene, zoom 1.28 + pan) =="
ffmpeg -v error -y -loop 1 -i $SRC/planters.jpg \
  -vf "zoompan=z='min(zoom+0.00093,1.28)':d=300:x='(iw-iw/zoom)*on/299':y='ih/2-(ih/zoom/2)':s=1920x700:fps=60" \
  -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $V/seg1.mp4

echo "== seg2 trash (scene, zoom 1.28 + pan) =="
ffmpeg -v error -y -loop 1 -i $SRC/trash.jpg \
  -vf "zoompan=z='min(zoom+0.00093,1.28)':d=300:x='(iw-iw/zoom)*on/299':y='ih/2-(ih/zoom/2)':s=1920x700:fps=60" \
  -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $V/seg2.mp4

echo "== seg3 bulb eater (side-by-side) =="
ffmpeg -v error -y -loop 1 -i $SRC/seg3-bulbeater.jpg \
  -f lavfi -i "color=c=$GREEN:s=960x700:r=60:d=5" \
  -filter_complex "[0:v]scale=960:590:force_original_aspect_ratio=decrease,pad=960:700:(ow-iw)/2:(oh-ih)/2:white,zoompan=z='min(zoom+0.0006,1.18)':d=300:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=960x700:fps=60,setsar=1[left];[1:v]drawtext=fontfile=$FONT:expansion=none:text='Bulb Eater':fontsize=68:fontcolor=white:x=(w-text_w)/2:y=233,drawtext=fontfile=$FONT:expansion=none:text='Crushes fluorescent bulbs':fontsize=48:fontcolor=$GOLD:x=(w-text_w)/2:y=339,drawtext=fontfile=$FONT:expansion=none:text='for safe recycling':fontsize=48:fontcolor=$GOLD:x=(w-text_w)/2:y=409[right];[left][right]hstack=inputs=2,setsar=1[out]" \
  -map "[out]" -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $V/seg3.mp4

echo "== seg4 dog house (side-by-side) =="
ffmpeg -v error -y -loop 1 -i $SRC/seg4-doghouse.jpg \
  -f lavfi -i "color=c=$GREEN:s=960x700:r=60:d=5" \
  -filter_complex "[0:v]scale=960:590:force_original_aspect_ratio=decrease,pad=960:700:(ow-iw)/2:(oh-ih)/2:white,zoompan=z='min(zoom+0.0006,1.18)':d=300:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=960x700:fps=60,setsar=1[left];[1:v]drawtext=fontfile=$FONT:expansion=none:text='Dog House Stations':fontsize=68:fontcolor=white:x=(w-text_w)/2:y=268,drawtext=fontfile=$FONT:expansion=none:text='Dog waste bags, always on hand':fontsize=48:fontcolor=$GOLD:x=(w-text_w)/2:y=374[right];[left][right]hstack=inputs=2,setsar=1[out]" \
  -map "[out]" -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $V/seg4.mp4

echo "== seg5 get-a-grip (scene, zoom 1.28 + pan) =="
ffmpeg -v error -y -loop 1 -i $SRC/seg5-grip.jpg \
  -vf "zoompan=z='min(zoom+0.00093,1.28)':d=300:x='(iw-iw/zoom)*on/299':y='ih/2-(ih/zoom/2)':s=1920x700:fps=60" \
  -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $V/seg5.mp4

echo "== seg6 ez reacher (side-by-side) =="
ffmpeg -v error -y -loop 1 -i $SRC/seg6-ezreacher.jpg \
  -f lavfi -i "color=c=$GREEN:s=960x700:r=60:d=5" \
  -filter_complex "[0:v]scale=960:590:force_original_aspect_ratio=decrease,pad=960:700:(ow-iw)/2:(oh-ih)/2:white,zoompan=z='min(zoom+0.0006,1.18)':d=300:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=960x700:fps=60,setsar=1[left];[1:v]drawtext=fontfile=$FONT:expansion=none:text='E-Z Reacher':fontsize=68:fontcolor=white:x=(w-text_w)/2:y=268,drawtext=fontfile=$FONT:expansion=none:text='Grab litter without bending down':fontsize=48:fontcolor=$GOLD:x=(w-text_w)/2:y=374[right];[left][right]hstack=inputs=2,setsar=1[out]" \
  -map "[out]" -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $V/seg6.mp4

echo "== stage 1 done =="
for f in $V/seg*.mp4; do
  printf "%s " "$(basename $f)"
  ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration -of csv=p=0 "$f"
done
