import numpy as np, soundfile as sf, os, shutil
SR=48000; rng=np.random.default_rng(11); os.makedirs('public/sfx2',exist_ok=True)
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)
def save(n,x): x=x/np.abs(x).max()*0.9; sf.write(f'public/sfx2/{n}.wav',np.stack([x,x],1).astype(np.float32),SR)
def T(d): return np.arange(int(d*SR))/SR
t=T(.35); save('qr_beep',(np.sin(2*np.pi*2400*t)*(t<.09)+np.sin(2*np.pi*3200*t)*((t>.12)&(t<.22)))*np.exp(-t*3))
t=T(1.2); save('alarm',np.sign(np.sin(2*np.pi*880*t))*0.4*(np.sin(2*np.pi*6*t)>0)*np.exp(-t*1.2)+0.3*np.sin(2*np.pi*440*t)*np.exp(-t*1.5))
t=T(.9); f=1800*np.exp(-t*6)+200; save('laser',np.sin(2*np.pi*np.cumsum(f)/SR)*env(len(t),.002,.35)+0.2*rng.normal(0,1,len(t))*env(len(t),.001,.05))
t=T(1.0); f=600+2600*t; save('scan_sweep',np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/1.0)**2*0.6+0.15*rng.normal(0,1,len(t))*np.sin(np.pi*t)**2)
t=T(3.0); y=sum(np.sin(2*np.pi*fq*t+rng.uniform(0,6))*np.exp(-t*(1.2+k*.4))/(k+1) for k,fq in enumerate([880,1320,1760,2217,2640])); save('chime',y*env(len(t),.003,9))
t=T(1.8); f=55+12*np.sin(2*np.pi*.7*t); y=np.sin(2*np.pi*np.cumsum(f)/SR)+0.5*np.sign(np.sin(2*np.pi*np.cumsum(f*1.5)/SR))*0.3; save('groan',y*np.sin(np.pi*t/1.8)+0.2*rng.normal(0,1,len(t))*np.sin(np.pi*t/1.8)*0.3)
t=T(2.6); y=np.sin(2*np.pi*120*t)*(0.5+0.5*np.sin(2*np.pi*9*t))+0.3*np.sin(2*np.pi*240*t); save('hum',y*np.sin(np.pi*t/2.6))
t=T(4.0); f=80+900*(t/4)**2; y=np.sin(2*np.pi*np.cumsum(f)/SR)*0.5+np.sign(np.sin(2*np.pi*np.cumsum(f*0.5)/SR))*0.25+rng.normal(0,1,len(t))*0.25*(t/4)**2
y=np.convolve(y,np.ones(8)/8,'same'); save('zimmer_riser',y*(t/4)**1.5)
t=T(.04); save('tick2',np.sin(2*np.pi*1800*t)*env(len(t),.0005,.006))
t=T(.25); save('mclick',np.sin(2*np.pi*1500*t)*env(len(t),.0003,.012)+0.6*np.sin(2*np.pi*420*t)*env(len(t),.0005,.04)+0.5*rng.normal(0,1,len(t))*env(len(t),.0002,.006))
t=T(.9); y=rng.normal(0,1,len(t))*(np.sin(2*np.pi*50*t)>0)*env(len(t),.002,.4)+0.5*np.sign(np.sin(2*np.pi*100*t))*env(len(t),.002,.3); save('buzz',y)
for s in ['radar_ping','shatter','sub_drop','stamp','dtick']: shutil.copy(f'/home/user/v13/public/sfx/{s}.wav',f'public/sfx2/{s}.wav')
for s in ['whoosh','whoosh2','swoosh','glitch','glitch2','impact','bigimpact','click','type','riser','pop']:
    src=[f for f in os.listdir('/home/user/v13/public/sfx') if f.startswith(s+'.')][0]; shutil.copy('/home/user/v13/public/sfx/'+src,'public/sfx2/'+src)
print(sorted(os.listdir('public/sfx2')))
