# Phase 3 mix: narration + news clips + ducked multi-mood BGM + frame-accurate SFX.  usage: mix_long_audio.py [end_seconds] [out.wav]
import numpy as np, soundfile as sf, subprocess, json, os, sys
SR=48000
TL=json.load(open('src/data/long_timeline.json')); IT=TL['items']; WD=TL['words']
END=float(sys.argv[1]) if len(sys.argv)>1 else TL['duration']; OUT=sys.argv[2] if len(sys.argv)>2 else 'build/mix_long.wav'
END=min(END,TL['duration']); N=int(END*SR)
def ma(x,k):
    k=max(1,k|1); c=np.cumsum(x,dtype=np.float64); c=np.concatenate([[0.0],c]); h=k//2
    y=np.empty(len(x),np.float32); y[h:len(x)-h]=(c[k:]-c[:-k])/k
    y[:h]=y[h]; y[len(x)-h:]=y[len(x)-h-1]; return y
def load(p,off=0,dur=None):
    a=['ffmpeg','-v','error']+(['-ss',str(off)] if off else [])+(['-t',str(dur)] if dur else [])+['-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-']
    return np.frombuffer(subprocess.run(a,capture_output=True).stdout,np.float32).reshape(-1,2).copy()
def put(buf,x,at,g=1.0):
    i=int(at*SR)
    if i<0: x=x[-i:]; i=0
    if i>=N: return
    L=min(len(x),N-i); buf[i:i+L]+=x[:L]*g
def W(seg,w,n=0,line=None):
    c=[x for x in WD if x['seg']==seg and (line is None or x['line']==line) and x['w'].lower().strip('—,.!?"').startswith(w.lower())]; return c[min(n,len(c)-1)]['s']
it={x['id']:x for x in IT}
voice=np.zeros((N,2),np.float32); news=np.zeros((N,2),np.float32)
for x in IT:
    if x['s']>=END: continue
    if x['type']=='seg': put(voice,load(f"public/audio/{x['id']}.wav"),x['s'])
    else: put(news,load(f"public/clips/{x['id']}.mp4"),x['s'])
# ---------- BGM: mood sections (crossfaded)
def sec(path,a,b,off,db,fi=1.0,fo=1.5):
    if a>=END: return np.zeros((N,2),np.float32)
    b=min(b,END); need=b-a+fo; m=load(path,off)
    while len(m)<int(need*SR): m=np.concatenate([m,load(path)])
    m=m[:int(need*SR)]; m*=10**(-14/20)/np.sqrt(np.mean(m**2)+1e-9)*10**(db/20)
    e=np.ones(len(m)); k=int(fi*SR); e[:k]=np.linspace(0,1,k); k2=int(fo*SR); e[-k2:]*=np.linspace(1,0,k2)
    o=np.zeros((N,2),np.float32); put(o,m*e[:,None],a); return o
