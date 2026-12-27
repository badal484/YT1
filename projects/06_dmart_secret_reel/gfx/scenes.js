// ====================== DMART REEL (9:16) ======================
const CX=W/2;const DG='#1f7a3a';
function chipEl(r,text,bg,fg,css,fs=36){const w=T(r,'',css,'');h(w,'chip',`font-size:${fs}px;background:${bg};color:${fg}`,text);return w}
function LG(parent,f,hh,css=''){return im(parent,'../assets/'+f,'abs',`height:${hh}px;${css}`)}
function plate(parent,css){return h(parent,'abs',`border-radius:22px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.6);${css}`)}
function card(r,css){return T(r,'',`border-radius:26px;background:rgba(12,13,16,.86);border:2px solid rgba(255,255,255,.14);box-shadow:0 30px 70px rgba(0,0,0,.6);${css}`,'')}
function bar(r,x,y,w,hh,col,t0,d,K){const b=T(r,'',`left:${x}px;top:${y}px;width:${w}px;height:${hh}px;border-radius:${hh/2}px;background:${col};transform-origin:0 50%`,'');K.fn(t=>{b.style.transform=`scaleX(${Ez.out(P(t,t0,d))})`;b.style.opacity=t<t0?0:1});return b}

// ---------- HOOK ----------
G('h1',(r,K,s,e)=>{
 const tM=WT('MBA','h1'),tL=WT('late','h1');
 const bk=T(r,'',`left:${CX-380}px;top:320px;width:760px;height:900px;border-radius:12px 26px 26px 12px;background:linear-gradient(135deg,#7a1020,#4a0812);box-shadow:inset 26px 0 0 rgba(0,0,0,.25),0 40px 80px rgba(0,0,0,.7)`,'');
 icon(bk,'graduation-cap',170,GOLD,'left:295px;top:90px',1.4);
 h(bk,'abs serif',`left:0;right:0;top:290px;text-align:center;font-size:96px;color:${GOLD};line-height:1`,'MBA');
 h(bk,'abs mono',`left:0;right:0;top:410px;text-align:center;font-size:30px;color:rgba(255,220,160,.85);letter-spacing:5px`,'WORKING CAPITAL · 101');
 const pg=paper(bk,`position:absolute;left:70px;top:520px;width:620px;padding:34px 36px`);
 h(pg,'mono',`font-size:24px;color:#6a645a;letter-spacing:2px`,'CHAPTER 4 · PAYABLES');
 const rule=h(pg,'serif',`margin-top:12px;font-size:50px;line-height:1.2;color:${INK};position:relative;display:inline-block`,'"Pay suppliers as <b>late</b> as possible."');
 const hl=hiliter(rule,`left:-6px;top:6px;width:104%;height:90%;z-index:-1`);K.fn(t=>{hl.style.transform=`scaleX(${Ez.out(P(t,tL-.1,.45))})`});sfx(tL,'swoosh',.35);
 K.in(bk,s+.05,'rise',.55,{r:-3});sfx(s+.05,'whoosh2',.4);K.fn(t=>{bk.style.transform+=` rotate(${Math.sin(t*1.2)*.6}deg)`});
 const ck=scrib(r,'check',740,960,160,120,GREEN,12,2);draw(K,ck,WT('paisa','h1')-.1,.3);sfx(WT('paisa','h1'),'ding',.4);
},{dim:.55,tint:'#3a2f5a'});

