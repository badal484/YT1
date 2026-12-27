"""5 vertical shorts (1080x1920) cut from the final master: whole sentences only, word captions, music bed."""
import json, subprocess, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
V='/home/user/v15/'; M=V+'out/Encryption_Apocalypse_Long_1080p.mp4'; B=V+'build/shorts/'; os.makedirs(B,exist_ok=True)
TL=json.load(open(V+'src/data/long_timeline.json')); WORDS=TL['words']; ITEMS={i['id']:i for i in TL['items']}
CAP=json.load(open(V+'src/data/clip_captions.json'))
def sh(c): subprocess.run(c,shell=True,check=True)
c7=ITEMS['clip_07']['s']
SHORTS=[
 dict(n=1,slug='Cyber_Stocks_153',hook=['CYBER STOCKS','153% UPAR KYUN?'],pieces=[(36.41,68.20),(80.65,97.01)]),
 dict(n=2,slug='Aaj_Chori_Kal_Hack',hook=['AAJ CHORI,','10 SAAL BAAD HACK'],pieces=[(439.64,448.68),(449.18,486.74)]),
 dict(n=3,slug='AI_vs_Lattice_FactCheck',hook=['AI NE TOD DIYA','NAYA TAALA?'],pieces=[(539.87,568.91)]),
 dict(n=4,slug='Musk_Jensen_Warning',hook=['MUSK, JENSEN, DARIO','KI WARNING'],pieces=[(569.41,578.22),(c7,ITEMS['clip_07']['e']-0.05),(598.97,611.93)]),
 dict(n=5,slug='India_Ka_Agla_Y2K',hook=['INDIA KA','AGLA Y2K MAUKA'],pieces=[(633.54,654.52),(655.07,688.09)]),
]
PRE,POST=0.12,0.30
FD='/home/user/v14/build/thumb/'; F=lambda n,z: ImageFont.truetype(FD+n+'.ttf',z)
INTER='/usr/share/fonts/opentype/inter/Inter-Black.otf'
def overlay(sd):
    im=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(im)
    # hook
    f1=F('Montserrat-900',96)
    for k,(t,c) in enumerate([(sd['hook'][0],(246,246,248)),(sd['hook'][1],(255,42,60))]):
        f=f1
        while f.getlength(t)>980: f=F('Montserrat-900',f.size-4)
        y=300+k*118
        if c[0]==255 and c[1]==42:
            g=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(g).text((540,y),t,font=f,fill=c+(255,),anchor='mm',stroke_width=8,stroke_fill=c)
            im=Image.alpha_composite(im,g.filter(ImageFilter.GaussianBlur(20))); d=ImageDraw.Draw(im)
        d.text((540,y),t,font=f,fill=c,anchor='mm',stroke_width=6,stroke_fill=(0,0,0))
    # pill
    fp=F('JetBrainsMono-800',34); s='ENCRYPTION APOCALYPSE  •  PART %d'%sd['n']; w=fp.getlength(s)
    d.rounded_rectangle([540-w/2-24,150,540+w/2+24,206],12,fill=(255,42,60)); d.text((540,178),s,font=fp,fill=(246,246,248),anchor='mm')
    # frame around video (video at y 520..1128)
    g=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(g).rectangle([0,516,1079,1132],outline=(255,42,60,200),width=6)
    im=Image.alpha_composite(im,g.filter(ImageFilter.GaussianBlur(10))); d=ImageDraw.Draw(im)
    d.rectangle([0,518,1079,1130],outline=(255,42,60,255),width=3)
    # CTA
    fc=F('Montserrat-900',58); d.text((540,1745),'FULL VIDEO CHANNEL PAR',font=fc,fill=(0,240,255),anchor='mm',stroke_width=4,stroke_fill=(0,0,0))
    fs=F('Montserrat-800',36); d.text((540,1815),'Education only • Not financial advice',font=fs,fill=(150,152,158),anchor='mm')
    return im
def bg():
    im=Image.new('RGB',(1080,1920),(4,4,6)); o=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(o)
    for r in range(900,0,-8): d.ellipse([540-r,820-r*1.2,540+r,820+r*1.2],fill=(110,6,16,int(60*(1-r/900)**1.5)))
    return Image.alpha_composite(im.convert('RGBA'),o.filter(ImageFilter.GaussianBlur(50))).convert('RGB')
