import sys,glob
from PIL import Image,ImageDraw
d=sys.argv[1];fs=sorted(glob.glob(d+'/*.png'),key=lambda f:float(f.split('/')[-1][:-4]))
for p in range(0,len(fs),10):
    S=Image.new('RGB',(5*480,2*270),'gray')
    for i,f in enumerate(fs[p:p+10]):
        im=Image.open(f).convert('RGB').resize((480,270));ImageDraw.Draw(im).text((6,6),f.split('/')[-1][:-4],fill='yellow');S.paste(im,((i%5)*480,(i//5)*270))
    S.save(f'{d}_sheet{p//10}.jpg',quality=85)
