// ====================== SCENES ======================
const CX=W/2;
// ---------- COLD OPEN ----------
G('#lead',(r,K,s,e)=>{},{caps:false});

G('c1a',(r,K,s,e)=>{
 const d=T(r,'mono',LP('left:110px;top:96px;font-size:44px;color:#fff;letter-spacing:4px','left:0;right:0;top:300px;text-align:center;font-size:52px;color:#fff;letter-spacing:5px')+';text-shadow:0 2px 14px #000','');
 typeOn(K,d,'15 . 12 . 2026',WT('15','c1a'),18);
 const cl1=T(r,'',LP('left:110px;top:170px','left:0;right:0;top:390px;text-align:center'),'');
 const ch=h(cl1,'chip',`font-size:${LP(26,34)}px;background:rgba(255,255,255,.12);color:#fff;border:2px solid rgba(255,255,255,.35);backdrop-filter:none`,'⏱ Market close · 3:30 PM');
 K.in(cl1,WT('Stock','c1a'),'up',.4);
 const card=T(r,'',LP('left:0;right:0;top:640px;text-align:center','left:0;right:0;top:760px;text-align:center'),'');
 const box=h(card,'serif',`display:inline-block;background:${CREAM};color:${INK};font-size:${LP(64,58)}px;padding:22px 40px 20px;box-shadow:0 30px 60px rgba(0,0,0,.6);transform:rotate(-1deg)`,LP('FSN E-Commerce Ventures Ltd.','FSN E-Commerce<br>Ventures Ltd.'));
 const tF=WT('FSN','c1a');K.in(card,tF,'toss',.5,{r:0});sfx(tF,'swoosh',.5);sfx(WT('15','c1a'),'type',.35);
 K.out(d,e-.15,.15);K.out(cl1,e-.15,.15);
},{dim:.35,tint:'#2a3d6a'});

G('c1b',(r,K,s,e)=>{
 const lh=LP(190,170);const n=logo(r,'nykaa',lh,null,`left:${CX-lh*1.5}px;top:${LP(385,705)}px;filter:drop-shadow(0 10px 30px rgba(0,0,0,.7))`);
 const t0=WT('Nykaa','c1b');K.in(n,t0-.08,'slam',.35);shakeAt(t0+.05,10,.25);sfx(t0-.05,'impact',.35);
 const c=scrib(r,'circle',LP(CX-430,CX-420),LP(330,650),860,LP(300,280),'#fff',7,3);draw(K,c,t0+.15,.45);
 const nt=T(r,'hand',`${LP('left:1260px;top:300px','left:620px;top:590px')};font-size:${LP(64,60)}px;color:#fff;transform:rotate(-6deg)`,'= same company');write(K,nt,t0+.35,.5);
},{dim:.62,caps:true,tint:'#6a1f45'});

G('c1c',(r,K,s,e)=>{
 const pw=LP(900,880),pp=paper(r,`left:${CX-pw/2}px;top:${LP(150,330)}px;width:${pw}px;height:${LP(860,980)}px;padding:56px 60px;transform-origin:50% 100%`);
 h(pp,'mono',`font-size:24px;color:#555;letter-spacing:2px`,'TO: BSE LTD. / NATIONAL STOCK EXCHANGE OF INDIA LTD.');
 h(pp,'mono',`margin-top:34px;font-size:40px;line-height:1.15;color:${INK}`,'Disclosure under Regulation 30 of SEBI (LODR) Regulations, 2015');
 h(pp,'',`margin-top:26px;height:4px;background:${INK};width:60%`);
 for(let i=0;i<9;i++)h(pp,'',`margin-top:${i==4?40:22}px;height:13px;border-radius:6px;background:#cfc8b8;width:${92-rnd(i+3)*38}%`);
 const tC=WT('corporate','c1c');K.in(pp,s,'rise',.55,{r:-2});sfx(s,'swoosh',.45);
 const st=stamp(r,'FILED',RED,`left:${LP(CX+170,CX+90)}px;top:${LP(690,1030)}px;font-size:${LP(96,90)}px;transform:rotate(-12deg)`);
 const tf=WT('file','c1c');K.in(st,tf,'slam',.3,{r:-12});sfx(tf,'impact',.4);shakeAt(tf+.05,8,.2);
},{dim:.5});

G(['c1d','c1e'],(r,K,s,e)=>{
 const cut=cutout(r,DEE,LP('left:1180px;top:150px;width:720px','left:330px;top:250px;width:760px'));K.in(cut,WT('Deepika','c1d')-.1,'right',.6);
 const cw=LP(1060,960),card=paper(r,`left:${LP(110,60)}px;top:${LP(190,820)}px;width:${cw}px;padding:40px 48px 46px;background-color:#f7f4ec`);
 h(card,'inter',`font-size:22px;letter-spacing:3px;color:${RED};font-weight:800`,'MARKETS &nbsp;·&nbsp; <span style="color:#666">15 DEC 2026, 3:47 PM</span>');
 const hd=h(card,'serif',`position:relative;margin-top:18px;font-size:${LP(62,56)}px;line-height:1.12;color:${INK}`,'');
 hd.innerHTML='Nykaa to acquire <span id="hl" style="position:relative;white-space:nowrap"><i class="hlb"></i><span style="position:relative">55% controlling stake</span></span> in Deepika Padukone’s skincare brand 82°E';
 const hlb=hd.querySelector('.hlb');hlb.style.cssText='position:absolute;left:-6px;right:-6px;top:12%;bottom:4%;background:rgba(255,210,30,.85);transform-origin:0 50%;transform:scaleX(0);border-radius:6px';
 h(card,'inter',`margin-top:22px;font-size:26px;color:#555;font-weight:500`,'Deal value up to ₹40.4 crore, all-cash');
 K.in(card,WT('Headline','c1d')-.05,'toss',.55,{r:LP(-1.5,1)});sfx(WT('Headline','c1d')-.1,'swoosh',.5);
 const t55=WT('55%','c1d');K.fn(t=>{hlb.style.transform=`scaleX(${Ez.out(P(t,t55,.5))})`});sfx(t55,'pop',.4);
 const st=stamp(r,'ACQUISITION',GOLD,`left:${LP(560,300)}px;top:${LP(760,1240)}px;font-size:${LP(70,64)}px;transform:rotate(-8deg);background:rgba(0,0,0,.35)`);
 const tk=WT('kharid','c1e');K.in(st,tk,'slam',.3,{r:-8});sfx(tk,'impact',.35);shakeAt(tk+.04,8,.2);
 srcNote(r,'Source: Nykaa disclosure to stock exchanges');
},{dim:.55,tint:'#5a2340'});

G('c1f',(r,K,s,e)=>{
 const u=T(r,'inter c',`top:${LP(250,420)}px;font-size:${LP(44,46)}px;letter-spacing:10px;color:#fff`,'UP TO');K.in(u,s,'down',.35);
 const n=T(r,'anton c sh',`top:${LP(320,500)}px;font-size:${LP(300,240)}px;color:${GOLD};white-space:nowrap`,'');
 const t0=WT('₹40.4','c1f');K.in(n,t0-.1,'zoom',.4);count(K,n,0,40.4,t0-.1,.7,v=>'₹'+v.toFixed(1)+' CR');sfx(t0,'impact',.5);shakeAt(t0+.6,12,.3);punch(t0,1.06);
 const st=stamp(r,'ALL CASH',GREEN,`left:${LP(CX+250,CX+40)}px;top:${LP(660,800)}px;font-size:${LP(84,80)}px;transform:rotate(-9deg);background:rgba(0,0,0,.45)`);
 const tc=WT('cash','c1f');K.in(st,tc,'slam',.3,{r:-9});sfx(tc,'pop',.6);
 srcNote(r,'Source: Nykaa disclosure to stock exchanges');
},{dim:.55,tint:'#5a4a10'});

G('c1g',(r,K,s,e)=>{
 const fw=LP(600,760),col=T(r,'',`left:${CX-fw/2}px;top:0;width:${fw}px;height:${H}px`,'');
 const items=[];for(let i=0;i<9;i++){const it=h(col,'abs',`left:0;width:${fw}px;top:${i*LP(330,420)}px;height:${LP(290,380)}px;border-radius:22px;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.14)`);
  if(i===3){it.style.background='#f7f4ec';h(it,'serif',`position:absolute;left:36px;right:36px;top:${LP(40,60)}px;font-size:${LP(38,46)}px;color:${INK};line-height:1.15`,'Nykaa to acquire 55% stake in Deepika Padukone’s 82°E');h(it,'inter',`position:absolute;left:36px;bottom:30px;font-size:22px;color:${RED};letter-spacing:2px;font-weight:800`,'MARKETS')}
  else{h(it,'abs',`left:30px;top:30px;width:60%;height:22px;border-radius:11px;background:rgba(255,255,255,.22)`);h(it,'abs',`left:30px;top:70px;width:40%;height:18px;border-radius:9px;background:rgba(255,255,255,.14)`)}items.push(it)}
 const tS=WT('scroll','c1g');
 K.fn(t=>{const base=LP(-260,-380);const sp=lerp(0,LP(2400,3200),Ez.in(P(t,tS-.1,1.2)));const y0=t<s+.3?lerp(H*.4,0,Ez.out(P(t,s,.3))):0;col.style.transform=`translateY(${base-sp+y0}px)`;col.style.filter=t>tS?`blur(${Math.min(10,(t-tS)*14).toFixed(1)}px)`:'';col.style.opacity=t<s?0:1});
 sfx(tS,'whoosh',.5);
 const nt=T(r,'hand',`${LP('left:1330px;top:470px','left:640px;top:1160px')};font-size:${LP(70,64)}px;color:${GOLD};transform:rotate(-5deg)`,'…aur aage.');write(K,nt,tS+.1,.5);
},{dim:.66});

G('c1h',(r,K,s,e)=>{
 bars(s,e+0.2);punch(s,1.0);
 const ln=T(r,'mono',`${LP('left:140px;bottom:200px','left:80px;top:1220px')};font-size:${LP(34,36)}px;color:${GOLD};letter-spacing:1px;text-shadow:0 2px 12px #000`,'');
 typeOn(K,ln,'ANNEXURE A — Details of the target entity',WT('exchange','c1h'),22);sfx(WT('exchange','c1h'),'type',.3);sfx(WT('andar','c1h')-.2,'heartbeat',.65);
},{dim:.25});

