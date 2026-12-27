import subprocess,numpy as np,sys,json
R='public/input/reference.mp4'
def frames(a,b,fps=10):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',R,'-vf',f'fps={fps},scale=48:27','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(r,np.uint8).reshape(-1,27,48,3).astype(np.float32)
ex=np.concatenate([frames(22,22.3,10),frames(109.8,110.1,10),frames(138,138.3,10),frames(713.5,713.8,10)])
def host_score(f):
    # host shot: warm studio; compare to exemplars by normalized correlation
    v=f.reshape(-1);v=(v-v.mean())/(v.std()+1e-6)
    best=0
    for e in ex:
        w=e.reshape(-1);w=(w-w.mean())/(w.std()+1e-6);best=max(best,float((v*w).mean()))
    return best
W=[(1,-1,0,18),(2,22,19,42),(3,71,68,85),(4,109.8,107,118),(5,138,135,164),(6,633,630,647),(7,713.5,710,737)]
out={}
for k,_,a,b in W:
    F=frames(a,b);rows=[]
    prev=None
    for i,f in enumerate(F):
        t=a+i/10;hs=host_score(f);lum=f.mean();cut=0 if prev is None else float(np.abs(f-prev).mean());prev=f
        rows.append((round(t,1),round(hs,2),round(lum),round(cut,1)))
    out[k]=rows
    # print compact: host runs and cuts
    s=''.join('H' if r[1]>0.8 else ('.' if r[2]<8 else '-') for r in rows)
    print(f'clip{k} {a}-{b}'); 
    for j in range(0,len(s),100): print(f'  {a+j/10:7.1f} {s[j:j+100]}')
    print('  cuts:',[r[0] for r in rows if r[3]>25])
json.dump(out,open('build/hostscan.json','w'))
