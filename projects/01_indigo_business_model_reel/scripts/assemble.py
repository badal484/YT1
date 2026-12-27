import soundfile as sf, numpy as np, json, re
SR=48000
# (clip,start,end,[(substart,subend,text)...] or text, pause_after)
S=[
('3340',1.72,5.63,[(1.72,2.62,'Kingfisher doob gayi.'),(2.85,4.12,'Jet Airways band ho gayi.'),(4.35,5.63,'Go First bankrupt ho gayi.')],0.75),
('3340',6.01,8.26,'Par IndiGo aaj bhi hazaaro crore kama rahi hai —',0.16),
('3340',8.66,10.43,'aur iska reason sasti ticket nahi hai.',0.35),
('3340',10.94,15.39,'India mein airline chalana business world ka sabse mushkil kaam maana jaata hai.',0.25),
('3340',15.99,19.91,[(15.99,16.73,'Fuel mehenga hai,'),(16.93,17.77,'taxes zyada hain,'),(18.09,19.91,'aur log sabse sasti ticket dhoondhte hain.')],0.3),
('3340',20.66,21.15,'Phir bhi,',0.2),
('3340',21.66,26.66,[(21.66,22.70,'FY24 mein'),(22.97,23.82,'IndiGo ne'),(24.09,26.66,'₹8,172 crore ka net profit kamaya.')],0.22),
('3340',27.0,27.39,'Kaise?',0.55),
('3344',1.94,6.27,[(1.94,3.62,'Kahani shuru hoti hai 2005 mein.'),(3.87,6.27,'IndiGo ki ek bhi flight abhi tak udi nahi thi —')],0.2),
('3344',6.78,10.82,[(6.78,8.54,'phir bhi unhone Paris Air Show mein'),(8.84,10.82,'100 Airbus planes ka order de diya.')],0.3),
('3344',11.22,12.71,'Logon ko laga ye paagalpan hai.',0.3),
('3344',13.18,16.42,'Par yahan unhone aviation ka sabse bada financial hack use kiya —',0.2),
('3344',16.82,19.68,[(16.82,17.77,'jise kehte hain'),(18.04,19.68,'Sale-and-Leaseback.')],0.5),
('3349',1.62,8.45,[(1.62,5.92,'Simple bhasha mein samjho. Jab aap 100 ya 500 planes ek saath order karte ho,'),(6.23,8.45,'toh Airbus aapko heavy bulk discount deta hai.')],0.3),
('3349',8.95,18.05,[(8.95,13.08,'Delivery ke time, IndiGo wo plane market rate par ek global leasing company ko bech deti hai —'),(13.36,18.05,'aur turant wahi plane 6 se 8 saal ke rent par waapas le leti hai.')],0.35),
('3349',18.52,20.19,'Isse teen cheezein hoti hain:',0.3),
('3349',20.57,26.34,'Pehla — discount aur sale price ke gap se IndiGo ko massive financial advantage aur cash buffer milta hai.',0.3),
('3350',1.43,4.26,'Doosra — 6 se 8 saal baad plane waapas kar diya jaata hai,',0.16),
('3350',4.95,7.52,'usse pehle ki uska heavy maintenance kharcha shuru ho.',0.3),
('3350',8.12,9.79,'Teesra —',0.12),
('3350',10.14,13.12,[(10.14,11.73,'lagbhag saare planes'),(11.9,13.12,'ek hi Airbus A320 family ke hain,')],0.16),
('3350',13.5,17.15,'toh pilot training aur spare parts ka cost aadha reh jaata hai.',0.4),
('3351',1.40,8.71,[(1.40,4.19,'Doosri airlines mehenge planes kharid kar karz mein doob gayi.'),(4.5,8.71,'IndiGo ne plane kharidne se zyada, balance sheet aur bulk buying se paisa banaya.')],0.85),
('3352',1.37,6.56,[(1.37,2.27,'Kabhi kabhi'),(2.48,4.30,'business product bechne se nahi jeeta jaata —'),(4.5,6.56,'business model design karne se jeeta jaata hai.')],1.5),
]
PRE,POST=0.05,0.12
lead=0.5
audio={}
out=[np.zeros(int(lead*SR),dtype=np.float32)]
t=lead; segs=[]; words=[]
def wt(w): return max(len(re.sub(r'[^\w₹]','',w)),2)+ (2 if re.search(r'\d',w) else 0)
for i,(c,s,e,txt,pause) in enumerate(S):
    if c not in audio: audio[c]=sf.read(f'/home/user/indigo/audio/{c}_48k.wav',dtype='float32')[0]
    a=audio[c]; x=a[int((s-PRE)*SR):int((e+POST)*SR)].copy()
    f=int(0.02*SR); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f)
    off=t+PRE-s  # global = local + off
    subs=txt if isinstance(txt,list) else [(s,e,txt)]
    for ss,se,tx in subs:
        ws=tx.split(); W=[wt(w) for w in ws]; tot=sum(W); cur=ss
        for w,ww in zip(ws,W):
            d=(se-ss)*ww/tot; words.append(dict(w=w,s=round(cur+off,3),e=round(cur+d+off,3),seg=i)); cur+=d
    segs.append(dict(i=i,start=round(t+PRE,3),end=round(t+PRE+(e-s),3),text=' '.join(x[2] for x in subs)))
    out.append(x); t+=len(x)/SR
    out.append(np.zeros(int(pause*SR),dtype=np.float32)); t+=pause
v=np.concatenate(out)
sf.write('/home/user/indigo/build/voice_raw.wav',v,SR)
json.dump(dict(duration=round(len(v)/SR,3),segs=segs,words=words),open('/home/user/indigo/build/timeline.json','w'),ensure_ascii=False,indent=1)
print('duration',len(v)/SR)
for s in segs: print(s['i'],s['start'],s['end'],s['text'][:60])
