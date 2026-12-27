from PIL import Image, ImageDraw, ImageFont, ImageFilter
D='/home/user/v14/build/thumb/'; B='/home/user/v15/build/thumb/'; O='/home/user/v15/out/'
F=lambda n,s: ImageFont.truetype(D+n+'.ttf',s)
W,H=1920,1080
RD=(255,42,60);CY=(0,240,255);EM=(22,199,132);WH=(245,246,248);GO=(255,184,0)
def layer(): return Image.new('RGBA',(W,H),(0,0,0,0))
def text(im,xy,s,font,fill,glow=None,stroke=10,anchor='la',gr=20,ga=1.0):
    if glow:
        g=layer();ImageDraw.Draw(g).text(xy,s,font=font,fill=glow,anchor=anchor,stroke_width=stroke+8,stroke_fill=glow)
        g=g.filter(ImageFilter.GaussianBlur(gr))
        if ga!=1: g.putalpha(g.getchannel('A').point(lambda v:min(255,int(v*ga))))
        im=Image.alpha_composite(im,g)
    ImageDraw.Draw(im).text(xy,s,font=font,fill=fill,anchor=anchor,stroke_width=stroke,stroke_fill=(5,6,9));return im
def fit(s,n,maxw,start):
    z=start
    while F(n,z).getlength(s)>maxw: z-=4
    return F(n,z)
def pill(im,x,y,s,font,bg,fg,pad=(28,14),r=16,glow=None):
    w=font.getlength(s);bb=font.getbbox(s);h=bb[3]-bb[1];box=[x,y,x+w+2*pad[0],y+h+2*pad[1]]
    if glow:
        g=layer();ImageDraw.Draw(g).rounded_rectangle(box,r,fill=glow);im=Image.alpha_composite(im,g.filter(ImageFilter.GaussianBlur(20)))
    d=ImageDraw.Draw(im);d.rounded_rectangle(box,r,fill=bg);d.text((x+pad[0],y+pad[1]-bb[1]),s,font=font,fill=fg);return im
def hgrad(im,x0,x1,a0,a1):
    o=layer();d=ImageDraw.Draw(o)
    for x in range(x0,x1): d.line([(x,0),(x,H)],fill=(4,5,8,int(a0+(a1-a0)*(x-x0)/(x1-x0))))
    return Image.alpha_composite(im,o)
def person(im,path,x,y,h,rim):
    p=Image.open(path).convert('RGBA'); s=h/p.height; p=p.resize((int(p.width*s),h),Image.LANCZOS)
    a=p.getchannel('A'); g=Image.new('RGBA',p.size,rim+(0,)); g.putalpha(a.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(18)))
    L=layer(); L.paste(g,(x-0,y),g); L.paste(p,(x,y),p); return Image.alpha_composite(im,L)
def save(im,n):
    im=im.convert('RGB'); im.save(O+f'Long_Thumbnail_{n}.png'); im.resize((1280,720),Image.LANCZOS).save(O+f'Long_Thumbnail_{n}.jpg',quality=93)
