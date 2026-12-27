// ====================== CARPET AREA REEL (9:16) ======================
const CX=W/2;
function chipEl(r,text,bg,fg,css,fs=36){const w=T(r,'',css,'');h(w,'chip',`font-size:${fs}px;background:${bg};color:${fg}`,text);return w}
const BLUE='#4da3ff';
// tile grid: returns array rows x cols of tiles
function tiles(r,x,y,cell,rows,cols,col){const A=[];for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){A.push(T(r,'',`left:${x+j*cell}px;top:${y+i*cell}px;width:${cell-6}px;height:${cell-6}px;border-radius:6px;background:${col}`,''))}return A}
function lcd(r,css){const p=T(r,'',`border-radius:26px;background:linear-gradient(180deg,#1b1d22,#0c0d10);border:3px solid #3a3d45;box-shadow:0 30px 70px rgba(0,0,0,.7),inset 0 2px 0 rgba(255,255,255,.08);padding:34px 40px;${css}`,'');
 const sc=h(p,'',`border-radius:14px;background:#b9c9a4;box-shadow:inset 0 4px 14px rgba(0,0,0,.35);padding:22px 28px;font-family:Mono;font-weight:700;color:#1d2a18;text-align:right`);return {p,sc}}
function bubble(r,txt,me,y,css=''){const b=T(r,'inter',`${me?'right':'left'}:70px;top:${y}px;max-width:760px;padding:28px 36px;border-radius:${me?'34px 34px 8px 34px':'34px 34px 34px 8px'};background:${me?'#1f6f4a':'#262a31'};color:#fff;font-size:46px;font-weight:700;line-height:1.25;box-shadow:0 18px 40px rgba(0,0,0,.5);${css}`,txt);return b}

// ---------- HOOK ----------
G(['h1','h2'],(r,K,s,e)=>{
 const t8=WT('₹8,000','h1'),t11=WT('₹11,200','h2'),tA=WT('asli','h2');
 const br=T(r,'',`left:${CX-390}px;top:330px;width:780px;border-radius:26px;overflow:hidden;background:#f7f3ea;box-shadow:0 40px 80px rgba(0,0,0,.7)`,'');
 const hd=h(br,'',`height:250px;background:linear-gradient(135deg,#0d2b4a,#1c5b8a);position:relative`);
 icon(hd,'building',150,'rgba(255,255,255,.9)','left:40px;top:50px',1.4);
 h(hd,'abs serif',`left:220px;top:52px;font-size:62px;color:#fff;font-style:italic`,'Skyline Heights');h(hd,'abs inter',`left:224px;top:140px;font-size:28px;color:#ffd21f;letter-spacing:6px;font-weight:800`,'LUXURY 2 & 3 BHK');
 const body=h(br,'',`padding:34px 44px 40px;text-align:center`);
 h(body,'inter',`font-size:32px;color:#6a645a;letter-spacing:6px;font-weight:800`,'FLAT RATE');
 const pr=h(body,'anton',`font-size:170px;color:${INK};line-height:1.1;position:relative;display:inline-block`,'₹8,000<span style="font-size:.38em;color:#6a645a"> /sq.ft</span>');
 h(body,'inter',`font-size:28px;color:#6a645a;font-weight:700`,'*T&C apply · super built-up area');
 K.in(br,s+.05,'rise',.55,{r:-2});sfx(s+.05,'whoosh2',.4);K.fn(t=>{br.style.transform+=` rotate(${-2+Math.sin(t*1.3)*.6}deg)`});
 K.fn(t=>{const p=Ez.out(P(t,t8-.05,.35));pr.style.transform=`scale(${1+.12*Math.sin(p*Math.PI)})`});sfx(t8,'ding',.45);
 const stk=scrib(br,'strike',150,430,480,90,RED,14,2);draw(K,stk,tA-.1,.3);sfx(tA-.05,'swoosh',.35);
 K.fn(t=>{if(t>tA){br.style.filter=`grayscale(${P(t,tA,.4)*.8}) brightness(${1-P(t,tA,.4)*.35})`}else br.style.filter=''});
 const big=T(r,'',`left:0;right:0;top:960px;text-align:center`,'');
 h(big,'chip',`font-size:40px;background:${RED};color:#fff;margin-bottom:14px`,'ASLI RATE');
 const n=h(big,'anton',`font-size:220px;color:${RED};line-height:1;text-shadow:0 0 60px rgba(255,59,59,.45),0 10px 30px #000`,'');
 count(K,n,8000,11200,t11-.15,.8,v=>'₹'+fmtIN(Math.round(v/10)*10)+'<span style="font-size:.35em;color:#fff"> /sq.ft</span>');
 K.in(big,t11-.2,'slam',.3);sfx(t11-.05,'bigimpact',.6);shakeAt(t11,18,.4);flashAt(t11,.3);punch(t11,1.06);
},{dim:.55,caps:true,tint:'#1f3a5a'});

