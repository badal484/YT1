// ====================== BYJU'S REEL (9:16) ======================
const CX=W/2;const PUR='#8b3fd1';const BLUE='#4da3ff';
function LG(parent,f,hh,css=''){return im(parent,'../assets/'+f,'abs',`height:${hh}px;${css}`)}
function plate(parent,css){return h(parent,'abs',`border-radius:22px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.6);${css}`)}
function card(r,css){return T(r,'',`border-radius:26px;background:rgba(12,13,16,.88);border:2px solid rgba(255,255,255,.14);box-shadow:0 30px 70px rgba(0,0,0,.6);${css}`,'')}
function byju(parent,css,fs=120){return h(parent,'abs',`padding:10px 44px;border-radius:26px;background:linear-gradient(135deg,#9d4edd,#6a1fb0);color:#fff;font-family:Mont;font-weight:900;font-size:${fs}px;letter-spacing:2px;box-shadow:0 30px 70px rgba(106,31,176,.55);white-space:nowrap;${css}`,"BYJU'S")}
function txtPlate(parent,text,css,fs=56,bg='#fff',fg='#111'){return h(parent,'abs',`padding:14px 30px;border-radius:18px;background:${bg};color:${fg};font-family:Mont;font-weight:900;font-size:${fs}px;white-space:nowrap;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.55);${css}`,text)}
function chap(r,K,n,title,t0,col){const c=T(r,'',`left:40px;top:150px;display:flex;align-items:center;gap:14px`,'');h(c,'chip',`font-size:40px;background:${col};color:#fff`,'GALTI #'+n+'/3');h(c,'inter',`font-size:32px;font-weight:800;color:rgba(255,255,255,.85);letter-spacing:3px;text-shadow:0 2px 10px #000`,title);K.in(c,t0,'left',.3);return c}
function bigCard(r,K,n,title,sub,col,t0,ic){const c=card(r,`left:90px;top:420px;width:900px;height:520px;text-align:center;padding-top:40px;border:4px solid ${col};box-shadow:0 0 90px ${col}66`);
 h(c,'anton',`font-size:70px;color:${col};letter-spacing:6px`,'GALTI #'+n);const ib=h(c,'',`position:relative;display:inline-block;width:150px;height:150px;margin:10px 0`);const i=icon(ib,ic,150,'#fff','left:0;top:0',2);
 h(c,'anton',`font-size:${title.length>22?68:84}px;color:#fff;line-height:1.05`,title);if(sub)h(c,'inter',`font-size:34px;color:rgba(255,255,255,.7);font-weight:700;margin-top:10px`,sub);
 K.in(c,t0-.1,'slam',.32);sfx(t0,'bigimpact',.55);shakeAt(t0+.04,16,.3);flashAt(t0,.25);return {c,i}}
function jersey(parent,css,col,txt){return h(parent,'abs',css,`<svg viewBox="0 0 400 420" width="100%" height="100%"><path d="M120 20 L160 10 Q200 50 240 10 L280 20 L390 80 L350 170 L310 150 L310 410 L90 410 L90 150 L50 170 L10 80 Z" fill="${col}" stroke="rgba(0,0,0,.35)" stroke-width="6"/><path d="M160 10 Q200 50 240 10" fill="none" stroke="#ffd21f" stroke-width="8"/><text x="200" y="215" text-anchor="middle" font-family="Mont" font-weight="900" font-size="58" fill="#fff">${txt}</text></svg>`)}

// ---------- HOOK ----------
G(['h1','h2','h3'],(r,K,s,e)=>{
 const t22=WT('2022','h1'),tSt=WT('startup','h1'),tM=WT('Messi','h2'),tF=WT('FIFA','h3'),tC=WT('Cricket','h3'),tJ=WT('jersey','h3'),tCh=WT('chamak','h3');
 const yr=T(r,'',`left:0;right:0;top:230px;text-align:center`,'');h(yr,'chip',`font-size:46px;background:#fff;color:#111`,'2022');K.in(yr,t22,'down',.3);sfx(t22,'whoosh2',.4);
 const b=byju(r,`left:${CX-230}px;top:330px`,110);K.in(b,tSt-.1,'zoom',.38);sfx(tSt,'impact',.45);
 const sp=T(r,'inter c',`top:500px;font-size:30px;color:#fff;font-weight:800;letter-spacing:5px;text-shadow:0 3px 12px #000`,'INDIA KA MOST VALUABLE STARTUP');K.in(sp,tSt+.2,'up',.3);
 // Messi jersey (football)
 const j1=jersey(r,`left:110px;top:600px;width:400px;height:420px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.6))`,'#75aadb',"BYJU'S");K.in(j1,tM-.15,'toss',.4,{r:-6});sfx(tM,'whoosh',.45);
 const l1=T(r,'',`left:110px;top:1030px;width:400px;text-align:center`,'');h(l1,'chip',`font-size:36px;background:${GOLD};color:#221a00`,'MESSI');K.in(l1,tM+.05,'pop',.3);
 const fw=T(r,'',`left:110px;top:1100px;width:400px;text-align:center`,'');h(fw,'chip',`font-size:32px;background:#8a1538;color:#fff`,'FIFA WORLD CUP 2022');K.in(fw,tF-.1,'drop',.3);sfx(tF,'pop',.4);
 // cricket jersey
 const j2=jersey(r,`left:570px;top:600px;width:400px;height:420px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.6))`,'#1e4fa8',"BYJU'S");K.in(j2,tC-.15,'toss',.4,{r:6});sfx(tC,'whoosh',.45);
 const bc=plate(r,`left:690px;top:520px;width:160px;height:160px;border-radius:50%;display:flex;align-items:center;justify-content:center`);LG(bc,'BCCI.svg',140,'position:relative');K.in(bc,tC,'pop',.3);
 const l2=T(r,'',`left:570px;top:1030px;width:400px;text-align:center`,'');h(l2,'chip',`font-size:36px;background:${BLUE};color:#06213f`,'TEAM INDIA');K.in(l2,tJ-.1,'pop',.3);sfx(tJ,'pop2',.4);
 K.fn(t=>{if(t>tCh){const g=.5+.5*Math.sin((t-tCh)*10);[j1,j2].forEach(j=>j.style.filter=`drop-shadow(0 0 ${30+30*g}px rgba(255,210,31,.7))`)}});sfx(tCh,'ding',.45);leak(tCh-.1,.8,.12);
},{dim:.62,tint:'#2a1240'});

