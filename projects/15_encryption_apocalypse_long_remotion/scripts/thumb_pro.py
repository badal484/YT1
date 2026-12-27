"""Black, Raj-Shamani-style thumbnails: user-supplied photos of Gates, Musk, Huang."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
U='/home/user/v15/build/thumb/user/'; D='/home/user/v14/build/thumb/'; O='/home/user/v15/out/'
F=lambda n,s: ImageFont.truetype(D+n+'.ttf',s)
W,H=1920,1080; RD=(255,42,60); WH=(246,246,248); CY=(0,240,255)
def L(): return Image.new('RGBA',(W,H),(0,0,0,0))
def grade(p,sat=0.85,con=1.12,bri=1.0):
    a=p.getchannel('A'); c=p.convert('RGB')
    c=ImageEnhance.Color(c).enhance(sat); c=ImageEnhance.Contrast(c).enhance(con); c=ImageEnhance.Brightness(c).enhance(bri)
    c=c.convert('RGBA'); c.putalpha(a); return c
def cut(n):
    p=Image.open(U+n+'_cut.png').convert('RGBA'); return p.crop(p.getbbox())
def bottomfade(p,frac=0.18):
    w,h=p.size; f=Image.new('L',p.size,255); g=Image.linear_gradient('L').transpose(Image.FLIP_TOP_BOTTOM).resize((w,int(h*frac)))
    f.paste(g,(0,h-int(h*frac))); p.putalpha(ImageChops.multiply(p.getchannel('A'),f)); return p
def place(im,p,cx,top,h,rim=(255,255,255),ra=90):
    s=h/p.height; p=p.resize((int(p.width*s),h),Image.LANCZOS); x=int(cx-p.width/2)
    a=p.getchannel('A'); g=Image.new('RGBA',p.size,rim+(0,)); g.putalpha(a.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(10)).point(lambda v:v*ra//255))
    l=L(); l.paste(g,(x,top),g); l.paste(p,(x,top),p); return Image.alpha_composite(im,l)
def txt(im,xy,s,f,fill,anchor='mm',glow=None,ga=1.0,stroke=0):
    if glow:
        g=L(); ImageDraw.Draw(g).text(xy,s,font=f,fill=glow,anchor=anchor,stroke_width=10,stroke_fill=glow)
        g=g.filter(ImageFilter.GaussianBlur(26)); g.putalpha(g.getchannel('A').point(lambda v:min(255,int(v*ga)))); im=Image.alpha_composite(im,g)
    ImageDraw.Draw(im).text(xy,s,font=f,fill=fill,anchor=anchor,stroke_width=stroke,stroke_fill=(0,0,0)); return im
def rich(im,y,parts,f,glow_word=None):
    """centered line with mixed colours: parts=[(text,color),...]"""
    tw=sum(f.getlength(t) for t,_ in parts); x=W/2-tw/2
    for t,c in parts:
        im=txt(im,(x,y),t,f,c,anchor='lm',glow=(c+(255,)) if c==RD else None,ga=1.1); x+=f.getlength(t)
    return im
def base():
    im=Image.new('RGBA',(W,H),(0,0,0,255)); o=L(); d=ImageDraw.Draw(o)
    for r in range(900,0,-6): d.ellipse([W/2-r*1.3,640-r*0.75,W/2+r*1.3,640+r*0.75],fill=(120,8,18,int(70*(1-r/900)**1.6)))
    im=Image.alpha_composite(im,o.filter(ImageFilter.GaussianBlur(40)))
    # faint top spotlight + film grain-ish noise kept subtle
    return im
def faces(im):
    g=bottomfade(grade(cut('gates'),0.8,1.15,0.95)); e=bottomfade(grade(cut('elon'),0.85,1.12)); j=bottomfade(grade(cut('jensen'),0.85,1.1))
    im=place(im,g,360,330,760,rim=(255,90,100),ra=80)
    im=place(im,j,1560,350,740,rim=(255,90,100),ra=80)
    im=place(im,e,960,250,840,rim=(255,255,255),ra=70)
    o=L(); d=ImageDraw.Draw(o)
    for y in range(820,H): d.line([(0,y),(W,y)],fill=(0,0,0,int(255*((y-820)/(H-820))**1.3)))
    return Image.alpha_composite(im,o)
def save(im,n):
    im=im.convert('RGB'); im.save(O+f'Long_Thumbnail_{n}.png'); im.resize((1280,720),Image.LANCZOS).save(O+f'Long_Thumbnail_{n}.jpg',quality=94)
# --- 7: no logo (recommended)
im=faces(base())
im=rich(im,135,[('SAB ',WH),('HACK',RD),(' HOGA?',WH)],F('Montserrat-900',178))
f=F('JetBrainsMono-800',40); s='UPI  •  BANK  •  BITCOIN'; w=f.getlength(s)
o=L(); ImageDraw.Draw(o).rounded_rectangle([W/2-w/2-30,960,W/2+w/2+30,1030],14,fill=(255,42,60,255)); im=Image.alpha_composite(im,o)
im=txt(im,(W/2,995),s,f,WH)
save(im,7)
# --- 8: Bank of India logo, question framing only
im=faces(base())
im=rich(im,135,[('BANK',RD),(' SAFE HAI?',WH)],F('Montserrat-900',178))
boi=Image.open(U+'boi.webp').convert('RGBA'); px=boi.load()
for y in range(boi.height):
    if 445<=y<=830: continue
    for x in range(boi.width):
        r,g,b,a=px[x,y]
        if r>235 and g>235 and b>235: px[x,y]=(0,0,0,0)
boi=boi.crop((10,40,1990,835))
bw=500; boi=boi.resize((bw,int(boi.height*bw/boi.width)),Image.LANCZOS)
card=Image.new('RGBA',(bw+40,boi.height+40),(0,0,0,0)); cd=ImageDraw.Draw(card); cd.rounded_rectangle([0,0,card.width-1,card.height-1],22,fill=(12,12,14,235),outline=(255,42,60,255),width=4)
card.paste(boi,(20,20),boi)
gl=L(); x0=int(W/2-card.width/2); y0=H-card.height-34
ImageDraw.Draw(gl).rounded_rectangle([x0,y0,x0+card.width,y0+card.height],22,fill=(255,42,60,200)); im=Image.alpha_composite(im,gl.filter(ImageFilter.GaussianBlur(28)))
l=L(); l.paste(card,(x0,y0),card); im=Image.alpha_composite(im,l)
save(im,8)
# --- 9 / 10: two-level message: alert pill + "SAB HACK HOGA?" + what is at risk
def top(im):
    f=F('JetBrainsMono-800',40); s='QUANTUM COMPUTER ALERT  •  2026'; w=f.getlength(s)
    o=L(); ImageDraw.Draw(o).rounded_rectangle([W/2-w/2-28,28,W/2+w/2+28,96],14,fill=(255,42,60,255)); im=Image.alpha_composite(im,o)
    im=txt(im,(W/2,62),s,f,WH)
    return rich(im,205,[('SAB ',WH),('HACK',RD),(' HOGA?',WH)],F('Montserrat-900',170))
def chips(im,items,y,f):
    ws=[f.getlength(t)+64 for t in items]; gap=26; x=W/2-(sum(ws)+gap*(len(ws)-1))/2
    o=L(); d=ImageDraw.Draw(o)
    for t,w in zip(items,ws):
        d.rounded_rectangle([x,y,x+w,y+86],18,fill=(14,14,16,235),outline=(255,42,60,255),width=4); d.text((x+w/2,y+43),t,font=f,fill=WH,anchor='mm'); x+=w+gap
    g=o.filter(ImageFilter.GaussianBlur(18)); return Image.alpha_composite(Image.alpha_composite(im,g),o)
def facesT(im):  # faces start a bit lower to make room for 2 text lines
    g=bottomfade(grade(cut('gates'),0.8,1.15,0.95)); e=bottomfade(grade(cut('elon'),0.85,1.12)); j=bottomfade(grade(cut('jensen'),0.85,1.1))
    im=place(im,g,360,380,700,rim=(255,90,100),ra=80); im=place(im,j,1560,400,680,rim=(255,90,100),ra=80); im=place(im,e,960,320,760,rim=(255,255,255),ra=70)
    o=L(); d=ImageDraw.Draw(o)
    for y in range(780,H): d.line([(0,y),(W,y)],fill=(0,0,0,int(255*((y-780)/(H-780))**1.2)))
    return Image.alpha_composite(im,o)
im=top(facesT(base()))
im=chips(im,['UPI','BANK','WHATSAPP','AADHAAR','BITCOIN'],950,F('Montserrat-900',46))
save(im,9)
im=top(facesT(base()))
bw=430; b2=boi.resize((bw,int(boi.height*bw/boi.width)),Image.LANCZOS)
f=F('Montserrat-900',72); s='READY HAI?'; tw=f.getlength(s); total=bw+40+30+tw; x0=int(W/2-total/2); y0=H-b2.height-80
card=Image.new('RGBA',(bw+40,b2.height+40),(0,0,0,0)); cd=ImageDraw.Draw(card); cd.rounded_rectangle([0,0,card.width-1,card.height-1],20,fill=(12,12,14,240),outline=(255,42,60,255),width=4); card.paste(b2,(20,20),b2)
gl=L(); ImageDraw.Draw(gl).rounded_rectangle([x0,y0,x0+card.width,y0+card.height],20,fill=(255,42,60,190)); im=Image.alpha_composite(im,gl.filter(ImageFilter.GaussianBlur(26)))
l=L(); l.paste(card,(x0,y0),card); im=Image.alpha_composite(im,l)
im=txt(im,(x0+card.width+30,y0+card.height/2),s,f,WH,anchor='lm',stroke=6)
save(im,10)
# --- 11: #9 with real logo chips (rendered by build/thumb/chips.html)
im=top(facesT(base()))
ch=Image.open('/home/user/v15/build/thumb/chips.png').convert('RGBA'); ch=ch.crop(ch.getbbox())
cw=1780; ch=ch.resize((cw,int(ch.height*cw/ch.width)),Image.LANCZOS)
l=L(); l.paste(ch,(int(W/2-cw/2),H-ch.height-22),ch); im=Image.alpha_composite(im,l)
save(im,11)
# --- 12: credibility-first headline (Harvest Now, Decrypt Later) + logos
def top2(im):
    f=F('JetBrainsMono-800',38); s='NSA WARNING  •  2 DEC 2026'; w=f.getlength(s)
    o=L(); ImageDraw.Draw(o).rounded_rectangle([W/2-w/2-28,28,W/2+w/2+28,94],14,fill=(255,42,60,255)); im=Image.alpha_composite(im,o)
    im=txt(im,(W/2,61),s,f,WH)
    return rich(im,205,[('AAJ CHORI, ',WH),('KAL HACK',RD)],F('Montserrat-900',138))
im=top2(facesT(base()))
l=L(); l.paste(ch,(int(W/2-cw/2),H-ch.height-22),ch); im=Image.alpha_composite(im,l)
save(im,12)