G('h3',(r,K,s,e)=>{
 const q=T(r,'anton c',`top:560px;font-size:330px;color:#fff;text-shadow:0 10px 60px rgba(0,0,0,.8)`,'KAISE?');K.in(q,s-.08,'slam',.28);sfx(s-.05,'impact',.5);
 K.fn(t=>{q.style.transform+=` scale(${1+P(t,s,1.0)*.06})`});
 const m=icon(r,'search',140,GOLD,`left:${CX-70}px;top:390px`,2);K.in(m,s+.15,'pop',.35);
},{dim:.82,caps:false,tint:'#3a2f5a'});

// ---------- CONTEXT: 3 words + nested area ----------
G(['c1','c2'],(r,K,s,e)=>{
 const t3=WT('teen','c1'),tCf=WT('confusion','c1');
 const n=T(r,'anton c',`top:330px;font-size:300px;color:${GOLD};line-height:1;text-shadow:0 10px 40px #000`,'3');K.in(n,t3-.1,'slam',.3);sfx(t3,'impact',.45);
 const w=T(r,'anton c',`top:640px;font-size:110px;color:#fff`,'WORDS');K.in(w,t3+.15,'up',.35);
 const qs=[];for(let i=0;i<6;i++){const q=T(r,'anton',`left:${140+rnd(i+3)*760}px;top:${330+rnd(i+9)*420}px;font-size:${80+rnd(i)*60}px;color:rgba(255,255,255,.55)`,'?');K.in(q,tCf-.1+i*.06,'pop',.3);K.fn(t=>{q.style.transform+=` rotate(${Math.sin(t*3+i)*14}deg)`});qs.push(q)}
 sfx(tCf,'pop2',.35);
 const tC=WT('Carpet','c2'),tB=WT('Built-Up','c2'),tS=WT('Super','c2');
 [n,w,...qs].forEach(x=>K.out(x,tC-.3,.2));
 // nested diagram
 const sup=T(r,'',`left:110px;top:330px;width:860px;height:860px;border-radius:22px;border:5px dashed ${RED};background:rgba(255,59,59,.12)`,'');
 h(sup,'abs anton',`left:0;right:0;top:18px;text-align:center;font-size:52px;color:${RED};letter-spacing:2px`,'SUPER BUILT-UP');
 const lf=icon(sup,'arrow-up-from-line',62,RED,'left:24px;bottom:22px',2),ls=icon(sup,'users',62,RED,'right:24px;bottom:22px',2);
 const bu=T(r,'',`left:220px;top:440px;width:640px;height:640px;border-radius:10px;background:#c9a24a;box-shadow:0 20px 50px rgba(0,0,0,.6)`,'');
 h(bu,'abs anton',`left:0;right:0;bottom:6px;text-align:center;font-size:38px;color:#2a1d00`,'BUILT-UP (+ WALLS)');
 const cp=T(r,'',`left:260px;top:480px;width:560px;height:540px;border-radius:6px;background:linear-gradient(160deg,#36d68a,#18a865);text-align:center`,'');
 h(cp,'abs anton',`left:0;right:0;top:200px;font-size:84px;color:#03301a;line-height:1`,'CARPET<br>AREA');
 K.in(cp,tC-.1,'pop',.4);sfx(tC,'pop',.45);K.in(bu,tB-.1,'pop',.4);sfx(tB,'pop',.45);K.in(sup,tS-.1,'zoom',.45);sfx(tS,'impact',.45);
 K.in(lf,tS+.2,'pop',.3);K.in(ls,tS+.3,'pop',.3);
},{dim:.72,tint:'#1f3a5a'});

