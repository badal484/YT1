import sys,soundfile as sf,numpy as np
x,sr=sf.read(__import__('os').environ.get('SRC','public/input/raw_voice.wav'),dtype='float32');F=sr//100
r=20*np.log10(np.sqrt((x[:len(x)//F*F].reshape(-1,F)**2).mean(1))+1e-9)
print('noise floor p10',round(np.percentile(r,10),1),'speech p80',round(np.percentile(r,80),1))
for a in sys.argv[1:]:
    s,e=map(float,a.split(':'));i0,i1=int(s*100),int(e*100);seg=r[i0:i1];thr=np.percentile(r,10)+10
    q=seg<thr;out=[];k=0
    while k<len(q):
        if q[k]:
            j=k
            while j<len(q) and q[j]:j+=1
            if j-k>=int(__import__("os").environ.get("MINF","6")):out.append(f'{(i0+k)/100:.2f}-{(i0+j)/100:.2f}')
            k=j
        else:k+=1
    print(a,'gaps:',' '.join(out))
