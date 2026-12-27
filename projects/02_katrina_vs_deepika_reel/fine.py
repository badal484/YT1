import soundfile as sf, numpy as np, sys
def gaps(c,s,e):
    a,sr=sf.read(f'/home/user/v2/audio/{c}.wav',dtype='float32'); s0=max(0,s-.3)
    x=a[int(s0*sr):int((e+.3)*sr)]; h=160; n=len(x)//h
    db=20*np.log10(np.array([np.sqrt(np.mean(x[j*h:(j+1)*h]**2)) for j in range(n)])+1e-6); thr=np.percentile(db,90)-25
    low=db<thr; g=[];j=0
    while j<n:
        if low[j]:
            k=j
            while k<n and low[k]: k+=1
            if (k-j)*.01>=.12: g.append((round(s0+j*.01,2),round(s0+k*.01,2)))
            j=k
        else: j+=1
    print(c,s,e,g)
for c,s,e in [('3359',1.37,7.87),('3359',8.41,12.3),('3364',1.40,6.95),('3366',1.82,6.72),('3366',8.47,11.62),('3367',1.94,7.30),('3367',7.90,12.32),('3368',1.43,14.75),('3369',1.14,7.43),('3370',1.24,5.57),('3371',0.86,9.22),('3373',1.05,10.43),('3373',10.94,23.81),('3373',24.63,32.45)]: gaps(c,s,e)