G('c3',(r,K,s,e)=>{
 const tS=WT('sofa','c3'),tB=WT('bed','c3'),tA=WT('asli','c3');
 const x0=110,y0=360,w=860,hh=760;
 const fl=T(r,'',`left:${x0}px;top:${y0}px;width:${w}px;height:${hh}px;border-radius:8px;background:repeating-linear-gradient(90deg,#d8b98a 0 70px,#cfae7d 70px 140px);box-shadow:0 30px 70px rgba(0,0,0,.6)`,'');
 K.in(fl,s-.05,'zoom',.45);
 const walls=`M0 0 H${w} V${hh} H0 Z M${w*.55} 0 V${hh*.42} M${w*.55} ${hh*.58} V${hh} M0 ${hh*.62} H${w*.3} M${w*.42} ${hh*.62} H${w*.55}`;
 const sv=T(r,'',`left:${x0}px;top:${y0}px;width:${w}px;height:${hh}px`,`<svg width="${w}" height="${hh}" style="overflow:visible"><path d="${walls}" pathLength="1" fill="none" stroke="#2b2116" stroke-width="22" stroke-linecap="square" stroke-dasharray="1 2" stroke-dashoffset="1"/></svg>`);
 const pth=sv.querySelector('path');K.fn(t=>{pth.style.strokeDashoffset=1-Ez.io(P(t,s,.9))});sfx(s,'swoosh',.35);
 const so=T(r,'',`left:${x0+60}px;top:${y0+70}px;width:300px;height:150px`,'');icon(so,'sofa',230,'#5a3a1a','left:30px;top:-30px',1.6);
 const bd=T(r,'',`left:${x0+w*.6}px;top:${y0+hh*.6}px;width:300px;height:260px`,'');icon(bd,'bed-double',240,'#3a2a5a','left:20px;top:0',1.6);
 K.in(so,tS-.1,'drop',.45);sfx(tS,'pop',.45);K.in(bd,tB-.1,'drop',.45);sfx(tB,'pop',.45);
 const lb=T(r,'',`left:0;right:0;top:${y0+hh+40}px;text-align:center`,'');h(lb,'chip',`font-size:48px;background:${GREEN};color:#03301a`,'CARPET AREA = ASLI JAGAH');K.in(lb,tA-.1,'up',.35);
 const gl=T(r,'',`left:${x0+11}px;top:${y0+11}px;width:${w-22}px;height:${hh-22}px;background:rgba(47,224,138,.28);mix-blend-mode:screen`,'');K.fn(t=>{gl.style.opacity=t<tA?0:.5+.5*Math.sin((t-tA)*5)});
},{dim:.6,tint:'#1a4a30'});

// ---------- STORY & MATH ----------
G('s1',(r,K,s,e)=>{
 const c=T(r,'anton c',`top:560px;font-size:150px;color:#fff;line-height:1`,'EK SIMPLE<br><span style="color:'+GOLD+'">EXAMPLE</span>');K.in(c,s,'zoom',.4);sfx(s,'whoosh2',.4);
 const ic=icon(r,'calculator',120,GOLD,`left:${CX-60}px;top:400px`,2);K.in(ic,s+.15,'pop',.35);
},{dim:.65,tint:'#2a3d6a'});