G(['h2','h3'],(r,K,s,e)=>{
 const tD=WT('DMart','h2'),tR=WT('Radhakishan','h2'),tU=WT('ulta','h3'),t50=WT('₹50,000','h3'),tE=WT('empire','h3');
 const lp=plate(r,`left:${CX-330}px;top:320px;width:660px;height:200px;display:flex;align-items:center;justify-content:center`);LG(lp,'DMart_Logo.svg',140,'position:relative');
 K.in(lp,tD-.12,'slam',.3);sfx(tD-.05,'impact',.5);flashAt(tD-.05,.2,.1);
 // founder file
 const fc=card(r,`left:${CX-400}px;top:560px;width:800px;height:360px;display:flex;align-items:center;gap:30px;padding:0 34px`);
 const ph=h(fc,'',`position:relative;width:270px;height:300px;border-radius:16px;overflow:hidden;background:#24272e;flex:none;border:4px solid #fff`);
 if(CFG.damani)im(ph,'../assets/damani.jpg','',`width:100%;height:100%;object-fit:cover`);else icon(ph,'user',180,'rgba(255,255,255,.3)','left:20px;top:30px',1.3);
 const tx=h(fc,'',``);h(tx,'mono',`font-size:24px;letter-spacing:4px;color:rgba(255,255,255,.55)`,'FOUNDER, DMART');h(tx,'anton',`font-size:84px;color:#fff;line-height:1.02;margin-top:6px`,'Radhakishan<br>Damani');
 K.in(fc,tR-.15,'up',.4);sfx(tR-.1,'shutter',.5);
 // flipped rule
 const ul=T(r,'',`left:0;right:0;top:960px;text-align:center`,'');const ut=h(ul,'chip',`font-size:52px;background:${GOLD};color:#000;display:inline-block`,'PAY SUPPLIERS LATE');
 K.in(ul,WT('exact','h3')-.15,'up',.3);K.fn(t=>{const p=Ez.io(P(t,tU-.05,.45));ut.style.transform=`rotate(${180*p}deg)`;if(t>tU+.35){ut.innerHTML='PAY SUPPLIERS <b>FAST</b>';ut.style.transform='rotate(0deg)';ut.style.background=GREEN}else{ut.innerHTML='PAY SUPPLIERS LATE';ut.style.background=GOLD}});
 sfx(tU-.05,'whoosh',.45);sfx(tU+.35,'pop2',.45);
 [fc,ul].forEach(x=>K.out(x,t50-.25,.2));
 const n=T(r,'anton c',`top:620px;font-size:200px;color:${GREEN};line-height:1;text-shadow:0 0 60px rgba(47,224,138,.4),0 10px 30px #000`,'');count(K,n,0,50000,t50-.15,.8,v=>'₹'+fmtIN(Math.round(v/100)*100)+'<span style="font-size:.4em;color:#fff"> CR</span>');
 K.in(n,t50-.2,'zoom',.35);sfx(t50,'bigimpact',.55);shakeAt(t50+.03,14,.35);
 const em=T(r,'anton c',`top:860px;font-size:130px;color:#fff;letter-spacing:6px`,'EMPIRE');K.in(em,tE-.1,'slam',.3);sfx(tE,'impact',.45);punch(tE,1.05);
 const cr=icon(r,'crown',110,GOLD,`left:${CX-55}px;top:1010px`,2);K.in(cr,tE+.15,'pop',.35);
},{dim:.62,tint:'#1a4a30'});

// ---------- CONTEXT ----------
G(['c1','c2'],(r,K,s,e)=>{
 const t1=WT('grocery','c1'),tM=WT('mushkil','c1'),tMg=WT('Margin','c2'),t14=WT('14','c2');
 const g=T(r,'anton c',`top:330px;font-size:120px;color:#fff;line-height:1`,'GROCERY RETAIL');K.in(g,t1-.1,'up',.35);
 const sb=chipEl(r,'SABSE MUSHKIL BUSINESS',RED,'#fff','left:0;right:0;top:480px;text-align:center',48);K.in(sb,tM-.15,'slam',.3);sfx(tM,'impact',.45);
 // ₹100 split
 const c=card(r,`left:110px;top:620px;width:860px;padding:40px 44px`);
 h(c,'mono',`font-size:30px;letter-spacing:4px;color:rgba(255,255,255,.6)`,'HAR ₹100 KI BIKRI MEIN');
 const tr=h(c,'',`position:relative;margin-top:24px;height:120px;border-radius:16px;overflow:hidden;background:#2a2d34`);
 const cost=h(tr,'abs',`left:0;top:0;height:100%;width:85.5%;background:#5b616d;transform-origin:0 50%`);const mg=h(tr,'abs',`left:85.5%;top:0;height:100%;right:0;background:${GREEN};transform-origin:0 50%`);
 h(cost,'abs anton',`left:30px;top:22px;font-size:62px;color:#fff`,'₹85 MAAL KI COST');
 const lb=h(c,'',`display:flex;justify-content:flex-end;margin-top:20px`);const ml=h(lb,'anton',`font-size:90px;color:${GREEN}`,'14–15%');h(c,'inter',`text-align:right;font-size:32px;color:#fff;font-weight:800;letter-spacing:3px`,'GROSS MARGIN');
 K.in(c,tMg-.25,'up',.35);K.fn(t=>{cost.style.transform=`scaleX(${Ez.out(P(t,tMg-.1,.5))})`;mg.style.transform=`scaleX(${Ez.out(P(t,t14-.1,.4))})`;ml.style.opacity=cl(P(t,t14,.2))});sfx(t14,'pop',.45);
 const ar=scrib(r,'arrowD',820,520,120,110,GREEN,7,3);draw(K,ar,t14+.2,.3);
},{dim:.62,tint:'#1f3a5a'});

