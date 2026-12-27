// ====================== SATYAM REEL (9:16) ======================
const CX=W/2;
function chipEl(r,text,bg,fg,css,fs=36){const w=T(r,'',css,'');h(w,'chip',`font-size:${fs}px;background:${bg};color:${fg}`,text);return w}
function tagCard(r,title,sub,x,y,w,col='#fff'){const c=T(r,'',`left:${x}px;top:${y}px;width:${w}px;padding:26px 30px;border-radius:18px;background:rgba(10,10,14,.82);border:3px solid ${col}55;box-shadow:0 20px 50px rgba(0,0,0,.6)`,'');
 h(c,'anton',`font-size:58px;color:${col}`,title);if(sub)h(c,'inter',`margin-top:10px;font-size:28px;color:rgba(255,255,255,.75);font-weight:700`,sub);return c}

// ---- HOOK: Satyam nameplate ----
G('h1',(r,K,s,e)=>{
 const pl=T(r,'c',`top:640px`,'');
 if(CFG.satyamLogo)im(pl,'../assets/satyam_logo.png','',`height:170px;display:inline-block;filter:drop-shadow(0 10px 30px #000)`);
 else{h(pl,'serif',`font-size:190px;color:#fff;letter-spacing:6px;text-shadow:0 10px 40px rgba(0,0,0,.8)`,'Satyam');h(pl,'mono',`margin-top:10px;font-size:34px;letter-spacing:10px;color:${GOLD}`,'COMPUTER SERVICES LTD.')}
 K.in(pl,s,'zoom',.5);sfx(WT('Satyam','h1'),'impact',.35);
 const q=T(r,'hand c',`top:1060px;font-size:80px;color:#fff`,'naam suna hai?');write(K,q,WT('naam','h1'),.4);
},{dim:.55,caps:false,tint:'#1f3a5a'});

// ---- SATYAM -> MAYTAS tiles ----
G(['h2','#MAYTAS'],(r,K,s,e)=>{
 const L='SATYAM'.split(''),tw=150,gap=14,x0=CX-(6*tw+5*gap)/2,y0=760;
 const tU=WT('ulta','h2'),tF=ST['#MAYTAS'].a;
 const sub=T(r,'inter c',`top:560px;font-size:40px;letter-spacing:10px;color:rgba(255,255,255,.8);font-weight:800`,'ULTA PADHO');K.in(sub,tU,'up',.35);
 const tiles=L.map((ch,i)=>{const t=T(r,'anton',`left:${x0+i*(tw+gap)}px;top:${y0}px;width:${tw}px;height:${tw*1.15}px;border-radius:14px;background:linear-gradient(170deg,#f6efe0,#d9ceb4);color:${INK};font-size:120px;text-align:center;line-height:${tw*1.2}px;box-shadow:0 14px 0 #9c8f72,0 30px 50px rgba(0,0,0,.6)`,ch);
  K.in(t,s+.05+i*.07,'drop',.35);sfx(s+.05+i*.07,'click',.4);return t});
 // reverse: tile i -> position 5-i with arc
 tiles.forEach((t,i)=>{const dx=((5-i)-i)*(tw+gap);const t0=tF+.1+Math.abs(2.5-i)*.05;
  K.fn(tt=>{const p=Ez.io(P(tt,t0,.9));t.style.transform+=` translate(${dx*p}px,${-Math.sin(p*Math.PI)*(140+i*12)*(i%2?1:-1)}px) rotate(${Math.sin(p*Math.PI)*(i%2?14:-14)}deg)`;
   const on=tt>t0+.9;t.style.background=on?`linear-gradient(170deg,#ff4a4a,#b80f1f)`:`linear-gradient(170deg,#f6efe0,#d9ceb4)`;t.style.color=on?'#fff':INK;t.style.boxShadow=on?'0 14px 0 #6e0712,0 30px 60px rgba(255,40,40,.45)':'0 14px 0 #9c8f72,0 30px 50px rgba(0,0,0,.6)'})});
 sfx(tF+.05,'whoosh2',.55);const tR=tF+1.1;sfx(tR,'bigimpact',.6);shakeAt(tR,16,.35);flashAt(tR,.3);punch(tR,1.06);
 const c=scrib(r,'circle',x0-30,y0-40,6*tw+5*gap+60,tw*1.15+110,'#fff',8,4);draw(K,c,tR+.25,.45);
 const lab=T(r,'hand c',`top:1060px;font-size:76px;color:${GOLD}`,'= Raju family ki company');write(K,lab,tR+.5,.6);
 K.fn(t=>{if(t>e-.2)r.style.opacity=1-P(t,e-.2,.2)});
},{caps:true,tint:'#5a1a1a'});