G(['s2','s3','s4','s5'],(r,K,s,e)=>{
 const cell=62,cols=10,x0=CX-cell*cols/2,y0=440;
 const t1=WT('1,000','s2'),t40=WT('40%','s3'),tLd=WT('Loading','s3');
 const ttl=T(r,'',`left:0;right:0;top:300px;text-align:center`,'');const tl=h(ttl,'chip',`font-size:46px;background:${GREEN};color:#03301a`,'');
 K.fn(t=>{tl.innerHTML=t<t40?'CARPET AREA: 1,000 sq.ft':'CARPET 1,000 + LOADING 400'});K.in(ttl,t1-.2,'down',.35);
 const G1=tiles(r,x0,y0,cell,10,cols,'linear-gradient(160deg,#36d68a,#18a865)');
 G1.forEach((tt,i)=>K.in(tt,s+.1+(i%10)*.02+Math.floor(i/10)*.05,'pop',.25));sfx(s+.1,'type',.3);
 const n=T(r,'anton c',`top:${y0+250}px;font-size:130px;color:#fff;text-shadow:0 6px 24px rgba(0,0,0,.8),0 0 4px #000`,'');count(K,n,0,1000,t1-.2,.7,v=>fmtIN(Math.round(v))+'<span style="font-size:.4em"> sq.ft</span>');
 // +40% badge
 const bd=stamp(r,'+40% LOADING',RED,`left:230px;top:500px;font-size:80px;transform:rotate(-8deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(bd,t40-.05,'slam',.3,{r:-8});sfx(t40,'impact',.5);shakeAt(t40+.03,12,.3);
 K.out(bd,WT('yaani','s4')-.2,.25);
 // 4 red rows, each labelled
 const L=[['corridors','CORRIDORS','layers'],['lift','LIFT','arrow-up-from-line'],['stairs','STAIRS','building'],['lobby','LOBBY','armchair']];
 // shift grid up a bit when red rows arrive
 const shift=-130;K.fn(t=>{const p=Ez.io(P(t,tLd,.5));r.style.transform=`translateY(${shift*p}px)`});
 L.forEach((l,k)=>{const y=y0+(10+k)*cell;const row=tiles(r,x0,y,cell,1,cols,'linear-gradient(160deg,#ff6a6a,#c81f2c)');
  const tw=WT(l[0],'s4')-.1;row.forEach((tt,i)=>K.in(tt,tw+i*.025,'drop',.3));sfx(tw+.05,'pop2',.35);
  const lab=T(r,'anton',`left:${x0+18}px;top:${y+6}px;font-size:40px;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.6)`,l[1]);K.in(lab,tw+.25,'left',.3);});
 const tB=WT('bechta','s5'),tS=WT('Super','s5');
 const tot=T(r,'',`left:0;right:0;top:${y0+14*cell+30}px;text-align:center`,'');const tc=h(tot,'chip',`font-size:52px;background:#fff;color:#000`,'');
 count(K,tc,1000,1400,tB,.6,v=>fmtIN(Math.round(v))+' sq.ft SUPER BUILT-UP');K.in(tot,tB-.1,'up',.35);sfx(tB+.4,'ding',.45);
 const br=scrib(r,'box',x0-20,y0-20,cell*cols+34,cell*14+34,GOLD,8,4);draw(K,br,tS-.1,.5);
},{dim:.72,tint:'#1a4a30'});

G('s6',(r,K,s,e)=>{
 const {p,sc}=lcd(r,`left:110px;top:380px;width:860px`);
 const l1=h(sc,'',`font-size:56px;opacity:.75`,'1,400 sq.ft × ₹8,000');const l2=h(sc,'',`font-size:130px;line-height:1.1;margin-top:10px`,'');
 const tB=WT('₹1.12','s6');count(K,l2,0,1.12,tB-.25,.7,v=>'₹'+v.toFixed(2)+' Cr');K.fn(t=>{if(t<tB-.25)l2.innerHTML='&nbsp;'});
 const keys=h(p,'',`display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:30px`);['7','8','9','÷','4','5','6','×','1','2','3','=' ].forEach(k=>h(keys,'anton',`height:90px;border-radius:14px;background:${k==='='?GOLD:'#2b2e36'};color:${k==='='?'#000':'#fff'};font-size:54px;text-align:center;line-height:96px`,k));
 K.in(p,s-.05,'rise',.5);sfx(s,'whoosh2',.35);typeOn(K,l1,'1,400 sq.ft × ₹8,000',WT('₹8,000','s6')-.1,24);sfx(WT('₹8,000','s6'),'type',.4);
 const lb=T(r,'',`left:0;right:0;top:1180px;text-align:center`,'');h(lb,'chip',`font-size:44px;background:${GOLD};color:#000`,'TOTAL BASE PRICE');K.in(lb,tB-.1,'pop',.35);sfx(tB+.4,'ding',.5);
},{dim:.65,tint:'#2a3d6a'});