G('c3',(r,K,s,e)=>{
 const tB=WT('Big','c3'),tR=WT('rent','c3'),tD=WT('debt','c3'),tT=WT('toot','c3');
 const lp=plate(r,`left:${CX-300}px;top:470px;width:600px;height:230px;display:flex;align-items:center;justify-content:center;overflow:hidden`);LG(lp,'Big_Bazaar_Logo.svg',170,'position:relative');
 K.in(lp,tB-.12,'drop',.45);sfx(tB,'pop',.45);
 const mk=(txt,x,t0)=>{const w=T(r,'',`left:${x}px;top:250px;width:260px;height:180px;border-radius:20px 20px 30px 30px;background:linear-gradient(180deg,#3a3d45,#16171b);text-align:center;box-shadow:0 20px 40px rgba(0,0,0,.6)`,'');
  icon(w,'weight',70,'#fff','left:95px;top:16px',2);h(w,'abs anton',`left:0;right:0;top:92px;font-size:62px;color:${RED}`,txt);
  K.fn(t=>{const p=P(t,t0,.4);const y=lerp(-500,0,Ez.in(p));w.style.transform=`translateY(${y}px)`;w.style.opacity=t<t0?0:1});return w};
 mk('RENT',230,tR-.35);mk('DEBT',590,tD-.35);sfx(tR+.05,'impact',.45);sfx(tD+.05,'impact',.45);shakeAt(tR+.05,10,.2);shakeAt(tD+.05,12,.25);
 K.fn(t=>{const p=Ez.in(P(t,tT,.5));lp.style.transform+=` translateY(${p*260}px) rotate(${p*10}deg) scaleY(${1-p*.25})`;lp.style.filter=t>tR?`grayscale(${P(t,tR,.8)})`:''});
 const st=stamp(r,'TOOT GAYE',RED,`left:250px;top:820px;font-size:120px;transform:rotate(-7deg);background:rgba(20,0,0,.85);-webkit-mask:none;mask:none`);K.in(st,tT-.05,'slam',.3,{r:-7});sfx(tT,'bigimpact',.55);shakeAt(tT+.03,18,.4);flashAt(tT,.25);
},{dim:.62,tint:'#5a1a1a'});

G(['c4','c5','c6','c7'],(r,K,s,e)=>{
 const tF=WT('FY24','c4'),tRv=WT('₹50,789','c4'),tP=WT('₹2,536','c6'),tTV=WT('TV','c7'),tC=WT('celebrity','c7');
 const lp=plate(r,`left:${CX-200}px;top:290px;width:400px;height:120px;display:flex;align-items:center;justify-content:center`);LG(lp,'DMart_Logo.svg',84,'position:relative');K.in(lp,s,'down',.35);
 const fy=chipEl(r,'FY24 RESULTS','#fff','#000','left:0;right:0;top:440px;text-align:center',40);K.in(fy,tF-.1,'pop',.3);sfx(tF,'pop',.4);
 const rc=card(r,`left:110px;top:540px;width:860px;padding:30px 40px`);h(rc,'inter',`font-size:32px;color:rgba(255,255,255,.65);font-weight:800;letter-spacing:4px`,'REVENUE');
 const rv=h(rc,'anton',`font-size:130px;color:#fff;line-height:1.05`,'');count(K,rv,0,50789,tRv-.15,.9,v=>'₹'+fmtIN(Math.round(v))+'<span style="font-size:.42em"> CR</span>');K.in(rc,tRv-.3,'left',.35);sfx(tRv,'impact',.45);
 const pc=card(r,`left:110px;top:800px;width:860px;padding:30px 40px;border-color:${GREEN}66`);h(pc,'inter',`font-size:32px;color:${GREEN};font-weight:800;letter-spacing:4px`,'NET PROFIT');
 const pv=h(pc,'anton',`font-size:130px;color:${GREEN};line-height:1.05`,'');count(K,pv,0,2536,tP-.15,.8,v=>'₹'+fmtIN(Math.round(v))+'<span style="font-size:.42em"> CR</span>');K.in(pc,tP-.3,'right',.35);sfx(tP,'impact',.5);
 icon(pc,'trending-up',110,GREEN,'right:40px;top:60px',2.2);
 [rc,pc,fy].forEach(x=>K.out(x,tC-.3,.2));
 const tv=T(r,'',`left:${CX-210}px;top:520px;width:420px;height:420px`,'');icon(tv,'tv',420,'#fff','left:0;top:0',1.4);h(tv,'abs inter',`left:0;right:0;top:150px;text-align:center;font-size:40px;color:#fff;font-weight:800`,'CELEBRITY<br>AD');
 const x=scrib(tv,'cross',60,80,300,270,RED,18,4);K.in(tv,tC-.15,'pop',.35);draw(K,x,tTV,.3);sfx(tTV,'buzzer',.35);
 const z=chipEl(r,'AD BUDGET: ZERO SHOR','#fff','#000','left:0;right:0;top:980px;text-align:center',46);K.in(z,tTV+.2,'up',.3);
},{dim:.62,tint:'#1a4a30'});