G('h3',(r,K,s,e)=>{
 const n=T(r,'anton c sh',`top:520px;font-size:230px;color:${GOLD}`,'');const t7=WT('₹7,136','h3');
 K.in(n,t7-.1,'zoom',.4);count(K,n,0,7136,t7-.1,.9,v=>'₹'+fmtIN(Math.round(v))+'<span style="font-size:.5em"> CR</span>');sfx(t7,'impact',.5);
 const tS=WT('sabse','h3');K.out(n,tS-.15,.15);
 const f1=T(r,'anton c sh',`top:430px;font-size:110px;color:#fff;line-height:1`,'INDIA KA<br>SABSE BADA');K.in(f1,tS-.05,'up',.35);
 const st=stamp(r,'CORPORATE FRAUD',RED,`left:90px;top:700px;font-size:110px;transform:rotate(-7deg);background:rgba(20,0,0,.6)`);const tf=WT('fraud','h3');
 K.in(st,tf-.05,'slam',.3,{r:-7});sfx(tf,'bigimpact',.55);sfx(tf,'glitch',.4);shakeAt(tf+.03,18,.4);flashAt(tf,.25);
},{dim:.55,tint:'#5a1a1a'});

// ---- CONTEXT ----
G('c1',(r,K,s,e)=>{
 const y=T(r,'anton c sh',`top:300px;font-size:200px;color:#fff`,'2008');K.in(y,s-.05,'zoom',.4);
 const nm=chipEl(r,'Satyam Computer Services','#fff','#000','left:0;right:0;top:530px;text-align:center',40);K.in(nm,WT('Satyam','c1'),'up',.35);
 const t4=WT('4th','c1');K.out(y,t4-.25,.2);K.out(nm,t4-.25,.2);
 const hd=T(r,'inter c',`top:330px;font-size:38px;letter-spacing:8px;color:#fff;font-weight:800`,"INDIA'S TOP IT COMPANIES");K.in(hd,t4-.2,'down',.35);
 const L=[['1','TCS'],['2','Infosys'],['3','Wipro'],['4','SATYAM']];
 L.forEach((x,i)=>{const hl=i===3;const row=T(r,'',`left:140px;top:${420+i*170}px;width:800px;height:140px;border-radius:18px;background:${hl?GOLD:'rgba(10,10,14,.78)'};border:2px solid rgba(255,255,255,${hl?0:.15})`,'');
  h(row,'abs anton',`left:34px;top:22px;font-size:96px;color:${hl?'#000':'rgba(255,255,255,.45)'}`,'#'+x[0]);h(row,'abs anton',`left:190px;top:26px;font-size:90px;color:${hl?'#000':'#fff'}`,x[1]);
  const t0=t4-.15+i*.12;K.in(row,t0,'left',.35);sfx(t0,'pop2',.3);if(hl){K.fn(t=>{if(t>t0+.4)row.style.transform+=` scale(${1+.03*Math.sin((t-t0)*8)})`})}});
 const ar=T(r,'hand',`left:690px;top:1000px;font-size:64px;color:#fff;transform:rotate(-6deg)`,'← yahi wali');write(K,ar,t4+.7,.4);
},{dim:.6,tint:'#1f3a5a'});

G('c2',(r,K,s,e)=>{
 const nyse=T(r,'',`left:${CX-340}px;top:420px;width:680px;padding:36px 0 30px;border-radius:20px;background:#0b1f44;border:4px solid #fff;text-align:center;box-shadow:0 30px 70px rgba(0,0,0,.6)`,'');
 icon(nyse,'landmark',110,'#fff','position:relative;display:inline-block;left:0',2);h(nyse,'anton',`font-size:100px;color:#fff;margin-top:6px;letter-spacing:4px`,'NYSE');h(nyse,'inter',`font-size:30px;color:rgba(255,255,255,.8);letter-spacing:5px;font-weight:700`,'NEW YORK STOCK EXCHANGE');
 K.in(nyse,s,'pop',.45);sfx(s,'ding',.45);
 const tk=chipEl(r,'Ticker: SAY',GREEN,'#00170b','left:0;right:0;top:880px;text-align:center',44);const tl=WT('listed','c2');K.in(tk,tl-.1,'up',.35);sfx(tl,'pop',.4);
},{dim:.55,tint:'#1f3a5a'});