G('s7',(r,K,s,e)=>{
 const cell=62,cols=10,x0=CX-cell*cols/2,y0=330;
 const tA=WT('asli','s7'),t1=WT('1,000','s7');
 const g=tiles(r,x0,y0,cell,10,cols,'linear-gradient(160deg,#36d68a,#18a865)'),rd=tiles(r,x0,y0+10*cell,cell,4,cols,'linear-gradient(160deg,#ff6a6a,#c81f2c)');
 g.forEach(t=>K.in(t,s-.05,'fade',.2));rd.forEach(t=>K.in(t,s-.05,'fade',.2));
 K.fn(t=>{const p=P(t,tA,.5);rd.forEach(x=>{x.style.opacity=String(1-p*.8);x.style.filter=`grayscale(${p})`})});
 const sl=T(r,'',`left:${x0+cell*cols+10}px;top:${y0+10*cell}px;width:120px;height:${4*cell}px`,'');
 const ic=icon(r,'x',140,RED,`left:${CX-70}px;top:${y0+10*cell+50}px`,3);K.in(ic,tA+.2,'slam',.3);sfx(tA+.2,'buzzer',.3);
 const ib=T(r,'',`left:${x0}px;top:${y0+3*cell}px;width:${cell*cols-6}px;text-align:center`,'');icon(ib,'sofa',120,'#03301a','position:relative;display:inline-block;left:0',2);icon(ib,'bed-double',120,'#03301a','position:relative;display:inline-block;left:40px',2);K.in(ib,tA,'pop',.35);
 const lb=T(r,'',`left:0;right:0;top:${y0+14*cell+30}px;text-align:center`,'');h(lb,'chip',`font-size:50px;background:${GREEN};color:#03301a`,'REHNE KI JAGAH: SIRF 1,000 sq.ft');K.in(lb,t1-.1,'up',.35);sfx(t1,'impact',.45);
},{dim:.72,tint:'#1a4a30'});

G(['s8','s9','s10'],(r,K,s,e)=>{
 const {p,sc}=lcd(r,`left:110px;top:380px;width:860px`);K.in(p,s-.05,'rise',.5);sfx(s,'whoosh2',.35);
 const l1=h(sc,'',`font-size:64px;opacity:.8`,'');const l2=h(sc,'',`font-size:140px;line-height:1.1;margin-top:10px`,'');
 typeOn(K,l1,'₹1,12,00,000 ÷ 1,000',WT('₹1.12','s8'),20);sfx(WT('divide','s9'),'type',.4);
 const tR=WT('rate','s10'),tN=WT('nahi','s10');
 const old=T(r,'anton c',`top:820px;font-size:140px;color:rgba(255,255,255,.85)`,'₹8,000');K.in(old,WT('₹8,000','s10')-.15,'up',.3);
 const sk=scrib(r,'cross',CX-230,830,460,150,RED,14,3);draw(K,sk,tN-.1,.3);sfx(tN,'buzzer',.35);
 const nh=T(r,'hand c',`top:990px;font-size:80px;color:${RED}`,'nahi!');write(K,nh,tN,.35);
 K.fn(t=>{l2.innerHTML=t<tR?'':'= ?'});
},{dim:.65,tint:'#2a3d6a'});

G('s11',(r,K,s,e)=>{
 const t40=WT('40%','s11'),tM=WT('mehenga','s11');
 const n=T(r,'anton c',`top:330px;font-size:230px;color:${RED};line-height:1;text-shadow:0 0 70px rgba(255,59,59,.5)`,'');count(K,n,8000,11200,s-.1,.6,v=>'₹'+fmtIN(Math.round(v/10)*10));
 K.in(n,s-.15,'slam',.3);sfx(s,'bigimpact',.6);shakeAt(s+.05,18,.4);flashAt(s,.3);
 const u=T(r,'inter c',`top:570px;font-size:50px;color:#fff;font-weight:800;letter-spacing:6px`,'PER sq.ft (ASLI RATE)');K.in(u,s+.2,'up',.3);
 // bars
 const base=1150,mk=(x,val,lab,col,hh,t0)=>{const b=T(r,'',`left:${x}px;top:${base}px;width:300px;height:0;background:${col};border-radius:14px 14px 4px 4px`,'');
  const v=T(r,'anton c',`left:${x-60}px;width:420px;font-size:90px;color:#fff`,val);const l=T(r,'inter',`left:${x-60}px;width:420px;text-align:center;top:${base+18}px;font-size:34px;letter-spacing:3px;color:#fff;font-weight:800`,lab);
  K.fn(t=>{const p=Ez.out(P(t,t0,.6));b.style.height=(hh*p)+'px';b.style.top=(base-hh*p)+'px';b.style.opacity=t<t0?0:1;v.style.top=(base-hh*p-110)+'px';v.style.opacity=cl(P(t,t0+.2,.2));l.style.opacity=t<t0?0:1})};
 mk(160,'₹8,000','BROCHURE','#8a8f99',230,WT('per','s11')-.1);mk(620,'₹11,200','ASLI',RED,330,WT('per','s11'));
 const st=stamp(r,'+40% MEHENGA',RED,`left:190px;top:1235px;font-size:84px;transform:rotate(-4deg);background:rgba(20,0,0,.8)`);K.in(st,tM-.15,'slam',.3,{r:-4});sfx(tM-.1,'impact',.55);shakeAt(tM,12,.3);
},{dim:.7,tint:'#5a1a1a'});