G('#X1',(r,K,s,e)=>{
 const pw=LP(1180,960),ph=LP(860,1080),pp=paper(r,`left:${CX-pw/2}px;top:${LP(110,330)}px;width:${pw}px;height:${ph}px;padding:${LP('50px 70px','50px 54px')}`);
 h(pp,'mono',`font-size:22px;color:#6a645a;letter-spacing:2px`,'ANNEXURE A · DETAILS OF TARGET ENTITY');
 h(pp,'mono',`margin-top:16px;font-size:${LP(40,38)}px;color:${INK};line-height:1.15`,'DPKA Universal Consumer Ventures Pvt. Ltd. (82°E) — Turnover');
 h(pp,'',`margin-top:18px;height:3px;background:${INK}`);
 const data=[['FY24',23.66,'#2b2a27'],['FY25',15.16,'#a2541d'],['FY26',5.67,RED]];
 const bx=LP(250,210),maxw=pw-LP(560,420),rowY=LP(220,250),gap=LP(150,170);const els=[];
 data.forEach((d,i)=>{const y=rowY+i*gap;h(pp,'abs mono',`left:${LP(70,54)}px;top:${y+12}px;font-size:${LP(44,42)}px;color:${INK}`,d[0]);
  const b=h(pp,'abs',`left:${bx}px;top:${y}px;height:${LP(80,80)}px;width:${maxw*d[1]/23.66}px;background:${d[2]};transform-origin:0 50%;transform:scaleX(0)`);
  const v=h(pp,'abs mono',`left:${bx+maxw*d[1]/23.66+20}px;top:${y+14}px;font-size:${LP(44,40)}px;color:${d[2]};opacity:0`,'₹'+d[1].toFixed(2)+' Cr');els.push([b,v])});
 const ts=[s+.25,s+1.05,s+1.85];
 els.forEach(([b,v],i)=>{K.fn(t=>{b.style.transform=`scaleX(${Ez.out(P(t,ts[i],.55))})`;v.style.opacity=cl(P(t,ts[i]+.3,.2))});sfx(ts[i],'pop',.45)});
 const c=scrib(pp,'circle',bx-LP(30,24),rowY+2*gap-LP(26,24),maxw*5.67/23.66+LP(340,300),LP(132,128),RED,7,5);draw(K,c,s+2.65,.4);
 const big=T(pp,'marker',`left:${LP(pw-430,pw-400)}px;top:${LP(ph-260,ph-250)}px;font-size:${LP(170,150)}px;color:${RED};transform:rotate(-8deg)`,'-76%');
 K.in(big,s+3.05,'slam',.3,{r:-8});sfx(s+3.0,'bigimpact',.7);shakeAt(s+3.1,18,.4);flashAt(s+3.05,.25);
 
 K.in(pp,s,'rise',.5,{r:LP(.8,-.8)});sfx(s,'swoosh',.4);
 K.fn(t=>{if(t>e-.35)pp.style.opacity=1-P(t,e-.35,.35)});
 srcNote(r,'Source: exchange filing annexure (as narrated)');
},{caps:false,tint:'#5a1a1a'});

function chapter(id,num,title,sub){G(id,(r,K,s,e)=>{
 leak(s-.15,1.1,0);sfx(s,'whoosh2',.4);
 const n=T(r,'anton c',`top:${LP(250,560)}px;font-size:${LP(300,280)}px;color:transparent;-webkit-text-stroke:3px rgba(255,255,255,.35)`,num);K.in(n,s,'zoom',.9);
 const c=T(r,'mono c',`top:${LP(300,600)}px;font-size:${LP(30,32)}px;letter-spacing:12px;color:${GOLD}`,'CHAPTER '+num);K.in(c,s+.1,'up',.4);
 const tt=T(r,'serif c',`top:${LP(380,690)}px;font-size:${LP(96,88)}px;color:#fff;font-style:italic;padding:0 60px`,title);K.in(tt,s+.18,'up',.5);
 if(sub){const sb=T(r,'hand c',`top:${LP(520,LS?0:1010)}px;font-size:${LP(56,60)}px;color:rgba(255,255,255,.8)`,sub);write(K,sb,s+.5,.6)}
 K.fn(t=>{const p=P(t,e-.25,.25);r.style.opacity=1-p});
},{caps:false,tint:'#4a2a10'})}
chapter('#CH2','02','The Celebrity D2C Theory','fame = free marketing?');
chapter('#CH3','03','82°E: Born in India','for the world');

// ---------- CH2 ----------
G('c2a',(r,K,s,e)=>{
 const y=T(r,'anton sh',`${LP('left:120px;top:110px','left:0;right:0;top:300px;text-align:center')};font-size:${LP(150,150)}px;color:#fff`,'2020<span style="color:'+GOLD+'"> → </span>2023');K.in(y,WT('2020','c2a')-.05,'left',.45);
 const sw=T(r,'',LP('left:126px;top:290px','left:0;right:0;top:480px;text-align:center'),'');h(sw,'chip',`font-size:${LP(28,32)}px;background:#fff;color:#000`,'Startup world');K.in(sw,WT('startup','c2a'),'up',.4);
 const tC=WT('Celebrity-led','c2a');
 const st=sticky(r,'CELEBRITY<br>-LED D2C',LP(1180,240),LP(300,640),LP(560,600),LP(84,90));h(st,'tape','left:205px;top:-20px;transform:rotate(4deg)');
 K.in(st,tC-.12,'drop',.4,{r:-5});sfx(tC-.1,'pop2',.7);shakeAt(tC,7,.2);
 const nt=T(r,'hand',`${LP('left:1250px;top:900px','left:300px;top:1270px')};font-size:${LP(60,56)}px;color:#fff;transform:rotate(-3deg)`,'the big theory');write(K,nt,WT('theory','c2a'),.5);
 K.out(y,tC-.2,.25);K.out(sw,tC-.2,.25);
},{dim:.5,tint:'#5a4a10'});

G('c2b',(r,K,s,e)=>{
 const pw=LP(420,420);
 const pos=LP([[230,170,-6],[750,230,3],[1270,160,-3]],[[60,250,-6],[560,430,5],[120,700,-3]]);
 const names=[['Rihanna','Fenty Beauty',RIH,'Rihanna'],['Selena Gomez','Rare Beauty',SEL,'Selena'],['Hailey Bieber','Rhode',HAI,'Hailey']];
 const tB=WT('billion-dollar','c2b'),tI=WT('Investors','c2b');const pols=[];
 names.forEach((nm,i)=>{const [x,y,rot]=pos[i];let pl;
  if(nm[2])pl=polaroid(r,nm[2],nm[0]+' · <b>'+nm[1]+'</b>',x,y,pw,rot);
  else{pl=h(r,'pol',`left:${x}px;top:${y}px;width:${pw}px`);const box=h(pl,'',`width:100%;aspect-ratio:1/1;background:linear-gradient(160deg,#f1d6cf,#d9a9a0);display:flex;flex-direction:column;align-items:center;justify-content:center`);
   h(box,'serif',`font-size:66px;color:#3a1f1c;font-style:italic`,nm[1]);h(box,'mono',`font-size:22px;letter-spacing:4px;color:#5a3a35;margin-top:12px`,'BY '+nm[0].toUpperCase());h(pl,'cap',`font-size:${Math.round(pw*.11)}px`,nm[0]+' · <b>'+nm[1]+'</b>');h(pl,'tape',`left:${pw/2-75}px;top:-22px;transform:rotate(-5deg)`)}
  const t0=WT(nm[3],'c2b')-.1;K.in(pl,t0,'toss',.5,{r:rot});sfx(t0,'shutter',.5);pols.push(pl)});
 pols.forEach((pl,i)=>{const sp=stamp(pl,'$1B+',GREEN,`left:${pw*.2}px;top:${pw*.32}px;font-size:${pw*.24}px;transform:rotate(-14deg);background:rgba(5,20,12,.82);-webkit-mask-image:none`);K.in(sp,tB+i*.18,'slam',.28,{r:-14});sfx(tB+i*.18,'impact',.22)});
 pols.forEach(pl=>K.out(pl,tI-.25,.3,'down'));
 const inv=T(r,'serif',`${LP('left:140px;top:150px','left:70px;top:330px')};font-size:${LP(84,80)}px;color:#fff;font-style:italic;text-shadow:0 4px 30px #000`,'Investors ka logic:');K.in(inv,tI,'up',.45);
 const tA=WT('aaj','c2b');K.out(inv,tA-.15,.2);
 const pain=T(r,'anton sh',`${LP('left:140px;top:150px','left:0;right:0;top:360px;text-align:center')};font-size:${LP(120,112)}px;color:#fff`,LP('No.1 pain of every<br>new consumer brand','No.1 PAIN OF<br>EVERY NEW<br>BRAND'));K.in(pain,tA,'up',.45);
 const tD=WT('dard','c2b');const sc=scrib(r,'under',LP(140,140),LP(400,LS?0:720),LP(520,800),40,RED,10,4);draw(K,sc,tD,.35);
 const q=T(r,'hand',`${LP('left:740px;top:430px','left:620px;top:820px')};font-size:${LP(90,96)}px;color:${GOLD};transform:rotate(-8deg)`,'…?');write(K,q,tD+.2,.4);
},{dim:.55,tint:'#5a2340'});

G('c2c',(r,K,s,e)=>{
 const L=['C','A','C'],X=['Customer','Acquisition','Cost'];const tw=['Customer','Acquisition','Cost'];
 const sp=LP(380,0);
 L.forEach((ch,i)=>{const x=LP(CX-570+i*380,0),y=LP(220,330+i*330);
  const big=T(r,'anton',LS?`left:${x}px;top:${y}px;width:380px;text-align:center;font-size:400px;color:${i==1?GOLD:'#fff'}`:`left:90px;top:${y}px;width:300px;text-align:center;font-size:300px;color:${i==1?GOLD:'#fff'}`,ch);
  const t0=s+.05+i*.12;K.in(big,t0,'slam',.3);sfx(t0,'impact',.25);
  const w=T(r,'inter',LS?`left:${x}px;top:${y+430}px;width:380px;text-align:center;font-size:44px;color:#fff;font-weight:800`:`left:420px;top:${y+110}px;font-size:76px;color:#fff;font-weight:800`,X[i]);
  K.in(w,WT(tw[i],'c2c')-.05,LP('up','left'),.35)});
 punch(WT('Customer','c2c'),1.05);
},{caps:LS,tint:'#5a4a10'});

