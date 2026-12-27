import numpy as np, soundfile as sf, subprocess, json, os, re
SR=48000
tl=json.load(open('src/data/short2_timeline.json')); L=tl['lines']; W=tl['words']
def nrm(s): return re.sub(r'[^a-z0-9₹%+-]','',s.lower())
def wt(i,w,n=0):
    c=[x for x in W if x['line']==i and nrm(x['w']).startswith(w.lower())]; return c[n]['s'] if len(c)>n else L[i]['s']
T=dict(open=wt(0,'open'),upi=wt(0,'upi'),hacker=wt(1,'hacker'),pause1=L[1]['e'],dec=wt(2,'december'),s1end=L[2]['e']+.12,simple=wt(3,'simple'),d300=wt(3,'300'),mult=wt(3,'multiply'),d600=wt(3,'600'),
 duniya=wt(4,'bank'),lock=wt(5,'lock'),taala=wt(6,'par'),jismein=wt(7,'jismein'),lakhon=wt(7,'lakhon'),s2end=L[7]['e']+.15,twist=wt(8,'par'),future=wt(8,'future'),minutes=wt(8,'minutes'),tod=wt(8,'tod'),
 nsaLine=L[10]['s'],nsa=wt(10,'nsa'),harvest=wt(11,'harvest'),decrypt=wt(11,'decrypt'),matlab=wt(12,'matlab'),chura=wt(12,'chura'),ten=wt(12,'10'),khol=wt(12,'khol'),s3end=L[12]['e']+.15,
 password=wt(13,'password'),badal=wt(13,'badal'),medical=wt(14,'medical'),wahi=wt(14,'wahi'),pause2=L[14]['e'],isliye=L[15]['s'],pq=wt(15,'post-quantum'))
END=round(L[-1]['e']+1.3,2); N=int(END*SR)+SR//5; t=np.arange(N)/SR
def load(p,off=0):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2)[int(off*SR):].copy()
mix=np.zeros((N,2),np.float32)
v=load('public/audio/short2_mastered_1.10x.wav'); mix[:len(v)]+=v[:N]
# --- music: three sections, crossfaded
def sec(path,a,b,off,gain_db,fi=.5,fo=.6):
    m=load(path,off)
    while len(m)<int((b-a+2)*SR): m=np.concatenate([m,load(path)])
    m=m[:int((b-a+fo)*SR)]; m*=10**(-14/20)/np.sqrt(np.mean(m**2))*10**(gain_db/20)
    n=len(m); e=np.ones(n); k=int(fi*SR); e[:k]=np.linspace(0,1,k); k2=int(fo*SR); e[-k2:]*=np.linspace(1,0,k2)
    out=np.zeros((N,2),np.float32); i=int(a*SR); L_=min(n,N-i); out[i:i+L_]=(m*e[:,None])[:L_]; return out
A='public/assets/music/'
bgm=sec(A+'m140.mp3',0,T['s2end'],8,0,fi=.05)+sec(A+'m584.mp3',T['twist']-.3,T['s3end'],40,1.5)+sec(A+'m69.mp3',T['s3end']-.3,END,20,-1)
# 2-4 kHz pocket (-2.5 dB) on BGM
sf.write('build/bgm_raw.wav',bgm,SR,subtype='FLOAT')
subprocess.run(['ffmpeg','-v','error','-y','-i','build/bgm_raw.wav','-af','equalizer=f=3000:t=q:w=0.8:g=-2.5','-c:a','pcm_f32le','build/bgm_eq.wav'],check=True)
bgm,_=sf.read('build/bgm_eq.wav',dtype='float32'); bgm=bgm[:N]
# ticking-clock tension under section A
tick,_=sf.read('public/sfx2/tick2.wav',dtype='float32')
k=0.25
while k<T['s2end']:
    i=int(k*SR); bgm[i:i+len(tick)]+=tick[:N-i]*10**(-34/20)*(1.4 if int(k*2)%2==0 else 1); k+=0.5
