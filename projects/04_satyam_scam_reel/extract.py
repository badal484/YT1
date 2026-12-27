import json,subprocess,os,sys,re,concurrent.futures as cf
from plan import BP
name,orient=sys.argv[1],sys.argv[2]   # orient L or P
TL=json.load(open(f'build/{name}_tl.json'))
segs=TL['segs'];D=TL['duration']
def norm(w): return re.sub(r'[^\w₹°%#+.-]','',w.lower())
def wstart(seg,word):
    ws=[w for w in TL['words'] if w['seg']==seg]
    for w in ws:
        if norm(w['w']).startswith(norm(word)): return w['s']
    raise Exception(f'word {word} not in {seg}')
ev=[]
for i,s in enumerate(segs):
    t0=0 if i==0 else s['start']
    if s['id'] in BP:
        for k,(c,o,wd,cx) in enumerate(BP[s['id']]):
            st=t0 if wd is None else wstart(s['id'],wd)-0.05
            ev.append([st,c,o,cx])
out=[]
for i,(st,c,o,cx) in enumerate(ev):
    en=ev[i+1][0] if i+1<len(ev) else D
    if c is None: out.append(dict(t0=st,t1=en,c=None));continue
    out.append(dict(t0=round(st,3),t1=round(en,3),c=c,o=o,cx=cx,n=f'{i:02d}_{c}'))
od=f'frames/{name}'
def run(b):
    if b['c'] is None: return None
    d=b['t1']-b['t0']+0.1; dd=f"{od}/{b['n']}"; os.makedirs(dd,exist_ok=True)
    src=f"broll/{b['c']}.mp4"; dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
    off=b['o']
    if off+d>dur: off=max(0,dur-d-0.05)
    loop=['-stream_loop','-1'] if off+d>dur else []
    base=['ffmpeg','-v','error','-y']+loop+['-ss',str(off),'-i',src,'-t',str(d)]
    if orient=='L': vf='fps=30,scale=1920:1080:flags=lanczos,unsharp=5:5:0.5'
    else:
        cx=b['cx'] if b['cx'] is not None else 437
        vf=f'fps=30,crop=405:720:{cx}:0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.6'
    subprocess.run(base+['-vf',vf,'-q:v','4',f'{dd}/%04d.jpg'],check=True)
    b['frames']=len(os.listdir(dd)); return b['n'],b['frames']
with cf.ThreadPoolExecutor(4) as ex:
    for r in ex.map(run,out):
        if r: print(r,flush=True)
json.dump(out,open(f'build/{name}_broll.json','w'),indent=0)
print('total',len(out))
