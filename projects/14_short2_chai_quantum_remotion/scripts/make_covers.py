from PIL import Image, ImageDraw, ImageFont, ImageFilter
import sys
D='/home/user/v14/build/thumb/'
F=lambda n,s: ImageFont.truetype(D+n+'.ttf',s)
W,H=1080,1920
def grad(im,y0,y1,a0,a1):
    o=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(o)
    for y in range(y0,y1): d.line([(0,y),(W,y)],fill=(4,5,8,int(a0+(a1-a0)*(y-y0)/(y1-y0))))
    return Image.alpha_composite(im,o)
RUP='/usr/share/fonts/opentype/inter/Inter-Black.otf'
def _draw(d,xy,s,font,fill,anchor,sw,sf):
    if '₹' not in s: d.text(xy,s,font=font,fill=fill,anchor=anchor,stroke_width=sw,stroke_fill=sf); return
    rf=ImageFont.truetype(RUP,font.size); a,b=s.split('₹',1)
    tot=font.getlength(a)+rf.getlength('₹')+font.getlength(b); x=xy[0]-tot/2
    for part,ff in [(a,font),('₹',rf),(b,font)]:
        if part: d.text((x,xy[1]),part,font=ff,fill=fill,anchor='ls' if False else 'la',stroke_width=sw,stroke_fill=sf); x+=ff.getlength(part)
def text(im,xy,s,font,fill,glow=None,stroke=8,anchor='ma',gr=18,ga=1.0):
    if glow:
        g=Image.new('RGBA',(W,H),(0,0,0,0));_draw(ImageDraw.Draw(g),xy,s,font,glow,anchor,stroke+6,glow)
        g=g.filter(ImageFilter.GaussianBlur(gr));
        if ga!=1: g.putalpha(g.getchannel('A').point(lambda v:min(255,int(v*ga))))
        im=Image.alpha_composite(im,g)
    _draw(ImageDraw.Draw(im),xy,s,font,fill,anchor,stroke,(5,6,9));return im
def fit(s,n,maxw,start):
    z=start
    while F(n,z).getlength(s)>maxw: z-=4
    return F(n,z)
def pill(im,cx,y,s,font,bg,fg,pad=(30,16),r=34,glow=None):
    w=font.getlength(s);bb=font.getbbox(s);h=bb[3]-bb[1]
    box=[cx-w/2-pad[0],y,cx+w/2+pad[0],y+h+2*pad[1]]
    if glow:
        g=Image.new('RGBA',(W,H),(0,0,0,0));ImageDraw.Draw(g).rounded_rectangle(box,r,fill=glow);im=Image.alpha_composite(im,g.filter(ImageFilter.GaussianBlur(22)))
    d=ImageDraw.Draw(im);d.rounded_rectangle(box,r,fill=bg);d.text((cx,y+pad[1]-bb[1]),s,font=font,fill=fg,anchor='ma');return im
def crack(im,pts_list,col=(255,42,60)):
    g=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(g)
    for p in pts_list: d.line(p,fill=col+(255,),width=14,joint='curve')
    im=Image.alpha_composite(im,g.filter(ImageFilter.GaussianBlur(14)))
    d=ImageDraw.Draw(im)
    for p in pts_list: d.line(p,fill=(255,235,235,255),width=4,joint='curve')
    return im
L=870 # usable text width inside safe zone (60..925 => centre 492)
CX=492
GOLD=(255,184,0);CY=(0,240,255);RD=(255,42,60);WH=(245,246,248);EM=(22,199,132)

# ---- Cover 1: chai + QR
im=Image.open(D+'c1.png').convert('RGBA')
im=crack(im,[[(840,560),(790,690),(840,760),(760,880),(800,960)],[(790,690),(690,720),(650,800)],[(840,760),(960,800),(1010,900)]])
im=grad(im,0,520,215,0);im=grad(im,1060,1920,0,240)
im=pill(im,CX,240,'NSA WARNING  •  DEC 2026',F('JetBrainsMono-800',40),(255,42,60,255),WH,glow=(255,42,60,200))
im=text(im,(CX,1130),'₹20 KI CHAI',fit('₹20 KI CHAI','Montserrat-900',L,170),GOLD,glow=(255,150,0,230))
im=text(im,(CX,1300),'KA UPI',F('Montserrat-900',96),WH)
im=text(im,(CX,1395),'HACK HOGA?',fit('HACK HOGA?','Montserrat-900',L,150),RD,glow=(255,42,60,255),ga=1.3)
im.convert('RGB').save('/home/user/v14/out/Short2_Thumbnail_1.png');im.convert('RGB').save('/home/user/v14/out/Short2_Thumbnail_1.jpg',quality=93)

# ---- Cover 2: quantum chandelier shatter
im=Image.open(D+'c2.png').convert('RGBA')
im=grad(im,0,700,250,0);im=grad(im,950,1920,0,240)
im=text(im,(CX,235),'LAKHON SAAL',F('Montserrat-900',100),(205,208,214))
d=ImageDraw.Draw(im);w=F('Montserrat-900',100).getlength('LAKHON SAAL');d.line([(CX-w/2-10,300),(CX+w/2+10,282)],fill=RD,width=14)
im=text(im,(CX,360),'NAHI...',F('Montserrat-900',64),RD,stroke=6,glow=(255,42,60,200))
im=text(im,(CX,1070),'2 MINUTE',fit('2 MINUTE','Montserrat-900',L,230),WH,glow=(0,240,255,255),gr=24,ga=1.4)
im=text(im,(CX,1270),'MEIN HACK!',fit('MEIN HACK!','Montserrat-900',L,140),CY,glow=(0,200,255,220))
im=pill(im,CX,1425,'QUANTUM COMPUTER vs UPI',F('JetBrainsMono-800',40),(0,240,255,255),(5,8,12),glow=(0,240,255,180))
im.convert('RGB').save('/home/user/v14/out/Short2_Thumbnail_2.png');im.convert('RGB').save('/home/user/v14/out/Short2_Thumbnail_2.jpg',quality=93)

# ---- Cover 3: harvest vault
im=Image.open(D+'c3.png').convert('RGBA')
im=grad(im,0,560,230,0);im=grad(im,1050,1920,0,240)
im=pill(im,CX,240,'HARVEST NOW, DECRYPT LATER',F('JetBrainsMono-800',38),(255,42,60,255),WH,glow=(255,42,60,200))
im=text(im,(CX,345),'AAJ CHORI...',fit('AAJ CHORI...','Montserrat-900',L,150),WH)
im=text(im,(CX,1150),'10 SAAL BAAD',fit('10 SAAL BAAD','Montserrat-900',L,170),RD,glow=(255,42,60,255),ga=1.3)
im=text(im,(CX,1330),'HACK!',F('Montserrat-900',170),WH,glow=(255,42,60,200))
im.convert('RGB').save('/home/user/v14/out/Short2_Thumbnail_3.png');im.convert('RGB').save('/home/user/v14/out/Short2_Thumbnail_3.jpg',quality=93)
S=Image.new('RGB',(3*360,640))
for i in range(3): S.paste(Image.open(f'/home/user/v14/out/Short2_Thumbnail_{i+1}.jpg').resize((360,640)),(i*360,0))
S.save(D+'covers.jpg')