G(['c3','c4'],(r,K,s,e)=>{
 const d=T(r,'anton c sh',`top:300px;font-size:150px;color:#fff`,'SEP 2008');K.in(d,s,'left',.4);
 const aw=T(r,'',`left:${CX-380}px;top:520px;width:760px;padding:40px 30px 44px;border-radius:26px;text-align:center;background:radial-gradient(circle at 50% 0%,#5a4300,#1a1200 70%);border:4px solid ${GOLD};box-shadow:0 0 80px rgba(255,200,40,.35)`,'');
 icon(aw,'trophy',150,GOLD,'position:relative;display:inline-block;left:0',1.8);h(aw,'serif',`font-size:74px;color:${GOLD};font-style:italic;margin-top:8px`,'Golden Peacock');h(aw,'inter',`font-size:34px;color:#fff;letter-spacing:4px;font-weight:800;margin-top:10px`,'CORPORATE GOVERNANCE AWARD');
 const tG=WT('Golden','c4');K.in(aw,tG-.1,'zoom',.45);sfx(tG,'ding',.5);flashAt(tG,.2,.12);
 const n=T(r,'hand c',`top:1110px;font-size:76px;color:#fff`,'"best governance" 🙂'.replace(' 🙂',' ?!'));write(K,n,WT('mila','c4')-.1,.5);
},{dim:.45,tint:'#5a4a10'});

G('c5',(r,K,s,e)=>{
 const a=T(r,'anton c sh',`top:330px;font-size:150px;color:#fff`,'3 MAHINE BAAD');K.in(a,s,'up',.4);
 const tT=WT('toot','c5');
 const mk=(clip,dy)=>{const w=T(r,'',`left:0;right:0;top:560px;text-align:center;clip-path:${clip}`,'');h(w,'anton',`display:inline-block;font-size:190px;color:${RED};text-shadow:0 10px 40px rgba(0,0,0,.7)`,'RAATON-RAAT');
  K.in(w,WT('raaton-raat','c5')-.1,'zoom',.35);K.fn(t=>{if(t>tT){const p=Ez.out(P(t,tT,.35));w.style.transform+=` translate(${dy*28*p}px,${dy*10*p}px) rotate(${dy*2*p}deg)`}});return w};
 mk('polygon(0 0,100% 0,100% 44%,60% 52%,40% 46%,0 55%)',-1);mk('polygon(0 55%,40% 46%,60% 52%,100% 44%,100% 100%,0 100%)',1);
 const tg=T(r,'anton c',`top:860px;font-size:120px;color:#fff`,'TOOT GAYI');K.in(tg,tT,'slam',.3);
 sfx(tT,'bigimpact',.6);sfx(tT,'glitch2',.4);shakeAt(tT+.02,20,.45);flashAt(tT,.3);
},{dim:.6,tint:'#5a1a1a'});

// ---- STORY ----
G('s1',(r,K,s,e)=>{
 const dt=chipEl(r,'16 Dec 2008',RED,'#fff','left:0;right:0;top:300px;text-align:center',44);K.in(dt,s,'down',.35);sfx(s,'type',.3);
 const tR=WT('Ramalinga','s1'),t16=WT('$1.6','s1'),tM=WT('Maytas','s1'),tJ=WT('jo','s1');
 // founder dossier
 const dos=T(r,'',`left:${CX-330}px;top:410px;width:660px`,'');
 const ph=h(dos,'',`width:660px;height:560px;border-radius:18px;overflow:hidden;background:#1a1a20;border:4px solid #fff;position:relative;box-shadow:0 30px 70px rgba(0,0,0,.6)`);
 if(CFG.raju){const p=im(ph,'../assets/raju.jpg','',`width:100%;height:100%;object-fit:cover;object-position:50% 25%;filter:contrast(1.08) saturate(.85)`);}
 else{const sil=icon(ph,'user',380,'rgba(255,255,255,.22)','left:140px;top:70px',1.2);h(ph,'abs mono',`left:0;right:0;bottom:24px;text-align:center;font-size:26px;letter-spacing:6px;color:rgba(255,255,255,.55)`,'FILE: CHAIRMAN')}
 const nm=h(dos,'',`margin-top:-40px;position:relative;text-align:center`);h(nm,'chip',`font-size:46px;background:${GOLD};color:#000`,'B. Ramalinga Raju');
 h(dos,'hand',`text-align:center;margin-top:16px;font-size:58px;color:#fff`,'founder & chairman, Satyam');
 K.in(dos,tR-.15,'toss',.5,{r:-2});sfx(tR-.1,'shutter',.6);flashAt(tR-.05,.25,.1);K.out(dos,t16-.2,.2,'left');K.out(dt,t16-.2,.2);
 // $1.6B
 const n=T(r,'anton c sh',`top:430px;font-size:230px;color:${GREEN}`,'');K.in(n,t16-.1,'zoom',.4);count(K,n,0,1.6,t16-.1,.7,v=>'$'+v.toFixed(1)+'<span style="font-size:.55em"> BN</span>');sfx(t16,'impact',.45);
 const cs=chipEl(r,'Cash deal · 2 real estate cos','#fff','#000','left:0;right:0;top:700px;text-align:center',38);K.in(cs,WT('real','s1'),'up',.35);
 K.out(n,tM-.2,.2);K.out(cs,tM-.2,.2);
 // Maytas cards
 const m1=tagCard(r,'MAYTAS PROPERTIES','real estate',90,380,900,'#ff8a3c'),m2=tagCard(r,'MAYTAS INFRA','infrastructure',90,620,900,'#ff8a3c');
 icon(m1,'building-2',90,'#ff8a3c','right:30px;top:40px',2);icon(m2,'building-2',90,'#ff8a3c','right:30px;top:40px',2);
 K.in(m1,tM-.1,'left',.4);K.in(m2,WT('Maytas','s1',1)-.1,'right',.4);sfx(tM,'pop',.45);sfx(WT('Maytas','s1',1),'pop',.45);
 const fam=T(r,'',`left:90px;top:880px;width:900px;text-align:center`,'');h(fam,'chip',`font-size:44px;background:${RED};color:#fff`,'Owned by Raju family');
 K.in(fam,tJ+.1,'pop',.4);sfx(tJ+.1,'impact',.4);shakeAt(tJ+.15,10,.25);
 const c=scrib(r,'circle',60,350,960,520,RED,8,7);draw(K,c,WT('parivaar','s1'),.45);
},{dim:.6,tint:'#3a2f5a'});