// ---------- REVELATION: RERA ----------
G('r1',(r,K,s,e)=>{
 const n=T(r,'anton c',`top:300px;font-size:250px;color:${GOLD};line-height:1`,'');const t9=WT('90%','r1');count(K,n,0,90,t9-.1,.6,v=>Math.round(v)+'%');K.in(n,t9-.15,'zoom',.35);sfx(t9,'impact',.45);
 const hb=T(r,'inter c',`top:570px;font-size:44px;color:#fff;font-weight:800;letter-spacing:6px`,'HOMEBUYERS');K.in(hb,t9+.2,'up',.3);
 const row=T(r,'',`left:90px;top:680px;width:900px;text-align:center`,'');
 for(let i=0;i<10;i++){const p=h(row,'',`display:inline-block;margin:0 4px;position:relative`);icon(p,'user',78,i<9?'rgba(255,255,255,.75)':GREEN,'position:relative;left:0',2);
  if(i<9)h(p,'abs anton',`left:24px;top:-56px;font-size:46px;color:${RED}`,'?');K.in(p,t9+.1+i*.05,'pop',.3)}
 const tl=WT('legal','r1');const lb=T(r,'',`left:0;right:0;top:860px;text-align:center`,'');h(lb,'chip',`font-size:46px;background:${RED};color:#fff`,'APNA LEGAL RIGHT NAHI PATA');K.in(lb,tl-.1,'up',.35);sfx(tl,'pop2',.4);
},{dim:.7,tint:'#3a2f5a'});

G('r2',(r,K,s,e)=>{
 const tR=WT('RERA','r2'),tS=WT('Section','r2'),tC=WT('Carpet','r2');
 const pp=paper(r,`left:90px;top:320px;width:900px;padding:46px 50px 50px`);
 const hd=h(pp,'',`display:flex;align-items:center;gap:24px`);const ic=h(hd,'',`position:relative;width:110px;height:110px;flex:none`);icon(ic,'scale',110,INK,'left:0;top:0',1.6);
 h(hd,'mono',`font-size:28px;line-height:1.3;color:#3a352c;font-weight:700`,'THE REAL ESTATE (REGULATION AND DEVELOPMENT) ACT, 2016');
 h(pp,'',`margin:22px 0;height:3px;background:${INK}`);
 const sec=h(pp,'anton',`font-size:96px;color:${INK};display:inline-block;position:relative`,'Section 2(k)');
 const q=h(pp,'serif',`margin-top:16px;font-size:44px;line-height:1.3;color:#2a2620;font-style:italic`,'');
 typeOn(K,q,'"carpet area" means the net usable floor area of an apartment, excluding the area covered by the external walls…',tS+.4,34);
 K.in(pp,tR-.15,'rise',.5,{r:-1});sfx(tR-.1,'swoosh',.45);
 const hl=hiliter(sec,`left:-8px;top:30px;width:105%;height:70%;z-index:-1`);K.fn(t=>{hl.style.transform=`scaleX(${Ez.out(P(t,tS,.4))})`});sfx(tS,'pop',.35);
 const st=stamp(r,'AGREEMENT = CARPET AREA',GREEN,`left:120px;top:1040px;font-size:70px;transform:rotate(-5deg);background:rgba(0,30,15,.8)`);K.in(st,tC-.05,'slam',.3,{r:-5});sfx(tC,'impact',.5);shakeAt(tC+.03,10,.25);
},{dim:.6,tint:'#2a3d6a'});