G('c2d',(r,K,s,e)=>{
 const rows=[['Facebook ads','Facebook','facebook','#1877F2'],['Instagram ads','Instagram','instagram','#E4405F'],['Google ads','Google','google','#fff']];const tK=WT('ki','c2d');
 rows.forEach((rw,i)=>{const y=LP(230+i*170,330+i*190);const row=T(r,'',`${LP('left:180px','left:90px')};top:${y}px;width:${LP(900,900)}px;height:${LP(130,150)}px;border-radius:20px;background:rgba(10,10,14,.72);border:2px solid rgba(255,255,255,.16)`,'');
  logo(row,rw[2],LP(64,70),rw[3],`left:30px;top:${LP(33,40)}px`);h(row,'abs inter',`left:${LP(120,126)}px;top:${LP(36,42)}px;font-size:${LP(50,56)}px;color:#fff;font-weight:800`,rw[0]);
  const v=h(row,'abs anton',`right:120px;top:${LP(28,34)}px;font-size:${LP(70,76)}px;color:${RED}`,'');icon(row,'trending-up',LP(70,76),RED,`right:30px;top:${LP(30,36)}px`,3);
  const t0=WT(rw[1],'c2d')-.05;K.in(row,t0,'left',.4);count(K,v,1,LP(4,4),t0+.1,1.6,x=>x.toFixed(1)+'×');sfx(t0,'pop',.35);K.out(row,tK-.2,.25,'left')});
 const m=T(r,'hand',`${LP('left:1150px;top:360px','left:520px;top:960px')};font-size:${LP(90,86)}px;color:${GOLD};transform:rotate(-6deg)`,'mehenge!');write(K,m,WT('mehenge','c2d'),.45);K.out(m,tK-.2,.25);
 const pf=T(r,'anton c',`top:${LP(330,620)}px;font-size:${LP(240,210)}px;color:#fff;letter-spacing:4px`,'PROFIT');
 const tp=WT('profit','c2d'),tkh=WT('khatam','c2d');K.in(pf,tp-.1,'zoom',.35);
 K.fn(t=>{if(t>tkh){const p=P(t,tkh,.9);pf.style.color=`rgb(255,${Math.round(lerp(255,90,p))},${Math.round(lerp(255,40,p))})`;pf.style.opacity=String(1-p*.8);pf.style.filter=`blur(${(p*6).toFixed(1)}px)`;pf.style.transform+=` translateY(${p*-40}px)`}});
 const sk=scrib(r,'strike',LP(CX-380,CX-350),LP(400,680),LP(760,700),90,RED,14,2);draw(K,sk,tkh-.05,.3);sfx(tkh,'glitch',.35);
},{dim:.55,tint:'#5a1a1a'});

G('c2e',(r,K,s,e)=>{
 const cut=cutout(r,DEE,LP('left:1120px;top:160px;width:760px','left:280px;top:420px;width:820px'));const tS=WT('superstar','c2e');K.in(cut,tS-.2,'right',.6);
 const vc=T(r,'',LP('left:130px;top:120px','left:70px;top:280px'),'');h(vc,'chip',`font-size:${LP(30,34)}px;background:${GOLD};color:#000`,'VCs ka plan');K.in(vc,s,'down',.4);
 const lab=T(r,'inter',`${LP('left:130px;top:250px','left:70px;top:400px')};font-size:${LP(36,38)}px;letter-spacing:4px;color:#fff;font-weight:800`,logoInline('instagram',LP(40,42),'#fff','-0.3em')+'&nbsp; INSTAGRAM FOLLOWERS');
 const n=T(r,'anton sh',`${LP('left:120px;top:300px','left:60px;top:450px')};font-size:${LP(240,220)}px;color:#fff`,'');
 const tF=WT('7–8','c2e');K.in(lab,tF-.15,'up',.35);K.in(n,tF-.15,'zoom',.4);count(K,n,0,8,tF-.1,1.1,v=>v<7.9?(v.toFixed(1)+' CR'):'8 CR<span style="font-size:.5em">+</span>');sfx(tF,'ding',.45);
 for(let i=0;i<12;i++){const hx=LP(160+rnd(i)*700,80+rnd(i)*600),ic=icon(r,'heart',LP(50,56)+rnd(i+4)*30,PINK,`left:${hx}px;top:${LP(560,700)}px`,2.5);const t0=tF+.1+i*.12;
  K.fn(t=>{const p=P(t,t0,1.4);ic.style.opacity=t<t0?0:Math.sin(p*Math.PI);ic.style.transform=`translate(${noise(t*2,i)*30}px,${-p*LP(380,380)}px) scale(${.7+p*.5})`})}
 const tM=WT('marketing','c2e');K.out(lab,tM-.2,.2);K.out(n,tM-.2,.2);
 const tag=T(r,'',`${LP('left:140px;top:280px','left:90px;top:500px')};padding:26px 46px 22px 80px;background:${CREAM};color:${INK};border-radius:14px 60px 60px 14px;transform-origin:20px 50%`,'');
 h(tag,'abs',`left:26px;top:50%;margin-top:-14px;width:28px;height:28px;border-radius:50%;background:#0c0c0c`);
 h(tag,'inter',`font-size:${LP(36,36)}px;letter-spacing:3px;color:#555;font-weight:800`,'MARKETING COST');h(tag,'anton',`font-size:${LP(150,150)}px;color:${INK}`,'₹0');
 K.in(tag,tM-.1,'pop',.4,{r:-4});swing(K,tag,tM,10);sfx(tM,'pop2',.6);
 const fr=stamp(r,'FREE!',GREEN,`left:${LP(520,450)}px;top:${LP(380,620)}px;font-size:${LP(110,110)}px;transform:rotate(-12deg);background:rgba(0,0,0,.4)`);const tfr=WT('free','c2e');K.in(fr,tfr,'slam',.3,{r:-12});sfx(tfr,'impact',.4);shakeAt(tfr+.04,8,.2);
},{dim:.55,tint:'#6a1f45'});

G('c2f',(r,K,s,e)=>{
 const tx=T(r,'hand c',`top:${LP(360,640)}px;font-size:${LP(150,140)}px;color:#fff;text-shadow:0 4px 30px rgba(0,0,0,.8)`,'Sounds logical,<br>right?');write(K,tx,s,.7);
 const ck=scrib(r,'check',LP(CX+400,CX+250),LP(320,560),120,110,GREEN,12,3);draw(K,ck,s+.6,.3);sfx(s+.6,'click',.5);
},{dim:.6,caps:false});

G('c2g',(r,K,s,e)=>{
 punch(WT('badi','c2g'),1.07);
 const a=T(r,'inter c',`top:${LP(300,560)}px;font-size:${LP(48,52)}px;letter-spacing:8px;color:#fff;font-weight:800`,'PAR INDIA MEIN…');K.in(a,s,'up',.4);
 const b=T(r,'anton c',`top:${LP(380,650)}px;font-size:${LP(220,150)}px;color:${RED};text-shadow:0 8px 40px rgba(0,0,0,.6)`,'BADI PROBLEM');const tb=WT('badi','c2g');K.in(b,tb-.05,'slam',.35);sfx(tb,'impact',.45);shakeAt(tb+.05,12,.25);
 const ul=scrib(r,'under',LP(CX-480,CX-430),LP(630,880),LP(960,860),40,'#fff',9,7);draw(K,ul,WT('bhool','c2g')-.2,.4);
},{dim:.6,tint:'#5a1a1a'});

G('c2h',(r,K,s,e)=>{
 const tE=WT('Ek','c2h');
 const a=T(r,'',LP('left:170px;top:300px;width:700px;text-align:center','left:0;right:0;top:330px;text-align:center'),'');icon(a,'eye',LP(130,130),'#fff','position:relative;display:inline-block;left:0',2);
 h(a,'anton',`font-size:${LP(120,120)}px;color:#fff;margin-top:20px`,'AWARENESS');
 const b=T(r,'',LP('left:1050px;top:300px;width:720px;text-align:center','left:0;right:0;top:870px;text-align:center'),'');icon(b,'shopping-cart',LP(130,130),GOLD,'position:relative;display:inline-block;left:0',2);
 h(b,'anton',`font-size:${LP(110,110)}px;color:${GOLD};margin-top:20px;line-height:1.02`,'PURCHASE<br>INTENT');
 const ne=T(r,'anton',LP(`left:${CX-80}px;top:330px;width:160px;text-align:center;font-size:260px;color:${RED}`,`left:0;right:0;top:600px;text-align:center;font-size:240px;color:${RED}`),'≠');
 K.in(a,WT('Awareness','c2h')-.05,'left',.4);K.in(b,WT('Purchase','c2h')-.05,'right',.4);const tal=WT('alag','c2h');K.in(ne,tal-.05,'slam',.3);sfx(tal,'impact',.4);shakeAt(tal+.03,10,.2);
 [a,b,ne].forEach(x=>K.out(x,tE-.2,.2));
 // ticket
 const tk=T(r,'',`left:${LP(CX-330,CX-330)}px;top:${LP(250,520)}px;width:660px;height:300px;transform-origin:50% 50%`,'');
 h(tk,'abs',`inset:0;border-radius:18px;background:${GOLD};-webkit-mask:radial-gradient(circle 34px at 0 50%,transparent 33px,#000 34px) left/51% 100% no-repeat,radial-gradient(circle 34px at 100% 50%,transparent 33px,#000 34px) right/51% 100% no-repeat;box-shadow:0 20px 50px rgba(0,0,0,.5)`);
 h(tk,'abs',`left:450px;top:20px;bottom:20px;border-left:5px dashed rgba(0,0,0,.35)`);
 h(tk,'abs mono',`left:56px;top:46px;font-size:30px;letter-spacing:6px;color:#3a2a00`,'ADMIT ONE · MOVIE');
 h(tk,'abs anton',`left:56px;top:96px;font-size:150px;color:#1a1300`,'₹300');
 icon(tk,'ticket',110,'#3a2a00','left:500px;top:95px',2);
 const t3=WT('₹300','c2h');K.in(tk,t3-.25,'toss',.5,{r:-6});sfx(t3-.2,'swoosh',.5);
 const ck=scrib(r,'check',LP(CX+360,CX+180),LP(560,860),110,100,GREEN,12,5);draw(K,ck,WT('kharid','c2h'),.3);
},{dim:.5,caps:true,tint:'#2a3d6a'});

G('c2i',(r,K,s,e)=>{
 const hb=T(r,'',`left:${CX-LP(150,150)}px;top:${LP(260,480)}px;width:300px;height:300px;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:0 30px 60px rgba(0,0,0,.5)`,'');icon(hb,'heart',170,PINK,'left:65px;top:72px',3);hb.querySelector('svg').style.fill=PINK;
 const tl=WT('like','c2i');K.in(hb,tl-.15,'pop',.45);sfx(tl-.1,'pop',.6);
 const fr=T(r,'anton c',`top:${LP(600,830)}px;font-size:${LP(120,120)}px;color:#fff`,'FREE MEIN');K.in(fr,WT('free','c2i')-.05,'up',.35);
},{dim:.5});