G('s2',(r,K,s,e)=>{
 const g=T(r,'inter c',`top:430px;font-size:46px;letter-spacing:10px;color:#fff;font-weight:800`,'GLOBAL INVESTORS');K.in(g,s,'up',.35);
 const b=T(r,'anton c',`top:510px;font-size:200px;color:${RED};text-shadow:0 0 60px rgba(255,40,40,.5)`,'BHADAK<br>GAYE');const tb=WT('bhadak','s2');K.in(b,tb-.05,'slam',.3);sfx(tb,'impact',.5);shakeAt(tb+.03,16,.3);
 const sr=icon(r,'siren',120,RED,`left:${CX-60}px;top:290px`,2);K.in(sr,s+.1,'pop',.35);K.fn(t=>{sr.style.opacity=String(parseFloat(sr.style.opacity||1)*(Math.floor(t*6)%2?1:.35))});
},{dim:.55,tint:'#5a1a1a'});

G('s3',(r,K,s,e)=>{
 const hd=chipEl(r,'NYSE · 1 din','#0b1f44','#fff','left:0;right:0;top:290px;text-align:center',40);K.in(hd,s,'down',.35);
 const cw=900,chh=520,x0=90,y0=400;let d='';for(let i=0;i<=24;i++){const p=i/24;const y=p<.45?120+noise(i*1.3,2)*30:120+Ez.in((p-.45)/.55)*360+noise(i*1.3,2)*20;d+=(i?'L':'M')+(p*cw).toFixed(0)+' '+y.toFixed(0)}
 const sv=T(r,'',`left:${x0}px;top:${y0}px;width:${cw}px;height:${chh}px`,`<svg width="${cw}" height="${chh}" style="overflow:visible"><path d="${d}" pathLength="1" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="round" stroke-dasharray="1 2" stroke-dashoffset="1" style="filter:drop-shadow(0 0 16px ${RED})"/></svg>`);
 const pth=sv.querySelector('path');K.fn(t=>{pth.style.strokeDashoffset=1-Ez.io(P(t,s+.1,1.6))});
 const t55=WT('55%','s3');const n=T(r,'anton sh',`right:90px;top:560px;font-size:220px;color:${RED}`,'');K.in(n,t55-.1,'zoom',.35);count(K,n,0,55,t55-.1,.6,v=>'-'+Math.round(v)+'%');sfx(t55,'bigimpact',.55);shakeAt(t55+.05,16,.35);
 const tD=WT('deal','s3');const st=stamp(r,'DEAL CANCELLED',RED,`left:110px;top:880px;font-size:96px;transform:rotate(-8deg);background:rgba(20,0,0,.65)`);K.in(st,WT('cancel','s3')-.05,'slam',.3,{r:-8});sfx(WT('cancel','s3'),'impact',.5);
 K.out(sv,tD-.2,.25);K.out(n,tD-.2,.25);
},{dim:.55,tint:'#5a1a1a'});

