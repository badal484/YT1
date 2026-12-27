import soundfile as sf,numpy as np,sys
C={}
for r in sys.argv[1:]:
    c,a,b=r.split(':');a=float(a);b=float(b)
    if c not in C:
        x,sr=sf.read(f'audio/{c}.wav');C[c]=(x if x.ndim==1 else x.mean(1),sr)
    x,sr=C[c];h=int(.02*sr);y=x[int(a*sr):int(b*sr)]
    d=[20*np.log10(np.sqrt(np.mean(y[i*h:(i+1)*h]**2))+1e-9) for i in range(len(y)//h)]
    m=[f'{a+i*.02:.2f}({int(d[i])})' for i in range(2,len(d)-2) if d[i]<=min(d[i-2:i+3]) and d[i]<-30]
    print(r,' '.join(m))
