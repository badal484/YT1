import json,subprocess,os,concurrent.futures as cf
# name, id, src_off, t0, t1, mode, cropx
B=[('a',52030,1.0,0.0,3.55,'full',437),('b',45160,0.0,3.55,7.75,'full',437),('c',23578,8.0,7.75,9.95,'full',300),
('e',42136,0.0,11.6,17.4,'fullv',0),('f',46755,0.0,17.4,22.7,'card',160),('g',46977,4.0,22.7,26.4,'card',160),
('h',18305,1.0,26.4,32.3,'full',437),('i',47016,2.0,32.3,44.6,'full',437),
('m',45160,0.0,50.9,56.6,'card',160),('n1',50417,0.5,57.5,60.75,'card',160),('n2',33462,6.0,60.75,62.3,'card',160),
('o',18296,0.5,62.3,68.35,'card',160),('p',42133,0.5,68.35,71.2,'fullv',0),('r',52030,5.0,74.7,81.15,'full',437),
('s',31086,0.0,81.15,88.45,'card',160),('t1',45848,2.0,88.45,91.5,'card',160),('t2',31346,1.0,91.5,94.95,'card',160),
('v1',23597,8.0,98.1,100.45,'card',200),('v2',25516,0.0,100.45,105.2,'card',160)]
def run(b):
    n,i,off,t0,t1,mode,cx=b; d=t1-t0+0.1; od=f'frames/{n}'; os.makedirs(od,exist_ok=True)
    src=f'broll/{i}.mp4'; dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
    loop=['-stream_loop','-1'] if off+d>dur else []
    base=['ffmpeg','-v','error','-y']+loop+['-ss',str(off),'-i',src,'-t',str(d)]
    if mode=='full': vf=f'fps=30,crop=405:720:{cx}:0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.6'
    elif mode=='fullv': vf='fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920'
    else: vf=f'fps=30,crop=960:720:{cx}:0'
    subprocess.run(base+['-vf',vf,'-q:v','3',f'{od}/%04d.jpg'],check=True)
    if mode=='card':
        subprocess.run(base+['-vf','fps=30,scale=-2:640,crop=360:640,boxblur=18:2,eq=brightness=-0.08','-q:v','5',f'{od}/bg%04d.jpg'],check=True)
    return n,len([f for f in os.listdir(od) if f[0].isdigit()])
with cf.ThreadPoolExecutor(4) as ex:
    for r in ex.map(run,B): print(r)
json.dump([dict(n=b[0],id=b[1],t0=b[3],t1=b[4],mode=b[5]) for b in B],open('build/broll.json','w'))
