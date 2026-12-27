#!/bin/sh
cd /home/user/v10/gfx
n=reel
D=$(python3 -c "import json;print(json.load(open('../build/${n}_tl.json'))['duration'])")
for i in 0 1 2 3; do node render.js $n $i 4 $D > ../build/r_${n}_$i.log 2>&1 & done; wait
printf "file '%s'\n" /home/user/v10/build/${n}_part0.mp4 /home/user/v10/build/${n}_part1.mp4 /home/user/v10/build/${n}_part2.mp4 /home/user/v10/build/${n}_part3.mp4 > ../build/${n}_list.txt
ffmpeg -v error -y -f concat -safe 0 -i ../build/${n}_list.txt -c copy ../build/${n}_video.mp4
echo "$n done $(date)" >> ../build/render_status.txt
