import sys
from PIL import Image
fs=[f'/home/user/v2/prev/f_{float(t):.2f}.jpg' for t in sys.argv[1:]]
ims=[Image.open(f).resize((270,480)) for f in fs]
W=Image.new('RGB',(280*len(ims),480),'white')
for i,im in enumerate(ims): W.paste(im,(i*280,0))
W.save('/home/user/v2/prev/sheet.jpg',quality=85)
