import sys,json,numpy as np,soundfile as sf
x,sr=sf.read(sys.argv[1]);x=x.mean(1) if x.ndim>1 else x;F=sr//30;n=len(x)//F
r=np.sqrt((x[:n*F].reshape(n,F)**2).mean(1));db=20*np.log10(r+1e-9)
v=np.clip((db+50)/40,0,1);sm=np.copy(v)
for i in range(1,n):sm[i]=max(v[i],sm[i-1]*0.82)
json.dump({'fps':30,'frames':n,'rms':[round(float(a),3) for a in sm]},open(sys.argv[2],'w'));print(sys.argv[2],n)
