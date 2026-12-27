#!/bin/bash
# Optional 4K re-render of the documentary (3840x2160), same scenes and audio.
# Run from /home/user/v12. About 2.5-3x the time of the 1080p render.
set -e
cd gfx
sed 's/deviceScaleFactor:[0-9.]*//; s/viewport:{width:L?1920:1080,height:L?1080:1920}/viewport:{width:1920,height:1080},deviceScaleFactor:2/; s/_part\${WI}.mp4/_4k_part${WI}.mp4/' render_doc.js > render_4k.js
for i in 0 1 2 3; do node render_4k.js doc $i 4 513.19 & done; wait
cd ../build && printf "file 'doc_4k_part%s.mp4'\n" 0 1 2 3 > l4k.txt
ffmpeg -y -f concat -safe 0 -i l4k.txt -i doc_mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 320k -ar 48000 -movflags +faststart -shortest ../out/SRK_Business_Empire_Master_4K.mp4
