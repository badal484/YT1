import numpy as np,soundfile as sf,json,subprocess,os
SR=48000
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2).copy()
def rms(x):return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
v=load('build/doc110_voice.wav');tl=json.load(open('build/doc110_tl.json'));D=tl['duration']+0.4;N=int(D*SR);v=np.pad(v,((0,max(0,N-len(v))),(0,0)))[:N]
M={s['id']:s['start'] for s in tl['segs'] if s['id'].startswith('#')}
# (track, offset, t0, t1, gain dB)
PLAN=[('m594',8.5,0,M['#CH2'],1.5),('m22',0,M['#CH2'],M['#CH3'],2.5),('m32',0,M['#CH3'],M['#CH5'],0),
      ('m31',0,M['#CH5'],M['#CH6'],0),('m601',0,M['#CH6'],M['#CH7'],0),('m597',0,M['#CH7'],M['#CH8'],1),('m471',0,M['#CH8'],D,0.5)]
XF=1.2;mus=np.zeros((N,2),np.float32)
for k,(tr,off,t0,t1,g) in enumerate(PLAN):
    x=load(f'music/{tr}.mp3');x=x*10**((-20-rms(x[int(10*SR):int(70*SR)]))/20)
    a=max(0,t0-XF/2);b=min(D,t1+XF/2);L=int((b-a)*SR);x=x[int(off*SR):]
    while len(x)<L:  # loop with crossfade
        c=int(2*SR);y=x[-c:]*np.linspace(1,0,c)[:,None]+x[int(4*SR):int(4*SR)+c]*np.linspace(0,1,c)[:,None];x=np.concatenate([x[:-c],y,x[int(4*SR)+c:]])
    seg=x[:L].copy();fi=int((XF if k else .3)*SR);seg[:fi]*=np.linspace(0,1,fi)[:,None];fo=int((XF if k<len(PLAN)-1 else 2.5)*SR);seg[-fo:]*=np.linspace(1,0,fo)[:,None]
    i=int(a*SR);mus[i:i+L]+=seg[:N-i]*10**(g/20)
f=480;va=np.sqrt((v[:len(v)//f*f,0].reshape(-1,f)**2).mean(1));act=(20*np.log10(va+1e-9)>-40).astype(float)
act=np.convolve(act,np.ones(71),'same')>0
target=np.where(act,10**(-8/20),10**(3/20)).astype(np.float32);sm=np.zeros_like(target);a=0.0
for i,tg in enumerate(target):a+=(tg-a)*(0.08 if tg<a else 0.03);sm[i]=a
env=np.repeat(sm,f);env=np.pad(env,(0,max(0,N-len(env))),'edge')[:N];mus*=env[:,None]
C=json.load(open('build/doc_cues.json'));sfx=np.zeros((N,2),np.float32);cache={}
for t0,nm,vol in C['sfx']:
    p=f'sfx/{nm}.wav' if os.path.exists(f'sfx/{nm}.wav') else f'sfx/{nm}.mp3'
    if nm not in cache:
        x=load(p);lim={'type':1.2,'bigimpact':3.0,'impact':1.6,'heartbeat':3.2,'shutter':.8,'riser':2.5}.get(nm)
        if lim and len(x)>lim*SR:L=int(lim*SR);x=x[:L].copy();x[-int(.3*SR):]*=np.linspace(1,0,int(.3*SR))[:,None]
        cache[nm]=x/(np.abs(x).max()+1e-6)*10**(-12/20)
    x=cache[nm];i=int(max(0,t0-.01)*SR);j=min(N,i+len(x));sfx[i:j]+=x[:j-i]*vol
mix=v+mus*10**(-12/20)+sfx*0.62
sf.write('build/doc_premix.wav',mix,SR)
subprocess.run(['ffmpeg','-v','error','-y','-i','build/doc_premix.wav','-af','alimiter=limit=0.9:level=false,loudnorm=I=-14:TP=-1:LRA=11','-ar','48000','build/doc_mix.wav'],check=True)
for nm,x in [('voice',v),('music',mus*10**(-12/20)),('sfx',sfx*.62)]:print(nm,round(rms(x[np.abs(x).max(1)>1e-4]),1))
print('dur',D)