bg().save(B+'bg.png')
def ass_time(t): h=int(t//3600); m=int(t%3600//60); s=t%60; return f"{h}:{m:02d}:{s:05.2f}"
def esc(t): return t.replace('{','(').replace('}',')')
def build_ass(sd,segs):
    """segs: list of (abs_s, abs_e, short_offset). Word events from narration, line events from clip captions."""
    ev=[]
    for a,b,off in segs:
        ws=[w for w in WORDS if w['s']>=a-0.05 and w['e']<=b+0.05]
        # chunk by line, max 3 words
        chunks=[]; cur=[]
        for w in ws:
            if cur and (len(cur)==3 or len(' '.join(x['w'] for x in cur+[w]))>17 or w['line']!=cur[-1]['line'] or w['seg']!=cur[-1]['seg']): chunks.append(cur); cur=[]
            cur.append(w)
        if cur: chunks.append(cur)
        for ch in chunks:
            for i,w in enumerate(ch):
                st=w['s']; en=ch[i+1]['s'] if i+1<len(ch) else ch[-1]['e']+0.12
                txt=' '.join(('{\\c&HFFF000&}'+esc(x['w'].upper())+'{\\c&HFFFFFF&}') if j==i else esc(x['w'].upper()) for j,x in enumerate(ch))
                ev.append((st-a+off,en-a+off,'W',txt))
        # clip captions
        for cid in ['clip_0%d'%k for k in range(1,8)]:
            it=ITEMS[cid]
            if it['s']>=a-0.1 and it['s']<b:
                for cs,ce,t in CAP.get(cid,[]):
                    s0=it['s']+cs; e0=it['s']+ce
                    pass  # clip already shows its own captions inside the frame
    head="""[Script Info]
ScriptType: v4.00+
WrapStyle: 2
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: W,Inter Black,80,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,0,0,1,7,3,5,60,60,0,1
Style: C,Inter Black,58,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,0,0,1,6,2,5,70,70,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev.sort(key=lambda z:z[0]); W_=[i for i,z in enumerate(ev) if z[2]=='W']
    for a_,b_ in zip(W_,W_[1:]):
        if ev[a_][1]>ev[b_][0]: ev[a_]=(ev[a_][0],ev[b_][0],ev[a_][2],ev[a_][3])
    lines=[f"Dialogue: 0,{ass_time(max(0,s))},{ass_time(e)},{st},,0,0,0,,{{\\pos(540,1370)}}{t}" for s,e,st,t in ev if e>s]
    open(B+f"s{sd['n']}.ass",'w').write(head+'\n'.join(lines)+'\n')
for sd in SHORTS:
    if len(sys.argv)>1 and str(sd['n']) not in sys.argv[1:]: continue
    n=sd['n']; parts=[]; segs=[]; off=0.0
    for k,(a,b) in enumerate(sd['pieces']):
        s=a-PRE; e=b+POST; d=e-s; isclip=any(abs(ITEMS[c]['s']-a)<0.01 for c in ITEMS if c.startswith('clip'))
        p=B+f's{n}_{k}.mov'
        sh(f"ffmpeg -v error -y -ss {s:.3f} -t {d:.3f} -i {M} -af \"afade=in:d=0.04,afade=out:st={d-0.1:.3f}:d=0.1\" -c:v libx264 -crf 15 -preset fast -r 30 -c:a pcm_s16le -ar 48000 -ac 2 {p}")
        parts.append((p,d,isclip,off)); segs.append((s,e,off)); off+=d
    open(B+f's{n}.txt','w').write(''.join(f"file '{p}'\n" for p,_,_,_ in parts))
    sh(f"ffmpeg -v error -y -f concat -safe 0 -i {B}s{n}.txt -c copy {B}s{n}_cat.mov")
    build_ass(sd,segs); overlay(sd).save(B+f's{n}_ov.png')
    # music bed: soft section of the user's track under clip parts (narration parts already carry the score)
    beds=[(o,d) for p,d,c,o in parts if c]
    fc=f"[0:v]scale=1080:-2,setsar=1[fg];[1:v][fg]overlay=0:520[v1];[v1][2:v]overlay=0:0[v2];[v2]subtitles={B}s{n}.ass:fontsdir=/usr/share/fonts/opentype/inter,fade=out:st={off-0.6:.2f}:d=0.6,format=yuv420p[v]"
    if beds:
        o,d=beds[0]
        fc+=f";[3:a]atrim=108.6:{108.6+d+1:.2f},asetpts=PTS-STARTPTS,volume=0.16,afade=in:d=0.8,afade=out:st={d-0.8:.2f}:d=1.0,adelay={int(o*1000)}|{int(o*1000)}[bd];[0:a][bd]amix=inputs=2:normalize=0:duration=first,afade=out:st={off-0.6:.2f}:d=0.6,alimiter=limit=0.89[a]"
    else:
        fc+=f";[0:a]afade=out:st={off-0.6:.2f}:d=0.6,alimiter=limit=0.89[a]"
    out=V+f"out/shorts/Long_Short{n}_{sd['slug']}_9x16.mp4"; os.makedirs(V+'out/shorts',exist_ok=True)
    sh(f"ffmpeg -v error -y -i {B}s{n}_cat.mov -loop 1 -i {B}bg.png -loop 1 -i {B}s{n}_ov.png -i {V}public/music/news.wav -filter_complex \"{fc}\" -map \"[v]\" -map \"[a]\" -t {off:.2f} -c:v libx264 -crf 19 -preset medium -c:a aac -b:a 256k -movflags +faststart {out}")
    print(n, round(off,1),'s', out)