G('#KAISE',(r,K,s,e)=>{
 const q=T(r,'anton c',`top:560px;font-size:330px;color:#fff;text-shadow:0 10px 60px rgba(0,0,0,.8)`,'KAISE?');K.in(q,s-.02,'slam',.26);sfx(s,'impact',.55);shakeAt(s+.03,12,.25);
 K.fn(t=>{q.style.transform+=` scale(${1+P(t,s,1)*.06})`});
},{dim:.85,caps:false,tint:'#3a2f5a'});

// ---------- SECRET 1 ----------
function secretCard(r,K,n,title,col,ic,tN,tT){
 const k=T(r,'inter c',`top:420px;font-size:48px;color:rgba(255,255,255,.75);font-weight:800;letter-spacing:14px`,'SECRET #'+n);K.in(k,tN-.1,'down',.35);sfx(tN,'whoosh2',.45);
 const i=icon(r,ic,170,col,`left:${CX-85}px;top:520px`,1.8);K.in(i,tN+.05,'pop',.4);
 const t=T(r,'anton c',`top:730px;font-size:150px;color:#fff;line-height:.95;text-shadow:0 10px 40px #000`,title);K.in(t,tT-.12,'slam',.3);sfx(tT,'bigimpact',.55);shakeAt(tT+.03,14,.3);flashAt(tT,.22);
 return t}
G('s1',(r,K,s,e)=>{secretCard(r,K,1,'FAST PAYMENT<br><span style="color:'+GREEN+'">ARBITRAGE</span>',GREEN,'zap',WT('Pehla','s1'),WT('Fast','s1'))},{dim:.78,caps:true,tint:'#1a4a30'});

G(['s2','s3','s4','s5'],(r,K,s,e)=>{
 const tO=WT('supermarkets','s2'),t30=WT('30','s3'),t60=WT('60','s3'),tD=WT('DMart','s4'),t7=WT('7','s4'),tC=WT('cash','s5');
 const hd=T(r,'inter c',`top:300px;font-size:42px;color:#fff;font-weight:800;letter-spacing:6px`,'SUPPLIER KO PAISA KAB?');K.in(hd,s,'down',.35);
 const X=110,Wd=860,Y1=470,Y2=800;
 // scale 0..60 days
 const ax=T(r,'',`left:${X+34}px;top:${Y2+200}px;width:${Wd-68}px;height:4px;background:rgba(255,255,255,.4)`,'');K.in(ax,s,'fade',.3);
 [0,10,30,60].forEach(d=>{const l=T(r,'mono',`left:${X+34+(Wd-68)*d/60-40}px;width:80px;text-align:center;top:${Y2+214}px;font-size:30px;color:rgba(255,255,255,.7)`,d+'d');K.in(l,s+.1,'fade',.3)});
 const c1=card(r,`left:${X}px;top:${Y1}px;width:${Wd}px;height:260px;padding:26px 34px`);h(c1,'inter',`font-size:36px;color:rgba(255,255,255,.75);font-weight:800;letter-spacing:3px`,'DOOSRE SUPERMARKETS');
 K.in(c1,tO-.15,'left',.35);
 const b1=bar(r,X+34,Y1+110,(Wd-68)*.5,70,'#8a8f99',t30-.1,.5,K);const b1b=bar(r,X+34+(Wd-68)*.5,Y1+110,(Wd-68)*.5,70,'repeating-linear-gradient(90deg,#ff6a6a 0 20px,#c81f2c 20px 40px)',t60-.1,.5,K);b1b.style.borderRadius='0 35px 35px 0';b1.style.borderRadius='35px 0 0 35px';
 const v1=T(r,'anton',`left:${X+34}px;top:${Y1+190}px;font-size:56px;color:${RED}`,'30–60 DIN ROKTE HAIN');K.in(v1,WT('rok','s3')-.1,'up',.3);sfx(t30,'pop',.35);sfx(t60,'pop',.35);
 const hg=icon(c1,'hourglass',80,RED,'right:34px;top:22px',2);K.fn(t=>{hg.style.transform=`rotate(${Math.floor(t*1.5)*180}deg)`});
 const c2=card(r,`left:${X}px;top:${Y2-30}px;width:${Wd}px;height:230px;padding:26px 34px;border-color:${GREEN}88`);const dl=h(c2,'',`position:relative;height:60px`);LG(dl,'DMart_Logo.svg',56,'left:0;top:0;background:#fff;border-radius:10px;padding:4px 10px');
 K.in(c2,tD-.15,'left',.35);sfx(tD,'pop2',.4);
 const b2=bar(r,X+34,Y2+80,(Wd-68)*10/60,70,GREEN,t7-.05,.3,K);
 const v2=T(r,'anton',`left:${X+34+(Wd-68)*10/60+30}px;top:${Y2+78}px;font-size:66px;color:${GREEN}`,'7–10 DIN');K.in(v2,t7+.1,'left',.3);sfx(t7,'ding',.45);
 const z=icon(r,'zap',80,GREEN,`right:150px;top:${Y2-10}px`,2.2);K.in(z,tC-.1,'pop',.3);
 const cs=stamp(r,'CASH ⚡ FAST'.replace(' ⚡',''),GREEN,`left:560px;top:${Y2+90}px;font-size:60px;transform:rotate(-6deg);background:rgba(0,30,15,.9);-webkit-mask:none;mask:none`);K.in(cs,tC-.05,'slam',.3,{r:-6});sfx(tC,'impact',.5);
},{dim:.7,tint:'#1a4a30'});

