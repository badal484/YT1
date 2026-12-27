import soundfile as sf,numpy as np,json,re,sys
sys.path.insert(0,'/home/user/v12');import importlib,segs;importlib.reload(segs);from segs import L
SR=48000;F=SR//100;SIL=-44
A={};R={}
for c in ['3533','3534']:
    x=sf.read(f'enh/{c}.wav',dtype='float32')[0];A[c]=x
    R[c]=20*np.log10(np.sqrt((x[:len(x)//F*F].reshape(-1,F)**2).mean(1))+1e-9)
room=A['3533'][int(13.9*SR):int(14.6*SR)] if False else None
def fr(t):return int(round(t*100))
NOSNAP=set([('3533', 135.37), ('3533', 172.04), ('3534', 234.23), ('3534', 260.8), ('3533', 371.32), ('3533', 405.11), ('3533', 493.57), ('3533', 581.78), ('3534', 28.47), ('3534', 56.66), ('3534', 118.4), ('3534', 221.71), ('3534', 292.82), ('3534', 307.77), ('3534', 333.9), ('3534', 356.25), ('3534', 380.37), ('3534', 476.22), ('3534', 494.06), ('3534', 500.86), ('3534', 602.9), ('3533', 440.97)])|{('3533',96.72)}|set([('3533', 464.14), ('3534', 116.35), ('3534', 468.69), ('3534', 579.41), ('3534', 62.7)])
def snap_end(c,e):
    if (c,round(e,2)) in NOSNAP:return e
    r=R[c];i=fr(e);lo,hi=i-3,i+4;j=lo+int(np.argmin(r[lo:hi]))
    if r[j]<SIL:
        k=j
        while k<j+12 and r[k+1]<SIL:k+=1
        return (k+1)/100
    return (j+.5)/100
def snap_start(c,s):
    r=R[c];i=fr(s);lo,hi=i-4,i+3;j=lo+int(np.argmin(r[lo:hi]))
    if r[j]<SIL:
        k=j
        while k>j-8 and r[k-1]<SIL:k-=1
        return k/100
    return (j+.5)/100
def squeeze(c,s,e,mx=.42,to=.30):
    "split piece into voiced chunks, compress long internal silences"
    r=R[c];a,b=fr(s),fr(e);sil=r[a:b]<SIL;out=[];i=0;cur=a
    runs=[];k=0
    while k<len(sil):
        if sil[k]:
            m=k
            while m<len(sil) and sil[m]:m+=1
            if (m-k)/100>mx and k>0 and m<len(sil):runs.append((a+k,a+m))
            k=m
        else:k+=1
    segs=[];st=a
    for p,q in runs:
        mid=(p+q)/2;h=to*100/2
        segs.append((st,int(mid-h)));st=int(mid+h)
    segs.append((st,b));return [(p/100,q/100) for p,q in segs],sum((q-p)/100-to for p,q in runs)
# room tone: quietest 0.6s in 3533
r=R['3533'];w=60;cs=np.convolve(r,np.ones(w)/w,'valid');j=int(np.argmin(cs[500:30000]))+500
ROOM=A['3533'][j*F:(j+w)*F].copy()
def tone(d):
    n=int(d*SR);t=np.tile(ROOM,n//len(ROOM)+2)[:n].copy();return t
XF=int(.012*SR)
def join(out,y):
    if not len(out):return y
    a=out[-XF:]*np.linspace(1,0,XF);b=y[:XF]*np.linspace(0,1,XF)
    return np.concatenate([out[:-XF],a+b,y[XF:]])
def wt(w):return max(len(re.sub(r'[^\w₹%$]','',w)),2)+(3 if re.search(r'\d',w) else 0)
out=np.zeros(0,np.float32);segs_=[];words=[];rep=[]
for i,c,s,e,txt,pause in L:
    if not c:
        y=tone(pause);out=join(out,y) if len(out) else y;t=len(out)/SR;segs_.append(dict(id=i,start=round(t-pause,3),end=round(t,3),silent=True));continue
    s2,e2=snap_start(c,s),snap_end(c,e);rep.append((i,s,s2,e,e2))
    chunks,saved=squeeze(c,s2,e2)
    t0=len(out)/SR-(XF/SR if len(out) else 0)
    piece=np.zeros(0,np.float32)
    for p,q in chunks:piece=join(piece,A[c][int(p*SR):int(q*SR)].copy())
    out=join(out,piece);t1=len(out)/SR
    ws=txt.split();W=[wt(x) for x in ws];tot=sum(W);cur=t0+.02
    for x,ww in zip(ws,W):d=(t1-t0-.04)*ww/tot;words.append(dict(w=x,s=round(cur,3),e=round(cur+d,3),seg=i));cur+=d
    segs_.append(dict(id=i,start=round(t0,3),end=round(t1,3),text=txt,src=[c,round(s2,2),round(e2,2)]))
    g=max(pause,.05) if pause<.2 else min(pause,.45)
    out=join(out,tone(g+XF/SR))
v=out;sf.write('build/doc_voice_raw.wav',v,SR)
json.dump(dict(duration=round(len(v)/SR,3),segs=segs_,words=words),open('build/doc_tl.json','w'),ensure_ascii=False,indent=0)
print('dur',round(len(v)/SR,2))
for i,s,s2,e,e2 in rep:
    if abs(s-s2)>.06 or abs(e-e2)>.06:print(' moved',i,s,s2,e,e2)