G('c2j',(r,K,s,e)=>{
 const tg=T(r,'',`${LP('left:180px;top:220px','left:200px;top:300px')};padding:30px 56px 26px 100px;background:${CREAM};color:${INK};border-radius:16px 70px 70px 16px;transform-origin:30px 50%`,'');
 h(tg,'abs',`left:34px;top:50%;margin-top:-16px;width:32px;height:32px;border-radius:50%;background:#0c0c0c`);
 h(tg,'inter',`font-size:34px;letter-spacing:3px;color:#666;font-weight:800`,'FACE MOISTURIZER');h(tg,'anton',`font-size:${LP(170,160)}px;color:${INK}`,'₹2,700');
 const tP=WT('₹2,700','c2j');K.in(tg,tP-.3,'pop',.4,{r:-5});swing(K,tg,tP-.1,12);sfx(tP-.25,'pop2',.6);
 const cal=T(r,'',LP('left:1000px;top:250px;width:760px','left:90px;top:780px;width:900px'),'');
 const mo=['JAN','FEB','MAR','APR','MAY','JUN'];const cw=LP(116,140);
 h(cal,'inter',`font-size:${LP(30,34)}px;letter-spacing:4px;color:#fff;font-weight:800;margin-bottom:18px`,'HAR DO MAHINE?');
 const tH=WT('har','c2j');
 mo.forEach((m,i)=>{const c=h(cal,'abs',`left:${i*(cw+10)}px;top:70px;width:${cw}px;height:${cw*1.1}px;border-radius:12px;background:rgba(255,255,255,.92);color:#222;text-align:center;font-family:Inter;font-weight:800;font-size:${LP(28,32)}px;padding-top:14px`,m);
  K.in(c,tH+i*.06,'up',.3);if(i%2==0){const ck=scrib(cal,'circle',i*(cw+10)-8,62,cw+16,cw*1.1+16,RED,6,i+2);draw(K,ck,tH+.5+i*.15,.3)}});
 K.in(cal,tH-.05,'fade',.2);
 const q=T(r,'marker',`${LP('left:1500px;top:560px','left:800px;top:1110px')};font-size:${LP(220,180)}px;color:${GOLD};transform:rotate(8deg)`,'?');const tk=WT('kharidega','c2j');K.in(q,tk,'slam',.3,{r:8});sfx(tk,'impact',.35);
},{dim:.55,tint:'#3a3a12'});

G('c2k',(r,K,s,e)=>{
 const A=T(r,'',LS?`left:0;top:0;width:${W/2}px;height:${H}px;overflow:hidden;background:linear-gradient(150deg,#4a0d2c,#12030b)`:`left:0;top:0;width:${W}px;height:${H/2}px;overflow:hidden;background:linear-gradient(150deg,#4a0d2c,#12030b)`,'');
 const B=T(r,'',LS?`left:${W/2}px;top:0;width:${W/2}px;height:${H}px;overflow:hidden;background:linear-gradient(150deg,#062a1d,#020c08)`:`left:0;top:${H/2}px;width:${W}px;height:${H/2}px;overflow:hidden;background:linear-gradient(150deg,#062a1d,#020c08)`,'');
 cutout(A,DEE,LS?'left:220px;top:180px;width:700px;opacity:.55':'left:480px;top:160px;width:600px;opacity:.55');
 h(A,'abs anton',LS?`left:80px;top:420px;font-size:200px;color:${PINK}`:`left:70px;top:520px;font-size:190px;color:${PINK}`,'HYPE');
 h(A,'abs hand',LS?`left:90px;top:640px;font-size:60px;color:#fff`:`left:80px;top:730px;font-size:60px;color:#fff`,'likes, reels, fans');
 icon(B,'indian-rupee',LS?380:300,'rgba(255,255,255,.12)',LS?'right:60px;top:300px':'right:60px;top:200px',2);
 h(B,'abs anton',LS?`left:90px;top:420px;font-size:150px;color:${GREEN}`:`left:70px;top:120px;font-size:150px;color:${GREEN}`,'ECONOMICS');
 h(B,'abs hand',LS?`left:100px;top:600px;font-size:60px;color:#fff`:`left:80px;top:290px;font-size:60px;color:#fff`,'price, repeat, margin');
 const tH=WT('hype','c2k'),tE=WT('economics','c2k'),tT=WT('takrav','c2k');
 K.in(A,tH-.25,LS?'left':'down',.4);K.in(B,tE-.25,LS?'right':'up',.4);
 const vs=T(r,'anton',`left:${CX-110}px;top:${H/2-110}px;width:220px;height:220px;border-radius:50%;background:${GOLD};color:#000;font-size:110px;text-align:center;line-height:236px;box-shadow:0 0 0 10px #000,0 0 60px ${GOLD}`,'VS');
 K.in(vs,tT-.05,'slam',.35);sfx(tT,'bigimpact',.55);shakeAt(tT+.03,18,.4);flashAt(tT,.3);
 const ln=T(r,'',LS?`left:${CX-4}px;top:0;width:8px;height:${H}px;background:${GOLD}`:`left:0;top:${H/2-4}px;width:${W}px;height:8px;background:${GOLD}`,'');K.in(ln,tE-.1,'fade',.3);
},{tint:'#5a4a10'});

G('#END',(r,K,s,e)=>{
 const nm=CFG.name;
 const t1=nm==='s1'?'FAME ≠ <span style="color:'+GOLD+'">REPEAT ORDER</span>':'FORMULA > <span style="color:'+GOLD+'">FACE</span>';
 const a=T(r,'anton c',`top:${LP(360,640)}px;font-size:${LP(150,120)}px;color:#fff;padding:0 40px`,t1);K.in(a,s,'zoom',.45);sfx(s,'impact',.4);
 const b=T(r,'hand c',`top:${LP(560,900)}px;font-size:${LP(70,72)}px;color:rgba(255,255,255,.85)`,'full breakdown on the channel →');write(K,b,s+.5,.6);
 K.fn(t=>{r.style.opacity=1-P(t,e-.35,.35)});
},{caps:false,tint:'#5a4a10'});

// ---------- CH3 ----------
G('c3a',(r,K,s,e)=>{
 const cw=LP(360,420),cal=T(r,'',`left:${LP(170,CX-210)}px;top:${LP(220,380)}px;width:${cw}px;border-radius:18px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.6);background:#fbfaf6;text-align:center`,'');
 h(cal,'inter',`background:${RED};color:#fff;font-size:${LP(48,56)}px;letter-spacing:6px;padding:16px 0 12px;font-weight:800`,'MAY');
 h(cal,'anton',`font-size:${LP(230,270)}px;color:${INK};padding:16px 0 0`,'05');h(cal,'inter',`font-size:${LP(48,56)}px;color:#555;padding:0 0 24px;letter-spacing:6px;font-weight:800`,'2021');
 K.in(cal,s-.05,'drop',.45,{r:-3});sfx(s,'swoosh',.4);
},{dim:.45});

G('c3b',(r,K,s,e)=>{
 const pw=LP(1000,920),pp=paper(r,`left:${LP(CX-500,80)}px;top:${LP(160,340)}px;width:${pw}px;padding:${LP('60px 70px 70px','56px 54px 64px')};text-align:center;border:3px double #9a8f78;outline:10px solid #efe9dc`);
 h(pp,'mono',`font-size:24px;letter-spacing:6px;color:#6a645a`,'NEW COMPANY · INCORPORATED');
 h(pp,'serif',`margin-top:18px;font-size:${LP(58,50)}px;color:${INK};font-style:italic`,'Certificate of Incorporation');
 h(pp,'',`margin:22px auto 30px;width:40%;height:2px;background:#9a8f78`);
 const nm=h(pp,'mono',`font-size:${LP(44,42)}px;line-height:1.2;color:${INK};min-height:${LP(110,160)}px`,'');typeOn(K,nm,'DPKA UNIVERSAL CONSUMER VENTURES PRIVATE LIMITED',WT('DPKA','c3b'),20);sfx(WT('DPKA','c3b'),'type',.35);
 h(pp,'mono',`margin-top:24px;font-size:26px;color:#6a645a`,'Date of incorporation: 05 May 2021');
 K.in(pp,s,'rise',.5,{r:1});
 const st=stamp(r,'INCORPORATED',RED,`left:${LP(CX+120,CX-60)}px;top:${LP(660,1000)}px;font-size:${LP(70,64)}px;transform:rotate(-10deg)`);const ti=WT('incorporate','c3b');K.in(st,ti,'slam',.3,{r:-10});sfx(ti,'impact',.4);shakeAt(ti+.04,8,.2);
},{dim:.55});

G('c3c',(r,K,s,e)=>{
 const cut=cutout(r,DEE,LP('left:120px;top:140px;width:720px','left:-60px;top:330px;width:760px'));const tD=WT('Deepika','c3c');K.in(cut,tD-.2,'left',.55);
 function nameCard(t0,name,role,x,y){const c=T(r,'',`left:${x}px;top:${y}px`,'');h(c,'anton',`font-size:${LP(84,70)}px;color:#fff;text-shadow:0 4px 24px #000`,name);
  const rl=h(c,'hand',`font-size:${LP(56,52)}px;color:${GOLD};margin-top:6px`,role);K.in(c,t0,'left',.45);const u=scrib(c,'under',0,LP(100,84),LP(420,380),20,GOLD,6,t0);draw(K,u,t0+.25,.35);return c}
 nameCard(tD,'DEEPIKA PADUKONE','co-founder',LP(860,470),LP(330,760));
 nameCard(WT('Jigar','c3c'),'JIGAR K. SHAH','co-founder · businessman',LP(860,470),LP(560,980));
 const cf=T(r,'',LP('left:860px;top:220px','left:470px;top:650px'),'');h(cf,'chip',`font-size:${LP(28,30)}px;background:#fff;color:#000`,'Co-founded by');K.in(cf,s,'down',.4);
},{dim:.6,tint:'#6a1f45'});

