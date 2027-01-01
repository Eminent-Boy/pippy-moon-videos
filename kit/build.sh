#!/bin/bash
# bash kit/build.sh stories/<folder> audio|preview|video
set -e; cd "$(dirname "$0")/.."; D=${1%/}; B=$D/build; mkdir -p $B
case $2 in
audio) kit/venv/bin/python kit/audio.py $D;;
preview) # contact sheet of 24 evenly spaced frames + thumbnail
 T=$(python3 -c "import json;t=json.load(open('$B/tl.json'))['total'];print(*['%.2f'%(t*(i+.5)/24) for i in range(24)])")
 node kit/render.js $D still thumb $T; I=""; for t in $T; do I="$I -i $B/s_$t.jpg"; done
 C=6; [ "$(python3 -c "import json;print(json.load(open('$D/story.json'))['format'])")" = short ] && C=12
 F=""; L=""; for i in $(seq 0 23); do F="$F[$i]scale=$([ $C = 12 ] && echo 200 || echo 400):-2[a$i];"; L="$L[a$i]"; done
 ffmpeg -y -loglevel error $I -filter_complex "$F${L}concat=n=24:v=1,tile=${C}x$((24/C))" -frames:v 1 $B/sheet.jpg;;
video) P=""; for k in 0 1 2 3; do node kit/render.js $D full $k & P="$P $!"; done; for p in $P; do wait $p; done
 for k in 0 1 2 3; do echo "file 'p$k.mp4'"; done > $B/l.txt
 ffmpeg -y -loglevel error -f concat -safe 0 -i $B/l.txt -i $B/mix.wav -c:v copy -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -ac 2 -c:a aac -b:a 192k -movflags +faststart -shortest $B/video.mp4
 node kit/render.js $D still thumb; S=1280:720; grep -q '"format": "short"' $D/story.json && S=1080:1920
 ffmpeg -y -loglevel error -i $B/s_thumb.jpg -vf scale=$S -q:v 2 $B/thumbnail.jpg
 python3 kit/check.py $D;;
*) echo "use audio, preview or video"; exit 1;; esac