// ---- REVELATION ----
G('r1',(r,K,s,e)=>{
 const q=T(r,'anton c',`top:420px;font-size:330px;color:#fff;text-shadow:0 10px 60px rgba(0,0,0,.7)`,'KYUN?');const tk=WT('kyun','r1');K.in(q,tk-.1,'slam',.3);sfx(tk,'impact',.45);punch(tk,1.07);
 const a=T(r,'hand c',`top:330px;font-size:70px;color:${GOLD}`,'Raju ye deal kyun kar rahe the');write(K,a,s,.6);
},{dim:.6,caps:false,tint:'#3a2f5a'});

G(['r2','r3'],(r,K,s,e)=>{
 const cal=T(r,'',`left:${CX-200}px;top:300px;width:400px;border-radius:18px;overflow:hidden;background:#fbfaf6;text-align:center;box-shadow:0 30px 60px rgba(0,0,0,.6)`,'');
 h(cal,'inter',`background:${RED};color:#fff;font-size:50px;letter-spacing:6px;padding:14px 0 10px;font-weight:800`,'JAN');h(cal,'anton',`font-size:220px;color:${INK};padding-top:10px`,'07');h(cal,'inter',`font-size:48px;color:#555;padding-bottom:20px;letter-spacing:6px;font-weight:800`,'2009');
 K.in(cal,s,'drop',.45,{r:-3});const tC=WT('confession','r3');K.out(cal,tC-.5,.25,'up');
 const pp=paper(r,`left:110px;top:330px;width:860px;height:900px;padding:56px 60px`);
 h(pp,'mono',`font-size:24px;color:#6a645a;letter-spacing:2px`,'7 JANUARY 2009 · TO THE BOARD OF DIRECTORS');
 const body=h(pp,'hand',`margin-top:30px;font-size:52px;line-height:1.25;color:#1d2a6b`,'');
 typeOn(K,body,'"It was like riding a tiger, not knowing how to get off without being eaten."',tC-.2,30);
 h(pp,'mono',`position:absolute;right:50px;bottom:40px;font-size:26px;color:#6a645a`,'page 1 of 5');
 h(pp,'hand',`position:absolute;left:60px;bottom:110px;font-size:56px;color:#1d2a6b`,'— B. Ramalinga Raju');
 K.in(pp,tC-.35,'rise',.5,{r:-1.5});sfx(tC-.3,'swoosh',.45);sfx(tC,'type',.4);
 const lb=chipEl(r,'5-page confession letter',GOLD,'#000','left:0;right:0;top:1250px;text-align:center',40);K.in(lb,tC+.1,'pop',.35);
},{dim:.5,tint:'#2a3d6a'});

G(['r4','r5'],(r,K,s,e)=>{
 const pp=paper(r,`left:90px;top:300px;width:900px;padding:44px 50px 50px`);
 h(pp,'mono',`font-size:26px;color:#6a645a;letter-spacing:3px`,'SATYAM · BALANCE SHEET (SEP 2008)');h(pp,'',`margin:16px 0 26px;height:3px;background:${INK}`);
 h(pp,'mono',`font-size:40px;color:${INK}`,'Cash & bank balances');
 const v=h(pp,'anton',`font-size:150px;color:${INK};margin-top:6px`,'');const t5=WT('₹5,361','r4');count(K,v,0,5361,Math.min(t5-.1,s+.4),.8,x=>'₹'+fmtIN(Math.round(x))+' CR');
 const bw=800,bar=h(pp,'',`position:relative;margin-top:30px;width:${bw}px;height:90px`);
 const real=h(bar,'abs',`left:0;top:0;height:90px;width:${bw*321/5361}px;background:${GREEN}`);
 const fake=h(bar,'abs',`left:${bw*321/5361}px;top:0;height:90px;width:${bw*5040/5361}px;background:${INK};transform-origin:0 50%`);
 K.in(pp,s-.05,'rise',.5,{r:1});sfx(s,'swoosh',.4);
 K.fn(t=>{const p=Ez.out(P(t,t5,.7));bar.style.transform=`scaleX(${p})`;bar.style.transformOrigin='0 50%'});
 const tU=WT('usmein','r5'),tE=WT('exist','r5');
 K.fn(t=>{const on=t>tU,p=P(t,tU,.5);fake.style.background=on?`repeating-linear-gradient(45deg,${RED} 0 14px,transparent 14px 28px)`:INK;fake.style.opacity=String(1-p*.35);fake.style.outline=on?`4px dashed ${RED}`:'none'});
 const lab=h(pp,'',`margin-top:24px;display:flex;justify-content:space-between;font-family:Mono;font-weight:700;font-size:34px`,`<span style="color:#1a7a44">ASLI ₹321 CR</span><span style="color:${RED}">₹5,040 CR = FAKE</span>`);
 K.fn(t=>{lab.style.opacity=cl(P(t,tU+.2,.3))});
 const st=stamp(r,'EXIST HI NAHI KARTA',RED,`left:110px;top:1000px;font-size:80px;transform:rotate(-7deg);background:rgba(20,0,0,.7)`);K.in(st,tE-.05,'slam',.3,{r:-7});sfx(tE,'bigimpact',.55);shakeAt(tE+.05,16,.35);flashAt(tE,.2);
},{dim:.55,tint:'#5a1a1a'});

