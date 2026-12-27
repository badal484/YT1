"""Covers (1080x1920) for the 5 shorts. Black premium style; key text inside the 4:5 centre for the Instagram grid."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
V='/home/user/v15/'; C=V+'build/covers/'; U=V+'build/thumb/user/'; D='/home/user/v14/build/thumb/'
F=lambda n,s: ImageFont.truetype(D+n+'.ttf',s); INTER=lambda s: ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Black.otf',s)
W,H=1080,1920; RD=(255,42,60); WH=(246,246,248); CY=(0,240,255); GR=(22,199,132)
def L(): return Image.new('RGBA',(W,H),(0,0,0,0))
def base(glow=(120,8,18)):
    im=Image.new('RGBA',(W,H),(3,3,5,255)); o=L(); d=ImageDraw.Draw(o)
    for r in range(900,0,-8): d.ellipse([540-r,1050-r*1.2,540+r,1050+r*1.2],fill=glow+(int(70*(1-r/900)**1.5),))
    return Image.alpha_composite(im,o.filter(ImageFilter.GaussianBlur(50)))
def T(im,xy,s,f,fill,glow=False,anchor='mm',stroke=6):
    if glow:
        g=L(); ImageDraw.Draw(g).text(xy,s,font=f,fill=fill+(255,),anchor=anchor,stroke_width=10,stroke_fill=fill)
        im=Image.alpha_composite(im,g.filter(ImageFilter.GaussianBlur(24)))
    ImageDraw.Draw(im).text(xy,s,font=f,fill=fill,anchor=anchor,stroke_width=stroke,stroke_fill=(0,0,0)); return im
def fitf(s,maxw,start,fn=None):
    z=start; f=(fn or (lambda z: F('Montserrat-900',z)))
    while f(z).getlength(s)>maxw: z-=4
    return f(z)
def head(im,n,l1,l2,c2=RD,l1c=WH):
    fp=F('JetBrainsMono-800',36); s=f'PART {n}  •  ENCRYPTION APOCALYPSE'; w=fp.getlength(s)
    o=L(); ImageDraw.Draw(o).rounded_rectangle([540-w/2-26,300,540+w/2+26,360],12,fill=RD+(255,)); im=Image.alpha_composite(im,o)
    im=T(im,(540,331),s,fp,WH,stroke=0)
    im=T(im,(540,470),l1,fitf(l1,980,140,INTER),l1c,stroke=8)
    im=T(im,(540,620),l2,fitf(l2,1000,150,INTER),c2,glow=True,stroke=8)
    return im
def card(im,src,box,w,y,border=RD,r=26):
    p=Image.open(src).convert('RGB').crop(box); p=p.resize((w,int(p.height*w/p.width)),Image.LANCZOS).convert('RGBA')
    m=Image.new('L',p.size,0); ImageDraw.Draw(m).rounded_rectangle([0,0,p.width-1,p.height-1],r,fill=255); p.putalpha(m)
    x=(W-w)//2; g=L(); ImageDraw.Draw(g).rounded_rectangle([x-4,y-4,x+w+4,y+p.height+4],r+4,fill=border+(220,))
    im=Image.alpha_composite(im,g.filter(ImageFilter.GaussianBlur(26))); o=L(); ImageDraw.Draw(o).rounded_rectangle([x-4,y-4,x+w+4,y+p.height+4],r+4,fill=border+(255,)); o.paste(p,(x,y),p)
    return Image.alpha_composite(im,o)
def person(im,path,cx,top,h,rim=(255,255,255),ra=80,fade=0.2,sat=0.85):
    p=Image.open(path).convert('RGBA'); p=p.crop(p.getbbox()); a=p.getchannel('A')
    c=ImageEnhance.Contrast(ImageEnhance.Color(p.convert('RGB')).enhance(sat)).enhance(1.12).convert('RGBA'); c.putalpha(a); p=c
    w,hh=p.size; f=Image.new('L',p.size,255); g=Image.linear_gradient('L').transpose(Image.FLIP_TOP_BOTTOM).resize((w,int(hh*fade))); f.paste(g,(0,hh-int(hh*fade)))
    p.putalpha(ImageChops.multiply(p.getchannel('A'),f))
    s=h/p.height; p=p.resize((int(p.width*s),h),Image.LANCZOS); x=int(cx-p.width/2)
    gl=Image.new('RGBA',p.size,rim+(0,)); gl.putalpha(p.getchannel('A').filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(10)).point(lambda v:v*ra//255))
    l=L(); l.paste(gl,(x,top),gl); l.paste(p,(x,top),p); return Image.alpha_composite(im,l)
def foot(im,s='FULL VIDEO CHANNEL PAR'):
    return T(im,(540,1560),s,F('Montserrat-900',54),CY,stroke=4)
def save(im,n):
    im.convert('RGB').save(V+f'out/shorts/Long_Short{n}_Cover_1080x1920.jpg',quality=94)
# 1 stocks
im=head(base((10,90,50)),1,'CYBER STOCKS','+153% KYUN?',GR)
im=card(im,C+'f67.6.png',(0,40,1760,1000),1000,730,border=GR)
im=T(im,(540,1400),'BIG TECH SIRF ±10%',F('Montserrat-900',58),WH,stroke=4)
save(foot(im),1)
# 2 HNDL: hacked phone + hacker
im=head(base(),2,'AAJ CHORI,','10 SAAL BAAD HACK')
bg=Image.open(V+'build/thumb/bg6.png').convert('RGB').crop((420,60,1500,1080)).resize((1000,944),Image.LANCZOS); bg.save(C+'hndl.png')
im=card(im,C+'hndl.png',(60,120,940,900),860,720)
save(foot(T(im,(540,1500),'',F('Montserrat-900',10),WH)),2)
# 3 AI fact check
im=head(base((0,60,90)),3,'AI NE TOD DIYA','NAYA TAALA?',RD)
im=card(im,C+'f547.5.png',(260,90,1660,660),1000,720,border=CY)
fc=F('Montserrat-900',64); s='FACT CHECK'; w=fc.getlength(s)
o=L(); ImageDraw.Draw(o).rounded_rectangle([540-w/2-40,1180,540+w/2+40,1290],24,outline=GR+(255,),width=6,fill=(6,30,20,255)); im=Image.alpha_composite(im,o)
im=T(im,(540,1235),s,fc,GR,stroke=0)
im=T(im,(540,1400),'Sach jaan lo',INTER(78),WH,stroke=4)
save(foot(im),3)
# 4 three leaders
im=head(base(),4,'MUSK, JENSEN, DARIO','KI WARNING')
im=person(im,U+'jensen_cut.png',830,880,640,rim=(255,90,100))
im=person(im,C+'dario_cut.png',250,900,620,rim=(255,90,100))
im=person(im,U+'elon_cut.png',540,760,800,rim=(255,255,255),ra=70)
o=L(); d=ImageDraw.Draw(o)
for y in range(1380,H): d.line([(0,y),(W,y)],fill=(3,3,5,min(255,int(255*((y-1380)/200)))))
im=Image.alpha_composite(im,o)
im=T(im,(540,1470),'"Encryption obsolete hoga"',F('Montserrat-900',50),WH,stroke=4)
save(foot(im),4)
# 5 India Y2K
im=head(base((10,90,50)),5,'INDIA KA','AGLA Y2K MAUKA',GR)
im=card(im,C+'f640.5.png',(560,140,1360,740),520,700,border=RD)
im=card(im,C+'f649.5.png',(360,100,1560,980),440,1130,border=GR)
save(foot(im),5)