G(['s6','s7','s8'],(r,K,s,e)=>{
 // flywheel
 const cx=CX,cy=790,R=330;
 const N=[['FAST CASH','zap',GREEN,WT('fast','s6')],['EXTRA DISCOUNT','tag',GOLD,WT('discount','s6')],['SASTE DAAM','indian-rupee',GOLD,WT('customers','s7')],['ZYADA BHEED','users','#4da3ff',WT('bheed','s8')],['TEZ BIKRI','shopping-cart',GREEN,WT('bikta','s8')]];
 const ring=T(r,'',`left:${cx-R}px;top:${cy-R}px;width:${2*R}px;height:${2*R}px`,`<svg width="${2*R}" height="${2*R}" style="overflow:visible"><circle cx="${R}" cy="${R}" r="${R-10}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="10" stroke-dasharray="26 18" pathLength="1000"/></svg>`);
 K.in(ring,s,'zoom',.5);const rot=WT('bikta','s8')+.2;K.fn(t=>{ring.style.transform+=` rotate(${t*14+(t>rot?Ez.out(P(t,rot,1.2))*360:0)}deg)`});
 const hub=T(r,'',`left:${cx-150}px;top:${cy-70}px;width:300px;height:140px;display:flex;align-items:center;justify-content:center`,'');const hp=plate(hub,`left:0;top:0;width:300px;height:140px;display:flex;align-items:center;justify-content:center`);LG(hp,'DMart_Logo.svg',70,'position:relative');K.in(hub,s+.1,'pop',.4);
 N.forEach(([lab,ic,col,t0],i)=>{const a=-Math.PI/2+i*2*Math.PI/5;const x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;
  const n=T(r,'',`left:${x-140}px;top:${y-90}px;width:280px;text-align:center`,'');const b=h(n,'',`position:relative;display:inline-block;width:120px;height:120px;border-radius:50%;background:#101114;border:5px solid ${col};box-shadow:0 0 30px ${col}66`);icon(b,ic,64,col,'left:23px;top:23px',2.2);
  h(n,'anton',`font-size:44px;color:#fff;margin-top:8px;text-shadow:0 4px 14px #000;line-height:1`,lab);K.in(n,t0-.12,'pop',.35);sfx(t0-.05,'pop2',.4)});
 const pass=WT('pass','s7');const ps=chipEl(r,'DISCOUNT → CUSTOMER KO','#fff','#000','left:0;right:0;top:300px;text-align:center',42);K.in(ps,pass-.1,'down',.3);
 const lb=T(r,'hand c',`top:1180px;font-size:70px;color:${GOLD}`,'flywheel chal pada ↻'.replace(' ↻',''));write(K,lb,rot,.5);sfx(rot,'whoosh2',.45);
},{dim:.72,tint:'#1a4a30'});

// ---------- SECRET 2 ----------
G(['m1','m2'],(r,K,s,e)=>{secretCard(r,K,2,'ZERO RENT<br><span style="color:'+RED+'">TRAP</span>',RED,'key-round',WT('Doosra','m1'),WT('Zero','m2'))},{dim:.78,caps:true,tint:'#5a1a1a'});

