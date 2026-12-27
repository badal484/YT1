import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt, fftconvolve
SR=48000
TL=json.load(open('/home/user/indigo/build/timeline.json')); C=json.load(open('/home/user/indigo/build/cues.json'))
D=TL['duration']+0.2; N=int(D*SR); t=np.arange(N)/SR
rng=np.random.default_rng(7)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def env(n,a,r):
    e=np.ones(n); A=int(a*SR); R=int(r*SR)
    if A: e[:A]=np.linspace(0,1,A)
    if R: e[-R:]*=np.linspace(1,0,R)
    return e
def add(buf,x,at):
    i=int(at*SR); j=min(len(buf),i+len(x))
    if i<len(buf) and j>i: buf[i:j]+=x[:j-i]
def saw(f,n,det=0):
    ph=np.cumsum(np.full(n,f*(1+det)/SR)); return 2*(ph%1)-1
m=lambda n:440*2**((n-69)/12)
# IR reverb
irn=int(2.2*SR); ir=rng.standard_normal(irn)*np.exp(-np.arange(irn)/SR*3.0); ir=lp(ir,6000); ir/=np.abs(ir).sum()**.5*8
def verb(x,wet=.35): return x*(1-wet)+fftconvolve(x,ir)[:len(x)]*wet*3
BEAT=60/100
# intensity curve per section
def level(tt):
    pts=[(0,.55),(5.3,.75),(19.4,.5),(20.3,.85),(25.7,.4),(26.8,.7),(41.5,.3),(42.9,1.0),(45,1.0),(86,.7),(94.3,.6),(D,.4)]
    xs,ys=zip(*pts); return np.interp(tt,xs,ys)
L=level(t)
pad=np.zeros(N); bass=np.zeros(N); arp=np.zeros(N); drums=np.zeros(N); sfx=np.zeros(N)
# chords Am F C G (Am, F, C, Em for darker)
prog=[[57,60,64],[53,57,60],[48,55,60],[52,55,59]]
roots=[45,41,48,40]
cl=BEAT*8
k=0; at=0.0
while at<D:
    ch=prog[k%4]; n=int(cl*SR)+int(.6*SR)
    x=np.zeros(n)
    for nn in ch:
        for d in (-.004,.0,.005): x+=saw(m(nn),n,d)
    x=lp(x,1400)*env(n,1.2,1.4)*.05; add(pad,x,at)
    r=roots[k%4]; n2=int(cl*SR)
    b=np.sin(2*np.pi*np.cumsum(np.full(n2,m(r-12)/SR)))+.3*np.sin(2*np.pi*np.cumsum(np.full(n2,m(r)/SR)))
    add(bass,b*env(n2,.3,.6)*.22,at)
    # arpeggio 8ths
    for s in range(16):
        tt=at+s*BEAT/2
        if tt<26.8 and s%2: continue
        nn=[ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+12][s%4]
        n3=int(.5*SR); e=np.exp(-np.arange(n3)/SR*9)
        p=(np.sin(2*np.pi*m(nn)*np.arange(n3)/SR)+.4*np.sin(2*np.pi*2*m(nn)*np.arange(n3)/SR))*e
        add(arp,p*.07,tt)
    k+=1; at+=cl
# drums: heartbeat kick in 0-26 on beats 1 & 3, full kick 4otf 45-86, hats 52-86
def kick(a=1):
    n=int(.35*SR); tt=np.arange(n)/SR; f=45+90*np.exp(-tt*30)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*9)*a
def hat(a=1):
    n=int(.06*SR); return hp(rng.standard_normal(n),7000)*np.exp(-np.arange(n)/SR*60)*a
b=0
while b*BEAT<D:
    tt=b*BEAT
    if tt<26.6 and b%2==0: add(drums,kick(.5),tt)
    elif 26.8<=tt<41.4 and b%2==0: add(drums,kick(.55),tt)
    elif 42.9<=tt<86: add(drums,kick(.65),tt)
    if 52.4<=tt<86:
        add(drums,hat(.12),tt+BEAT/2); add(drums,hat(.06),tt)
    b+=1
# remove arp/drums for ending softness
fade_end=np.clip((t-86)/1.5,0,1)
drums*=1-fade_end; arp*=1-.5*fade_end
music=verb(pad,.45)+bass+verb(arp,.35)+drums
# drop before Sale-and-Leaseback and Kaise
for (a,bb) in [(42.35,42.87),(25.45,25.76),(97.3,97.63)]:
    g=np.ones(N); i,j=int(a*SR),int(bb*SR); g[i:j]=np.linspace(1,.15,j-i); music*=np.where((t>=a)&(t<bb),g,1)
music*=L
music=np.tanh(music*1.2)
# SFX
def whoosh(d=.45,a=.25):
    n=int(d*SR); x=rng.standard_normal(n); tt=np.linspace(0,1,n)
    y=np.zeros(n); 
    for f0,f1 in [(300,4000)]:
        seg=8; 
        for s in range(seg):
            i,j=s*n//seg,(s+1)*n//seg; fc=f0*(f1/f0)**(s/seg)
            y[i:j]=bp(x,fc*.6,min(fc*1.6,20000))[i:j]
    return y*np.sin(np.pi*tt)**2*a
def impact(a=.6):
    n=int(1.2*SR); tt=np.arange(n)/SR; f=38+80*np.exp(-tt*18)
    return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*3.5)+lp(rng.standard_normal(n),2500)*np.exp(-tt*14)*.5)*a
def riser(d):
    n=int(d*SR); tt=np.linspace(0,1,n); x=rng.standard_normal(n); y=np.zeros(n)
    for s in range(20):
        i,j=s*n//20,(s+1)*n//20; fc=400*(12)**(s/20); y[i:j]=bp(x,fc*.7,fc*1.4)[i:j]
    tone=np.sin(2*np.pi*np.cumsum(220+660*tt**2)/SR)*.25
    return (y+tone)*tt**2*.35
def tick():
    n=int(.03*SR); return hp(rng.standard_normal(n),3000)*np.exp(-np.arange(n)/SR*150)*.12
for s,e,tin in C['scenes']:
    if s>0.1: add(sfx,whoosh(.5,.22 if tin=='zoom' else .12),max(0,s-.25))
for t0,amp,d in C['shakes']: add(sfx,impact(.25+amp/60),t0-.01)
for t0,a,d in C['flashes']: add(sfx,impact(.35),t0-.01)
add(sfx,riser(2.6),42.87-2.6); add(sfx,riser(1.4),25.76-1.4); add(sfx,riser(1.8),97.63-1.8)
# counter ticks
def W(seg,pref): return next(w['s'] for w in TL['words'] if w['seg']==seg and w['w'].lower().startswith(pref.lower()))
for a,d in [(W(6,'₹8'),1.25),(W(9,'100'),.9),(W(8,'2005')-1.0,1.0),(W(13,'100'),1.0)]:
    for x in np.arange(a,a+d,.06): add(sfx,tick(),x)
sf.write('/home/user/indigo/build/music.wav',(music*.5).astype('float32'),SR)
sf.write('/home/user/indigo/build/sfx.wav',(sfx*.6).astype('float32'),SR)
print('ok',D)