G('c3d',(r,K,s,e)=>{
 const y=T(r,'anton sh',`${LP('left:140px;top:160px','left:0;right:0;top:330px;text-align:center')};font-size:${LP(180,170)}px;color:#fff`,'NOV 2022');K.in(y,WT('November','c3d')-.05,'left',.4);
 const ch=T(r,'',LP('left:146px;top:370px','left:0;right:0;top:530px;text-align:center'),'');h(ch,'chip',`font-size:${LP(36,38)}px;background:${GOLD};color:#000`,'Public launch');const tl=WT('launch','c3d');K.in(ch,tl-.05,'pop',.35);
 [tl,tl+.35,tl+.6,WT('naam','c3d')].forEach(x=>{sfx(x,'shutter',.45);flashAt(x,.28,.1)});
},{dim:.45});

G('c3e',(r,K,s,e)=>{
 leak(s-.1,.9,.3);
 const t=T(r,'anton c',`top:${LP(250,580)}px;font-size:${LP(420,360)}px;color:#fff;letter-spacing:6px;text-shadow:0 10px 60px rgba(255,200,80,.35)`,'82°E');K.in(t,s-.04,'slam',.3);sfx(s,'bigimpact',.45);shakeAt(s+.05,14,.3);
},{caps:false,tint:'#6a4a10'});

G('c3f',(r,K,s,e)=>{
 const lx=LP(CX+90,CX+40);
 const ln=T(r,'',`left:${lx}px;top:0;width:4px;height:${H}px;background:repeating-linear-gradient(180deg,${GOLD} 0 22px,transparent 22px 36px);transform-origin:50% 0`,'');
 K.fn(t=>{ln.style.transform=`scaleY(${Ez.io(P(t,s+.1,.8))})`;ln.style.opacity=t<s?0:1});
 const lb=T(r,'mono',`left:${lx+24}px;top:${LP(130,300)}px;font-size:${LP(46,44)}px;color:${GOLD};text-shadow:0 2px 10px #000`,'82.5° E');K.in(lb,s+.5,'left',.4);
 const lb2=T(r,'mono',`left:${lx+24}px;top:${LP(190,360)}px;font-size:${LP(26,28)}px;letter-spacing:3px;color:#fff;text-shadow:0 2px 10px #000`,'IST MERIDIAN');K.in(lb2,s+.65,'left',.4);
 const tv=WT('Born','c3f');
 const bi=T(r,'hand c',`top:${LP(720,1180)}px;font-size:${LP(110,96)}px;color:#fff;text-shadow:0 4px 30px rgba(0,0,0,.9)`,'Born in India, for the world.');write(K,bi,tv-.05,1.1);
},{dim:.3,caps:true,tint:'#1f3a5a'});

G('c3g',(r,K,s,e)=>{
 const ch=T(r,'',LP('left:140px;top:140px','left:0;right:0;top:300px;text-align:center'),'');h(ch,'chip',`font-size:${LP(32,36)}px;background:#fff;color:#000`,'Dec 2022 · Seed round');K.in(ch,s,'down',.4);
 const n=T(r,'anton sh',`${LP('left:130px;top:220px','left:0;right:0;top:400px;text-align:center')};font-size:${LP(260,240)}px;color:${GREEN}`,'');
 const t7=WT('$7.5','c3g');K.in(n,t7-.1,'zoom',.4);count(K,n,0,7.5,t7-.1,.8,v=>'$'+v.toFixed(1)+'M');sfx(t7,'ding',.5);punch(t7,1.05);
 const r2=T(r,'anton sh',`${LP('left:140px;top:500px','left:0;right:0;top:680px;text-align:center')};font-size:${LP(110,100)}px;color:#fff`,'≈ ₹51.9 CR');K.in(r2,WT('₹51.9','c3g')-.1,'up',.4);
 const sf=T(r,'hand',`${LP('left:760px;top:520px','left:620px;top:820px')};font-size:${LP(60,56)}px;color:${GOLD};transform:rotate(-5deg)`,'seed funding');write(K,sf,WT('seed','c3g'),.5);
},{dim:.5,tint:'#1a4a30'});

G(['c3h','c3i'],(r,K,s,e)=>{
 const hd=T(r,'anton',`${LP('left:140px;top:110px','left:80px;top:290px')};font-size:${LP(110,110)}px;color:#fff`,'BACKERS');K.in(hd,WT('Backers','c3h')-.05,'left',.4);
 const L=[['DSG Consumer Partners','DSG','c3h','top consumer VC'],['IDEO Ventures','IDEO','c3i',''],["Deepika’s family office",'family','c3i',''],['UHNI investors','UHNI','c3i','']];
 L.forEach((it,i)=>{const y=LP(260+i*150,450+i*190);const c=paper(r,`left:${LP(150+i*24,80+i*18)}px;top:${y}px;padding:${LP('24px 40px 20px','28px 40px 24px')};transform-origin:0 50%`);
  h(c,'mono',`font-size:${LP(50,48)}px;color:${INK};white-space:nowrap`,it[0]);const t0=WT(it[1],it[2])-.08;K.in(c,t0,'toss',.4,{r:(rnd(i)-.5)*4});sfx(t0,'pop',.4);
  if(it[3]){const n=T(r,'hand',`${LP('left:900px;top:'+(y+10)+'px','left:560px;top:'+(y+100)+'px')};font-size:${LP(56,52)}px;color:${GOLD};transform:rotate(-4deg)`,'← '+it[3]);write(K,n,WT('respected','c3h'),.5)}});
},{dim:.62,tint:'#2a3d6a'});

G('c3j',(r,K,s,e)=>{
 const W3=[['01','Cleanse','Cleanse'],['02','Hydrate','Hydrate'],['03','Protect','Protect']];
 W3.forEach((w,i)=>{const t0=WT(w[2],'c3j')-.06,t1=i<2?WT(W3[i+1][2],'c3j')-.06:e;
  const n=T(r,'mono c',`top:${LP(330,620)}px;font-size:${LP(36,40)}px;letter-spacing:12px;color:${GOLD}`,w[0]);
  const tx=T(r,'serif c',`top:${LP(380,680)}px;font-size:${LP(200,170)}px;color:#fff;font-style:italic;text-shadow:0 6px 40px rgba(0,0,0,.6)`,w[1]);
  K.in(n,t0,'up',.35);K.in(tx,t0,'zoom',.45);if(i<2){K.out(n,t1-.02,.04);K.out(tx,t1-.02,.04)}sfx(t0,'swoosh',.35)});
 const ph=T(r,'inter c',`top:${LP(250,520)}px;font-size:${LP(34,38)}px;letter-spacing:8px;color:rgba(255,255,255,.85)`,'PRODUCT PHILOSOPHY');K.in(ph,s,'down',.35);K.out(ph,WT('Cleanse','c3j')-.1,.1);
},{dim:.4,caps:false,tint:'#1f3a5a'});

G(['c3k','c3l'],(r,K,s,e)=>{
 const hd=T(r,'',LP('left:140px;top:120px','left:0;right:0;top:290px;text-align:center'),'');h(hd,'chip',`font-size:${LP(30,34)}px;background:#fff;color:#000`,'Indian ingredients');K.in(hd,s,'down',.4);
 const I=[['Ashwagandha','Ashwagandha','c3k'],['Turmeric','Turmeric','c3k'],['Patchouli','Patchouli','c3l']];const tko=WT('ko','c3l');
 I.forEach((it,i)=>{const x=LP(170+i*560,100+i*140),y=LP(300+(i%2)*70,420+i*220);const tg=T(r,'',`left:${x}px;top:${y}px;transform-origin:50% 0`,'');
  const box=paper(tg,`position:relative;padding:22px 44px 18px 80px;border-radius:12px`);h(box,'abs',`left:24px;top:50%;margin-top:-14px;width:28px;height:28px;border-radius:50%;background:#2a2a2a`);
  h(box,'hand',`font-size:${LP(86,86)}px;color:#2e5a1c`,it[0]);icon(box,'leaf',50,'#3f7a2a','right:-20px;top:-26px',2.5);
  const t0=WT(it[1],it[2])-.1;K.in(tg,t0,'drop',.45,{r:(i-1)*4});swing(K,tg,t0+.2,6);sfx(t0,'pop2',.45);K.out(tg,tko+.25,.3,'down')});
 K.out(hd,tko+.25,.3);
 const eq=T(r,'anton c',`top:${LP(330,600)}px;font-size:${LP(130,110)}px;color:#fff;line-height:1.05`,'AYURVEDA<br><span style="color:'+GOLD+'">+</span> CLINICAL');
 const tm=WT('modern','c3l');K.in(eq,tm-.05,'zoom',.4);sfx(tm,'impact',.35);
 const fl=icon(r,'flask-conical',LP(120,120),TEAL,LP(`left:${CX+360}px;top:470px`,`left:${CX+250}px;top:520px`),2.5);K.in(fl,WT('clinical','c3l'),'pop',.4);
},{dim:.5,tint:'#1a4a30'});

G('c3m',(r,K,s,e)=>{
 const n=T(r,'anton c',`top:${LP(300,560)}px;font-size:${LP(300,280)}px;color:#fff`,'2');K.in(n,s,'slam',.35);sfx(s,'impact',.35);
 const p=T(r,'inter c',`top:${LP(640,880)}px;font-size:${LP(60,64)}px;letter-spacing:10px;color:${GOLD};font-weight:800`,'PRODUCTS');K.in(p,s+.2,'up',.35);
},{dim:.6});

function productCard(r,K,t0,title,sub,x,y,w){const c=paper(r,`left:${x}px;top:${y}px;width:${w}px;padding:40px 46px 40px;text-align:center`);
 h(c,'mono',`font-size:24px;letter-spacing:6px;color:#7a6f5a`,'82°E');h(c,'serif',`margin-top:12px;font-size:${LP(62,58)}px;color:${INK};line-height:1.08`,title);h(c,'mono',`margin-top:16px;font-size:30px;color:#555`,sub);
 K.in(c,t0,'toss',.5,{r:-2});sfx(t0,'swoosh',.4);return c}
G('c3n',(r,K,s,e)=>{
 productCard(r,K,s,'Ashwagandha<br>Bounce Moisturizer','50 ml',LP(160,90),LP(220,330),LP(780,900));
 const tg=T(r,'',`${LP('left:1050px;top:420px','left:280px;top:880px')};padding:28px 56px 24px 100px;background:${GOLD};color:#111;border-radius:16px 70px 70px 16px;transform-origin:30px 50%`,'');
 h(tg,'abs',`left:34px;top:50%;margin-top:-16px;width:32px;height:32px;border-radius:50%;background:#0c0c0c`);h(tg,'anton',`font-size:${LP(170,160)}px`,'₹2,700');
 const tp=WT('₹2,700','c3n');K.in(tg,tp-.25,'pop',.4,{r:-4});swing(K,tg,tp-.05,12);sfx(tp-.2,'pop2',.6);
 const c=scrib(r,'circle',LP(1020,250),LP(380,840),LP(560,560),LP(270,260),RED,7,9);draw(K,c,tp+.25,.4);
},{dim:.55,tint:'#5a4a10'});

