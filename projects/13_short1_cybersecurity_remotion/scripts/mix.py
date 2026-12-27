import numpy as np, soundfile as sf, subprocess, json, sys, os
SR=48000; tag=sys.argv[1]; bgm=sys.argv[2]; out=sys.argv[3]; bgm_off=float(sys.argv[4]) if len(sys.argv)>4 else 0
tl=json.load(open('src/data/short1_timeline.json')); cu=json.load(open('src/data/cues.json'))
def load(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).copy()
N=int(round(cu['end']*SR))+SR//10
mix=np.zeros((N,2),np.float32)
v=load('public/audio/short1_mastered_1.10x.wav'); mix[:len(v)]+=v[:N]
# BGM: loudness-match to -14 LUFS-ish via RMS, loop if needed
b=load(bgm)[int(bgm_off*SR):]
while len(b)<N: b=np.concatenate([b,load(bgm)])
b=b[:N]; rms=np.sqrt(np.mean(b**2)); b*=10**(-14/20)/rms*0.85
db=np.full(N,-30.0)  # default gap level (relative)
t=np.arange(N)/SR
# speech: -20 dB; gaps between lines: -15 dB
db[:]=-15
for l in tl['lines']:
    a,e=l['s']-0.08,l['e']+0.12; db[(t>=a)&(t<e)]=-20
# intro: music swells first 0.0s (voice starts at 0) - keep
p1,p2=cu['pauses']
db[(t>=p1[0])&(t<p1[1])]=-12   # first pause: lift
db[(t>=p2[0]-0.02)&(t<p2[1])]=-120  # 0.4s total silence
fin=[w for w in tl['words'] if w['line']==18 and w['w'].lower().startswith('usse')][0]['s']
db[(t>=p2[1])&(t<fin)]=-26
db[t>=fin]=-17
# smooth gain (40ms), but keep silence edges sharp-ish (15ms)
g=10**(db/20)
k=int(0.03*SR); ker=np.ones(k)/k; g=np.convolve(g,ker,'same')
fade_out=np.clip((cu['end']-t)/1.2,0,1); g*=fade_out
mix+=b*g[:,None]
# SFX
cache={}
for tt,name,vol in cu['sfx']:
    if name not in cache:
        f=[x for x in os.listdir('public/sfx') if x.startswith(name+'.')][0]
        s=load('public/sfx/'+f); s/=max(1e-6,np.abs(s).max()); cache[name]=s
    s=cache[name]*10**(-15/20)*vol
    if name=='sub_drop': s=cache[name]*10**(-6/20)*vol
    i=int(tt*SR); 
    if i<0: s=s[-i:]; i=0
    L=min(len(s),N-i); mix[i:i+L]+=s[:L]
sf.write('build/mix_pre.wav',mix,SR,subtype='FLOAT')
subprocess.run(['ffmpeg','-v','error','-y','-i','build/mix_pre.wav','-af','alimiter=limit=0.89:level=false,loudnorm=I=-14:TP=-1:LRA=9:linear=true','-ar','48000','-c:a','pcm_s24le',out],check=True)
r=subprocess.run(['ffmpeg','-hide_banner','-i',out,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
print(tag,[x.strip() for x in r.splitlines()[-12:] if 'I:' in x or 'Peak:' in x])