# --- 1: Bill Gates + red globe: "AAPKA UPI TOOTEGA?"
bg=Image.open(B+'bg1.png').convert('RGBA'); bg=bg.transform(bg.size,Image.AFFINE,(1,0,-420,0,1,0)) # shift globe right
im=Image.new('RGBA',(W,H),(7,8,11,255)); im.alpha_composite(bg)
im=person(im,B+'gates_cut.png',-380,120,960,RD)
im=hgrad(im,760,1300,0,140)
im=pill(im,860,120,'QUANTUM ALERT • 2026',F('JetBrainsMono-800',44),(255,42,60,255),WH,glow=(255,42,60,200))
im=text(im,(920,250),'AAPKA',F('Montserrat-900',150),WH,stroke=10)
im=text(im,(920,420),'UPI',F('Montserrat-900',260),CY,glow=(0,240,255,220),ga=1.2)
im=text(im,(920,700),'TOOTEGA?',fit('TOOTEGA?','Montserrat-900',960,220),RD,glow=(255,42,60,255),ga=1.3)
save(im,1)
# --- 2: broken lock: HARVEST NOW, DECRYPT LATER
im=Image.open(B+'bg2.png').convert('RGBA'); im=hgrad(im,0,1000,200,0)
im=pill(im,90,110,'NSA WARNING',F('JetBrainsMono-800',46),(255,42,60,255),WH,glow=(255,42,60,200))
im=text(im,(80,230),'AAJ CHORI',F('Montserrat-900',170),WH)
im=text(im,(80,430),'10 SAAL BAAD',fit('10 SAAL BAAD','Montserrat-900',1000,150),GO,glow=(255,150,0,200))
im=text(im,(80,620),'HACK!',F('Montserrat-900',250),RD,glow=(255,42,60,255),ga=1.3)
save(im,2)
# --- 3: +153% cyber stocks
im=Image.open(B+'bg3.png').convert('RGBA'); im=hgrad(im,0,900,170,0)
im=person(im,B+'gates_cut.png',1260,380,700,EM) if False else im
im=text(im,(80,110),'CYBER STOCKS',F('Montserrat-900',120),WH)
im=text(im,(70,270),'+153%',F('Montserrat-900',330),EM,glow=(22,199,132,230),ga=1.2)
im=pill(im,90,700,'BIG TECH  −10%',F('JetBrainsMono-800',58),(255,42,60,255),WH,glow=(255,42,60,180))
im=text(im,(90,830),'AGLA EMPIRE?',F('Montserrat-900',120),GO,glow=(255,150,0,180))
save(im,3)
# --- 4 (HERO): Gates + giant cracked lock: "UPI HACK HOGA?"
import sys
bg=Image.open(B+'bg4.png').convert('RGBA'); bg=bg.transform(bg.size,Image.AFFINE,(1,0,-90,0,1,0))
im=Image.new('RGBA',(W,H),(5,6,10,255)); im.alpha_composite(bg); im=Image.alpha_composite(im,Image.new('RGBA',(W,H),(0,0,0,0)))
lk=layer(); text_l=ImageDraw.Draw(lk)
im=text(im,(1560,690),'₹',ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Black.otf',340),WH,glow=(0,240,255,200),stroke=8,anchor='mm')
im=person(im,B+'gates_cut.png',-330,90,990,RD)
im=hgrad(im,0,10,0,0)
im=pill(im,600,90,'QUANTUM ALERT • 2026',F('JetBrainsMono-800',46),(255,42,60,255),WH,glow=(255,42,60,220))
im=text(im,(560,190),'AAPKA',F('Montserrat-900',140),WH,stroke=10)
im=text(im,(560,330),'UPI',F('Montserrat-900',290),CY,glow=(0,240,255,230),ga=1.3)
im=text(im,(560,640),'HACK?',F('Montserrat-900',215),RD,glow=(255,42,60,255),ga=1.4)
save(im,4)
# --- 5 (MAX-CLICK): hacked phone ₹0.00 + hooded hacker + Gates: "SAB KHATAM?"
bg=Image.open(B+'bg5.png').convert('RGBA')
im=Image.new('RGBA',(W,H),(4,4,7,255)); im.alpha_composite(bg)
gc=Image.open(B+'gates_cut.png').convert('RGBA'); A=gc.getchannel('A'); w=gc.width
m=Image.linear_gradient('L').rotate(90,expand=True).resize((260,gc.height)).transpose(Image.FLIP_LEFT_RIGHT)
fade=Image.new('L',gc.size,255); fade.paste(Image.linear_gradient('L').rotate(-90,expand=True).resize((260,gc.height)),(w-260,0))
from PIL import ImageChops; gc.putalpha(ImageChops.multiply(A,fade)); gc.save(B+'gates_fade.png')
im=person(im,B+'gates_fade.png',-560,330,780,RD)
im=pill(im,40,40,'QUANTUM HACK • 2026',F('JetBrainsMono-800',40),(255,42,60,255),WH,glow=(255,42,60,220))
im=text(im,(40,120),'SAB',F('Montserrat-900',170),WH,stroke=12)
im=text(im,(40,290),'KHATAM?',fit('KHATAM?','Montserrat-900',600,200),RD,glow=(255,42,60,255),ga=1.4,stroke=12)
save(im,5)
# --- 6 (3 TITANS): Gates + Musk + Huang around hacked phone: "SAB KHATAM?"
from PIL import ImageChops
def fadeR(src,dst,px=260,side='r'):
    gc=Image.open(src).convert('RGBA'); w,h=gc.size; f=Image.new('L',gc.size,255)
    g=Image.linear_gradient('L').rotate(-90 if side=='r' else 90,expand=True).resize((px,h))
    f.paste(g,(w-px,0) if side=='r' else (0,0)); gc.putalpha(ImageChops.multiply(gc.getchannel('A'),f)); gc.save(dst)
fadeR(B+'gates_cut.png',B+'gates_fade.png')
fadeR(B+'elon_cut.png',B+'elon_fade.png',200,'l')
_e=Image.open(B+'elon_fade.png'); _f=Image.new('L',_e.size,255); _f.paste(Image.linear_gradient('L').resize((_e.width,90)),(0,0)); _e.putalpha(ImageChops.multiply(_e.getchannel('A'),_f)); _e.save(B+'elon_fade.png')
fadeR(B+'jensen_cut.png',B+'jensen_fade.png',160,'l')
bg=Image.open(B+'bg6.png').convert('RGBA')
im=Image.new('RGBA',(W,H),(4,4,7,255)); im.alpha_composite(bg)
im=person(im,B+'elon_fade.png',1150,60,880,RD)
im=person(im,B+'jensen_fade.png',1380,470,640,CY)
im=person(im,B+'gates_fade.png',-470,240,860,RD)
o=layer(); d=ImageDraw.Draw(o)
for y in range(0,300): d.line([(0,y),(W,y)],fill=(0,0,0,int(170*(1-y/300))))
im=Image.alpha_composite(im,o)
im=text(im,(960,140),'SAB KHATAM?',fit('SAB KHATAM?','Montserrat-900',1500,230),WH,glow=(255,42,60,255),ga=1.5,stroke=14,anchor='mm')
im=pill(im,40,980,'3 BILLIONAIRES KI WARNING',F('JetBrainsMono-800',38),(255,42,60,255),WH,glow=(255,42,60,200))
save(im,6)