G('c3o',(r,K,s,e)=>{
 productCard(r,K,s,'Patchouli Glow<br>Sunscreen Drops','SPF · drops',LP(160,90),LP(220,330),LP(780,900));
 const st=stamp(r,'PREMIUM TIER',GOLD,`left:${LP(1020,240)}px;top:${LP(460,900)}px;font-size:${LP(96,90)}px;transform:rotate(-8deg);background:rgba(0,0,0,.45)`);
 const tp=WT('premium','c3o');K.in(st,tp-.05,'slam',.3,{r:-8});sfx(tp,'impact',.4);shakeAt(tp+.04,8,.2);
},{dim:.55,tint:'#5a4a10'});

G('c3p',(r,K,s,e)=>{
 const t=T(r,'anton c',`top:${LP(320,600)}px;font-size:${LP(220,190)}px;color:#fff;line-height:.95`,'MASSIVE<br><span style="color:'+GOLD+'">BUZZ</span>');K.in(t,WT('massive','c3p')-.1,'zoom',.4);sfx(WT('massive','c3p'),'impact',.35);
 for(let i=0;i<14;i++){const nm=['heart','message-circle','send','heart'][i%4];const x=LP(100+rnd(i+1)*1700,60+rnd(i+1)*900),y=LP(150+rnd(i+9)*780,300+rnd(i+9)*1000);
  const ic=icon(r,nm,40+rnd(i+3)*40,i%4==0||i%4==3?PINK:'#fff',`left:${x}px;top:${y}px`,2.5);const t0=s+.15+i*.06;K.in(ic,t0,'pop',.35);sfx(t0,'pop2',.12)}
},{dim:.55,caps:true});

G('c3q',(r,K,s,e)=>{
 const n=T(r,'anton sh',`${LP('left:140px;top:170px','left:0;right:0;top:330px;text-align:center')};font-size:${LP(300,280)}px;color:#fff`,'');
 const t3=WT('30+','c3q');K.in(n,t3-.1,'zoom',.4);count(K,n,0,30,t3-.1,.8,v=>Math.round(v)+'<span style="color:'+GOLD+'">+</span>');sfx(t3,'ding',.45);
 const c=T(r,'inter',`${LP('left:150px;top:500px','left:0;right:0;top:640px;text-align:center')};font-size:${LP(56,58)}px;letter-spacing:8px;color:#fff;font-weight:800`,'COUNTRIES');K.in(c,WT('countries','c3q'),'up',.35);
 const m=T(r,'hand',`${LP('left:160px;top:600px','left:0;right:0;top:740px;text-align:center')};font-size:${LP(70,70)}px;color:${GOLD}`,'pehle hi mahine');write(K,m,WT('pehle','c3q'),.5);
 const pl=icon(r,'plane',LP(90,90),'#fff',LP('left:900px;top:300px','left:700px;top:960px'),2);K.fn(t=>{const p=P(t,WT('orders','c3q')-.3,1.2);pl.style.opacity=t<WT('orders','c3q')-.3?0:Math.sin(p*Math.PI);pl.style.transform=`translate(${p*LP(700,300)}px,${-Math.sin(p*Math.PI)*120}px) rotate(${lerp(-10,20,p)}deg)`});
},{dim:.45,tint:'#1f3a5a'});

G('#Q2',(r,K,s,e)=>{
 leak(s-.1,1.0,.2);sfx(s,'whoosh2',.4);
 const q=T(r,'hand c',`top:${LP(400,700)}px;font-size:${LP(120,110)}px;color:#fff;padding:0 60px`,'Par ye brand<br>shuru kaise hua?');write(K,q,s+.05,.7);
 K.fn(t=>{r.style.opacity=1-P(t,e-.2,.2)});
},{caps:false,tint:'#4a2a10'});

G('#CLIFF',(r,K,s,e)=>{
 const a=T(r,'inter c',`top:${LP(250,520)}px;font-size:${LP(52,56)}px;letter-spacing:10px;color:#fff;font-weight:800`,'4 SAAL BAAD…');K.in(a,s,'up',.4);sfx(s,'heartbeat',.7);
 const b=T(r,'anton c',`top:${LP(330,610)}px;font-size:${LP(90,80)}px;color:#fff`,'TURNOVER');K.in(b,s+.4,'up',.4);
 const n=T(r,'anton c',`top:${LP(430,700)}px;font-size:${LP(260,240)}px;color:${RED}`,'₹5.67 CR');K.in(n,s+.75,'slam',.35);sfx(s+.75,'bigimpact',.65);shakeAt(s+.8,16,.35);
 const q=T(r,'hand c',`top:${LP(720,980)}px;font-size:${LP(80,76)}px;color:${GOLD}`,'kya galat hua? → part 2');write(K,q,s+1.5,.6);
 K.fn(t=>{r.style.opacity=1-P(t,e-.3,.3)});
},{caps:false,tint:'#5a1a1a'});

// ---------- CH5: Kay Beauty ----------
G('#X2',(r,K,s,e)=>{
 leak(s-.1,1.0,0);sfx(s,'whoosh2',.4);
 const cut=cutout(r,KAT,LP('left:1180px;top:140px;width:680px','left:420px;top:620px;width:700px'));K.in(cut,s,'right',.6);
 const a=T(r,'serif',`${LP('left:140px;top:300px','left:70px;top:330px')};font-size:${LP(90,82)}px;color:#fff;font-style:italic`,'Toh Katrina ka');K.in(a,s+.1,'up',.4);
 const b=T(r,'anton',`${LP('left:140px;top:420px','left:70px;top:440px')};font-size:${LP(190,170)}px;color:${GOLD}`,'KAY BEAUTY');K.in(b,s+.35,'zoom',.4);sfx(s+.35,'impact',.4);
 const c=T(r,'serif',`${LP('left:140px;top:630px','left:70px;top:630px')};font-size:${LP(90,82)}px;color:#fff;font-style:italic`,'kaise chal gaya?');K.in(c,s+.8,'up',.4);
},{caps:false,tint:'#5a4a10'});

G('c5a',(r,K,s,e)=>{
 const D=[['Nykaa earnings call','NOV 2025','November'],['Industry reports','OCT 2026','October']];
 D.forEach((d,i)=>{const c=paper(r,`left:${LP(200+i*560,110+i*80)}px;top:${LP(260+i*60,380+i*380)}px;width:${LP(620,760)}px;padding:40px 44px`);
  h(c,'mono',`font-size:24px;letter-spacing:5px;color:${RED}`,d[1]);if(i===0)logo(c,'nykaa',44,null,'right:36px;top:18px');h(c,'serif',`margin-top:12px;font-size:${LP(58,58)}px;color:${INK}`,d[0]);for(let k=0;k<3;k++)h(c,'',`margin-top:16px;height:12px;border-radius:6px;background:#cfc8b8;width:${90-rnd(k+i)*30}%`);
  const t0=WT(d[2],'c5a')-.1;K.in(c,t0,'toss',.45,{r:i?2:-2});sfx(t0,'swoosh',.4)});
},{dim:.55});

G('c5b',(r,K,s,e)=>{
 const cut=cutout(r,KAT,LP('left:1180px;top:120px;width:700px','left:500px;top:740px;width:600px'));K.in(cut,s-.05,'right',.55);
 const kb=T(r,'',LP('left:140px;top:150px','left:70px;top:300px'),'');h(kb,'chip',`font-size:${LP(34,36)}px;background:${GOLD};color:#000`,'Kay Beauty');K.in(kb,s,'down',.4);
 const n=T(r,'anton sh',`${LP('left:130px;top:240px','left:60px;top:400px')};font-size:${LP(260,230)}px;color:${GREEN}`,'');
 const t0=WT('₹350','c5b');K.in(n,t0-.1,'zoom',.4);count(K,n,0,350,t0-.1,.8,v=>'₹'+Math.round(v)+' CR');sfx(t0,'impact',.45);punch(t0,1.05);
 const g=T(r,'hand',`${LP('left:150px;top:540px','left:80px;top:660px')};font-size:${LP(70,64)}px;color:#fff`,'Gross Merchandise Value');write(K,g,WT('Gross','c5b'),.6);
 srcNote(r,'Source: Nykaa earnings call (Nov 2025), reports (Oct 2026)');
},{dim:.55,tint:'#1a4a30'});

G('c5c',(r,K,s,e)=>{
 const cw=LP(1200,900),chh=LP(560,560);const cx0=LP(360,90),cy0=LP(200,500);
 let d='';for(let i=0;i<=20;i++){const x=i/20*cw,y=chh-(Math.pow(i/20,1.6)*chh*.85+noise(i*.9,3)*24+20);d+=(i?'L':'M')+x.toFixed(0)+' '+y.toFixed(0)}
 const sv=T(r,'',`left:${cx0}px;top:${cy0}px;width:${cw}px;height:${chh}px`,`<svg width="${cw}" height="${chh}" style="overflow:visible"><path d="${d}" pathLength="1" fill="none" stroke="${GREEN}" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 2" stroke-dashoffset="1" style="filter:drop-shadow(0 0 14px ${GREEN})"/></svg>`);
 const pth=sv.querySelector('path');K.fn(t=>{pth.style.strokeDashoffset=1-Ez.io(P(t,s,1.4))});
 const n=T(r,'anton sh',`${LP('left:400px;top:180px','left:0;right:0;top:330px;text-align:center')};font-size:${LP(250,240)}px;color:#fff`,'');
 const t0=WT('46%','c5c');K.in(n,t0-.1,'zoom',.4);count(K,n,0,46,t0-.1,.8,v=>'+'+Math.round(v)+'%');sfx(t0,'ding',.45);
 const y=T(r,'inter',`${LP('left:410px;top:450px','left:0;right:0;top:600px;text-align:center')};font-size:${LP(50,52)}px;letter-spacing:8px;color:${GREEN};font-weight:800`,'YoY GROWTH');K.in(y,WT('YoY','c5c'),'up',.35);
},{dim:.62,tint:'#1a4a30'});

