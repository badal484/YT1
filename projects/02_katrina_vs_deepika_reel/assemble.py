import soundfile as sf, numpy as np, json, re
SR=48000
S=[
('3359',1.37,4.23,[(1.37,2.71,'Katrina Kaif ka beauty brand'),(2.91,4.23,'₹350 crore ka ban gaya.')],0.3),
('3359',4.51,7.87,[(4.51,6.31,'Deepika Padukone ka skincare brand'),(6.62,7.87,'₹5.67 crore par aa gaya.')],0.75),
('3359',8.41,10.13,'Dono India ki biggest superstars hain —',0.12),
('3359',10.52,11.52,'toh farq kahan pada?',0.55),
('3364',1.40,6.95,[(1.40,4.0,'Abhi 15 December 2026 ko Nykaa ne announce kiya'),(4.0,6.95,'ki wo Deepika Padukone ke brand 82°E')],0.06),
('3366',1.82,6.72,[(1.82,4.87,'ka 55% stake kharid rahi hai —'),(5.16,6.72,'up to ₹40.4 crore mein.')],0.3),
('3366',8.47,11.62,'Aur stock exchange filing mein ek shocking number saamne aaya.',0.45),
('3367',1.94,7.30,[(1.94,5.93,'2022 mein Deepika ne 82°E launch kiya aur lagbhag ₹52 crore'),(6.3,7.30,'ki seed funding uthayi.')],0.3),
('3367',7.90,12.32,'FY24 mein company ka turnover tha ₹23.66 crore.',0.3),
('3368',1.43,4.63,'FY25 mein gir kar hua ₹15.16 crore.',0.3),
('3368',4.98,8.21,[(4.98,6.37,'Aur FY26 mein?'),(6.71,8.21,'Sirf ₹5.67 crore.')],0.35),
('3368',8.86,11.03,'Do saal mein 76% crash.',0.6),
('3368',11.92,12.70,'Kyun hua aisa?',0.25),
('3368',13.18,14.64,'Do brutal business mistakes.',0.45),
('3369',1.14,7.39,[(1.14,1.49,'Pehla —'),(1.79,2.99,'Pricing aur Repeat Rate.'),(3.37,7.39,'82°E ne 50 ml moisturizer ₹2,700 mein becha.')],0.3),
('3370',1.24,4.06,'Celebrity ka naam dekh kar log ek baar try kar lete hain —',0.1),
('3370',4.44,5.55,'par repeat nahi karte.',0.3),
('3371',0.86,6.59,[(0.86,3.6,'FY24 mein company ₹1 kamane ke liye'),(3.91,6.59,'₹2.22 kharch kar rahi thi.')],0.25),
('3371',6.96,9.19,'Jaise hi ads kam kiye, sales toot gayi.',0.5),
('3373',1.05,2.68,[(1.05,1.4,'Doosra —'),(1.56,2.68,'Solo D2C')],0.12),
('3373',3.26,4.27,'vs. Distribution.',0.3),
('3373',4.46,10.42,[(4.46,6.48,'Katrina Kaif ne Day 1 se'),(6.95,10.42,'Kay Beauty ko Nykaa ke saath joint venture mein launch kiya.')],0.3),
('3373',10.94,17.68,[(10.94,14.42,'Accessible pricing, aur Nykaa ke 4 crore se zyada customers'),(14.78,17.68,'aur 230+ offline stores ka direct distribution.')],0.45),
('3373',17.97,23.81,'Ab Nykaa wahi 82°E ko 82 East banakar apne distribution engine mein daal rahi hai.',0.9),
('3373',24.63,26.86,'Business ka sabse kadwa sach yaad rakhna:',0.35),
('3373',27.42,32.54,[(27.42,29.35,'Fame aapko pehla customer de sakta hai.'),(29.62,32.54,'Par empire sirf distribution aur repeat purchase banata hai.')],1.6),
]
PRE,POST=0.05,0.12; lead=0.35
audio={}; out=[np.zeros(int(lead*SR),dtype=np.float32)]; t=lead; segs=[]; words=[]
def wt(w): return max(len(re.sub(r'[^\w₹%]','',w)),2)+(3 if re.search(r'\d',w) else 0)
for i,(c,s,e,txt,pause) in enumerate(S):
    if c not in audio: audio[c]=sf.read(f'audio/{c}_48k.wav',dtype='float32')[0]
    a=audio[c]; x=a[int((s-PRE)*SR):int((e+POST)*SR)].copy()
    f=int(0.02*SR); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f)
    off=t+PRE-s; subs=txt if isinstance(txt,list) else [(s,e,txt)]
    for ss,se,tx in subs:
        ws=tx.split(); W=[wt(w) for w in ws]; tot=sum(W); cur=ss
        for w,ww in zip(ws,W):
            d=(se-ss)*ww/tot; words.append(dict(w=w,s=round(cur+off,3),e=round(cur+d+off,3),seg=i)); cur+=d
    segs.append(dict(i=i,start=round(t+PRE,3),end=round(t+PRE+(e-s),3),text=' '.join(z[2] for z in subs)))
    out.append(x); t+=len(x)/SR; out.append(np.zeros(int(pause*SR),dtype=np.float32)); t+=pause
v=np.concatenate(out); sf.write('build/voice_raw.wav',v,SR)
json.dump(dict(duration=round(len(v)/SR,3),segs=segs,words=words),open('build/timeline.json','w'),ensure_ascii=False,indent=1)
print('duration',len(v)/SR)
cur=-1;line=''
for w in words:
    if w['seg']!=cur: print(line); cur=w['seg']; line=f"[{cur}] "
    line+=f"{w['w']}@{w['s']:.2f} "
print(line)
