#!/bin/bash
# Puts a finished video on the public Releases page and prints download links.
set -e; cd "$(dirname "$0")/.."; D=${1%/}; T=$(basename $D); B=$D/build; R=Eminent-Boy/pippy-moon-videos
python3 kit/check.py $D
python3 - $D > $B/youtube.txt <<'P'
import json,sys
y=json.load(open(sys.argv[1]+'/story.json'));print('TITLE\n'+y['title']+'\n\nDESCRIPTION\n'+y['description']+'\n\nTAGS\n'+', '.join(y['tags'])+"\n\nAUDIENCE\nYes, it's made for kids")
P
gh release create $T -R $R --target main --title "$T" --notes-file $B/youtube.txt $B/video.mp4 $B/thumbnail.jpg $B/subtitles.srt $B/youtube.txt
for f in video.mp4 thumbnail.jpg subtitles.srt; do echo "https://github.com/$R/releases/download/$T/$f"; done
echo "https://github.com/$R/releases/tag/$T"