G(['m3','m4'],(r,K,s,e)=>{
 const tM=WT('malls','m3'),tR=WT('rent','m3'),t5=WT('5%','m4'),tK=WT('kiraye','m4');
 const st=card(r,`left:${CX-330}px;top:310px;width:660px;height:420px;overflow:hidden;padding:0`);
 const aw=h(st,'',`height:90px;background:repeating-linear-gradient(90deg,#c81f2c 0 60px,#fff 60px 120px)`);
 icon(st,'store',190,'#fff','left:235px;top:120px',1.4);h(st,'abs anton',`left:0;right:0;top:330px;text-align:center;font-size:54px;color:#fff`,'MALL STORE');
 K.in(st,tM-.2,'rise',.45);sfx(tM-.15,'swoosh',.4);
 const rt=stamp(r,'RENT',RED,`left:640px;top:330px;font-size:80px;transform:rotate(10deg);background:rgba(20,0,0,.9);-webkit-mask:none;mask:none`);K.in(rt,tR-.05,'slam',.3,{r:10});sfx(tR,'impact',.45);
 // ₹100 coin split
 const c=card(r,`left:110px;top:780px;width:860px;padding:30px 40px`);h(c,'mono',`font-size:30px;letter-spacing:4px;color:rgba(255,255,255,.6)`,'HAR ₹100 KI KAMAI MEIN SE');
 const tr=h(c,'',`position:relative;margin-top:20px;height:110px;border-radius:16px;overflow:hidden;background:#2a2d34`);
 const rest=h(tr,'abs',`left:0;top:0;height:100%;width:92%;background:#5b616d`);const kr=h(tr,'abs',`right:0;top:0;height:100%;width:8%;background:${RED};transform-origin:100% 50%`);
 const big=h(c,'anton',`margin-top:16px;font-size:110px;color:${RED};line-height:1`,'₹5–8 → KIRAYA');
 K.in(c,t5-.35,'up',.35);K.fn(t=>{kr.style.transform=`scaleX(${Ez.out(P(t,t5-.1,.5))})`;big.style.opacity=cl(P(t,tK-.2,.25))});sfx(t5,'pop',.4);sfx(tK,'buzzer',.35);
 const lnd=icon(r,'landmark',90,RED,'left:860px;top:1080px',2);K.in(lnd,tK,'pop',.3);
},{dim:.66,tint:'#5a1a1a'});

G('m5',(r,K,s,e)=>{
 const t80=WT('80%','m5'),tZ=WT('zameen','m5'),tK=WT('kharidta','m5');
 const lp=plate(r,`left:${CX-200}px;top:300px;width:400px;height:120px;display:flex;align-items:center;justify-content:center`);LG(lp,'DMart_Logo.svg',84,'position:relative');K.in(lp,s-.05,'down',.35);
 const n=T(r,'anton c',`top:440px;font-size:220px;color:${GREEN};line-height:1;text-shadow:0 0 50px rgba(47,224,138,.4)`,'');count(K,n,0,80,t80-.1,.6,v=>'~'+Math.round(v)+'%');K.in(n,t80-.15,'zoom',.35);sfx(t80,'impact',.5);
 const lb=T(r,'inter c',`top:680px;font-size:40px;color:#fff;font-weight:800;letter-spacing:4px`,'STORES KI ZAMEEN + BUILDING');K.in(lb,tZ-.1,'up',.3);
 const row=T(r,'',`left:70px;top:770px;width:940px;text-align:center`,'');
 for(let i=0;i<10;i++){const own=i<8;const b=h(row,'',`display:inline-block;position:relative;width:84px;height:110px;margin:0 4px`);icon(b,'store',84,own?GREEN:'rgba(255,255,255,.35)','left:0;top:0',2);
  if(own){const k=icon(b,'key-round',38,GOLD,'left:23px;top:78px',2.4);K.in(k,tK+.05+i*.05,'pop',.25)}K.in(b,tZ+i*.05,'pop',.3)}
 sfx(tK+.1,'ding',.45);
 const ow=chipEl(r,'KHUD KI · NO LANDLORD',GREEN,'#03301a','left:0;right:0;top:940px;text-align:center',48);K.in(ow,tK,'slam',.3);sfx(tK,'impact',.45);
},{dim:.66,tint:'#1a4a30'});