G(['h4','h5'],(r,K,s,e)=>{
 const t24=WT('2024','h4'),tI=WT('investor','h4'),tZ=WT('ZERO','h4'),t22=WT('$22','h5'),t0=WT('$0','h5'),tK=WT('kya','h5');
 const yr=T(r,'',`left:0;right:0;top:250px;text-align:center`,'');h(yr,'chip',`font-size:46px;background:${RED};color:#fff`,'2024');K.in(yr,t24-.1,'down',.3);sfx(t24,'whoosh2',.4);
 const b=byju(r,`left:${CX-170}px;top:340px`,80);K.in(b,t24,'pop',.3);
 const vc=card(r,`left:140px;top:500px;width:800px;height:380px;text-align:center;padding-top:30px`);h(vc,'inter',`font-size:34px;color:rgba(255,255,255,.7);font-weight:800;letter-spacing:6px`,'VALUATION');
 const n=h(vc,'anton',`font-size:220px;line-height:1.05;color:${GREEN}`,'$22B');K.in(vc,tI-.15,'up',.35);sfx(tI,'pop',.4);
 K.fn(t=>{if(t<tZ-.25){n.innerHTML='$22B';n.style.color=GREEN}else{const p=Ez.in(P(t,tZ-.25,.3));const v=22*(1-p);n.innerHTML=p>=1?'$0':'$'+v.toFixed(v<10?1:0)+'B';n.style.color=p>.5?RED:GOLD}});
 const st=stamp(r,'WRITTEN OFF',RED,`left:180px;top:780px;font-size:100px;transform:rotate(-8deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(st,tZ+.05,'slam',.28,{r:-8});sfx(tZ,'bigimpact',.6);shakeAt(tZ+.05,22,.4);flashAt(tZ,.35);sfx(tZ,'glitch',.35);
 [yr,b,vc,st].forEach(x=>K.out(x,t22-.25,.2));
 const big=T(r,'anton c',`top:420px;font-size:200px;line-height:1;color:#fff`,'');const a1=h(big,'',`display:inline-block;color:${GREEN}`,'$22B');const ar=h(big,'',`display:inline-block;margin:0 24px;color:#fff`,'→');const a2=h(big,'',`display:inline-block;color:${RED}`,'$0');
 K.in(a1,t22-.1,'left',.3);K.in(ar,t0-.25,'pop',.2);K.in(a2,t0-.1,'slam',.28);sfx(t22,'impact',.45);sfx(t0,'bigimpact',.55);shakeAt(t0+.04,16,.3);
 const q=T(r,'anton c',`top:700px;font-size:150px;color:${GOLD};text-shadow:0 0 60px rgba(255,210,31,.5)`,'KYA HUA?');K.in(q,tK-.15,'zoom',.3);sfx(tK,'whoosh',.4);
},{dim:.7,tint:'#3a0a14'});

// ---------- CONTEXT ----------
G(['c1','c2'],(r,K,s,e)=>{
 const tCo=WT('COVID','c1'),tSc=WT('school','c1'),tA=WT('asli','c1'),tBr=WT('brutal','c1'),t3=WT('teen','c2'),tFa=WT('fatal','c2'),tCs=WT('case','c2');
 const m=T(r,'',`left:0;right:0;top:330px;text-align:center`,'');h(m,'chip',`font-size:36px;background:rgba(255,255,255,.92);color:#111`,'"COVID KHATAM, BACCHE SCHOOL WAPAS"');K.in(m,tCo-.1,'up',.3);sfx(tCo,'pop',.4);
 const ic=icon(r,'school',220,'#fff',`left:${CX-110}px;top:440px`,2);K.in(ic,tSc-.1,'pop',.3);sfx(tSc,'pop2',.35);
 const x=scrib(r,'cross',140,320,800,120,RED,12,3);draw(K,x,tA-.1,.3);sfx(tA,'buzzer',.3);
 K.fn(t=>{if(t>tA+.4){const p=P(t,tA+.4,.2);[m,ic].forEach(el=>el.style.opacity=String(parseFloat(el.style.opacity||1)*(1-p)));x.el.style.opacity=String(1-p)}});
 const ak=T(r,'anton c',`top:420px;font-size:130px;color:#fff;line-height:1`,'ASLI KAHANI<br><span style="color:'+RED+'">ZYADA BRUTAL</span>');K.in(ak,tA+.45,'zoom',.35);sfx(tBr,'impact',.5);shakeAt(tBr+.03,12,.3);
 K.out(ak,t3-.25,.2);
 const ttl=T(r,'anton c',`top:320px;font-size:120px;color:#fff;line-height:1`,'3 <span style="color:'+RED+'">FATAL</span> GALTIYAN');K.in(ttl,t3-.1,'slam',.3);sfx(t3,'bigimpact',.5);
 [['receipt','ACCOUNTING ILLUSION',GOLD],['bomb','$1.2B DEBT BOMB',RED],['users','GOVERNANCE FAIL',PUR]].forEach(([ic2,lab,col],i)=>{const c=card(r,`left:110px;top:${500+i*200}px;width:860px;height:170px;display:flex;align-items:center;gap:30px;padding:0 40px;border-color:${col}`);
  h(c,'anton',`font-size:90px;color:${col};width:70px`,String(i+1));const ib=h(c,'',`position:relative;width:90px;height:90px;flex:none`);icon(ib,ic2,90,col,'left:0;top:0',2.2);h(c,'anton',`font-size:62px;color:#fff`,lab);K.in(c,tFa-.1+i*.22,'left',.3);sfx(tFa+i*.22,'pop',.42)});
 const cs=T(r,'hand c',`top:1130px;font-size:66px;color:${GOLD}`,'classic case study');write(K,cs,tCs,.5);
},{dim:.7,tint:'#1e1a3a'});

// ---------- GALTI #1 ----------
G(['t1','t2'],(r,K,s,e)=>{
 const tP=WT('Pehli','t1'),tU=WT('Upfront','t2');
 const bc=bigCard(r,K,1,'UPFRONT LOAN<br>REVENUE ILLUSION','',GOLD,tP+.1,'receipt');sfx(tU,'impact',.45);K.in(T(r,'',``,''),tP,'fade',.1);sfx(tP,'whoosh2',.4);
 K.fn(t=>{bc.i.style.transform=`rotate(${Math.sin(t*6)*6}deg)`});
},{dim:.74,tint:'#3a2a0a'});

G(['t3','t4'],(r,K,s,e)=>{
 const tSa=WT('salesmen','t3'),tPa=WT('parents','t3'),t3s=WT('3-saal','t3'),tN=WT('NBFC','t3'),tC=WT('Company','t4'),tD=WT('Day-1','t4'),tR=WT('revenue','t4');
 chap(r,K,1,'ACCOUNTING ILLUSION',s,GOLD);
 const node=(x,y,ic,lab,col,t0)=>{const c=card(r,`left:${x}px;top:${y}px;width:280px;height:250px;text-align:center;padding-top:26px;border-color:${col}`);const ib=h(c,'',`position:relative;display:inline-block;width:100px;height:100px`);icon(ib,ic,100,col,'left:0;top:0',2);h(c,'anton',`font-size:44px;color:#fff;line-height:1.05;margin-top:10px`,lab);K.in(c,t0-.12,'pop',.32);sfx(t0,'pop',.42);return c};
 const n1=node(70,300,'user','SALESMAN',GOLD,tSa),n2=node(400,300,'users','PARENTS',BLUE,tPa),n3=node(730,300,'landmark','NBFC LOAN',GREEN,tN);
 const a1=scrib(r,'arrowR',340,400,70,50,'#fff',6,2),a2=scrib(r,'arrowR',670,400,70,50,'#fff',6,3);draw(K,a1,tPa-.15,.2);draw(K,a2,tN-.15,.2);
 const cr=T(r,'',`left:0;right:0;top:590px;text-align:center`,'');h(cr,'chip',`font-size:46px;background:#fff;color:#111`,'3-SAAL KA COURSE');K.in(cr,t3s-.1,'up',.3);sfx(t3s,'pop2',.35);
 // Day-1 box: 3 years collapsing in
 const yrs=[0,1,2].map(i=>{const b=h(r,'abs',`left:${130+i*290}px;top:720px;width:260px;height:150px;border-radius:20px;background:rgba(77,163,255,.18);border:3px solid ${BLUE};text-align:center;font-family:Anton;font-size:56px;color:#fff;line-height:150px`,'SAAL '+(i+1));K.in(b,tC-.1+i*.1,'up',.3);return b});sfx(tC,'whoosh2',.35);
 K.fn(t=>{const p=Ez.io(P(t,tD-.1,.45));yrs.forEach((b,i)=>{b.style.transform+=` translateX(${(1-i)*290*p}px) scale(${1-.25*p})`;b.style.opacity=String(parseFloat(b.style.opacity||1)*(i===1?1:1-p*.9))})});
 const d1=T(r,'',`left:${CX-190}px;top:700px;width:380px;height:190px;border-radius:26px;background:${GREEN};text-align:center;box-shadow:0 0 70px rgba(47,224,138,.6)`,'');h(d1,'anton',`font-size:96px;color:#03301a;line-height:1.1;margin-top:14px`,'DAY 1');h(d1,'inter',`font-size:32px;font-weight:900;color:#03301a`,'= SAARA REVENUE ✓'.replace(' ✓',''));
 K.in(d1,tD+.3,'slam',.3);sfx(tD+.3,'impact',.5);
 const cs=T(r,'hand c',`top:930px;font-size:64px;color:${GOLD}`,'company ko laga...');write(K,cs,tR,.5);
},{dim:.72,tint:'#3a2a0a'});

G(['t5','t6','t7'],(r,K,s,e)=>{
 const tDe=WT('Deloitte','t5'),tFY=WT('FY21','t5'),tAu=WT('audit','t5'),tAc=WT('accounting','t6'),tRv=WT('revenue','t7'),tTe=WT('teen','t7'),tBa=WT('baantna','t7');
 chap(r,K,1,'ACCOUNTING ILLUSION',s,GOLD);
 const pl=plate(r,`left:${CX-280}px;top:300px;width:560px;height:170px;display:flex;align-items:center;justify-content:center`);LG(pl,'Logo_of_Deloitte.svg',100,'position:relative');K.in(pl,tDe-.1,'zoom',.35);sfx(tDe,'whoosh',.45);
 const au=stamp(r,'AUDIT · FY21',BLUE,`left:290px;top:500px;font-size:84px;transform:rotate(-5deg);background:rgba(0,10,30,.9);-webkit-mask:none;mask:none`);K.in(au,tAu-.05,'slam',.28,{r:-5});sfx(tAu,'impact',.45);
 const rl=T(r,'',`left:0;right:0;top:680px;text-align:center`,'');h(rl,'chip',`font-size:42px;background:#fff;color:#111`,'ACCOUNTING RULES');K.in(rl,tAc-.1,'up',.3);sfx(tAc,'pop',.35);
 const bar=card(r,`left:110px;top:790px;width:860px;height:200px;padding:30px`);const inner=h(bar,'',`position:relative;height:140px`);
 const one=h(inner,'abs',`left:0;top:0;width:100%;height:100%;border-radius:16px;background:${GREEN};display:flex;align-items:center;justify-content:center;font-family:Anton;font-size:60px;color:#03301a`,'DAY 1: 100% REVENUE');
 const parts=[0,1,2].map(i=>h(inner,'abs',`left:${i*33.6}%;top:0;width:32%;height:100%;border-radius:16px;background:${[GREEN,GOLD,BLUE][i]};display:flex;align-items:center;justify-content:center;font-family:Anton;font-size:52px;color:#111;opacity:0`,'SAAL '+(i+1)));
 K.in(bar,tRv-.15,'up',.3);K.fn(t=>{const p=P(t,tBa-.1,.35);one.style.opacity=String(1-p);parts.forEach((x,i)=>{const q=Ez.back(P(t,tBa-.1+i*.08,.35));x.style.opacity=String(q>0?1:0);x.style.transform=`translateY(${(1-q)*40}px)`})});sfx(tBa,'swoosh',.45);
 const tt=T(r,'anton c',`top:1020px;font-size:80px;color:#fff`,'÷ 3 SAAL');K.in(tt,tTe,'pop',.3);
},{dim:.72,tint:'#0a1a3a'});

G(['t8','t9'],(r,K,s,e)=>{
 const t2280=WT('₹2,280','t8'),t4588=WT('₹4,588','t9'),tMa=WT('massive','t9'),tLo=WT('loss','t9');
 chap(r,K,1,'ACCOUNTING ILLUSION',s,GOLD);
 const hd=T(r,'',`left:0;right:0;top:290px;text-align:center`,'');h(hd,'chip',`font-size:44px;background:#fff;color:#111`,"BYJU'S · FY21");K.in(hd,s,'down',.3);
 const col=(x,lab,val,clr,maxH,t0,txt)=>{const wrap=T(r,'',`left:${x}px;top:390px;width:380px;height:760px`,'');const b=h(wrap,'abs',`left:40px;bottom:120px;width:300px;height:${maxH}px;border-radius:20px 20px 6px 6px;background:${clr};transform-origin:50% 100%;box-shadow:0 0 50px ${clr}77`);
  const v=h(wrap,'abs anton',`left:0;right:0;bottom:${maxH+140}px;text-align:center;font-size:84px;color:${clr}`,'');h(wrap,'abs anton',`left:0;right:0;bottom:30px;text-align:center;font-size:52px;color:#fff`,lab);
  K.fn(t=>{const p=Ez.out(P(t,t0-.1,.7));b.style.transform=`scaleY(${p})`;v.innerHTML=p>0?'₹'+fmtIN(Math.round(val*p))+' Cr':'';v.style.bottom=(120+maxH*p+20)+'px'});K.in(wrap,t0-.15,'fade',.2);return wrap};
 col(110,'REVENUE',2280,BLUE,250,t2280,'');col(590,'LOSS',4588,RED,500,t4588,'');sfx(t2280,'pop2',.45);sfx(t4588,'bigimpact',.6);shakeAt(t4588+.3,22,.45);flashAt(t4588+.3,.3);
 const x2=T(r,'anton c',`top:1180px;font-size:84px;color:${GOLD}`,'LOSS = 2X REVENUE');K.in(x2,tLo,'slam',.3);sfx(tLo,'impact',.5);
},{dim:.76,tint:'#3a0a0a'});

// ---------- GALTI #2 ----------
G('d1',(r,K,s,e)=>{
 const tD=WT('Doosri','d1'),tB=WT('$1.2','d1'),tBo=WT('Bomb','d1');
 const bc=bigCard(r,K,2,'THE $1.2 BILLION<br>DEBT BOMB','',RED,tD+.1,'bomb');sfx(tD,'whoosh2',.4);
 // fuse sparkle
 const sp=icon(r,'sparkles',64,GOLD,`left:${CX+28}px;top:538px`,2);K.in(sp,tB,'pop',.2);K.fn(t=>{sp.style.transform+=` scale(${.8+.3*Math.abs(Math.sin(t*18))})`;bc.i.style.transform=`translate(${Math.sin(t*40)*(t>tBo?4:1)}px,0)`});sfx(tBo,'impact',.5);
},{dim:.76,tint:'#3a0a0a'});

G(['d2','d3','d4'],(r,K,s,e)=>{
 const tN=WT('November','d2'),tAm=WT('America','d2'),t12=WT('$1.2','d2'),tFl=WT('floating-rate','d2'),t25=WT('$2.5','d3'),tAa=WT('Aakash','d3'),tWh=WT('WhiteHat','d3'),tGr=WT('Great','d3'),tKh=WT('kharidne','d4'),tUd=WT('uda','d4');
 chap(r,K,2,'DEBT BOMB',s,RED);
 const dt=T(r,'',`left:0;right:0;top:250px;text-align:center`,'');h(dt,'chip',`font-size:44px;background:#fff;color:#111`,'NOV 2021 · USA');K.in(dt,tN-.1,'down',.3);sfx(tN,'whoosh2',.35);
 const ln=card(r,`left:140px;top:350px;width:800px;height:300px;text-align:center;padding-top:26px;border-color:${RED}`);h(ln,'inter',`font-size:32px;color:rgba(255,255,255,.7);font-weight:800;letter-spacing:6px`,'DOLLAR LOAN (TERM LOAN B)');
 const lv=h(ln,'anton',`font-size:160px;color:${RED};line-height:1.05`,'');count(K,lv,0,1.2,t12-.1,.6,v=>'$'+v.toFixed(1)+'B');h(ln,'',`display:inline-block`,'');
 const fr=h(ln,'chip',`font-size:36px;background:${GOLD};color:#221a00`,'FLOATING RATE ⚠'.replace(' ⚠',''));fr.style.opacity=0;K.fn(t=>{fr.style.opacity=String(P(t,tFl,.2))});sfx(tFl,'pop',.4);
 K.in(ln,tAm-.1,'up',.35);sfx(t12,'impact',.45);
 const spend=T(r,'anton c',`top:690px;font-size:90px;color:#fff`,'');count(K,spend,0,2.5,t25-.1,.6,v=>'<span style="color:'+GOLD+'">$'+v.toFixed(1)+'B+</span> ACQUISITIONS');K.in(spend,t25-.15,'up',.3);sfx(t25,'impact',.45);
 [['AAKASH',tAa,'#0d4ea6'],['WHITEHAT JR',tWh,'#e8462b'],['GREAT LEARNING',tGr,'#0aa2c0']].forEach(([n,t0,c],i)=>{const p=txtPlate(r,n,`left:${[110,560,300][i]}px;top:${[830,830,960][i]}px;transform:rotate(${[-3,3,-2][i]}deg)`,48,c,'#fff');K.in(p,t0-.1,'pop',.3,{r:[-3,3,-2][i]});sfx(t0,'pop2',.42)});
 const ud=T(r,'anton c',`top:1110px;font-size:110px;color:${RED};text-shadow:0 0 40px rgba(255,59,59,.5)`,'UDA DIYE! 💸'.replace(' 💸',''));K.in(ud,tUd-.1,'slam',.28);sfx(tUd,'bigimpact',.5);shakeAt(tUd+.03,14,.3);
 for(let i=0;i<10;i++){const bn=icon(r,'banknote',90,GREEN,`left:${80+rnd(i+1)*900}px;top:900px`,2);K.fn(t=>{const k=t-(tKh+i*.06);if(k<0){bn.style.opacity=0;return}bn.style.opacity=String(1-cl(k/1.4));bn.style.transform=`translate(${(rnd(i+9)-.5)*300*k}px,${-500*k+300*k*k}px) rotate(${k*360*(rnd(i+3)-.5)}deg)`})}
 sfx(tKh,'swoosh',.4);
},{dim:.74,tint:'#3a0a0a'});

G('d5',(r,K,s,e)=>{
 const tAm=WT('America','d5'),tIn=WT('interest','d5'),tBa=WT('badhe','d5'),tFu=WT('funding','d5'),tRu=WT('ruki','d5'),tMe=WT('meter','d5'),tFa=WT('fat','d5');
 chap(r,K,2,'DEBT BOMB',s,RED);
 const lb=T(r,'',`left:0;right:0;top:280px;text-align:center`,'');h(lb,'chip',`font-size:44px;background:#fff;color:#111`,'US INTEREST RATES ↑');K.in(lb,tIn-.1,'down',.3);sfx(tIn,'pop',.4);
 // gauge
 const g=T(r,'',`left:${CX-330}px;top:380px;width:660px;height:400px`,`<svg viewBox="0 0 660 400" width="100%" height="100%"><path d="M60 360 A270 270 0 0 1 600 360" fill="none" stroke="#2a2d34" stroke-width="60"/><path d="M60 360 A270 270 0 0 1 240 110" fill="none" stroke="${GREEN}" stroke-width="60"/><path d="M240 110 A270 270 0 0 1 420 110" fill="none" stroke="${GOLD}" stroke-width="60"/><path d="M420 110 A270 270 0 0 1 600 360" fill="none" stroke="${RED}" stroke-width="60"/><g id="nd"><line x1="330" y1="360" x2="330" y2="130" stroke="#fff" stroke-width="16" stroke-linecap="round"/><circle cx="330" cy="360" r="30" fill="#fff"/></g></svg>`);
 const nd=g.querySelector('#nd');K.in(g,tAm-.1,'pop',.35);K.fn(t=>{const p=Ez.io(P(t,tBa-.2,1.4));const a=-80+170*p+(t>tFa?Math.sin(t*50)*6:0);nd.setAttribute('transform',`rotate(${a} 330 360)`)});sfx(tBa,'swoosh',.4);
 const it=T(r,'anton c',`top:800px;font-size:70px;color:#fff`,'INTEREST KA METER');K.in(it,tMe-.25,'up',.3);
 const fn=T(r,'',`left:0;right:0;top:900px;text-align:center`,'');h(fn,'chip',`font-size:42px;background:${GOLD};color:#221a00`,'FUNDING RUKI ⛔'.replace(' ⛔',''));K.in(fn,tFu,'pop',.3);sfx(tRu,'buzzer',.35);
 const fg=T(r,'anton c',`top:1000px;font-size:170px;color:${RED};text-shadow:0 0 60px rgba(255,59,59,.6)`,'FAT GAYA!');K.in(fg,tFa-.05,'slam',.28);sfx(tFa,'bigimpact',.65);shakeAt(tFa+.03,26,.5);flashAt(tFa,.45);
},{dim:.72,tint:'#3a0a0a'});

// ---------- GALTI #3 (GOVERNANCE) ----------
G(['x1','x2'],(r,K,s,e)=>{
 const tJ=WT('June','x1'),tAu=WT('auditor','x1'),tDe=WT('Deloitte','x2'),tVC=WT('VC','x2'),tBo=WT('board','x2'),tRe=WT('resign','x2');
 chap(r,K,3,'GOVERNANCE FAIL',s,PUR);
 const dt=T(r,'',`left:0;right:0;top:250px;text-align:center`,'');h(dt,'chip',`font-size:46px;background:#fff;color:#111`,'JUNE 2023');K.in(dt,tJ-.1,'down',.3);sfx(tJ,'whoosh2',.35);
 const pl=plate(r,`left:${CX-250}px;top:360px;width:500px;height:150px;display:flex;align-items:center;justify-content:center`);LG(pl,'Logo_of_Deloitte.svg',86,'position:relative');K.in(pl,tAu-.1,'zoom',.35);sfx(tAu,'pop',.4);
 const al=T(r,'inter c',`top:530px;font-size:34px;color:#fff;font-weight:800;letter-spacing:6px`,'AUDITOR');K.in(al,tAu+.1,'up',.3);
 const seats=[0,1,2].map(i=>{const c=card(r,`left:${110+i*300}px;top:620px;width:260px;height:300px;text-align:center;padding-top:30px;border-color:${PUR}`);const ib=h(c,'',`position:relative;display:inline-block;width:110px;height:110px`);icon(ib,'user',110,'#fff','left:0;top:0',2);h(c,'anton',`font-size:48px;color:#fff;margin-top:10px`,'VC #'+(i+1));h(c,'inter',`font-size:24px;color:rgba(255,255,255,.6);font-weight:700`,'BOARD MEMBER');K.in(c,tVC-.15+i*.1,'up',.3);return c});sfx(tVC,'pop',.4);sfx(tBo,'pop2',.35);
 const allX=[pl,...seats];
 K.fn(t=>{const p=Ez.in(P(t,tRe+.05,.5));allX.forEach((c,i)=>{if(p>0){c.style.filter=`grayscale(1)`;c.style.transform+=` translateY(${p*40}px)`;c.style.opacity=String(parseFloat(c.style.opacity||1)*(1-p*.6))}})});
 const st=stamp(r,'RESIGNED',RED,`left:220px;top:960px;font-size:120px;transform:rotate(-8deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(st,tRe-.05,'slam',.28,{r:-8});sfx(tRe,'bigimpact',.6);shakeAt(tRe+.04,18,.35);
 const ek=T(r,'hand c',`top:1170px;font-size:62px;color:${GOLD}`,'ek saath, ek hi din!');write(K,ek,tRe+.4,.5);
},{dim:.74,tint:'#24123a'});

G(['x3','x4'],(r,K,s,e)=>{
 const tJ=WT('June','x3'),tPr=WT('Prosus','x3'),t500=WT('$500M+','x3'),tIn=WT('investment','x4'),t0=WT('$0','x4'),tMa=WT('mark','x4');
 chap(r,K,3,'GOVERNANCE FAIL',s,PUR);
 const dt=T(r,'',`left:0;right:0;top:250px;text-align:center`,'');h(dt,'chip',`font-size:46px;background:#fff;color:#111`,'JUNE 2024');K.in(dt,tJ-.1,'down',.3);sfx(tJ,'whoosh2',.35);
 const pw=T(r,'',`left:0;right:0;top:350px;text-align:center`,'');const pp=h(pw,'',`display:inline-block;padding:14px 50px;border-radius:18px;background:#fff;color:#1a1a1a;font-family:Mont;font-weight:900;font-size:84px;letter-spacing:8px;box-shadow:0 20px 50px rgba(0,0,0,.55)`,'PROSUS');K.in(pp,tPr-.1,'zoom',.35);sfx(tPr,'pop',.4);
 const iv=T(r,'inter c',`top:500px;font-size:34px;color:rgba(255,255,255,.75);font-weight:800;letter-spacing:6px`,"BYJU'S MEIN INVESTMENT");K.in(iv,tPr+.15,'up',.3);
 const n=T(r,'anton c',`top:560px;font-size:240px;line-height:1;color:${GREEN}`,'$500M+');K.in(n,t500-.1,'zoom',.3);sfx(t500,'impact',.45);
 K.fn(t=>{if(t>t0-.3){const p=Ez.in(P(t,t0-.3,.35));const v=Math.round(500*(1-p));n.innerHTML=p>=1?'$0':'$'+v+'M';n.style.color=p>.4?RED:GOLD}});sfx(t0,'bigimpact',.6);shakeAt(t0+.04,18,.35);flashAt(t0,.3);
 const st=stamp(r,'MARKED TO ZERO',RED,`left:120px;top:860px;font-size:100px;transform:rotate(-6deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(st,tMa-.05,'slam',.28,{r:-6});sfx(tMa,'impact',.5);
},{dim:.74,tint:'#24123a'});

G(['x5','x6','x7'],(r,K,s,e)=>{
 const tO=WT('October','x5'),tSu=WT('Supreme','x5'),tB=WT('BCCI','x6'),t158=WT('₹158.9','x6'),tDf=WT('default','x6'),tIn=WT('insolvency','x7'),tRe=WT('restore','x7');
 chap(r,K,3,'GOVERNANCE FAIL',s,PUR);
 const dt=T(r,'',`left:0;right:0;top:250px;text-align:center`,'');h(dt,'chip',`font-size:46px;background:#fff;color:#111`,'OCT 2024');K.in(dt,tO-.1,'down',.3);sfx(tO,'whoosh2',.35);
 const em=plate(r,`left:${CX-130}px;top:340px;width:260px;height:300px;display:flex;align-items:center;justify-content:center;background:#f3efe2`);LG(em,'Emblem_of_India.svg',260,'position:relative');K.in(em,tSu-.1,'drop',.35);sfx(tSu,'impact',.45);
 const sc=T(r,'anton c',`top:660px;font-size:80px;color:#fff`,'SUPREME COURT');K.in(sc,tSu+.1,'up',.3);
 const bp=plate(r,`left:140px;top:790px;width:200px;height:200px;border-radius:50%;display:flex;align-items:center;justify-content:center`);LG(bp,'BCCI.svg',180,'position:relative');K.in(bp,tB-.1,'pop',.3);sfx(tB,'pop',.4);
 const dc=card(r,`left:370px;top:790px;width:570px;height:200px;padding:24px 34px;border-color:${GOLD}`);h(dc,'inter',`font-size:28px;color:rgba(255,255,255,.7);font-weight:800;letter-spacing:4px`,'SPONSORSHIP DUES');const dv=h(dc,'anton',`font-size:96px;color:${GOLD};line-height:1.1`,'');count(K,dv,0,158.9,t158-.1,.6,v=>'₹'+v.toFixed(1)+' Cr');K.in(dc,t158-.15,'left',.3);sfx(t158,'impact',.4);
 const df=T(r,'',`left:370px;top:1000px;width:570px;text-align:center`,'');h(df,'chip',`font-size:40px;background:${RED};color:#fff`,'DEFAULT');K.in(df,tDf,'pop',.3);sfx(tDf,'buzzer',.35);
 const st=stamp(r,'INSOLVENCY RESTORED',RED,`left:70px;top:1090px;font-size:80px;transform:rotate(-5deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(st,tRe-.05,'slam',.28,{r:-5});sfx(tRe,'bigimpact',.6);shakeAt(tRe+.04,18,.35);
 const gv=icon(r,'gavel',170,'#c98a3a',`left:820px;top:380px`,2);K.in(gv,tIn-.1,'drop',.3);K.fn(t=>{if(t>tRe-.1){const k=t-tRe+.1;gv.style.transform+=` rotate(${-30*Math.exp(-k*6)*Math.cos(k*14)}deg)`}});
},{dim:.74,tint:'#24123a'});

// ---------- ENDING ----------
G(['e1','e2'],(r,K,s,e)=>{
 const tCr=WT('crash','e1'),tFo=WT('founder','e1'),tVC=WT('VCs','e1'),tHy=WT('hype','e2'),tGo=WT('governance','e2'),tBh=WT('bhula','e2');
 const b=byju(r,`left:${CX-200}px;top:300px`,96);K.in(b,s,'pop',.3);K.fn(t=>{if(t>tCr){const p=P(t,tCr,.3);b.style.filter=`grayscale(${p})`;b.style.transform+=` rotate(${-6*p}deg)`}});sfx(tCr,'glitch',.4);
 const c1=card(r,`left:110px;top:500px;width:410px;height:250px;text-align:center;padding-top:26px;border-color:${GOLD}`);const i1=h(c1,'',`position:relative;display:inline-block;width:100px;height:100px`);icon(i1,'user',100,GOLD,'left:0;top:0',2);h(c1,'anton',`font-size:56px;color:#fff;margin-top:6px`,'FOUNDER');K.in(c1,tFo-.12,'left',.32);sfx(tFo,'pop',.4);
 const pl=T(r,'anton',`left:${CX-30}px;top:570px;font-size:110px;color:#fff`,'+');K.in(pl,tVC-.2,'pop',.25);
 const c2=card(r,`left:560px;top:500px;width:410px;height:250px;text-align:center;padding-top:26px;border-color:${PUR}`);const i2=h(c2,'',`position:relative;display:inline-block;width:100px;height:100px`);icon(i2,'users',100,PUR,'left:0;top:0',2);h(c2,'anton',`font-size:56px;color:#fff;margin-top:6px`,'VCs');K.in(c2,tVC-.12,'right',.32);sfx(tVC,'impact',.45);
 // scale: HYPE vs GOVERNANCE
 const sc=T(r,'',`left:${CX-380}px;top:800px;width:760px;height:400px`,'');const beam=h(sc,'abs',`left:60px;top:80px;width:640px;height:16px;border-radius:8px;background:#ddd;transform-origin:50% 50%`);h(sc,'abs',`left:372px;top:88px;width:16px;height:260px;background:#ddd`);
 const pa=h(beam,'abs anton',`left:-40px;top:20px;width:260px;height:120px;border-radius:20px;background:${RED};text-align:center;line-height:120px;font-size:60px;color:#fff`,'HYPE');const pb=h(beam,'abs anton',`right:-40px;top:20px;width:300px;height:120px;border-radius:20px;background:${GREEN};text-align:center;line-height:120px;font-size:50px;color:#03301a`,'GOVERNANCE');
 K.in(sc,tHy-.15,'up',.35);sfx(tHy,'whoosh2',.4);K.fn(t=>{const p=Ez.back(P(t,tGo,.5));beam.style.transform=`rotate(${-14*p}deg)`;pa.style.transform=`rotate(${14*p}deg)`;pb.style.transform=`rotate(${14*p}deg)`});
 const bh=T(r,'hand c',`top:1180px;font-size:70px;color:${GOLD}`,'governance bhula di');write(K,bh,tBh,.5);sfx(tBh,'impact',.4);
},{dim:.72,tint:'#24123a'});

G('e3',(r,K,s,e)=>{
 const tRu=WT('rule','e3'),tEq=WT('Equity','e3'),tMa=WT('maaf','e3'),tDo=WT('dollar','e3'),tAu=WT('audit','e3'),tKa=WT('kabhi','e3'),tNa=WT('nahi','e3');
 leak(s-.1,.9,.1);
 const t=T(r,'anton c',`top:280px;font-size:100px;color:#fff;line-height:1`,'BUSINESS KA <span style="color:'+GOLD+'">#1 RULE</span>');K.in(t,s,'zoom',.35);sfx(s,'impact',.5);
 const row=(y,ic,lab,ok,t0,col)=>{const c=card(r,`left:110px;top:${y}px;width:860px;height:170px;display:flex;align-items:center;gap:28px;padding:0 40px;border-color:${col}`);const ib=h(c,'',`position:relative;width:100px;height:100px;flex:none`);icon(ib,ic,100,col,'left:0;top:0',2.2);h(c,'anton',`font-size:60px;color:#fff;flex:1`,lab);h(c,'anton',`font-size:50px;color:${col}`,ok);K.in(c,t0-.12,'left',.32);return c};
 row(440,'circle-check','EQUITY INVESTORS','MAAF ✓'.replace(' ✓',''),tEq,GREEN);sfx(tMa,'ding',.45);
 row(640,'circle-x','DOLLAR DEBT','NEVER',tDo,RED);sfx(tDo,'buzzer',.35);
 row(840,'circle-x','AUDIT RULES','NEVER',tAu,RED);sfx(tAu,'buzzer',.35);
 const k=T(r,'anton c',`top:1060px;font-size:110px;color:${RED};text-shadow:0 0 50px rgba(255,59,59,.5)`,'KABHI MAAF NAHI');K.in(k,tNa-.15,'slam',.3);sfx(tNa,'bigimpact',.55);shakeAt(tNa+.03,14,.3);
},{dim:.74,tint:'#1a1030'});

G('#END',(r,K,s,e)=>{
 leak(s-.15,1.0,.12);
 const a=T(r,'anton c',`top:400px;font-size:130px;color:#fff;line-height:1.05`,'<span style="color:'+GREEN+'">$22B</span> → <span style="color:'+RED+'">$0</span>');K.in(a,s,'zoom',.4);sfx(s,'impact',.45);
 const q=T(r,'',`left:0;right:0;top:600px;text-align:center`,'');h(q,'chip',`font-size:44px;background:#fff;color:#000`,'Sabse badi galti kaunsi? 1, 2 ya 3?');K.in(q,s+.4,'up',.35);sfx(s+.4,'pop',.4);
 const n=T(r,'hand c',`top:720px;font-size:64px;color:${GOLD}`,'comment karo · save karo · share karo');write(K,n,s+.8,.7);
 K.fn(t=>{r.style.opacity=1-P(t,e-.4,.4)});
},{caps:false,dim:.82,tint:'#1a0a14'});