G('#X3',(r,K,s,e)=>{
 const hd=T(r,'',LP('left:0;right:0;top:110px;text-align:center','left:0;right:0;top:290px;text-align:center'),'');h(hd,'chip',`font-size:${LP(40,42)}px;background:${GOLD};color:#000`,'Farq #1 · Distribution');K.in(hd,s,'down',.4);sfx(s,'whoosh2',.4);
 const colW=LP(760,900);
 const A=T(r,'',`left:${LP(170,90)}px;top:${LP(250,420)}px;width:${colW}px;height:${LP(620,430)}px;border-radius:24px;background:rgba(255,59,59,.1);border:3px solid ${RED}55;padding:${LP('40px 46px','34px 40px')}`,'');
 h(A,'anton',`font-size:${LP(110,96)}px;color:#fff`,'82°E');h(A,'inter',`margin-top:${LP(18,10)}px;font-size:${LP(52,48)}px;color:${RED};font-weight:800`,'Solo D2C');
 h(A,'hand',`margin-top:${LP(30,16)}px;font-size:${LP(60,54)}px;color:#fff;line-height:1.1`,'apni website, apne ads,<br>apna CAC');
 const B=T(r,'',`left:${LP(990,90)}px;top:${LP(250,900)}px;width:${colW}px;height:${LP(620,430)}px;border-radius:24px;background:rgba(47,224,138,.1);border:3px solid ${GREEN}55;padding:${LP('40px 46px','34px 40px')}`,'');
 h(B,'anton',`font-size:${LP(110,96)}px;color:${GOLD}`,'KAY BEAUTY');h(B,'inter',`margin-top:${LP(18,10)}px;font-size:${LP(52,48)}px;color:${GREEN};font-weight:800`,logoInline('nykaa',LP(56,52),null,'-0.2em')+' JV');
 h(B,'hand',`margin-top:${LP(30,16)}px;font-size:${LP(60,54)}px;color:#fff;line-height:1.1`,'Nykaa app + stores<br>from day one');
 K.in(A,s+.3,'left',.45);K.in(B,s+1.0,'right',.45);sfx(s+.3,'pop',.4);sfx(s+1.0,'pop',.4);
 const x=scrib(A,'cross',colW-170,40,100,100,RED,10,2);draw(K,x,s+1.8,.3);const ck=scrib(B,'check',colW-180,40,120,100,GREEN,12,3);draw(K,ck,s+2.1,.3);sfx(s+2.1,'ding',.4);
 K.fn(t=>{r.style.opacity=1-P(t,e-.2,.2)});
},{caps:false,tint:'#2a3d6a'});

G('c5d',(r,K,s,e)=>{
 const hd=T(r,'',LP('left:140px;top:140px','left:0;right:0;top:300px;text-align:center'),'');h(hd,'chip',`font-size:${LP(40,40)}px;background:${GOLD};color:#000`,'Farq #2 · Pricing architecture');K.in(hd,s,'down',.4);
 const lx=T(r,'anton sh',`${LP('left:140px;top:250px','left:0;right:0;top:430px;text-align:center')};font-size:${LP(150,130)}px;color:#fff`,'LUXURY PRICING');K.in(lx,WT('luxury','c5d')-.05,'up',.4);
 const tg=T(r,'',`${LP('left:180px;top:480px','left:260px;top:700px')};padding:26px 56px 22px 100px;background:${CREAM};color:${INK};border-radius:16px 70px 70px 16px;transform-origin:30px 50%`,'');
 h(tg,'abs',`left:34px;top:50%;margin-top:-16px;width:32px;height:32px;border-radius:50%;background:#0c0c0c`);h(tg,'anton',`font-size:${LP(150,140)}px`,'₹2,700');
 const tp=WT('₹2,700','c5d');K.in(tg,tp-.25,'pop',.4,{r:-4});swing(K,tg,tp-.05,12);sfx(tp-.2,'pop2',.6);
},{dim:.55,tint:'#5a4a10'});

G(['c5e','c5f'],(r,K,s,e)=>{
 // price ladder: L horizontal, P vertical
 const ax=T(r,'',LS?`left:160px;top:560px;width:1600px;height:10px;border-radius:5px;background:linear-gradient(90deg,${GREEN},#888 50%,${GOLD})`:`left:150px;top:300px;width:10px;height:1020px;border-radius:5px;background:linear-gradient(0deg,${GREEN},#888 50%,${GOLD})`,'');
 K.fn(t=>{const p=Ez.io(P(t,s,.6));ax.style.transform=LS?`scaleX(${p})`:`scaleY(${p})`;ax.style.transformOrigin=LS?'0 50%':'50% 100%';ax.style.opacity=t<s?0:1});
 const hi=T(r,'',LS?'left:1300px;top:250px;width:460px':'left:210px;top:290px;width:800px','');
 h(hi,'inter',`font-size:${LP(28,30)}px;letter-spacing:4px;color:${GOLD};font-weight:800`,'GLOBAL HERITAGE');h(hi,'anton',`font-size:${LP(110,100)}px;color:#fff`,'LUXURY');h(hi,'hand',`font-size:${LP(50,48)}px;color:rgba(255,255,255,.75)`,'decades-old global labels');
 K.in(hi,WT('heritage','c5e')-.1,LP('up','left'),.45);sfx(WT('heritage','c5e'),'pop',.4);
 const lo=T(r,'',LS?'left:160px;top:620px;width:760px':'left:210px;top:920px;width:820px','');
 h(lo,'inter',`font-size:${LP(28,30)}px;letter-spacing:4px;color:${GREEN};font-weight:800`,'CLINICAL ACTIVES');h(lo,'anton',`font-size:${LP(110,100)}px;color:#fff`,'₹400–800');
 const br=h(lo,'','margin-top:14px');const brands=[['Minimalist','Minimalist'],['Dot & Key','Dot'],['The Derma Co','Derma']];
 brands.forEach((b,i)=>{const c=h(br,'chip',`font-size:${LP(28,30)}px;background:#fff;color:#000;margin:0 12px 12px 0;text-transform:none`,b[0]);K.in(c,WT(b[1],'c5e')-.08,'pop',.35);sfx(WT(b[1],'c5e')-.05,'pop2',.4)});
 K.in(lo,WT('₹400–800','c5e')-.15,LP('up','left'),.45);sfx(WT('₹400–800','c5e'),'pop',.4);
 // 82E stuck in the middle
 const tS=WT('82°E','c5f'),tP=WT('phas','c5f');
 const m=T(r,'',LS?`left:${CX-170}px;top:520px;width:340px;text-align:center`:`left:420px;top:640px;width:400px;text-align:center`,'');
 const mc=h(m,'chip',`font-size:${LP(56,56)}px;background:${RED};color:#fff;box-shadow:0 0 50px ${RED}aa`,'82°E');h(m,'hand',`font-size:${LP(56,56)}px;color:#fff;margin-top:14px`,'₹2,700');
 if(LS)m.style.top='250px';
 K.in(m,tS-.1,'drop',.45);sfx(tS,'swoosh',.4);
 const c=scrib(r,'circle',LS?CX-230:380,LS?200:600,LP(460,480),LP(300,300),RED,8,11);draw(K,c,tP-.05,.4);
 const st=T(r,'marker',`${LP(`left:${CX-560}px;top:300px`,'left:740px;top:820px')};font-size:${LP(110,96)}px;color:${RED};transform:rotate(-10deg)`,'STUCK!');K.in(st,tP+.15,'slam',.3,{r:-10});sfx(tP+.15,'impact',.5);shakeAt(tP+.2,14,.3);
},{tint:'#3a2f5a'});

G('c5g',(r,K,s,e)=>{
 const tg=icon(r,'target',LP(140,140),GOLD,LP('left:140px;top:150px','left:470px;top:290px'),2);K.in(tg,s,'pop',.4);
 const kb=T(r,'',LP('left:310px;top:175px','left:0;right:0;top:450px;text-align:center'),'');h(kb,'chip',`font-size:${LP(40,40)}px;background:${GOLD};color:#000`,'Kay Beauty');K.in(kb,s+.1,'left',.4);
 const ap=T(r,'anton sh',`${LP('left:140px;top:310px','left:0;right:0;top:550px;text-align:center')};font-size:${LP(140,120)}px;color:#fff;line-height:1`,'ACCESSIBLE<br>PREMIUM');K.in(ap,WT('accessible','c5g')-.05,'up',.4);sfx(WT('accessible','c5g'),'pop',.4);
 const sw=T(r,'hand',`${LP('left:820px;top:470px','left:560px;top:820px')};font-size:${LP(70,66)}px;color:${GOLD};transform:rotate(-6deg)`,'sweet spot ✓');write(K,sw,WT('sweet','c5g'),.5);
 const tj=WT('jahan','c5g');[tg,kb,ap,sw].forEach(x=>K.out(x,tj-.2,.25));
 const rp=T(r,'',LP('left:0;right:0;top:330px;text-align:center','left:0;right:0;top:500px;text-align:center'),'');icon(rp,'repeat',LP(150,150),GREEN,'position:relative;display:inline-block;left:0',2.5);
 h(rp,'anton',`font-size:${LP(150,130)}px;color:#fff;margin-top:10px`,'REPEAT ORDER');const tr=WT('repeat','c5g');K.in(rp,tr-.1,'zoom',.4);sfx(tr,'ding',.45);
 K.fn(t=>{const ic=rp.querySelector('.ico');if(ic)ic.style.transform=`rotate(${Math.max(0,t-tr)*240}deg)`});
 const bs=T(r,'hand',`${LP('left:0;right:0;top:700px;text-align:center','left:0;right:0;top:900px;text-align:center')};font-size:${LP(70,66)}px;color:${GOLD}`,'bina soche');write(K,bs,WT('bina','c5g'),.45);
},{dim:.55,tint:'#1a4a30'});

G('c5h',(r,K,s,e)=>{
 const hd=T(r,'',LP('left:0;right:0;top:300px;text-align:center','left:0;right:0;top:560px;text-align:center'),'');h(hd,'chip',`font-size:${LP(44,44)}px;background:${GOLD};color:#000`,'Farq #3');K.in(hd,s,'down',.4);
 const t=T(r,'anton c',`top:${LP(420,690)}px;font-size:${LP(160,130)}px;color:#fff;line-height:1`,LP('CATEGORY PSYCHOLOGY','CATEGORY<br>PSYCHOLOGY'));K.in(t,WT('Category','c5h')-.05,'zoom',.4);sfx(WT('Category','c5h'),'impact',.4);
 const ic=icon(r,'lightbulb',LP(110,110),GOLD,LP(`left:${CX-55}px;top:150px`,`left:${CX-55}px;top:400px`),2);K.in(ic,s+.2,'pop',.4);
},{caps:false,tint:'#3a2f5a'});