G(['r6','r7'],(r,K,s,e)=>{
 const tFk=WT('fake','r6'),tFo=WT('forged','r6'),tB=WT('bank','r7'),t3=WT('3%','r7'),t24=WT('24%','r7');
 for(let i=0;i<4;i++){const p=paper(r,`left:${120+i*40}px;top:${330+i*60}px;width:640px;height:420px;padding:36px 40px`);h(p,'mono',`font-size:40px;color:${INK}`,'INVOICE #'+(4021+i*37));
  for(let k=0;k<5;k++)h(p,'',`margin-top:22px;height:12px;border-radius:6px;background:#cfc8b8;width:${90-rnd(k+i)*30}%`);
  const st=stamp(p,'FAKE',RED,`right:40px;bottom:40px;font-size:80px;transform:rotate(-12deg)`);const t0=tFk-.1+i*.12;K.in(p,t0,'toss',.35,{r:(i-1.5)*4});K.in(st,t0+.15,'slam',.25,{r:-12});sfx(t0+.15,'impact',.2);K.out(p,tB-.2,.25,'left')}
 const fd=paper(r,`left:100px;top:330px;width:880px;padding:40px 46px;border:3px solid #8a7a52`);
 h(fd,'serif',`font-size:56px;color:${INK}`,'Fixed Deposit Receipt');h(fd,'mono',`margin-top:14px;font-size:30px;color:#555`,'Amount: ₹ ██████ Cr · Interest: ██%');
 for(let k=0;k<3;k++)h(fd,'',`margin-top:18px;height:12px;border-radius:6px;background:#cfc8b8;width:${85-k*15}%`);
 const fs=stamp(fd,'FORGED',RED,`right:40px;top:40px;font-size:90px;transform:rotate(-10deg)`);
 K.in(fd,tFo-.1,'rise',.45,{r:-1});K.in(fs,tB+.2,'slam',.3,{r:-10});sfx(tB+.2,'impact',.45);K.out(fd,t3-.3,.25,'up');
 // margin bars
 const base=1180;const mk=(x,val,lab,col,t0,top)=>{const b=T(r,'',`left:${x}px;top:${base}px;width:300px;height:0;background:${col};border-radius:14px 14px 4px 4px`,'');
  const v=T(r,'anton c',`left:${x-60}px;width:420px;font-size:130px;color:${col};text-shadow:0 4px 20px #000`,val);const l=T(r,'inter',`left:${x-60}px;width:420px;text-align:center;top:${base+20}px;font-size:36px;letter-spacing:4px;color:#fff;font-weight:800`,lab);
  K.fn(t=>{const p=Ez.out(P(t,t0,.6));b.style.height=(top*p)+'px';b.style.top=(base-top*p)+'px';b.style.opacity=t<t0?0:1;v.style.top=(base-top*p-150)+'px';v.style.opacity=cl(P(t,t0+.2,.2));l.style.opacity=t<t0?0:1})};
 mk(160,'3%','ACTUAL',GREEN,t3-.1,90);mk(620,'24%','DIKHAYA',RED,t24-.1,620);sfx(t3,'pop',.4);sfx(t24,'impact',.5);
 const ar=scrib(r,'arrowR',420,620,220,120,GOLD,8,3);draw(K,ar,t24+.2,.35);
},{dim:.55,tint:'#3a2f5a'});

