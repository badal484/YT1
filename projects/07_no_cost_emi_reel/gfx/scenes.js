// ====================== NO-COST EMI REEL (9:16) ======================
const CX=W/2;const BLUE='#4da3ff';
function chipEl(r,text,bg,fg,css,fs=36){const w=T(r,'',css,'');h(w,'chip',`font-size:${fs}px;background:${bg};color:${fg}`,text);return w}
function LG(parent,f,hh,css=''){return im(parent,'../assets/'+f,'abs',`height:${hh}px;${css}`)}
function plate(parent,css){return h(parent,'abs',`border-radius:22px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.6);${css}`)}
function card(r,css){return T(r,'',`border-radius:26px;background:rgba(12,13,16,.88);border:2px solid rgba(255,255,255,.14);box-shadow:0 30px 70px rgba(0,0,0,.6);${css}`,'')}
function ccard(r,x,y,w,label,grad){const c=T(r,'',`left:${x}px;top:${y}px;width:${w}px;height:${w*.63}px;border-radius:${w*.05}px;background:${grad};box-shadow:0 30px 70px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.3);overflow:hidden`,'');
 h(c,'abs',`left:0;top:0;right:0;bottom:0;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.18) 50%,transparent 60%)`);
 h(c,'abs',`left:${w*.08}px;top:${w*.2}px;width:${w*.14}px;height:${w*.1}px;border-radius:8px;background:linear-gradient(135deg,#e8c66a,#a8842c)`);
 h(c,'abs mono',`left:${w*.08}px;top:${w*.36}px;font-size:${w*.06}px;color:rgba(255,255,255,.9);letter-spacing:4px`,'•••• •••• •••• 2026');
 h(c,'abs inter',`left:${w*.08}px;top:${w*.07}px;font-size:${w*.045}px;color:#fff;font-weight:800;letter-spacing:3px`,label);
 const m=h(c,'abs',`right:${w*.07}px;bottom:${w*.07}px;width:${w*.2}px;height:${w*.12}px`);h(m,'abs',`left:0;top:0;width:${w*.12}px;height:${w*.12}px;border-radius:50%;background:#eb001b;opacity:.9`);h(m,'abs',`left:${w*.07}px;top:0;width:${w*.12}px;height:${w*.12}px;border-radius:50%;background:#f79e1b;opacity:.9`);
 return c}
function lcd(r,css){const p=T(r,'',`border-radius:26px;background:linear-gradient(180deg,#1b1d22,#0c0d10);border:3px solid #3a3d45;box-shadow:0 30px 70px rgba(0,0,0,.7);padding:30px 36px;${css}`,'');
 const sc=h(p,'',`border-radius:14px;background:#b9c9a4;box-shadow:inset 0 4px 14px rgba(0,0,0,.35);padding:22px 28px;font-family:Mono;font-weight:700;color:#1d2a18;text-align:right`);return {p,sc}}

