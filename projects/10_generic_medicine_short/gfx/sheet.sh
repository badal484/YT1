#!/bin/sh
# usage: sheet.sh name out t1 t2 ...
n=$1; o=$2; shift 2
node preview.js $n "$@" && python3 - "$n" "$o" "$@" <<'PY'
import sys
from PIL import Image
n,o,ts=sys.argv[1],sys.argv[2],sys.argv[3:]
L=n=='long'; tw,th=(640,360) if L else (270,480); cols=3 if L else 6
ims=[Image.open(f'/tmp/claude-0/s/942154599484/scratchpad/pv_{n}_{t}.jpg').resize((tw,th)) for t in ts]
rows=(len(ims)+cols-1)//cols; s=Image.new('RGB',(tw*cols,th*rows))
for i,im in enumerate(ims): s.paste(im,((i%cols)*tw,(i//cols)*th))
s.save(f'/tmp/claude-0/s/942154599484/scratchpad/{o}.jpg')
PY
