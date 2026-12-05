#!/bin/bash
# Build hero video v4 segments.
# Scenes (planters/trash/grip): same smooth zoompan as v3 (full-res input).
# Products (bulb/dog/ez): FULL-RES input to zoompan (v3 downscaled to 960
# first, which made the motion step in whole pixels = laggy). Product is
# back to full-frame on white, shifted left; text is a pre-rendered PNG
# (with soft drop shadow) overlaid on the right.
# End card (seg7): green bg, white Sybertech logo, www.swrl.com.
set -e
W=~/workspace/your_files/swrl-website-ideas/.hero-v2
SRC=$W/src
V=$W/v4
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

# --- product helper: zoompan on full-res source, then place on white canvas
# and overlay the shadowed text PNG on the right.
# $1 = source jpg, $2 = out seg, $3 = zoompan s (display size),
# $4 = overlay x,y of the zoomed product, $5 = text png,
# $6 = overlay x,y of the text image, $7 = pre-scale (empty = none)
build_product() {
  local src=$1 out=$2 s=$3 pxy=$4 text=$5 txy=$6 prescale=$7
  if [ -n "$prescale" ]; then
    ffmpeg -v error -y -loop 1 -i "$src" -loop 1 -i "$text" \
      -filter_complex "[0:v]scale=$prescale,zoompan=z='min(zoom+0.0006,1.18)':d=300:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=$s:fps=60,setsar=1[prod];color=c=white:s=1920x700:r=60:d=5[bg];[bg][prod]overlay=$pxy:shortest=1[stage];[stage][1:v]overlay=$txy:shortest=1[out]" \
      -map "[out]" -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an "$out"
  else
    ffmpeg -v error -y -loop 1 -i "$src" -loop 1 -i "$text" \
      -filter_complex "[0:v]zoompan=z='min(zoom+0.0006,1.18)':d=300:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=$s:fps=60,setsar=1[prod];color=c=white:s=1920x700:r=60:d=5[bg];[bg][prod]overlay=$pxy:shortest=1[stage];[stage][1:v]overlay=$txy:shortest=1[out]" \
      -map "[out]" -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an "$out"
  fi
}

echo "== seg3 bulb eater (full-frame, text right, shadow) =="
# 620x620 product at (165,40); text-bulb 756x386 at (1047,157) -> centred x=1425,y=350
build_product $SRC/seg3-bulbeater.jpg $V/seg3.mp4 620x620 165:40 $V/text-bulb.png 1047:157 ""

echo "== seg4 dog house (full-frame, text right, shadow) =="
# 620x620 product at (165,40); text-dog 938x274 at (956,213)
build_product $SRC/seg4-doghouse.jpg $V/seg4.mp4 620x620 165:40 $V/text-dog.png 956:213 ""

echo "== seg5 get-a-grip (scene, zoom 1.28 + pan) =="
ffmpeg -v error -y -loop 1 -i $SRC/seg5-grip.jpg \
  -vf "zoompan=z='min(zoom+0.00093,1.28)':d=300:x='(iw-iw/zoom)*on/299':y='ih/2-(ih/zoom/2)':s=1920x700:fps=60" \
  -t 5 -c:v libx264 -pix_fmt yuv420p -r 60 -an $V/seg5.mp4

echo "== seg6 ez reacher (full-frame, text right, shadow) =="
# source is only 531x259: upscale 4x first so zoompan steps are >1px/frame.
# 750x366 product at (75,167); text-ez 960x260 at (945,220)
build_product $SRC/seg6-ezreacher.jpg $V/seg6.mp4 750x366 75:167 $V/text-ez.png 945:220 "2124:1036"

echo "== seg7 end card (green, white logo, www.swrl.com) =="
ffmpeg -v error -y -loop 1 -i $V/logo-white.png \
  -filter_complex "color=c=$GREEN:s=1920x700:r=60:d=3[bg];[0:v]scale=1000:-2[logo];[bg][logo]overlay=(W-w)/2:215[stage];[stage]drawtext=fontfile=$FONT:expansion=none:text='www.swrl.com':fontsize=54:fontcolor=white:x=(w-text_w)/2:y=520[out]" \
  -map "[out]" -t 3 -c:v libx264 -pix_fmt yuv420p -r 60 -an $V/seg7.mp4

echo "== stage 1 done =="
for f in $V/seg*.mp4; do
  printf "%s " "$(basename $f)"
  ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration -of csv=p=0 "$f"
done