G(['m6','m7'],(r,K,s,e)=>{
 const pp=paper(r,`left:110px;top:340px;width:860px;padding:44px 50px`);h(pp,'mono',`font-size:30px;letter-spacing:4px;color:#6a645a`,'DMART KO KOI TENSION NAHI');h(pp,'',`margin:14px 0 20px;height:3px;background:${INK}`);
 const row=(txt,ic,t0)=>{const w=h(pp,'',`position:relative;display:flex;align-items:center;gap:24px;margin:22px 0`);const ib=h(w,'',`position:relative;width:90px;height:90px;flex:none`);icon(ib,ic,90,INK,'left:0;top:0',2);
  h(w,'anton',`font-size:66px;color:${INK}`,txt);const x=scrib(w,'strike',110,0,600,90,RED,12,t0);K.fn(t=>{w.style.opacity=cl(P(t,t0-.1,.2))});draw(K,x,t0+.5,.3);sfx(t0+.5,'swoosh',.35);return w};
 K.in(pp,s-.05,'rise',.5,{r:-1});
 row('HAR 3 SAAL RENT HIKE','trending-up',WT('teen','m6'));row('LANDLORD KA PRESSURE','user',WT('landlord','m7'));
 const nb=T(r,'anton c',`top:930px;font-size:140px;color:${GREEN}`,'TENSION FREE');K.in(nb,WT('pressure','m7')+.3,'slam',.3);sfx(WT('pressure','m7')+.3,'impact',.45);
},{dim:.62,tint:'#1a4a30'});

G('m8',(r,K,s,e)=>{
 const t15=WT('15','m8'),tK=WT('keemat','m8'),tG=WT('kai','m8');
 const c=card(r,`left:110px;top:320px;width:860px;height:760px;padding:34px 40px`);K.in(c,s-.05,'up',.35);
 h(c,'inter',`font-size:36px;color:#fff;font-weight:800;letter-spacing:3px`,'ZAMEEN KI KEEMAT');
 const Wc=780,Hc=520,ox=40,oy=180;let d='';for(let i=0;i<=30;i++){const p=i/30;const y=Hc-(Math.pow(p,1.8)*Hc*.9)-noise(i*1.7,3)*12;d+=(i?'L':'M')+(p*Wc).toFixed(0)+' '+y.toFixed(0)}
 const sv=T(r,'',`left:${110+ox}px;top:${320+oy}px;width:${Wc}px;height:${Hc}px`,`<svg width="${Wc}" height="${Hc}" style="overflow:visible"><path d="${d}" pathLength="1" fill="none" stroke="${GREEN}" stroke-width="12" stroke-linecap="round" stroke-dasharray="1 2" stroke-dashoffset="1" style="filter:drop-shadow(0 0 14px ${GREEN})"/><line x1="0" y1="${Hc}" x2="${Wc}" y2="${Hc}" stroke="rgba(255,255,255,.4)" stroke-width="3"/></svg>`);
 const pth=sv.querySelector('path');K.fn(t=>{pth.style.strokeDashoffset=1-Ez.io(P(t,t15-.1,tG-t15+.6))});
 const yl=T(r,'mono',`left:150px;top:${320+oy+Hc+16}px;width:780px;display:flex;justify-content:space-between;font-size:30px;color:rgba(255,255,255,.7)`,'<span>Aaj</span><span>15–20 saal baad</span>');K.in(yl,t15-.1,'fade',.3);
 const kg=stamp(r,'KAI GUNA ↑',GREEN,`left:520px;top:420px;font-size:80px;transform:rotate(-6deg);background:rgba(0,30,15,.9);-webkit-mask:none;mask:none`);K.in(kg,tG-.05,'slam',.3,{r:-6});sfx(tG,'bigimpact',.5);shakeAt(tG+.03,12,.3);
 sfx(tK,'whoosh2',.35);
},{dim:.66,tint:'#1a4a30'});

