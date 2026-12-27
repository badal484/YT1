import numpy as np, soundfile as sf, os, shutil
SR=48000; rng=np.random.default_rng(7)
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/d)
def save(n,x): x=x/np.abs(x).max()*0.9; sf.write(f'public/sfx/{n}.wav',np.stack([x,x],1).astype(np.float32),SR)
t=np.arange(int(1.6*SR))/SR
# radar ping: sine 1.4k with fast decay + 2 echoes
p=np.sin(2*np.pi*1400*t)*env(len(t),.002,.12); y=p.copy()
for k,g in [(0.28,.45),(0.56,.2)]: i=int(k*SR); y[i:]+=p[:len(y)-i]*g
save('radar_ping',y)
# metallic shatter: noise burst + inharmonic partials + tiny glass ticks
n=int(1.4*SR); t=np.arange(n)/SR; y=rng.normal(0,1,n)*env(n,.001,.07)
for f in [2310,3170,4520,5890,7340]: y+=0.35*np.sin(2*np.pi*f*t+rng.uniform(0,6))*env(n,.001,.35*rng.uniform(.5,1))
for _ in range(40):
    i=int(rng.uniform(.02,.9)*SR); L=int(.012*SR); y[i:i+L]+=rng.normal(0,1,L)*np.hanning(L)*rng.uniform(.1,.5)
save('shatter',y)
# sub-bass drop: 55->32 Hz sine sweep w/ click
n=int(2.6*SR); t=np.arange(n)/SR; f=32+23*np.exp(-t/.25); ph=2*np.pi*np.cumsum(f)/SR
y=np.sin(ph)*env(n,.004,.9)+0.3*np.tanh(3*np.sin(ph))*env(n,.004,.4); y[:300]+=rng.normal(0,.6,300)
save('sub_drop',y)
# stamp thud: low thump + paper slap
n=int(.7*SR); t=np.arange(n)/SR; y=np.sin(2*np.pi*(60+80*np.exp(-t/.03))*t)*env(n,.001,.12)+0.5*rng.normal(0,1,n)*env(n,.0005,.025)
save('stamp',y)
# digital tick
n=int(.05*SR); t=np.arange(n)/SR; y=np.sin(2*np.pi*3200*t)*env(n,.0005,.008)+0.3*np.sin(2*np.pi*6400*t)*env(n,.0005,.004)
save('dtick',y)
for s in ['whoosh','whoosh2','swoosh','glitch','glitch2','impact','bigimpact','click','pop','type','riser']:
    src=f'/home/user/v12/sfx/{s}.mp3' if os.path.exists(f'/home/user/v12/sfx/{s}.mp3') else f'/home/user/v12/sfx/{s}.wav'
    shutil.copy(os.path.realpath(src),f'public/sfx/{s}'+os.path.splitext(src)[1])
print(sorted(os.listdir('public/sfx')))
