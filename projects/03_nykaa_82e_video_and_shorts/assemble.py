import soundfile as sf, numpy as np, json, re, sys
sys.path.insert(0,'/home/user/v3'); from segs import *
SR=48000; PRE,POST=0.04,0.10
def wt(w): return max(len(re.sub(r'[^\w₹%$]','',w)),2)+(3 if re.search(r'\d',w) else 0)
def build(plan,name):
    audio={}; out=[]; t=0; segs=[]; words=[]
    for sid,pause in plan:
        if sid.startswith('#'):
            segs.append(dict(id=sid,start=round(t,3),end=round(t+pause,3),silent=True)); out.append(np.zeros(int(pause*SR),np.float32)); t+=pause; continue
        c,s,e,txt=SEG[sid]
        if c not in audio: audio[c]=sf.read(f'/home/user/v3/enh/{c}.wav',dtype='float32')[0]
        x=audio[c][int((s-PRE)*SR):int((e+POST)*SR)].copy(); f=int(.015*SR); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f)
        off=t+PRE-s; subs=txt if isinstance(txt,list) else [(s,e,txt)]
        for ss,se,tx in subs:
            ws=tx.split(); W=[wt(w) for w in ws]; tot=sum(W); cur=ss
            for w,ww in zip(ws,W):
                d=(se-ss)*ww/tot; words.append(dict(w=w,s=round(cur+off,3),e=round(cur+d+off,3),seg=sid)); cur+=d
        segs.append(dict(id=sid,start=round(t+PRE,3),end=round(t+PRE+e-s,3),text=' '.join(z[2] for z in subs)))
        out.append(x); t+=len(x)/SR; out.append(np.zeros(int(pause*SR),np.float32)); t+=pause
    v=np.concatenate(out); sf.write(f'/home/user/v3/build/{name}_voice_raw.wav',v,SR)
    json.dump(dict(duration=round(len(v)/SR,3),segs=segs,words=words),open(f'/home/user/v3/build/{name}_tl.json','w'),ensure_ascii=False,indent=0)
    print(name,round(len(v)/SR,2))
for n,p in [('long',LONG),('s1',S1),('s2',S2),('s3',S3)]: build(p,n)