# ducking: -20 dB under speech, -13 in gaps, swells in pauses, 0.4s total silence on final pause
db=np.full(N,-13.0)
for l in L: db[(t>=l['s']-.08)&(t<l['e']+.1)]=-20
db[(t>=T['pause1'])&(t<L[2]['s'])]=-11
db[(t>=T['pause2']-.01)&(t<T['isliye']-.0)]=-120
db[(t>=T['isliye'])&(t<T['pq'])]=-24
db[t>=T['pq']]=-17
g=10**(db/20); k_=int(.025*SR); g=np.convolve(g,np.ones(k_)/k_,'same'); g*=np.clip((END-t)/1.0,0,1)
mix+=bgm*g[:,None]
# --- SFX cue sheet (dB)
C=[]
def c(tt,n,d=-14): C.append((tt,n,d))
c(T['upi']+.1,'qr_beep',-15); c(T['open']-.25,'whoosh',-13); c(T['open']+.15,'whoosh2',-14); c(T['hacker']+.25,'glitch2',-14); c(T['hacker']+.25,'laser',-18)
c(T['pause1']+.02,'glitch',-13); c(T['pause1']+.02,'impact',-14); c(T['pause1']+.1,'alarm',-19)
c(T['s1end']-.15,'whoosh2',-14); c(T['d300'],'pop',-15); c(T['d300']+.25,'pop',-16); c(T['mult']+.2,'riser',-18); c(T['d600'],'bigimpact',-13); c(T['d600'],'whoosh',-16)
for k in range(12): c(T['duniya']+.1+k*.11,'mclick',-24)
c(T['lock'],'mclick',-12); c(T['lock']+.03,'click',-15); c(T['taala']-.1,'swoosh',-15); c(T['taala']+.1,'type',-19)
k=T['jismein']
while k<T['lakhon']+.4: c(k,'dtick',-20); k+=.07
c(T['lakhon']+.5,'buzz',-14); c(T['lakhon']+.5,'glitch2',-15)
c(T['twist'],'impact',-15); c(T['twist']+.1,'zimmer_riser',-13); c(T['future'],'whoosh',-16); c(T['minutes'],'laser',-13); c(T['tod'],'shatter',-12); c(T['tod'],'bigimpact',-13); c(T['tod']+.05,'sub_drop',-12)
c(T['nsaLine']-.15,'whoosh2',-14); c(T['nsa'],'stamp',-12); c(T['harvest'],'impact',-14); c(T['decrypt'],'glitch',-16)
c(T['matlab']-.15,'whoosh',-15); c(T['matlab']+.3,'hum',-20); c(T['chura'],'hum',-19); c(T['ten']-.1,'riser',-15); c(T['ten'],'whoosh2',-13); c(T['khol']-.35,'groan',-13); c(T['khol'],'bigimpact',-13); c(T['khol'],'glitch2',-15)
c(T['s3end']-.1,'swoosh',-15); c(T['badal'],'shatter',-20); c(T['medical']-.1,'scan_sweep',-15); c(T['wahi'],'buzz',-17); c(T['wahi'],'impact',-16)
c(T['pq']-.02,'sub_drop',-7); c(T['pq'],'chime',-13); c(T['pq'],'bigimpact',-16)
fx=np.zeros((N,2),np.float32)
cache={}
for tt,n,d in C:
    if n not in cache:
        f=[x for x in os.listdir('public/sfx2') if x.startswith(n+'.')][0]; s=load('public/sfx2/'+f); s/=max(1e-6,np.abs(s).max()); cache[n]=s
    s=cache[n]*10**(d/20); i=int(tt*SR)
    if i<0: s=s[-i:]; i=0
    L_=min(len(s),N-i); fx[i:i+L_]+=s[:L_]
m=np.ones(N); m[(t>=T['pause2']-.03)&(t<T['isliye']-.02)]=0; m=np.convolve(m,np.ones(int(.03*SR))/int(.03*SR),'same')
mix+=fx*m[:,None]
sf.write('build/mix_pre.wav',mix,SR,subtype='FLOAT')
subprocess.run(['ffmpeg','-v','error','-y','-i','build/mix_pre.wav','-af','alimiter=limit=0.89:level=false,loudnorm=I=-13.8:TP=-1:LRA=9:linear=true','-ar','48000','-c:a','pcm_s24le','build/mix_final.wav'],check=True)
r=subprocess.run(['ffmpeg','-hide_banner','-i','build/mix_final.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
print([x.strip() for x in r.splitlines()[-12:] if 'I:' in x or 'Peak:' in x], 'sfx', len(C), 'END', END)
x,_=sf.read('build/mix_final.wav'); x=x.mean(1)
for a,b,n in [(T['pause2']+.03,T['isliye']-.03,'final pause'),(30,31,'speech'),(T['pq']+.1,T['pq']+.6,'drop')]:
    s=x[int(a*SR):int(b*SR)]; print(n, round(20*np.log10(np.sqrt(np.mean(s**2))+1e-9),1),'dB')