G(['m1','m2'],(r,K,s,e)=>{
 const a=T(r,'anton c sh',`top:320px;font-size:170px;color:#fff;line-height:.95`,'AAKHRI<br><span style="color:'+GOLD+'">DAAV</span>');const ta=WT('aakhri','m1');K.in(a,ta-.1,'zoom',.4);sfx(ta,'impact',.45);
 const ck=icon(r,'chess-king',140,GOLD,`left:${CX-70}px;top:680px`,1.8);K.in(ck,ta+.2,'pop',.35);
 const tF=WT('fake','m2');K.out(a,tF-.25,.2);K.out(ck,tF-.25,.2);
 const fk=T(r,'',`left:90px;top:360px;width:900px;height:300px;border-radius:24px;border:6px dashed ${RED};background:rgba(255,40,40,.08);text-align:center;padding-top:60px`,'');h(fk,'anton',`font-size:120px;color:${RED}`,'FAKE CASH');h(fk,'inter',`font-size:36px;color:#fff;font-weight:700`,'₹5,040 Cr on paper');
 K.in(fk,tF-.1,'pop',.4);sfx(tF,'pop',.4);
 const sw=T(r,'anton c',`top:690px;font-size:140px;color:#fff`,'⇅');
 const tR=WT('real','m2');K.in(sw,tR-.3,'pop',.3);K.fn(t=>{sw.style.transform+=` rotate(${Math.max(0,t-tR+.3)*360}deg)`});
 const rl=T(r,'',`left:90px;top:860px;width:900px;height:320px;border-radius:24px;border:6px solid ${GREEN};background:rgba(47,224,138,.12);text-align:center;padding-top:50px`,'');icon(rl,'building-2',90,GREEN,`left:${450-45}px;top:-60px;background:#0b1a12;border-radius:50%;padding:10px`,2);
 h(rl,'anton',`font-size:110px;color:${GREEN}`,'REAL ZAMEEN');h(rl,'inter',`font-size:36px;color:#fff;font-weight:700`,'Maytas land + projects');
 K.in(rl,tR-.1,'up',.4);sfx(tR,'impact',.45);
 const tRp=WT('replace','m2');const st=stamp(r,'REPLACE',GOLD,`left:560px;top:620px;font-size:70px;transform:rotate(-10deg);background:rgba(0,0,0,.6)`);K.in(st,tRp-.05,'slam',.3,{r:-10});sfx(tRp,'pop2',.5);
},{dim:.6,tint:'#3a2f5a'});

// ---- ENDING ----
G('e1',(r,K,s,e)=>{
 const y=T(r,'anton c sh',`top:300px;font-size:170px;color:#fff`,'2015');K.in(y,s-.05,'zoom',.4);
 const cb=T(r,'',`left:0;right:0;top:490px;text-align:center`,'');icon(cb,'gavel',80,'#fff','position:relative;display:inline-block;left:0;vertical-align:middle;margin-right:16px',2);h(cb,'chip',`font-size:44px;background:#fff;color:#000;vertical-align:middle`,'CBI Special Court');
 const tc=WT('CBI','e1');K.in(cb,tc-.1,'up',.35);sfx(tc+.3,'impact',.45);
 const row=T(r,'',`left:90px;top:640px;width:900px;text-align:center`,'');const ppl=[];
 for(let i=0;i<10;i++){const p=h(row,'',`display:inline-block;margin:0 6px;position:relative`);icon(p,'user',72,i===0?GOLD:'#fff','position:relative;left:0',2);ppl.push(p)}
 const t9=WT('9','e1');ppl.forEach((p,i)=>K.in(p,(i?t9:WT('Raju','e1'))-.1+i*.05,'pop',.3));
 const n=T(r,'anton c',`top:780px;font-size:170px;color:${RED};text-shadow:0 0 50px rgba(255,40,40,.4)`,'7 SAAL');const t7=WT('7','e1');K.in(n,t7-.1,'slam',.3);sfx(t7,'bigimpact',.55);shakeAt(t7+.05,14,.3);
 const sz=T(r,'anton c',`top:960px;font-size:100px;color:#fff`,'KI SAZA');K.in(sz,WT('saza','e1')-.1,'up',.3);
 const lb=T(r,'hand c',`top:740px;font-size:46px;color:${GOLD}`,'');
},{dim:.6,tint:'#5a1a1a'});

G('e2',(r,K,s,e)=>{
 const bk=paper(r,`left:${CX-330}px;top:330px;width:660px;height:820px;padding:70px 56px;background-color:#f3eee2;text-align:center`);
 h(bk,'abs',`left:0;top:0;bottom:0;width:26px;background:linear-gradient(90deg,rgba(0,0,0,.25),transparent)`);
 icon(bk,'scale',130,INK,'position:relative;display:inline-block;left:0',1.8);h(bk,'mono',`margin-top:24px;font-size:28px;letter-spacing:6px;color:#6a645a`,'THE');
 h(bk,'serif',`font-size:96px;color:${INK};line-height:1`,'Companies<br>Act');h(bk,'anton',`margin-top:20px;font-size:170px;color:${RED}`,'2013');
 K.in(bk,WT('Companies','e2')-.2,'rise',.5,{r:-2});sfx(WT('Companies','e2')-.15,'swoosh',.45);
 const n=T(r,'hand',`left:620px;top:1130px;font-size:64px;color:#fff;transform:rotate(-6deg)`,'naya kanoon');write(K,n,WT('badla','e2'),.45);
},{dim:.55,tint:'#2a3d6a'});

