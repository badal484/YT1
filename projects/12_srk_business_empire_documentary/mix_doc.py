import numpy as np,soundfile as sf,json,subprocess,sys,os
SR=48000;name=sys.argv[1];D=float(sys.argv[2])
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2).copy()
def rms(x):return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
N=int(D*SR)
v=load('build/doc_voice.wav')[:N]
sf.write('build/_v.wav',v,SR);subprocess.run(['ffmpeg','-v','error','-y','-i','build/_v.wav','-af','acompressor=threshold=-20dB:ratio=2.2:attack=8:release=150:makeup=2.5,alimiter=limit=0.95:level=false','build/_v2.wav'],check=True);v=load('build/_v2.wav')[:N]
PLAN={'ch1':[('m594',8.5,0,D,1.5)]}[name]
mus=np.zeros((N,2),np.float32)
for tr,off,t0,t1,g in PLAN:
    x=load(f'music/{tr}.mp3');x=x*10**((-20-rms(x[int(20*SR):int(80*SR)]))/20)
    seg=x[int(off*SR):int((off+t1-t0)*SR)];i=int(t0*SR);mus[i:i+len(seg)]+=seg[:N-i]*10**(g/20)
# envelope: duck to -21dB-ish under voice, swell in pauses (voice-activity based)
f=480;va=np.sqrt((v[:len(v)//f*f,0].reshape(-1,f)**2).mean(1));act=(20*np.log10(va+1e-9)>-40).astype(float)
k=int(.35*100);act=np.convolve(act,np.ones(k*2+1),'same')>0  # hold
target=np.where(act,10**(-7/20),10**(4/20)).astype(np.float32)  # rel gain: voice-on -7dB, pause +2dB
sm=np.zeros_like(target);a=0.0
for i,tg in enumerate(target):a+= (tg-a)*(0.08 if tg<a else 0.03);sm[i]=a
env=np.repeat(sm,f)[:N];env=np.pad(env,(0,N-len(env)),'edge')
mus*=env[:,None]
fo=int(.6*SR);mus[-fo:]*=np.linspace(1,0,fo)[:,None]
C=json.load(open(f'build/{name}_cues.json'));sfx=np.zeros((N,2),np.float32);cache={}
for t0,nm,vol in C['sfx']:
    p=f'sfx/{nm}.wav' if os.path.exists(f'sfx/{nm}.wav') else f'sfx/{nm}.mp3'
    if nm not in cache:
        x=load(p);lim={'type':1.2,'bigimpact':3.0,'impact':1.6,'heartbeat':3.2,'shutter':.8}.get(nm)
        if lim:L=int(lim*SR);x=x[:L].copy();x[-int(.3*SR):]*=np.linspace(1,0,int(.3*SR))[:,None]
        cache[nm]=x/(np.abs(x).max()+1e-6)*10**(-12/20)
    x=cache[nm];i=int(max(0,t0-.01)*SR);j=min(N,i+len(x));sfx[i:j]+=x[:j-i]*vol
mix=v+mus*10**(-12/20)+sfx*0.72
sf.write(f'build/{name}_premix.wav',mix,SR)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'build/{name}_premix.wav','-af','alimiter=limit=0.9:level=false,loudnorm=I=-13:TP=-1:LRA=10','-ar','48000',f'build/{name}_mix.wav'],check=True)
for nm,x in [('voice',v),('music',mus*10**(-12/20)),('sfx',sfx*.72)]:print(nm,round(rms(x[x.any(1)] if x.any() else x),1))