G('r3',(r,K,s,e)=>{
 const tS=WT('Section','r3'),tA=WT('Agreement','r3'),t10=WT('10%','r3'),tN=WT('nahi','r3');
 const ch=T(r,'',`left:0;right:0;top:310px;text-align:center`,'');h(ch,'chip',`font-size:54px;background:#fff;color:#000`,'RERA · SECTION 13(1)');K.in(ch,tS-.1,'down',.35);sfx(tS,'pop',.4);
 // agreement doc
 const pp=paper(r,`left:${CX-260}px;top:430px;width:520px;height:340px;padding:34px 40px`);h(pp,'serif',`font-size:52px;color:${INK}`,'Agreement for Sale');
 for(let k=0;k<3;k++)h(pp,'',`margin-top:22px;height:12px;border-radius:6px;background:#cfc8b8;width:${90-k*18}%`);
 const rs=stamp(pp,'REGISTERED',GREEN,`right:30px;bottom:30px;font-size:52px;transform:rotate(-8deg)`);
 K.in(pp,tA-.15,'toss',.45,{r:2});sfx(tA-.1,'swoosh',.4);K.in(rs,WT('register','r3')-.05,'slam',.3,{r:-8});sfx(WT('register','r3'),'impact',.4);
 // payment bar
 const bx=110,by=900,bw=860;const bar=T(r,'',`left:${bx}px;top:${by}px;width:${bw}px;height:110px;border-radius:20px;background:rgba(255,255,255,.12);border:3px solid rgba(255,255,255,.3);overflow:hidden`,'');
 const ok=h(bar,'abs',`left:0;top:0;height:100%;width:0;background:${GREEN}`);const lk=h(bar,'abs',`left:${bw*.1}px;top:0;height:100%;right:0;background:repeating-linear-gradient(45deg,rgba(255,59,59,.55) 0 18px,rgba(255,59,59,.2) 18px 36px);opacity:0`);
 K.in(bar,t10-.5,'up',.3);K.fn(t=>{ok.style.width=(bw*.1*Ez.out(P(t,t10-.1,.4)))+'px';lk.style.opacity=cl(P(t,tN-.2,.3))});
 const lt=T(r,'anton',`left:${bx}px;top:${by+130}px;font-size:56px;color:${GREEN}`,'MAX 10% ADVANCE');K.in(lt,t10,'up',.3);sfx(t10,'ding',.45);
 const lc=icon(r,'circle-x',100,RED,`left:${bx+bw*.55-50}px;top:${by+5}px`,2.4);K.in(lc,tN-.1,'slam',.3);sfx(tN,'buzzer',.35);
 const nt=T(r,'hand',`left:${bx+bw*.3}px;top:${by+130}px;font-size:58px;color:${RED}`,'baaki agreement ke baad');write(K,nt,tN+.2,.5);
},{dim:.65,tint:'#2a3d6a'});

// ---------- ENDING ----------
G('e1',(r,K,s,e)=>{
 const pp=paper(r,`left:150px;top:300px;width:780px;padding:40px 50px 40px`);
 h(pp,'mono',`font-size:30px;letter-spacing:4px;color:#6a645a;text-align:center`,'COST SHEET');h(pp,'',`margin:14px 0 18px;border-top:3px dashed #8a8474`);
 const row=(t,lab,val,col=INK)=>{const w=h(pp,'',`display:flex;justify-content:space-between;font-family:Mono;font-weight:700;font-size:44px;color:${col};margin:12px 0`,`<span>${lab}</span><span>${val}</span>`);
  K.fn(tt=>{w.style.opacity=cl(P(tt,t,.2));w.style.transform=`translateX(${(1-Ez.out(P(tt,t,.3)))*-40}px)`});return w};
 row(s-.05,'Base price','₹1.12 Cr');
 const A=[['floor','+ Floor rise'],['parking','+ Parking'],['clubhouse','+ Clubhouse'],['GST','+ GST'],['stamp','+ Stamp duty']];
 A.forEach(([w,l])=>{const t=WT(w,'e1')-.05;row(t,l,'₹ ↑',RED);sfx(t,'pop',.35)});
 h(pp,'',`margin:18px 0 10px;border-top:3px solid ${INK}`);
 const tot=h(pp,'',`display:flex;justify-content:space-between;align-items:baseline;font-family:Anton;font-size:80px;color:${INK}`,'<span>TOTAL</span><span class="v"></span>');const v=tot.querySelector('.v');
 const tA=WT('aasani','e1'),t30=WT('₹1.30','e1'),tX=WT('cross','e1');count(K,v,1.12,1.32,tA-.3,t30-tA+.9,x=>'₹'+x.toFixed(2)+' Cr');
 K.in(pp,s-.1,'rise',.5,{r:-1});sfx(s-.05,'swoosh',.45);
 const ln=T(r,'',`left:90px;top:1160px;width:900px;height:0;border-top:8px dashed ${RED}`,'');const ll=T(r,'anton',`right:100px;top:1090px;font-size:56px;color:${RED}`,'₹1.30 Cr');K.in(ln,t30-.1,'left',.4);K.in(ll,t30,'up',.3);
 const cr=T(r,'anton c',`top:1180px;font-size:140px;color:${RED};text-shadow:0 0 50px rgba(255,59,59,.5)`,'CROSS!');K.in(cr,tX-.05,'slam',.3);sfx(tX,'bigimpact',.55);shakeAt(tX+.03,16,.35);flashAt(tX,.25);
},{dim:.6,tint:'#5a1a1a'});

