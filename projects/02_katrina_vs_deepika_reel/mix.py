import numpy as np, soundfile as sf, json, subprocess
SR=48000
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32).reshape(-1,2).copy()
TL=json.load(open('build/timeline.json'));C=json.load(open('build/cues.json'))
D=TL['duration'];N=int(D*SR)+SR
def env_seg(n,fi,fo):
    e=np.ones(n);a=int(fi*SR);b=int(fo*SR)
    if a: e[:a]=np.linspace(0,1,a)
    if b: e[-b:]*=np.linspace(1,0,b)
    return e[:,None]
mus=np.zeros((N,2),np.float32)
g=load('music/m404.mp3')
def place(buf,x,at,gain=1.0):
    i=int(at*SR);j=min(len(buf),i+len(x))
    if j>i: buf[i:j]+=x[:j-i]*gain
# main: 0 -> 94.95
a=g[:int(95.25*SR)]*env_seg(int(95.25*SR),0.05,0.3); place(mus,a,0)
# dips before reveals
for t0,t1 in [(24.25,24.59),(45.45,45.83),(42.6,43.1)]:
    i,j=int(t0*SR),int(t1*SR); mus[i:j]*=np.linspace(1,.15,j-i)[:,None]
# return for ending 98.1 -> end, from section at 40s
L=int((D-98.1+.5)*SR); b=g[int(40*SR):int(40*SR)+L]*env_seg(L,0.35,1.6); place(mus,b,98.1)
# soft pad under 'kadwa sach' (synth)
t=np.arange(int(3.4*SR))/SR; pad=sum(np.sin(2*np.pi*f*t)*.05 for f in (110,164.8,220,261.6))
pad*=np.minimum(1,t/0.6)*np.minimum(1,(3.4-t)/0.8); place(mus,np.stack([pad,pad],1).astype(np.float32),94.85)
sf.write('build/music.wav',mus,SR)
# sfx
sfxb=np.zeros((N,2),np.float32); cache={}
for t0,name,vol in C['sfx']:
    if name not in cache:
        x=load(f'sfx/{name}.mp3')
        if name=='type': x=x[:int(1.3*SR)]*env_seg(int(1.3*SR),0,.3)
        if name=='bigimpact': x=x[:int(3.5*SR)]*env_seg(int(3.5*SR),0,1.5)
        if name=='impact': x=x[:int(2.5*SR)]*env_seg(int(2.5*SR),0,1.0)
        pk=np.abs(x).max()+1e-6; cache[name]=x/pk*0.7
    if t0<0: t0=0
    place(sfxb,cache[name],max(0,t0-0.02),vol)
sf.write('build/sfx.wav',sfxb,SR); print('ok')
