# Interleave clips + narration segments into one master timeline with word-level timings.
import json,re
N=json.load(open('src/data/long_narration.json'))['segments']; C={c['file']:c for c in json.load(open('src/data/clips.json'))}
ORDER=['clip_01','seg_01','clip_02','seg_02','clip_03','seg_03','clip_04','seg_04','clip_05','seg_05','clip_06','seg_06','clip_07','seg_07']
GAP_IN=0.35   # clip -> narration
GAP_OUT=0.30  # narration -> clip
def syl(w):
    w=w.lower(); n=len(re.findall(r'[aeiouy]+',w)); d=len(re.findall(r'\d',w))
    return max(1,n+d*1.2)
items=[];words=[];lines=[];t=0.0
for i,k in enumerate(ORDER):
    if k.startswith('clip'):
        d=C[k]['dur']; items.append(dict(id=k,type='clip',s=round(t,3),e=round(t+d,3),label=C[k]['label'])); t+=d
        if i+1<len(ORDER): t+=GAP_IN
    else:
        d=N[k]['dur']; items.append(dict(id=k,type='seg',s=round(t,3),e=round(t+d,3)))
        for li,l in enumerate(N[k]['lines']):
            ws=[w for w in re.split(r'\s+',l['text']) if re.search(r'[\w₹%]',w)]
            wt=[syl(w) for w in ws]; tot=sum(wt); a=t+l['s']; dur=l['e']-l['s']-0.05; acc=0
            lines.append(dict(seg=k,i=li,s=round(a,3),e=round(t+l['e'],3),text=l['text']))
            for w,x in zip(ws,wt):
                words.append(dict(seg=k,line=li,w=w,s=round(a+dur*acc/tot,3),e=round(a+dur*(acc+x)/tot,3))); acc+=x
        t+=d
        if i+1<len(ORDER): t+=GAP_OUT
json.dump(dict(fps=30,duration=round(t+2.5,3),items=items,lines=lines,words=words),open('src/data/long_timeline.json','w'),ensure_ascii=False)
for it in items: print(f"{it['id']:8s} {it['s']:8.2f} {it['e']:8.2f}")
print('total',round(t+2.5,2),'words',len(words))