// ---------- HOOK ----------
G('h1',(r,K,s,e)=>{
 const tN=WT('No-Cost','h1'),tL=WT('legally','h1'),tE=WT('exist','h1');
 // phone with sale banner
 const ph=T(r,'',`left:${CX-230}px;top:320px;width:460px;height:860px;border-radius:60px;background:#0d0e12;border:12px solid #2a2c33;box-shadow:0 40px 90px rgba(0,0,0,.75);overflow:hidden`,'');
 const scr=h(ph,'abs',`left:0;top:0;right:0;bottom:0;background:linear-gradient(180deg,#ffdd00,#ff9f1a)`);
 h(scr,'abs anton',`left:0;right:0;top:60px;text-align:center;font-size:84px;color:#c4001a;line-height:.95`,'BIG<br>SALE');
 const pr=h(scr,'abs',`left:40px;right:40px;top:290px;height:300px;border-radius:24px;background:#fff;text-align:center;padding-top:20px`);icon(pr,'smartphone',120,'#222','left:150px;top:18px',1.6);
 h(pr,'abs anton',`left:0;right:0;top:150px;font-size:64px;color:#111`,'₹60,000');h(pr,'abs inter',`left:0;right:0;top:232px;font-size:26px;color:#666;font-weight:700`,'Latest phone');
 const bd=h(scr,'abs',`left:30px;right:30px;top:620px;height:150px;border-radius:24px;background:#0a7c3a;text-align:center`);h(bd,'abs anton',`left:0;right:0;top:12px;font-size:62px;color:#fff`,'NO-COST EMI');h(bd,'abs inter',`left:0;right:0;top:92px;font-size:34px;color:#d6ffe6;font-weight:800`,'0% INTEREST*');
 K.in(ph,s,'rise',.45);sfx(s,'whoosh2',.45);K.fn(t=>{ph.style.transform+=` rotate(${Math.sin(t*1.4)*1.2}deg)`;bd.style.transform=`scale(${1+.05*Math.sin(t*8)})`});
 K.fn(t=>{const p=P(t,tL,.4);scr.style.filter=t>tL?`grayscale(${p}) brightness(${1-p*.4})`:''});
 const st=stamp(r,'LEGALLY EXIST NAHI',RED,`left:130px;top:720px;font-size:84px;transform:rotate(-8deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);
 K.in(st,tE-.05,'slam',.28,{r:-8});sfx(tE,'bigimpact',.6);sfx(tE,'glitch',.4);shakeAt(tE+.03,20,.4);flashAt(tE,.3);
 sfx(tN,'pop',.35);
},{dim:.6,tint:'#5a1a1a'});

G('h2',(r,K,s,e)=>{
 const tR=WT('RBI','h2'),t13=WT('2013','h2'),tB=WT('ban','h2');
 const sp=plate(r,`left:${CX-170}px;top:310px;width:340px;height:340px;border-radius:50%;display:flex;align-items:center;justify-content:center`);LG(sp,'Seal_of_the_Reserve_Bank_of_India.svg',300,'position:relative');
 K.in(sp,tR-.12,'zoom',.4);sfx(tR,'impact',.45);
 const rb=T(r,'inter c',`top:675px;font-size:38px;color:#fff;font-weight:800;letter-spacing:5px`,'RESERVE BANK OF INDIA');K.in(rb,tR+.1,'up',.3);
 const y=T(r,'anton c',`top:740px;font-size:180px;color:${GOLD};line-height:1`,'2013');K.in(y,t13-.12,'slam',.3);sfx(t13,'impact',.45);
 const zc=chipEl(r,'0% INTEREST SCHEMES','#fff','#000','left:0;right:0;top:960px;text-align:center',50);K.in(zc,WT('0%','h2')-.1,'up',.3);
 const x=icon(r,'ban',300,RED,`left:${CX-150}px;top:830px`,2.4);K.in(x,tB-.08,'slam',.3);sfx(tB,'bigimpact',.55);shakeAt(tB+.03,16,.3);
 const bn=T(r,'anton c',`top:1120px;font-size:110px;color:${RED}`,'BANNED');K.in(bn,tB+.1,'up',.3);
},{dim:.66,tint:'#2a3d6a'});

G('h3',(r,K,s,e)=>{
 const tS=WT('sale','h3'),tK=WT('kaise','h3');
 const tg=[];['NO-COST EMI','0% INTEREST','NO-COST EMI*','EMI @ ₹0'].forEach((l,i)=>{const c=T(r,'anton',`left:${[90,560,120,600][i]}px;top:${[330,420,640,720][i]}px;padding:14px 28px;border-radius:14px;background:${['#0a7c3a','#ffdd00','#c4001a','#0a7c3a'][i]};color:${i==1?'#111':'#fff'};font-size:56px;transform:rotate(${[-6,5,4,-4][i]}deg)`,l);K.in(c,tS-.2+i*.12,'pop',.3,{r:[-6,5,4,-4][i]});sfx(tS-.2+i*.12,'pop2',.3);tg.push(c)});
 const q=T(r,'anton c',`top:900px;font-size:200px;color:#fff;text-shadow:0 10px 50px #000`,'KAISE?');K.in(q,tK-.1,'slam',.28);sfx(tK,'impact',.5);punch(tK,1.06);
},{dim:.7,tint:'#3a2f5a'});

// ---------- CONTEXT ----------
G(['c1','c2'],(r,K,s,e)=>{
 const t60=WT('₹60,000','c1'),t6=WT('6-month','c1'),tL=WT('lagta','c1'),t0=WT('₹0','c2');
 const pr=card(r,`left:110px;top:310px;width:860px;padding:34px 40px;text-align:center`);h(pr,'inter',`font-size:34px;color:rgba(255,255,255,.65);font-weight:800;letter-spacing:4px`,'PHONE PRICE');
 const pv=h(pr,'anton',`font-size:150px;color:#fff;line-height:1.05`,'');count(K,pv,0,60000,t60-.15,.7,v=>'₹'+fmtIN(Math.round(v/100)*100));K.in(pr,t60-.3,'up',.35);sfx(t60,'impact',.45);
 const row=T(r,'',`left:110px;top:640px;width:860px;display:flex;gap:12px`,'');
 for(let i=0;i<6;i++){const b=h(row,'',`flex:1;height:170px;border-radius:18px;background:#1d2b44;border:3px solid ${BLUE};text-align:center;padding-top:22px`);h(b,'mono',`font-size:24px;color:${BLUE}`,'M'+(i+1));h(b,'anton',`font-size:44px;color:#fff;margin-top:10px`,'₹10K');K.in(b,t6+i*.08,'drop',.3);}
 sfx(t6,'type',.35);
 const eq=T(r,'inter c',`top:840px;font-size:40px;color:#fff;font-weight:800`,'6 × ₹10,000 = ₹60,000');K.in(eq,t6+.6,'up',.3);
 const th=T(r,'',`left:0;right:0;top:940px;text-align:center`,'');const bub=h(th,'',`display:inline-block;position:relative;padding:26px 44px;border-radius:60px;background:#fff;color:#000;font-family:Anton;font-size:90px`,'INTEREST = ₹0 😇'.replace(' 😇',''));
 h(bub,'abs',`left:120px;bottom:-30px;width:40px;height:40px;border-radius:50%;background:#fff`);h(bub,'abs',`left:90px;bottom:-60px;width:22px;height:22px;border-radius:50%;background:#fff`);
 K.in(th,tL-.1,'pop',.35);sfx(tL,'pop2',.4);
 const q=T(r,'anton',`left:800px;top:900px;font-size:140px;color:${RED};transform:rotate(12deg)`,'?');K.in(q,t0+.1,'slam',.3,{r:12});sfx(t0+.1,'buzzer',.3);
},{dim:.7,tint:'#1f3a5a'});

G('c3',(r,K,s,e)=>{
 const tB=WT('bank','c3'),tS=WT('seller','c3'),tT=WT('trick','c3');
 const mk=(x,ic,lab,col,t0,dir)=>{const n=T(r,'',`left:${x}px;top:400px;width:340px;text-align:center`,'');const b=h(n,'',`position:relative;display:inline-block;width:240px;height:240px;border-radius:50%;background:#101114;border:6px solid ${col};box-shadow:0 0 50px ${col}55`);icon(b,ic,130,col,'left:49px;top:49px',1.8);
  h(n,'anton',`font-size:70px;color:#fff;margin-top:14px`,lab);K.in(n,t0-.12,dir,.35);sfx(t0,'pop',.45);return n};
 mk(90,'landmark','BANK',BLUE,tB,'left');mk(650,'shopping-bag','SELLER',GOLD,tS,'right');
 const hs=icon(r,'handshake',150,'#fff',`left:${CX-75}px;top:450px`,1.8);K.in(hs,WT('milkar','c3')-.1,'pop',.35);sfx(WT('milkar','c3'),'ding',.4);
 const tr=T(r,'',`left:0;right:0;top:800px;text-align:center`,'');const tc=h(tr,'chip',`font-size:52px;background:${RED};color:#fff`,'');typeOn(K,tc,'SMART ACCOUNTING TRICK',WT('smart','c3')-.1,30);K.in(tr,WT('smart','c3')-.15,'up',.3);sfx(tT,'impact',.45);
 const ey=icon(r,'eye-off',110,'rgba(255,255,255,.75)',`left:${CX-55}px;top:930px`,2);K.in(ey,tT+.15,'pop',.3);
 const lb=T(r,'hand c',`top:1060px;font-size:64px;color:${GOLD}`,'aapko dikhta nahi');write(K,lb,tT+.3,.5);
},{dim:.7,tint:'#2a3d6a'});

// ---------- MATH ----------
G(['m1','m2','m3'],(r,K,s,e)=>{
 const t16=WT('16%','m2'),t6=WT('6','m2'),tL=WT('lagbhag','m2'),tN=WT('₹2,703','m3');
 const hd=T(r,'anton c',`top:300px;font-size:110px;color:#fff`,'SIMPLE MATH');K.in(hd,s,'zoom',.35);sfx(s,'whoosh2',.4);
 const {p,sc}=lcd(r,`left:110px;top:460px;width:860px`);K.in(p,s+.2,'rise',.45);
 const l1=h(sc,'',`font-size:50px;opacity:.8`,'');const l2=h(sc,'',`font-size:50px;opacity:.8;margin-top:6px`,'');const l3=h(sc,'',`font-size:130px;line-height:1.1;margin-top:10px`,'&nbsp;');
 typeOn(K,l1,'Loan ₹60,000 @ 16% p.a.',t16-.25,26);typeOn(K,l2,'× 6 mahine (EMI)',t6-.1,26);sfx(t16,'type',.4);
 count(K,l3,0,2703,tL-.05,tN-tL+.4,v=>'≈ ₹'+fmtIN(Math.round(v)));K.fn(t=>{if(t<tL-.05)l3.innerHTML='&nbsp;'});
 const ib=T(r,'',`left:0;right:0;top:850px;text-align:center`,'');h(ib,'chip',`font-size:56px;background:${RED};color:#fff`,'BANK KA INTEREST');K.in(ib,tN-.05,'slam',.3);sfx(tN,'bigimpact',.5);shakeAt(tN+.03,12,.3);
 const pc=icon(r,'percent',120,RED,`left:820px;top:290px`,2.4);K.in(pc,t16-.1,'pop',.3);
},{dim:.68,tint:'#2a3d6a'});

G(['m4','m5','m6'],(r,K,s,e)=>{
 const tW=WT('wahi','m5'),tD=WT('discount','m5'),tPr=WT('Principal','m5'),tI=WT('Interest','m6'),t60=WT('₹60,000','m6');
 const X=110,Wd=860,Y=420;
 const top=card(r,`left:${X}px;top:300px;width:${Wd}px;padding:22px 34px;display:flex;justify-content:space-between;align-items:center`);h(top,'inter',`font-size:36px;color:#fff;font-weight:800`,'Phone (MRP)');h(top,'anton',`font-size:70px;color:#fff`,'₹60,000');K.in(top,s,'down',.35);
 const dc=card(r,`left:${X}px;top:${Y+20}px;width:${Wd}px;padding:22px 34px;display:flex;justify-content:space-between;align-items:center;border-color:${GREEN}88`);h(dc,'inter',`font-size:36px;color:${GREEN};font-weight:800`,'Seller discount');h(dc,'anton',`font-size:70px;color:${GREEN}`,'− ₹2,703');K.in(dc,tD-.12,'left',.35);sfx(tD,'pop',.45);
 // stacked bar
 const by=640;const bw=Wd;const pw=bw*57297/60000;
 const lab=T(r,'inter',`left:${X}px;top:${by-56}px;font-size:34px;color:rgba(255,255,255,.75);font-weight:800;letter-spacing:3px`,'BANK KO JAATA HAI:');K.in(lab,tPr-.2,'fade',.3);
 const pb=T(r,'',`left:${X}px;top:${by}px;width:${pw}px;height:150px;border-radius:20px 0 0 20px;background:linear-gradient(180deg,#5aa9ff,#2a6fd0);transform-origin:0 50%;overflow:hidden`,'');h(pb,'abs anton',`left:30px;top:16px;font-size:44px;color:#fff;line-height:1.1`,'PRINCIPAL<br><span style="font-size:60px">₹57,297</span>');
 const ib=T(r,'',`left:${X+pw}px;top:${by}px;width:${bw-pw}px;height:150px;border-radius:0 20px 20px 0;background:${RED};transform-origin:0 50%`,'');
 const il=T(r,'anton',`left:${X+Wd-330}px;top:${by+170}px;width:330px;text-align:right;font-size:46px;color:${RED};line-height:1.1`,'+ INTEREST<br><span style="font-size:62px">₹2,703</span>');
 K.fn(t=>{pb.style.transform=`scaleX(${Ez.out(P(t,tPr-.1,.5))})`;pb.style.opacity=t<tPr-.1?0:1;ib.style.transform=`scaleX(${Ez.out(P(t,tI-.1,.4))})`;ib.style.opacity=t<tI-.1?0:1;il.style.opacity=cl(P(t,tI,.2))});sfx(tPr,'whoosh',.35);sfx(tI,'pop2',.45);
 const ar=scrib(r,'arrowD',X+Wd-200,by-260,120,240,GREEN,7,3);draw(K,ar,tI-.05,.35);
 const tot=T(r,'',`left:0;right:0;top:${by+330}px;text-align:center`,'');h(tot,'chip',`font-size:60px;background:#fff;color:#000`,'= WAPAS ₹60,000 ✓'.replace(' ✓',''));K.in(tot,t60-.1,'slam',.3);sfx(t60,'ding',.5);
 const nt=T(r,'hand c',`top:${by+450}px;font-size:60px;color:${GOLD}`,'discount = interest. Smart, na?');write(K,nt,t60+.4,.5);
},{dim:.7,tint:'#1f3a5a'});

G(['m7','m8','m9','m10'],(r,K,s,e)=>{
 const t3=WT('teen','m7'),tH=WT('hidden','m7');
 const hd=T(r,'anton c',`top:290px;font-size:130px;color:#fff;line-height:1`,'3 <span style="color:'+RED+'">HIDDEN</span> COSTS');K.in(hd,t3-.1,'slam',.3);sfx(t3,'impact',.5);shakeAt(t3+.03,10,.25);
 const wl=icon(r,'wallet',90,RED,`left:${CX-45}px;top:430px`,2);K.in(wl,tH+.1,'pop',.3);
 const rows=[['m8','Pehla','18% GST on interest','≈ ₹487','receipt'],['m9','Doosra','Processing fee + GST','₹ ↑','file-text'],['m10','Teesra','₹2,703 discount → bank','₹2,703','landmark']];
 rows.forEach(([sg,w,lab,val,ic],i)=>{const t0=WT(w,sg);const y=550+i*200;
  const c=card(r,`left:110px;top:${y}px;width:860px;height:170px;display:flex;align-items:center;gap:26px;padding:0 30px;border-color:${RED}66`);
  const n=h(c,'anton',`width:90px;height:90px;flex:none;border-radius:50%;background:${RED};color:#fff;font-size:60px;text-align:center;line-height:96px`,String(i+1));
  const ib=h(c,'',`position:relative;width:70px;height:70px;flex:none`);icon(ib,ic,70,'#fff','left:0;top:0',2);
  h(c,'inter',`flex:1;font-size:40px;color:#fff;font-weight:800;line-height:1.15`,lab);const v=h(c,'anton',`font-size:66px;color:${RED}`,val);
  K.in(c,t0-.15,'left',.35);sfx(t0-.1,'whoosh',.35);K.fn(t=>{v.style.opacity=cl(P(t,t0+.5,.25))});sfx(t0+.5,'pop',.4)});
 const tJ=WT('jeb','m10');const fly=icon(r,'banknote',90,GREEN,'left:0;top:0',2);
 K.fn(t=>{const p=Ez.io(P(t,tJ-.4,.7));fly.style.opacity=(t>tJ-.4&&t<tJ+.4)?1:0;fly.style.transform=`translate(${lerp(500,880,p)}px,${lerp(980,1000,p)-Math.sin(p*Math.PI)*160}px) rotate(${p*30}deg)`});sfx(tJ-.3,'swoosh',.4);
 const st=stamp(r,'BANK KI JEB',RED,`left:250px;top:1170px;font-size:80px;transform:rotate(-5deg);background:rgba(20,0,0,.9);-webkit-mask:none;mask:none`);K.in(st,tJ,'slam',.3,{r:-5});sfx(tJ,'impact',.5);
},{dim:.72,tint:'#5a1a1a'});

// ---------- REVELATION ----------
G('r1',(r,K,s,e)=>{
 const tJ=WT('jackpot','r1'),tM=WT('Minimum','r1');
 const cc=ccard(r,CX-330,330,660,'CREDIT CARD','linear-gradient(135deg,#1a1a2e,#3a2a6a 60%,#7a3aa0)');K.in(cc,s,'toss',.45,{r:-4});sfx(s,'whoosh2',.4);
 const jp=T(r,'anton c',`top:780px;font-size:170px;color:${GOLD};text-shadow:0 0 60px rgba(255,210,31,.5)`,'JACKPOT');K.in(jp,tJ-.1,'slam',.3);sfx(tJ,'bigimpact',.55);flashAt(tJ,.25);
 K.fn(t=>{jp.style.transform+=` scale(${1+.04*Math.sin(t*10)})`});
 const cs=[];for(let i=0;i<8;i++){const c=icon(r,'coins',70,GOLD,`left:${120+rnd(i+2)*780}px;top:300px`,2);K.fn(t=>{const p=P(t,tJ,1.4);c.style.opacity=t<tJ?0:1-p*.3;c.style.transform=`translateY(${p*p*900+rnd(i)*100}px) rotate(${p*360*(i%2?1:-1)}deg)`});cs.push(c)}
 const md=T(r,'',`left:0;right:0;top:990px;text-align:center`,'');h(md,'chip',`font-size:62px;background:#fff;color:#000`,'"MINIMUM AMOUNT DUE"');K.in(md,tM-.1,'up',.3);sfx(tM,'ding',.45);
},{dim:.7,tint:'#3a2f5a'});

G(['r2','r3','r4'],(r,K,s,e)=>{
 const t5=WT('5%','r2'),tB=WT('bache','r3'),t36=WT('36%','r3'),t45=WT('45-day','r4'),tK=WT('khatam','r4');
 const st=card(r,`left:110px;top:300px;width:860px;padding:30px 36px`);h(st,'mono',`font-size:28px;letter-spacing:4px;color:rgba(255,255,255,.6)`,'CARD STATEMENT');
 const tr=h(st,'',`position:relative;margin-top:18px;height:110px;border-radius:16px;overflow:hidden;background:#2a2d34`);
 const pd=h(tr,'abs',`left:0;top:0;height:100%;width:5%;background:${GREEN};transform-origin:0 50%`);const rm=h(tr,'abs',`left:5%;top:0;height:100%;right:0;background:repeating-linear-gradient(45deg,${RED} 0 18px,#b0202c 18px 36px);transform-origin:0 50%`);
 const lg=h(st,'',`display:flex;justify-content:space-between;margin-top:14px;font-family:Anton;font-size:46px`,`<span style="color:${GREEN}">PAID 5%</span><span style="color:${RED}">BAAKI 95%</span>`);
 K.in(st,s-.05,'up',.35);K.fn(t=>{pd.style.transform=`scaleX(${Ez.out(P(t,t5-.1,.35))})`;rm.style.transform=`scaleX(${Ez.out(P(t,tB-.1,.5))})`;rm.style.opacity=t<tB-.1?0:1;lg.style.opacity=cl(P(t,t5,.2))});sfx(t5,'pop',.4);
 const n=T(r,'anton c',`top:620px;font-size:200px;color:${RED};line-height:1;text-shadow:0 0 60px rgba(255,59,59,.5)`,'');count(K,n,0,45,t36-.1,.9,v=>v<36?Math.round(v)+'%':'36–'+Math.round(v)+'%');K.in(n,t36-.15,'zoom',.35);sfx(t36,'bigimpact',.55);shakeAt(t36+.03,16,.35);
 const sl=T(r,'inter c',`top:830px;font-size:44px;color:#fff;font-weight:800;letter-spacing:5px`,'SAALANA INTEREST');K.in(sl,t36+.2,'up',.3);
 const fl=icon(r,'flame',110,'#ff8a3c',`left:820px;top:640px`,2);K.in(fl,t36+.1,'pop',.3);K.fn(t=>{fl.style.transform+=` scale(${1+.08*Math.sin(t*14)})`});
 // 45-day timer
 const tb=card(r,`left:110px;top:930px;width:860px;padding:26px 34px`);const tl=h(tb,'',`display:flex;align-items:center;gap:20px`);const ib=h(tl,'',`position:relative;width:70px;height:70px;flex:none`);icon(ib,'clock',70,GREEN,'left:0;top:0',2);
 h(tl,'anton',`font-size:52px;color:#fff`,'45-DAY INTEREST-FREE');const tr2=h(tb,'',`position:relative;margin-top:16px;height:60px;border-radius:30px;background:#2a2d34;overflow:hidden`);const fill=h(tr2,'abs',`left:0;top:0;height:100%;width:100%;background:${GREEN};transform-origin:0 50%`);
 K.in(tb,t45-.15,'up',.35);K.fn(t=>{fill.style.transform=`scaleX(${1-Ez.in(P(t,tK-.15,.35))})`});
 const kh=stamp(r,'KHATAM',RED,`left:600px;top:1060px;font-size:84px;transform:rotate(-8deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(kh,tK+.15,'slam',.3,{r:-8});sfx(tK+.15,'impact',.55);shakeAt(tK+.2,14,.3);
 [st,n,sl,fl].forEach(x=>K.out(x,t45-.25,.25));
 K.fn(t=>{const p=Ez.io(P(t,t45-.2,.4));tb.style.transform+=` translateY(${-480*p}px)`;kh.style.transform+=` translateY(${-480*p}px)`});
},{dim:.72,tint:'#5a1a1a'});

// ---------- ENDING ----------
G(['e1','e2','e3'],(r,K,s,e)=>{
 const tG=WT('galti','e1'),tI=WT('interest','e2'),tM=WT('merchants','e2'),t2=WT('2%','e2'),tA=WT('airport','e2'),tC=WT('5%','e3'),tF=WT('fund','e3');
 const src=(x,y,ic,lab,col,t0)=>{const c=card(r,`left:${x}px;top:${y}px;width:410px;height:220px;text-align:center;padding-top:22px;border-color:${col}88`);const ib=h(c,'',`position:relative;display:inline-block;width:90px;height:90px`);icon(ib,ic,90,col,'left:0;top:0',2);h(c,'anton',`font-size:44px;color:#fff;line-height:1.05;margin-top:8px`,lab);K.in(c,t0-.12,'pop',.35);sfx(t0,'pop',.4);return c};
 src(110,320,'triangle-alert','GALTI WALON KA<br>INTEREST',RED,tG);src(560,320,'shopping-bag','MERCHANT KI<br>2% FEE',GOLD,tM);
 const pool=T(r,'',`left:${CX-170}px;top:640px;width:340px;height:150px;border-radius:75px;background:linear-gradient(180deg,#ffd21f,#e0a800);text-align:center;box-shadow:0 0 60px rgba(255,210,31,.45)`,'');const pi=h(pool,'',`position:relative;display:inline-block;width:80px;height:80px;margin-top:10px`);icon(pi,'piggy-bank',80,'#3a2a00','left:0;top:0',2);h(pool,'anton',`font-size:40px;color:#3a2a00`,'BANK KA POOL');
 K.in(pool,t2+.1,'zoom',.35);sfx(t2+.1,'ding',.45);
 const a1=scrib(r,'arrowD',300,560,180,110,'#fff',6,2),a2=scrib(r,'arrowD',620,560,180,110,'#fff',6,3);draw(K,a1,t2,.3);draw(K,a2,t2+.05,.3);
 const dst=(x,ic,lab,t0)=>{const c=card(r,`left:${x}px;top:900px;width:410px;height:230px;text-align:center;padding-top:22px;border-color:${GREEN}88`);const ib=h(c,'',`position:relative;display:inline-block;width:100px;height:100px`);icon(ib,ic,100,GREEN,'left:0;top:0',2);h(c,'anton',`font-size:50px;color:#fff;line-height:1.05;margin-top:8px`,lab);K.in(c,t0-.12,'up',.35);sfx(t0,'pop2',.45);return c};
 dst(110,'plane','"FREE" AIRPORT<br>LOUNGE',tA);dst(560,'badge-percent','5% CASHBACK',tC);
 const a3=scrib(r,'arrowD',360,790,140,110,GREEN,6,4),a4=scrib(r,'arrowD',580,790,140,110,GREEN,6,5);draw(K,a3,tA-.15,.3);draw(K,a4,tC-.15,.3);
 const fd=T(r,'hand c',`top:1170px;font-size:66px;color:${GOLD}`,'aapka "free" = kisi aur ki galti');write(K,fd,tF,.6);sfx(tF,'whoosh2',.35);
},{dim:.72,tint:'#3a2f5a'});

G('e4',(r,K,s,e)=>{
 const tN=WT('nahi','e4'),tT=WT('tool','e4'),t100=WT('100%','e4'),tTm=WT('time','e4');
 const cc=ccard(r,CX-330,320,660,'SMART TOOL','linear-gradient(135deg,#0b3d2a,#127a50 60%,#2fe08a)');K.in(cc,s,'toss',.45,{r:3});sfx(s,'whoosh2',.4);
 const fp=T(r,'anton c',`top:760px;font-size:110px;color:#fff`,'FREE PAISA?');K.in(fp,s+.2,'up',.3);const x=scrib(r,'cross',CX-320,760,640,140,RED,14,3);draw(K,x,tN-.05,.3);sfx(tN,'buzzer',.35);
 K.out(fp,tT-.3,.2);K.fn(t=>{x.el.style.opacity=t>tT-.3?1-P(t,tT-.3,.2):1});
 const tl=T(r,'',`left:0;right:0;top:770px;text-align:center`,'');h(tl,'chip',`font-size:56px;background:${GREEN};color:#03301a`,'SMART FINANCIAL TOOL');K.in(tl,tT-.1,'slam',.3);sfx(tT,'impact',.45);
 const ck=card(r,`left:110px;top:900px;width:860px;padding:30px 40px;display:flex;align-items:center;gap:26px;border-color:${GREEN}`);const ib=h(ck,'',`position:relative;width:110px;height:110px;flex:none;border-radius:50%;background:${GREEN}`);icon(ib,'check',80,'#03301a','left:15px;top:15px',3);
 h(ck,'anton',`font-size:62px;color:#fff;line-height:1.05`,'HAR MAHINE <span style="color:'+GREEN+'">100% BILL</span><br>TIME PAR');K.in(ck,t100-.15,'up',.35);sfx(t100,'ding',.5);
 punch(tTm,1.05);
},{dim:.68,tint:'#1a4a30'});

G('#END',(r,K,s,e)=>{
 leak(s-.15,1.0,.12);
 const a=T(r,'anton c',`top:460px;font-size:120px;color:#fff;line-height:1.05`,'NO-COST EMI<br><span style="color:'+RED+'">≠ FREE</span>');K.in(a,s,'zoom',.4);sfx(s,'impact',.45);
 const q=T(r,'',`left:0;right:0;top:760px;text-align:center`,'');h(q,'chip',`font-size:46px;background:#fff;color:#000`,'Aap minimum due bharte ho? 👇'.replace(' 👇',''));K.in(q,s+.4,'up',.35);sfx(s+.4,'pop',.4);
 const n=T(r,'hand c',`top:880px;font-size:64px;color:${GOLD}`,'comment karo · save karo · share karo');write(K,n,s+.8,.7);
 K.fn(t=>{r.style.opacity=1-P(t,e-.4,.4)});
},{caps:false,tint:'#3a2f5a'});
