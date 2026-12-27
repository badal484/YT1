import json,re
tl=json.load(open('src/data/short1_timeline.json'));L=tl['lines'];W=tl['words']
def wt(i,w,n=0):
    c=[x for x in W if x['line']==i and re.sub(r'[^a-z0-9.%+]','',x['w'].lower()).startswith(w.lower())]
    return c[n]['s'] if len(c)>n else L[i]['s']
END=round(L[18]['e']+1.0,2)
SH=[('bars',0,L[4]['e']),('hook',L[4]['e'],L[5]['e']+.07),('doc',L[5]['e']+.07,L[6]['e']+.06),('chart',L[6]['e']+.06,L[7]['e']+.13),
    ('xcard',L[7]['e']+.13,L[8]['e']+.12),('radar',L[8]['e']+.12,L[9]['e']+.15),('quantum',L[9]['e']+.15,L[10]['e']+.14),('locks',L[10]['e']+.14,L[12]['e']+.12),
    ('harvest',L[12]['e']+.12,L[14]['e']+.15),('domino',L[14]['e']+.15,L[16]['e']),('blackout',L[16]['e'],L[17]['s']),('punch',L[17]['s'],END)]
C=[];imp=[]
def c(t,n,v=1.0):C.append([round(t,3),n,v])
def ticks(t,d,v=.5,step=.06):
    k=t
    while k<t+d:c(k,'dtick',v);k+=step
for nm,a,b in SH[1:]:
    if nm not in('blackout','punch'):c(a-.08,'whoosh2',.45)
# bars
for i,w in [(0,'microsoft'),(0,'google'),(1,'meta'),(2,'crowdstrike'),(3,'fortinet'),(4,'palo')]:c(wt(i,w)-.03,'pop',.5)
ticks(wt(0,'9%'),.35,.35);ticks(wt(0,'10.5%'),.4,.35);ticks(wt(1,'6.6%'),.35,.35)
for i,w in [(2,'105%'),(3,'126%'),(4,'153%')]:ticks(wt(i,w),.85,.5);c(wt(i,w)+.86,'impact',.55);imp.append(wt(i,w)+.86)
c(L[2]['s']-.15,'swoosh',.5);c(wt(4,'jump')-.05,'bigimpact',.8);imp.append(wt(4,'jump'))
# hook (PAUSE)
c(L[4]['e']+.02,'glitch',.7);imp.append(L[4]['e']+.02);c(wt(5,'cybersecurity'),'impact',.6);imp.append(wt(5,'cybersecurity'))
# doc
c(wt(6,'2026'),'stamp',.9);imp.append(wt(6,'2026'));c(wt(6,'us'),'pop',.45);c(wt(6,'nsa'),'pop',.5)
# chart
ticks(wt(7,'24'),.8,.4);ticks(wt(7,'24%'),.7,.5);c(wt(7,'24%')+.7,'impact',.6);imp.append(wt(7,'24%')+.7);c(wt(7,'nasdaq'),'swoosh',.45)
# x card
c(SH[4][1]+.2,'type',.3);c(wt(8,'purane'),'swoosh',.4);c(wt(8,'safe'),'glitch2',.55);imp.append(wt(8,'nahi'))
# radar
for k in range(3):c(SH[5][1]+.15+k*1.0,'radar_ping',.45)
c(wt(9,'alert'),'radar_ping',.9);c(wt(9,'alert'),'impact',.45);imp.append(wt(9,'alert'))
# quantum
c(L[10]['s']-.3,'riser',.4);c(wt(10,'quantum'),'impact',.6);imp.append(wt(10,'quantum'));c(wt(10,'frontier'),'pop',.5)
# locks
for w in ['upi','net','whatsapp','bitcoin']:c(wt(11,w),'pop',.5)
c(wt(11,'locks'),'click',.7);c(wt(11,'locks')+.12,'click',.6);c(wt(12,'quantum')-.4,'riser',.55)
c(wt(12,'tod'),'shatter',1.0);c(wt(12,'tod'),'bigimpact',.7);imp.append(wt(12,'tod'))
# harvest
c(wt(13,'harvest'),'impact',.7);imp.append(wt(13,'harvest'));c(wt(13,'decrypt'),'glitch',.5);c(wt(14,'locked'),'swoosh',.45)
ticks(wt(14,'10'),.9,.4,.09);c(wt(14,'khol'),'click',.7);c(wt(14,'khol'),'glitch2',.5);imp.append(wt(14,'khol'))
# domino
for k in range(20):c(wt(15,'badalna')+k*.05,'click',.22)
imp.append(wt(15,'badalna'));c(wt(16,'upgrade'),'swoosh',.45);c(wt(16,'paisa'),'impact',.7);imp.append(wt(16,'paisa'))
# punchline
c(wt(17,'ai'),'impact',.45);c(wt(18,'usse'),'sub_drop',1.0);c(wt(18,'usse'),'bigimpact',.6);imp.append(wt(18,'usse'))
out=dict(end=END,shots=[dict(n=n,a=round(a,3),b=round(b,3)) for n,a,b in SH],sfx=sorted(C),impacts=sorted(round(x,3) for x in imp),
         pauses=[[L[4]['e'],L[5]['s']],[L[16]['e'],L[17]['s']]])
json.dump(out,open('src/data/cues.json','w'),indent=1);print(len(C),'sfx',len(imp),'impacts','end',END);[print(s) for s in out['shots']]