# ---------- BGM: user track "Breaking News Intro" (No Copyright), mapped section-by-section, ONLY under narration
MUS,_=sf.read('public/music/news.wav',dtype='float32'); MUS*=10**(-14/20)/np.sqrt(np.mean(MUS[int(11*SR):int(80*SR)]**2))   # bed at -14 dBFS RMS
SEC={'intro':(0.0,10.6),'S1':(80.9,92.8),'S2':(97.79,146.6),'B':(11.28,80.9),'C':(108.6,146.6),'D':(160.6,175.9),'S3':(146.62,156.6),'E':(160.6,259.5),'B2':(43.28,80.9)}
def track(plan,dur):
    """plan: list of (seg_t, section, gain_db). Each section loops on 2-s bars; 1.0 s equal-power crossfade between pieces."""
    out=np.zeros((int((dur+3)*SR),2),np.float32); XF=int(1.0*SR)
    for i,(t0,sec,gdb) in enumerate(plan):
        t1=plan[i+1][0] if i+1<len(plan) else dur+3
        a,b=SEC[sec]; need=int((t1-t0)*SR)+XF; buf=[]; L=0; pos=a
        while L<need:
            seg=MUS[int(pos*SR):int(b*SR)] if sec in('intro','S1','S2','S3','E') or not buf else MUS[int(a*SR):int((a+((b-a)//2)*2)*SR)]
            if not buf and sec not in('intro','S1','S2','S3','E'): seg=MUS[int(a*SR):int((a+((b-a)//2)*2)*SR)]
            buf.append(seg); L+=len(seg)
        x=np.concatenate(buf)[:need]*10**(gdb/20)
        e=np.ones(len(x),np.float32)
        if i>0: e[:XF]=np.sin(np.linspace(0,np.pi/2,XF))
        e[-XF:]*=np.cos(np.linspace(0,np.pi/2,XF))
        if i+1==len(plan): e[-XF:]=1
        st=int(t0*SR); L=min(len(x),len(out)-st); out[st:st+L]+=(x*e[:,None])[:L]
    return out
PLAN={
 'seg_01':[(0,'intro',0)],
 'seg_02':[(0,'S2',-1)],
 'seg_03':[(0,'B',0)],
 'seg_04':[(0,'B2',0)],
 'seg_05':[(0,'B',0),(87.1,'D',-1),(102.4,'C',-2),(140.4,'D',-1),(155.7,'C',-2),(191.5,'D',-1),(206.8,'C',-2),(245.0,'D',-1),(260.9,'S1',-1),(272.2,'B',0),(329.6,'S2',-2)],
 'seg_06':[(0,'C',-1),(38.0,'D',-1),(53.3,'B',0)],
 'seg_07':[(0,'S3',-1),(9.95,'E',0)],
}
bgm=np.zeros((N,2),np.float32)
for x in IT:
    if x['type']!='seg' or x['s']>=END: continue
    d=x['e']-x['s']; last=x['id']=='seg_07'; m=track(PLAN[x['id']],d)
    tail=2.6 if last else 0.45
    m=m[:int((d+tail)*SR)]; f=int(tail*SR); m[-f:]*=np.linspace(1,0,f)[:,None]**(1.0 if last else 2.0)
    if x['id']!='seg_01': k=int(0.25*SR); m[:k]*=np.linspace(0,1,k)[:,None]
    put(bgm,m,x['s'])
bgm=bgm[:N]
sf.write('build/bgm_raw.wav',bgm,SR,subtype='FLOAT')
subprocess.run(['ffmpeg','-v','error','-y','-i','build/bgm_raw.wav','-af','equalizer=f=3000:t=q:w=0.7:g=-2.5,equalizer=f=250:t=q:w=1:g=-1.5','-c:a','pcm_f32le','build/bgm_eq.wav'],check=True)
bgm=sf.read('build/bgm_eq.wav',dtype='float32')[0][:N]
# ---------- level: -21 dB under narration, rising +4 dB in sentence pauses (voice-keyed), swell -15 in the gap after a segment, silent in clips
venv=np.sqrt(ma(voice.mean(1)**2,int(0.05*SR)))
act=(venv>10**(-42/20)).astype(float)
act=ma(act,int(0.35*SR)); act=np.clip(act*1.6,0,1)   # holds through short gaps between words
db=np.full(N,-60.0,dtype=np.float32)
for x in IT:
    if x['type']!='seg': continue
    a=int(x['s']*SR); b=min(N,int((x['e']+(2.6 if x['id']=='seg_07' else 0.45))*SR)); db[a:b]=-18+4*(1-act[a:b])
g=(10**(ma(db,int(0.15*SR))/20)).astype(np.float32)
bgm*=g[:,None]
# ---------- SFX
fx=np.zeros((N,2),np.float32); cache={}
def sfx(at,name,d=-15):
    if at>=END: return
    if name not in cache:
        f=[z for z in os.listdir('public/sfx') if z.startswith(name+'.')][0]; s=load('public/sfx/'+f); cache[name]=s/max(1e-6,np.abs(s).max())
    put(fx,cache[name],at,10**(d/20))
for x in IT:
    if x['type']=='clip':
        if x['s']>0.5: sfx(x['s']-0.3,'whoosh',-15)
        sfx(x['e']-0.25,'whoosh2',-16)
# seg_01
s1=it['seg_01']['s']; sfx(s1-0.02,'glitch',-14); sfx(s1,'impact',-17); sfx(W('seg_01','cyber')-0.2,'glitch2',-15); sfx(W('seg_01','cyber')-0.2,'bigimpact',-17); sfx(W('seg_01','hil'),'impact',-16)
for w in ['banks','governments']: sfx(W('seg_01',w),'alarm',-24)
# seg_02
if 'seg_02' in it:
    sfx(W('seg_02','shockwave'),'bigimpact',-13); sfx(W('seg_02','shockwave'),'sub_drop',-15); sfx(W('seg_02','zara')-0.3,'swoosh',-16)
    for w,l in [('meta',4),('microsoft',4),('amazon',4),('google',4)]:
        a=W('seg_02',w,0,l)
        for j in range(8): sfx(a+j*0.08,'tick2',-22)
    sfx(W('seg_02','par',0,5)-0.1,'whoosh',-17)
    a=W('seg_02','106',0,8)-0.6
    for j in range(16): sfx(a+j*0.08,'tick2',-21)
    sfx(a,'riser',-19); sfx(a+1.2,'impact',-16)

LNS={(l['seg'],l['i']):l for l in TL['lines']}
def nrm(x): import re; return re.sub(r'[^a-z0-9₹%.]','',x.lower())
def WLp(seg,line,w,n=0):
    c=[x for x in WD if x['seg']==seg and x['line']==line and nrm(x['w']).startswith(nrm(w))]
    return c[min(n,len(c)-1)]['s'] if c else LNS[(seg,line)]['s']
Ls=lambda seg,i: LNS[(seg,i)]['s']
# seg_03
if 'seg_03' in it:
    s3=it['seg_03']['s']; sfx(s3+0.1,'swoosh',-17); sfx(s3+3.5,'stamp',-15); sfx(WLp('seg_03',1,'hila'),'impact',-16)
    a=Ls('seg_03',2); sfx(a-0.2,'whoosh',-18)
    for j in range(10): sfx(a+0.7+j*0.12,'tick2',-23)
    a=Ls('seg_03',2)+4.2
    for j in range(14): sfx(a+j*0.1,'tick2',-21)
    sfx(a+1.5,'impact',-17)
    sfx(Ls('seg_03',4),'alarm',-23); sfx(Ls('seg_03',5),'pop',-17); sfx(Ls('seg_03',6)-0.2,'pop',-18)
# seg_04
if 'seg_04' in it:
    s4=it['seg_04']['s']; sfx(s4,'scan_sweep',-18); sfx(WLp('seg_04',0,'cert')-0.3,'stamp',-16)
    a=WLp('seg_04',0,'alert')-0.3
    for j in range(4): sfx(a+j*0.9,'radar_ping',-20)
    sfx(Ls('seg_04',1)-0.2,'glitch',-17)
    for w in ['what','upi','aadh','bank','bitc']: sfx(WLp('seg_04',2,w)-0.15,'pop',-19)
    sfx(WLp('seg_04',2,'khatra')-0.2,'alarm',-21)
# seg_05
S5='seg_05'
if S5 in it:
    L5=lambda i: Ls(S5,i); w5=lambda i,x,n=0: WLp(S5,i,x,n)
    sfx(w5(3,'8')-0.2,'impact',-17)
    sfx(L5(5)-0.1,'glitch2',-18); sfx(L5(7)-0.1,'glitch2',-18)
    sfx(w5(11,'scan')-0.2,'scan_sweep',-18); sfx(w5(11,'scan')+0.7,'qr_beep',-17)
    for i,x in [(12,None),(13,'wi'),(13,'tower'),(14,'cables'),(15,'bank')]: sfx((L5(12)+0.4 if x is None else w5(i,x))-0.2,'dtick',-19)
    lk=w5(18,'secret')-0.2; sfx(lk,'click',-13); sfx(lk+0.4,'buzz',-20)
    sfx(w5(22,'chaabi')-0.2,'chime',-18); sfx(w5(24,'click')-0.1,'click',-12); sfx(w5(25,'khol'),'buzz',-21)
    sfx(L5(28),'impact',-16)
    sfx(w5(33,'multiply'),'swoosh',-17); sfx(w5(35,'n')-0.2,'shatter',-17); sfx(w5(35,'n')-0.2,'impact',-18)
    for j in range(20): sfx(L5(36)+j*0.15,'type',-27)
    sfx(w5(38,'lakhon')-0.2,'bigimpact',-16)
    sfx(L5(40),'chime',-19); sfx(L5(44),'whoosh',-18); sfx(w5(46,'unlock'),'buzz',-21); sfx(L5(52),'impact',-18)
    sfx(L5(58)-0.05,'glitch2',-17); sfx(L5(58),'bigimpact',-17)
    for x in ['upi','net','aadhaar','debit']: sfx(w5(59,x)-0.1,'pop',-20)
    for j in range(14): sfx(w5(60,'elliptic')-0.1+j*0.07,'type',-26)
    sfx(w5(65,'g')-0.2,'pop',-17)
    sfx(w5(67,'seedhi'),'laser',-21); sfx(L5(68)+0.4,'radar_ping',-17); sfx(w5(69,'phir'),'laser',-21); sfx(L5(71)+0.4,'radar_ping',-17)
    a=L5(72); b=L5(73); n=27
    for j in range(n): sfx(a+((j+1)/n)**(1/1.3)*(b-a),'radar_ping',-25)
    sfx(L5(73),'chime',-18); sfx(w5(76,'arabon')-0.2,'bigimpact',-16)
    sfx(L5(79)-0.1,'sub_drop',-16); sfx(w5(80,'quantum')-0.3,'zimmer_riser',-20)
    sfx(w5(81,'ulta'),'laser',-17); sfx(w5(81,'ulta')+0.25,'laser',-18); sfx(L5(82),'shatter',-15); sfx(L5(82),'impact',-17)
    sfx(L5(83),'swoosh',-18); sfx(L5(84),'impact',-19)
    sfx(L5(86),'whoosh',-18); sfx(w5(87,'10'),'whoosh2',-18)
    sfx(L5(89)+1,'alarm',-26); sfx(L5(93),'bigimpact',-17)
    for i,x in [(94,None),(94,'weapons'),(95,None)]: sfx((L5(i) if x is None else w5(i,x))-0.1,'stamp',-20)
    sfx(L5(96),'swoosh',-18); sfx(L5(98)-0.1,'glitch2',-16); sfx(L5(98)-0.1,'bigimpact',-17)
    sfx(L5(99),'swoosh',-18); sfx(w5(99,'chura'),'stamp',-14)
# seg_06
S6='seg_06'
if S6 in it:
    L6=lambda i: Ls(S6,i); w6=lambda i,x,n=0: WLp(S6,i,x,n)
    sfx(L6(1)-0.2,'glitch2',-17); sfx(L6(1)-0.2,'impact',-18); sfx(L6(3)-0.1,'whoosh',-19); sfx(L6(4),'radar_ping',-18)
    sfx(L6(8),'glitch',-16); sfx(L6(8),'impact',-17); sfx(L6(9)-0.2,'swoosh',-18)
    sfx(L6(11),'stamp',-16); sfx(L6(13)-0.1,'buzz',-17); sfx(L6(14)+0.05,'swoosh',-19); sfx(w6(14,'practical')-0.3,'scan_sweep',-19)
    sfx(L6(15),'alarm',-25)
    for i,x in [(16,'hackers'),(17,None),(18,None)]: sfx((L6(i) if x is None else w6(i,x)),'pop',-19)
# seg_07
S7='seg_07'
if S7 in it:
    L7=lambda i: Ls(S7,i); w7=lambda i,x,n=0: WLp(S7,i,x,n)
    s7=it[S7]['s']; sfx(s7,'riser',-19); sfx(s7+2,'impact',-17)
    for j in range(8): sfx(L7(2)+j*0.15,'click',-26)
    sfx(L7(4),'impact',-17); sfx(L7(7)-0.1,'whoosh',-18); sfx(L7(10)-0.1,'whoosh',-18); sfx(L7(11),'impact',-19)
    sfx(L7(13)-0.2,'glitch',-18); sfx(w7(14,'00'),'buzz',-18); sfx(L7(15),'alarm',-25)
    for j in range(10): sfx(L7(16)+j*0.2,'type',-26)
    for x in ['tcs','infosys','wipro']: sfx(w7(17,x)-0.1,'impact',-19)
    sfx(L7(18),'bigimpact',-18); sfx(L7(19)-0.6,'whoosh',-18)
    sfx(L7(21),'pop',-20); sfx(L7(22),'pop',-20); sfx(L7(23),'alarm',-25)
    for x in ['dhoon','map','repla']: sfx(w7(25,x)-0.1,'pop',-19)
    sfx(L7(27)-0.2,'bigimpact',-18)
    sfx(L7(29)-0.4,'glitch2',-17); sfx(w7(31,'seedhi')-1.6,'zimmer_riser',-19); sfx(w7(31,'seedhi')-0.6,'chime',-17)

voice+=news; del news; voice+=bgm; del bgm; voice+=fx; del fx; mix=voice
sf.write('build/mix_pre.wav',mix,SR,subtype='FLOAT')
subprocess.run(['ffmpeg','-v','error','-y','-i','build/mix_pre.wav','-af','alimiter=limit=0.89:attack=2:release=60:level=false','-c:a','pcm_s24le',OUT],check=True)
r=subprocess.run(['ffmpeg','-hide_banner','-i',OUT,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
print([z.strip() for z in r.splitlines()[-14:] if z.strip().startswith(('I:','Peak:'))])
