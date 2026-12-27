import numpy as np, soundfile as sf, json, subprocess, sys
SR=48000
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32).reshape(-1,2).copy()
def rms_db(x): return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
name=sys.argv[1]
TL=json.load(open(f'build/{name}_tl.json'));C=json.load(open(f'build/{name}_cues.json'))
D=TL['duration'];N=int((D+1)*SR)
ST={s['id']:s['start'] for s in TL['segs']}
# music plan: (track, src_offset, t0, t1, gain_db)
PLANS={
 'reel':lambda:[('m369',12,0,ST['b1'],-2),('m318',24,ST['b1']-0.1,ST['k1'],-2),('m676',0,ST['k1']-0.1,ST['e1'],-1),('m370',24,ST['e1']-0.3,D,0)],
 'long':lambda:[('m614',20,0,30.62,0),('m283',0,ST['#CH2']-0.1,ST['#CH3'],0),('m1167',0,ST['#CH3']-0.1,ST['#X2'],-1),('m404',0,ST['#X2']-0.1,ST['#X6'],0),('m184',30,ST['#X6']-0.3,D,1)],
 's1':lambda:[('m283',0,0,D,0)],
 's2':lambda:[('m614',20,0,ST['#Q2'],0),('m1167',0,ST['#Q2']-0.1,ST['#CLIFF']+0.6,-1),('m184',30,ST['#CLIFF']+0.5,D,2)],
 's3':lambda:[('m404',0,0,D,0)],
}
mus=np.zeros((N,2),np.float32);cache={}
for tr,off,t0,t1,g in PLANS[name]():
    if tr not in cache:
        x=load(f'music/{tr}.mp3');cache[tr]=x*10**((-20-rms_db(x[int(10*SR):int(60*SR)]))/20)
    x=cache[tr];L=int((t1-t0+0.6)*SR);seg=x[int(off*SR):int(off*SR)+L]
    if len(seg)<L: seg=np.concatenate([seg,x[int(5*SR):int(5*SR)+L-len(seg)]])
    e=np.ones(len(seg));fi=int(0.25*SR);fo=int(0.6*SR);e[:fi]=np.linspace(0,1,fi);e[-fo:]*=np.linspace(1,0,fo)
    if t0<0.05: e[:fi]=1
    i=int(max(0,t0)*SR);mus[i:i+len(seg)]+=seg*e[:,None]*10**(g/20)
# end fade
fo=int(1.5*SR);mus[int(D*SR)-fo:int(D*SR)]*=np.linspace(1,0,fo)[:,None];mus[int(D*SR):]=0
sf.write(f'build/{name}_music.wav',mus,SR)
sfx=np.zeros((N,2),np.float32);sc={}
for t0,nm,vol in C['sfx']:
    if nm not in sc:
        x=load(f'sfx/{nm}.mp3')
        lim={'type':1.4,'bigimpact':3.0,'impact':2.0,'heartbeat':2.5,'flashes':1.5}.get(nm)
        if lim: L=int(lim*SR);x=x[:L];x[-int(.3*SR):]*=np.linspace(1,0,int(.3*SR))[:,None]
        sc[nm]=x/(np.abs(x).max()+1e-6)*0.6
    x=sc[nm];i=int(max(0,t0-0.02)*SR);j=min(N,i+len(x));sfx[i:j]+=x[:j-i]*vol
sf.write(f'build/{name}_sfx.wav',sfx,SR)
# final mix: duck music under voice
subprocess.run(['ffmpeg','-v','error','-y','-i',f'build/{name}_voice.wav','-i',f'build/{name}_music.wav','-i',f'build/{name}_sfx.wav','-filter_complex',
 '[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[v][vk];'
 '[1:a]volume=0.55[m];[m][vk]sidechaincompress=threshold=0.03:ratio=6:attack=40:release=450:makeup=1[md];'
 '[2:a]volume=0.5[s];[v][md][s]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.95,loudnorm=I=-14:TP=-1.2:LRA=11[o]',
 '-map','[o]','-ar','48000','-c:a','pcm_s16le',f'build/{name}_mix.wav'],check=True)
print('mixed',name)