G('c5i',(r,K,s,e)=>{
 const m=T(r,'anton sh',`${LP('left:140px;top:150px','left:0;right:0;top:300px;text-align:center')};font-size:${LP(200,180)}px;color:#fff`,'MAKEUP');K.in(m,s-.05,'left',.4);
 const a=T(r,'',LP('left:150px;top:380px','left:0;right:0;top:500px;text-align:center'),'');
 h(a,'chip',`font-size:${LP(40,40)}px;background:${PINK};color:#fff;margin-right:16px`,'Expressive');const b=h(a,'chip',`font-size:${LP(40,40)}px;background:${GOLD};color:#000`,'⚡ Impulse');
 K.in(a,WT('expressive','c5i')-.05,'up',.35);sfx(WT('impulse-driven','c5i'),'pop',.5);
 const tc=WT('celebrity','c5i');K.out(m,tc-.2,.2);K.out(a,tc-.2,.2);
 const it=[['lipstick','lipstick'],['kajal','kajal']];
 it.forEach((x,i)=>{const c=T(r,'hand',`${LP('left:'+(200+i*600)+'px;top:300px','left:'+(120+i*480)+'px;top:500px')};font-size:${LP(120,110)}px;color:#fff;text-shadow:0 4px 20px #000`,x[0]);write(K,c,WT(x[1],'c5i')-.05,.45);
  const ck=scrib(r,'check',LP(200+i*600,120+i*480)+LP(320,280),LP(260,450),100,90,GREEN,12,i+4);draw(K,ck,WT(x[1],'c5i')+.35,.3)});
 const ea=T(r,'anton',`${LP('left:200px;top:520px','left:0;right:0;top:720px;text-align:center')};font-size:${LP(110,100)}px;color:${GOLD}`,'AASAN');K.in(ea,WT('aasan','c5i')-.05,'zoom',.35);
},{dim:.5,tint:'#6a1f45'});

G('#X4',(r,K,s,e)=>{
 const hd=T(r,'anton sh',`${LP('left:140px;top:120px','left:0;right:0;top:290px;text-align:center')};font-size:${LP(150,140)}px;color:#fff`,'SKINCARE?');K.in(hd,s,'zoom',.4);sfx(s,'impact',.35);
 const Q=['“Isme niacinamide kitna hai?”','“Kaam karega ya nahi?”','“Results kab dikhenge?”'];
 Q.forEach((q,i)=>{const c=paper(r,`left:${LP(170+i*90,80+i*40)}px;top:${LP(330+i*170,480+i*230)}px;padding:${LP('26px 44px','26px 40px')};border-radius:10px`);h(c,'hand',`font-size:${LP(72,66)}px;color:${INK};white-space:nowrap`,q);
  const t0=s+.55+i*.6;K.in(c,t0,'toss',.4,{r:(i-1)*3});sfx(t0,'pop',.4)});
 const lb=T(r,'mono',`${LP('right:140px;bottom:200px','left:0;right:0;top:1230px;text-align:center')};font-size:${LP(32,32)}px;color:${GOLD};letter-spacing:2px`,'customer poochta hai —');K.in(lb,s+.4,'fade',.3);
},{dim:.62,caps:false,tint:'#1f3a5a'});

G('c5j',(r,K,s,e)=>{
 const a=T(r,'',LP('left:200px;top:220px','left:90px;top:360px'),'');h(a,'anton',`font-size:${LP(120,104)}px;color:#fff`,'FORMULA');const ca=scrib(a,'check',LP(470,420),0,110,100,GREEN,12,2);
 const b=T(r,'',LP('left:200px;top:450px','left:90px;top:640px'),'');h(b,'anton',`font-size:${LP(110,96)}px;color:rgba(255,255,255,.75)`,LP('KAUN SA ACTOR?','KAUN SA<br>ACTOR?'));
 K.in(a,s,'left',.4);draw(K,ca,s+.3,.3);sfx(s+.3,'ding',.4);const tk=WT('actor','c5j');K.in(b,tk-.4,'left',.4);
 const sk=scrib(b,'strike',-20,LP(30,60),LP(720,520),LP(70,110),RED,14,3);draw(K,sk,tk+.1,.3);sfx(tk+.1,'glitch',.35);
},{dim:.55});

G('#X5',(r,K,s,e)=>{
 leak(s-.1,1.0,.1);sfx(s,'whoosh2',.4);
 const a=T(r,'serif c',`top:${LP(300,560)}px;font-size:${LP(100,88)}px;color:#fff;font-style:italic`,'Phir '+logoInline('nykaa',LP(110,96),null,'-0.25em')+' ne');K.in(a,s+.05,'up',.4);
 const b=T(r,'anton c',`top:${LP(430,680)}px;font-size:${LP(220,200)}px;color:${GOLD}`,'₹40.4 CR');K.in(b,s+.35,'zoom',.4);sfx(s+.35,'impact',.45);
 const c=T(r,'serif c',`top:${LP(680,920)}px;font-size:${LP(100,88)}px;color:#fff;font-style:italic`,'kyun diye?');K.in(c,s+.8,'up',.4);
 K.fn(t=>{r.style.opacity=1-P(t,e-.2,.2)});
},{caps:false,tint:'#6a1f45'});

// ---------- CH6 ----------
G('c6a',(r,K,s,e)=>{
 const hw=LP(1100,920),hh=LP(640,700),hx=CX-hw/2,hy=LP(250,420);
 const house=T(r,'',`left:${hx}px;top:${hy}px;width:${hw}px;height:${hh}px`,`<svg width="${hw}" height="${hh}" style="overflow:visible"><path d="M ${hw*.08} ${hh*.36} L ${hw/2} ${-hh*.08} L ${hw*.92} ${hh*.36} M ${hw*.15} ${hh*.3} L ${hw*.15} ${hh} L ${hw*.85} ${hh} L ${hw*.85} ${hh*.3}" pathLength="1" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 2" stroke-dashoffset="1"/></svg>`);
 const hp=house.querySelector('path');const tH=WT('House','c6a');K.fn(t=>{hp.style.strokeDashoffset=1-Ez.io(P(t,tH-.2,.8))});sfx(tH,'swoosh',.4);
 const ti=T(r,'c',`top:${hy+hh*.1}px`,'<span class="anton" style="font-size:'+LP(44,44)+'px;color:#fff;letter-spacing:6px">HOUSE OF</span><br>'+logoInline('nykaa',LP(84,84),null));K.in(ti,tH,'up',.4);
 const brands=['Kay Beauty','Dot & Key','Nykaa Cosmetics','Earth Rhythm','Kica','Nykaa Naturals'];
 const wrap=T(r,'',`left:${hx+hw*.18}px;top:${hy+hh*.42}px;width:${hw*.64}px;text-align:center`,'');
 brands.forEach((b,i)=>{const c=h(wrap,'chip',`font-size:${LP(30,30)}px;background:rgba(255,255,255,.95);color:#111;margin:0 10px 16px;text-transform:none`,b);K.in(c,tH+.4+i*.12,'pop',.3);sfx(tH+.4+i*.12,'pop2',.2)});
 const n=h(wrap,'chip',`font-size:${LP(36,36)}px;background:${RED};color:#fff;margin:6px 10px 0`,'+ 82°E');const tb=WT('business','c6a');K.in(n,tb,'drop',.4);sfx(tb,'impact',.35);
},{dim:.65,tint:'#6a1f45'});

G('c6b',(r,K,s,e)=>{
 const bw=LP(640,700),bk=paper(r,`left:${CX-bw/2}px;top:${LP(130,330)}px;width:${bw}px;height:${LP(820,960)}px;padding:70px 60px;background-color:#f6f1e6`);
 h(bk,'abs',`left:0;top:0;bottom:0;width:26px;background:linear-gradient(90deg,rgba(0,0,0,.25),rgba(0,0,0,0))`);
 h(bk,'mono',`font-size:24px;letter-spacing:6px;color:${PINK}`,'FSN E-COMMERCE VENTURES');h(bk,'serif',`margin-top:30px;font-size:${LP(110,110)}px;color:${INK};line-height:.95`,'Annual<br>Report');
 h(bk,'anton',`margin-top:30px;font-size:${LP(150,150)}px;color:${PINK}`,'FY25');logo(bk,'nykaa',LP(90,100),null,'left:60px;bottom:70px');
 K.in(bk,s,'rise',.55,{r:-2});sfx(s,'swoosh',.45);
},{dim:.55});

G('c6c',(r,K,s,e)=>{
 const R=[['TOTAL GMV',15604,'Total',GOLD],['NET REVENUE',7950,'Net',GREEN]];
 R.forEach((x,i)=>{const y=LP(200+i*360,380+i*460);const l=T(r,'inter',`${LP('left:200px','left:0;right:0;text-align:center')};top:${y}px;font-size:${LP(44,46)}px;letter-spacing:8px;color:#fff;font-weight:800`,x[0]);
  const n=T(r,'anton',`${LP('left:190px','left:0;right:0;text-align:center')};top:${y+60}px;font-size:${LP(220,190)}px;color:${x[3]};white-space:nowrap`,'');
  const t0=WT(x[2],'c6c')-.05;K.in(l,t0,'up',.35);K.in(n,t0,'zoom',.4);count(K,n,0,x[1],t0,1.0,v=>'₹'+fmtIN(Math.round(v))+' CR');sfx(t0+.1,'impact',.4)});
 srcNote(r,'Source: Nykaa FY25 Annual Report');
},{tint:'#3a2f5a'});

G('#X6',(r,K,s,e)=>{
 bars(s,e);
 const a=T(r,'serif c',`top:${LP(280,560)}px;font-size:${LP(84,74)}px;color:#fff;font-style:italic;padding:0 60px`,'Fame laata hai pehla customer.');K.in(a,s+.3,'up',.5);
 const b=T(r,'anton c',`top:${LP(420,760)}px;font-size:${LP(96,84)}px;color:${GOLD};padding:0 60px;line-height:1.05`,LP('Distribution · Pricing · Category','Distribution<br>Pricing<br>Category'));K.in(b,s+1.6,'zoom',.5);sfx(s+1.6,'impact',.4);
 const c=T(r,'serif c',`top:${LP(560,1100)}px;font-size:${LP(84,74)}px;color:#fff;font-style:italic;padding:0 60px`,'laate hain doosra.');K.in(c,s+2.6,'up',.5);
 K.fn(t=>{r.style.opacity=1-P(t,e-1.6,1.2)});
},{dim:.62,caps:false,tint:'#4a2a10'});