// ---------- ENDING ----------
G('e1',(r,K,s,e)=>{
 const tB=WT('Blinkit','e1'),tZ=WT('Zepto','e1'),t10=WT('10-minute','e1'),tD=WT('DMart','e1'),tC=WT('challenge','e1');
 const b=plate(r,`left:110px;top:330px;width:400px;height:260px;display:flex;align-items:center;justify-content:center;background:#f8cb46`);LG(b,'Blinkit-yellow-rounded.svg',240,'position:relative');
 const z=plate(r,`left:570px;top:330px;width:400px;height:260px;display:flex;align-items:center;justify-content:center`);LG(z,'Zepto_Logo.svg',120,'position:relative');
 K.in(b,tB-.12,'left',.35);K.in(z,tZ-.12,'right',.35);sfx(tB,'pop',.45);sfx(tZ,'pop',.45);
 const tm=T(r,'',`left:0;right:0;top:640px;text-align:center`,'');const tt=h(tm,'anton',`display:inline-block;font-size:150px;color:#fff;line-height:1`,'');icon(tm,'timer',120,GOLD,`left:${CX-330}px;top:20px`,2.2);
 K.in(tm,t10-.1,'zoom',.35);K.fn(t=>{const p=P(t,t10-.1,1.2);const sec=Math.round(lerp(600,0,p));tt.innerHTML=`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`});sfx(t10,'heartbeat',.35);
 const vs=T(r,'anton c',`top:820px;font-size:90px;color:${RED}`,'VS');K.in(vs,tD-.2,'pop',.3);
 const d=plate(r,`left:${CX-220}px;top:930px;width:440px;height:130px;display:flex;align-items:center;justify-content:center`);LG(d,'DMart_Logo.svg',92,'position:relative');K.in(d,tD-.1,'up',.35);
 K.fn(t=>{if(t>tC)d.style.transform+=` translateX(${Math.sin(t*40)*4*Math.exp(-(t-tC)*3)}px)`});
 const ch=chipEl(r,'BADA CHALLENGE',RED,'#fff','left:0;right:0;top:1100px;text-align:center',50);K.in(ch,tC-.1,'slam',.3);sfx(tC,'impact',.5);shakeAt(tC,10,.25);
},{dim:.66,tint:'#3a2f5a'});

G(['e2','e3','e4','e5'],(r,K,s,e)=>{
 const tR=WT('rule','e2'),tCo=WT('cost','e4'),tCa=WT('cash','e4'),tCt=WT('control','e4'),tS=WT('shor','e5'),tZ=WT('zaroorat','e5');
 const pp=paper(r,`left:110px;top:330px;width:860px;padding:46px 52px`);
 h(pp,'mono',`font-size:30px;letter-spacing:6px;color:#6a645a;text-align:center`,'BUSINESS RULE');h(pp,'',`margin:14px 0 26px;height:3px;background:${INK}`);
 K.in(pp,tR-.25,'rise',.5,{r:-1});sfx(tR-.2,'swoosh',.45);
 const row=(txt,t0)=>{const w=h(pp,'',`display:flex;align-items:center;gap:22px;margin:18px 0`);const ib=h(w,'',`position:relative;width:80px;height:80px;flex:none;border-radius:50%;background:${GREEN}`);icon(ib,'check',56,'#03301a','left:12px;top:12px',3);
  h(w,'anton',`font-size:76px;color:${INK}`,txt);K.fn(t=>{w.style.opacity=cl(P(t,t0-.1,.2));w.style.transform=`translateX(${(1-Ez.out(P(t,t0-.1,.35)))*-50}px)`});sfx(t0,'pop2',.4);return w};
 row('COST STRUCTURE',tCo);row('CASH FLOW',tCa);
 const ct=h(pp,'',`margin-top:26px;text-align:center`);const cc=h(ct,'chip',`font-size:52px;background:${INK};color:${GOLD}`,'= CONTROL');K.fn(t=>{ct.style.opacity=cl(P(t,tCt-.1,.2));ct.style.transform=`scale(${lerp(1.4,1,Ez.out(P(t,tCt-.1,.35)))})`});sfx(tCt,'impact',.45);
 const sh=T(r,'',`left:0;right:0;top:1000px;text-align:center`,'');icon(sh,'tv',110,'#fff',`left:${CX-250}px;top:6px`,2);h(sh,'anton',`display:inline-block;font-size:110px;color:#fff;margin-left:110px`,'SHOR?');
 K.in(sh,tS-.1,'pop',.35);const xx=scrib(r,'cross',CX-260,990,520,140,RED,14,5);draw(K,xx,tZ,.3);sfx(tZ,'buzzer',.35);shakeAt(tZ+.05,10,.2);
},{dim:.62,tint:'#1a4a30'});

G('#END',(r,K,s,e)=>{
 leak(s-.15,1.0,.12);
 const lp=plate(r,`left:${CX-280}px;top:480px;width:560px;height:170px;display:flex;align-items:center;justify-content:center`);LG(lp,'DMart_Logo.svg',120,'position:relative');K.in(lp,s,'zoom',.45);sfx(s,'impact',.4);
 const a=T(r,'anton c',`top:720px;font-size:96px;color:#fff;line-height:1.05`,'CONTROL <span style="color:'+GREEN+'">&gt;</span> SHOR');K.in(a,s+.3,'up',.4);
 const n=T(r,'hand c',`top:880px;font-size:64px;color:${GOLD}`,'follow karo aise hi business secrets ke liye');write(K,n,s+.7,.7);
 K.fn(t=>{r.style.opacity=1-P(t,e-.4,.4)});
},{caps:false,tint:'#1a4a30'});