G(['e2','e3'],(r,K,s,e)=>{
 const top=T(r,'',`left:70px;right:70px;top:300px;height:110px;border-radius:24px;background:#1b1f24;display:flex;align-items:center;gap:22px;padding:0 26px`,'');
 const av=h(top,'',`position:relative;width:76px;height:76px;border-radius:50%;background:#3a4250;flex:none`);icon(av,'user',50,'#cfd6e0','left:13px;top:12px',2);
 h(top,'inter',`font-size:40px;color:#fff;font-weight:800`,'Broker <span style="color:#8a93a3;font-weight:600;font-size:30px">· online</span>');
 K.in(top,s-.05,'down',.35);
 const b1=bubble(r,'Sir, best deal hai! Sirf <b style="color:#ffd21f">₹8,000 per sq.ft</b> 🔥'.replace(' 🔥',''),false,460);K.in(b1,WT('per','e2')-.2,'pop',.35);sfx(WT('per','e2')-.2,'pop2',.45);
 const tQ=WT('sawaal','e3'),tC=WT('carpet','e3'),tAI=WT('all-inclusive','e3');
 const b2=bubble(r,'',true,700);const tx=h(b2,'','');typeOn(K,tx,'Carpet area par FINAL ALL-INCLUSIVE rate kya hai?',tC-.1,22);
 h(b2,'',`text-align:right;font-size:28px;color:#8fd3ff;margin-top:8px`,'✓✓');K.in(b2,tC-.2,'pop',.35);sfx(tC-.15,'pop',.45);sfx(tC,'type',.4);
 const ty=T(r,'inter',`left:90px;top:640px;font-size:30px;color:#8a93a3;font-weight:600`,'typing…');K.fn(t=>{ty.style.opacity=(t>tQ-.3&&t<tC-.2)?(.5+.5*Math.sin(t*12)):0});
 const st=sticky(r,'<b>SAVE</b> karo ye sawaal 👆'.replace(' 👆',''),640,1010,330,52);st.style.transform='rotate(4deg)';K.in(st,tAI+.3,'pop',.35,{r:4});sfx(tAI+.3,'ding',.45);
},{dim:.7,tint:'#1a4a30'});

G('#END',(r,K,s,e)=>{
 leak(s-.15,1.0,.1);
 const a=T(r,'anton c',`top:520px;font-size:120px;color:${GREEN}`,'CARPET AREA');const v=T(r,'inter c',`top:660px;font-size:44px;color:#fff;font-weight:800;letter-spacing:6px`,'PAR HI RATE POOCHO');
 K.in(a,s,'up',.4);K.in(v,s+.25,'up',.4);sfx(s,'impact',.45);
 const n=T(r,'hand c',`top:800px;font-size:66px;color:${GOLD}`,'share karo us dost ko jo flat le raha hai');write(K,n,s+.6,.7);
 K.fn(t=>{r.style.opacity=1-P(t,e-.4,.4)});
},{caps:false,tint:'#1a4a30'});
