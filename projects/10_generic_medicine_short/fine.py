import soundfile as sf, numpy as np, sys
def gaps(c,s,e):
    a,sr=sf.read(f'/home/user/v10/audio/{c}.wav',dtype='float32'); s0=max(0,s-.3)
    x=a[int(s0*sr):int((e+.3)*sr)]; h=160; n=len(x)//h
    db=20*np.log10(np.array([np.sqrt(np.mean(x[j*h:(j+1)*h]**2)) for j in range(n)])+1e-6); thr=np.percentile(db,90)-25
    low=db<thr; g=[];j=0
    while j<n:
        if low[j]:
            k=j
            while k<n and low[k]: k+=1
            if (k-j)*.01>=.1: g.append((round(s0+j*.01,2),round(s0+k*.01,2)))
            j=k
        else: j+=1
    print(c,s,e,g)
for a in sys.argv[1:]:
    c,s,e=a.split(':'); gaps(c,float(s),float(e))