G('e3',(r,K,s,e)=>{
 const hd=T(r,'inter c',`top:320px;font-size:44px;letter-spacing:8px;color:#fff;font-weight:800`,'STOCK MARKET RULE');K.in(hd,s,'down',.35);
 const A=[['awards','AWARDS','trophy'],['profit','PROFIT','trending-up']];
 A.forEach((x,i)=>{const c=T(r,'',`left:${120+i*460}px;top:440px;width:380px;height:380px;border-radius:28px;background:rgba(10,10,14,.8);border:3px solid rgba(255,255,255,.2);text-align:center;padding-top:60px`,'');
  icon(c,x[2],130,GOLD,'position:relative;display:inline-block;left:0',1.8);h(c,'anton',`font-size:80px;color:#fff;margin-top:20px`,x[1]);
  const t0=WT(x[0],'e3')-.1;K.in(c,t0,'pop',.35);sfx(t0,'pop',.4);
  const xx=scrib(c,'cross',70,70,240,240,RED,16,i+3);draw(K,xx,WT('mat','e3')+i*.1,.3)});
 sfx(WT('mat','e3'),'buzzer',.3);
 const sir=T(r,'anton c',`top:880px;font-size:110px;color:#fff`,'SIRF YE MAT DEKHO');K.in(sir,WT('mat','e3')-.05,'up',.35);
},{dim:.6,tint:'#3a2f5a'});

G('e4',(r,K,s,e)=>{
 const pp=paper(r,`left:90px;top:330px;width:900px;padding:46px 50px`);
 h(pp,'mono',`font-size:28px;letter-spacing:3px;color:#6a645a`,'CHECK KARO');h(pp,'',`margin:14px 0 26px;height:3px;background:${INK}`);
 const row=(t,y,txt,val,ok)=>{const w=h(pp,'',`display:flex;justify-content:space-between;align-items:center;margin-top:${y}px;font-family:Mono;font-weight:700;font-size:42px;color:${INK}`,`<span>${txt}</span><span style="color:${ok?'#1a7a44':RED}">${val}</span>`);K.fn(tt=>{w.style.opacity=cl(P(tt,t,.25));w.style.transform=`translateX(${(1-Ez.out(P(tt,t,.35)))*-40}px)`});return w};
 const tC=WT('cash','e4'),tI=WT('interest','e4'),tN=WT('nahi','e4');
 row(tC-.1,0,'Cash in bank','₹5,361 Cr',true);row(tI-.1,24,'Interest income','<span style="font-size:70px">₹ ?</span>',false);
 const q=h(pp,'hand',`margin-top:34px;font-size:64px;color:#1d2a6b;line-height:1.1`,'Itna cash hai toh interest kahan hai?');K.fn(t=>{q.style.opacity=cl(P(t,tI+.6,.3))});
 K.in(pp,s-.05,'rise',.5,{r:1});sfx(s,'swoosh',.4);sfx(tI,'pop',.45);
 const c=scrib(r,'circle',600,470,380,150,RED,7,5);draw(K,c,tN-.1,.4);sfx(tN,'impact',.45);
},{dim:.55,tint:'#1a4a30'});

G('#END',(r,K,s,e)=>{
 leak(s-.15,1.0,.1);
 const t=T(r,'c',`top:560px`,'');
 const a=h(t,'anton',`font-size:160px;color:#fff;letter-spacing:8px`,'SATYAM');const b=h(t,'anton',`font-size:160px;color:${RED};letter-spacing:8px;margin-top:10px`,'MAYTAS');
 K.in(a,s,'up',.4);K.in(b,s+.35,'up',.4);sfx(s+.35,'impact',.45);
 const n=T(r,'hand c',`top:1000px;font-size:72px;color:${GOLD}`,'naam ulta, sach seedha.');write(K,n,s+.8,.6);
 const f=T(r,'inter c',`top:1130px;font-size:38px;letter-spacing:6px;color:rgba(255,255,255,.8);font-weight:800`,'FOLLOW FOR MORE SCAM STORIES');K.in(f,s+1.3,'fade',.4);
 K.fn(t=>{r.style.opacity=1-P(t,e-.4,.4)});
},{caps:false,tint:'#5a1a1a'});
