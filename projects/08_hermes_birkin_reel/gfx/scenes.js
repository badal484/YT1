// ====================== HERMÈS REEL (9:16) ======================
const CX=W/2;const OR='#f37021';const BLUE='#4da3ff';
function chipEl(r,text,bg,fg,css,fs=36){const w=T(r,'',css,'');h(w,'chip',`font-size:${fs}px;background:${bg};color:${fg}`,text);return w}
function LG(parent,f,hh,css=''){return im(parent,'../assets/'+f,'abs',`height:${hh}px;${css}`)}
function plate(parent,css){return h(parent,'abs',`border-radius:22px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.6);${css}`)}
function card(r,css){return T(r,'',`border-radius:26px;background:rgba(12,13,16,.88);border:2px solid rgba(255,255,255,.14);box-shadow:0 30px 70px rgba(0,0,0,.6);${css}`,'')}
// generic luxury handbag (SVG)
function bag(parent,css,col=OR){return h(parent,'abs',css,`<svg viewBox="0 0 400 340" width="100%" height="100%"><defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}"/><stop offset="1" stop-color="#b8480c"/></linearGradient></defs>
<path d="M120 120 Q120 30 200 30 Q280 30 280 120" fill="none" stroke="#7a2e05" stroke-width="22" stroke-linecap="round"/>
<path d="M40 120 L360 120 L385 320 Q385 335 370 335 L30 335 Q15 335 15 320 Z" fill="url(#bg1)"/>
<path d="M40 120 L360 120 L350 205 Q200 235 50 205 Z" fill="#d95a12"/>
<path d="M40 120 L360 120" stroke="#7a2e05" stroke-width="5"/><path d="M50 205 Q200 235 350 205" fill="none" stroke="#7a2e05" stroke-width="4" stroke-dasharray="10 8"/>
<rect x="175" y="195" width="50" height="58" rx="8" fill="#e8c66a" stroke="#8a6a1c" stroke-width="4"/><circle cx="200" cy="222" r="7" fill="#8a6a1c"/>
<path d="M30 320 L370 320" stroke="#7a2e05" stroke-width="3" stroke-dasharray="10 8"/></svg>`)}
function tagEl(parent,text,bg,fg,css,fs=60){const t=h(parent,'abs',`padding:14px 34px 14px 56px;background:${bg};color:${fg};font-family:Anton;font-size:${fs}px;border-radius:12px 22px 22px 12px;clip-path:polygon(28px 0,100% 0,100% 100%,28px 100%,0 50%);box-shadow:0 18px 40px rgba(0,0,0,.5);white-space:nowrap;${css}`,text);h(t,'abs',`left:14px;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:rgba(0,0,0,.45)`);return t}

// ---------- HOOK ----------
G(['h1','h2','h3','h4'],(r,K,s,e)=>{
 const t12=WT('₹12','h1'),tC=WT('cash','h1'),tH=WT('Hermès','h2'),tB=WT('Birkin','h3'),tM=WT('mana','h4'),tBe=WT('bechne','h4');
 // cash stack
 const cs=T(r,'',`left:${CX-330}px;top:330px;width:660px;height:300px`,'');
 for(let i=0;i<6;i++){const b=h(cs,'abs',`left:${40+i*14}px;top:${200-i*34}px;width:520px;height:90px;border-radius:10px;background:linear-gradient(90deg,#3f7d4a,#6fbf73 50%,#3f7d4a);border:3px solid #2a5a33;box-shadow:0 10px 20px rgba(0,0,0,.5)`);h(b,'abs',`left:230px;top:0;width:70px;height:100%;background:#e9e2c8`);K.in(b,s+i*.07,'drop',.3)}
 sfx(s+.05,'whoosh2',.4);
 const n=T(r,'anton c',`top:660px;font-size:170px;color:#fff;line-height:1;text-shadow:0 10px 40px rgba(0,0,0,.7)`,'');count(K,n,0,12,t12-.15,.6,v=>'₹'+Math.round(v)+' LAKH');K.in(n,t12-.2,'zoom',.3);sfx(t12,'impact',.45);
 const cl=T(r,'',`left:0;right:0;top:850px;text-align:center`,'');h(cl,'chip',`font-size:48px;background:${GOLD};color:#221a00`,'CASH IN HAND 💵'.replace(' 💵',''));K.in(cl,tC-.1,'pop',.3);sfx(tC,'pop',.4);
 [cs,n,cl].forEach(x=>K.out(x,tH-.2,.2));
 // Hermès storefront plate
 const pl=plate(r,`left:${CX-300}px;top:330px;width:600px;height:350px;display:flex;align-items:center;justify-content:center`);LG(pl,'Hermes.svg',290,'position:relative');K.in(pl,tH-.12,'zoom',.35);sfx(tH,'whoosh',.4);
 const st=T(r,'inter c',`top:700px;font-size:38px;color:#fff;font-weight:800;letter-spacing:10px`,'STORE · PARIS');K.in(st,tH+.15,'up',.3);
 K.out(st,tB-.2,.2);K.fn(t=>{const p=Ez.io(P(t,tB-.25,.35));pl.style.transform+=` translate(0px,${-120*p}px) scale(${1-.45*p})`});
 const bg=bag(r,`left:${CX-260}px;top:560px;width:520px;height:442px;filter:drop-shadow(0 30px 50px rgba(0,0,0,.7))`);K.in(bg,tB-.12,'rise',.4);sfx(tB,'ding',.45);
 const bl=T(r,'',`left:0;right:0;top:1030px;text-align:center`,'');h(bl,'chip',`font-size:52px;background:#fff;color:#111`,'"EK BIRKIN DE DO"');K.in(bl,tB+.15,'up',.3);
 K.out(bl,tBe-.1,.2);
 K.fn(t=>{if(t>tM)bg.style.filter=`drop-shadow(0 30px 50px rgba(0,0,0,.7)) grayscale(${P(t,tM,.3)*.8})`});
 const no=stamp(r,'NOT FOR SALE',RED,`left:110px;top:700px;font-size:128px;transform:rotate(-9deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(no,tM-.05,'slam',.28,{r:-9});sfx(tM,'bigimpact',.6);shakeAt(tM+.03,20,.35);flashAt(tM,.3);
},{dim:.62,tint:'#3a1e0a'});

G('h5',(r,K,s,e)=>{
 const tD=WT('Duniya','h5'),tA=WT('ameer','h5'),tBh=WT('bhagata','h5'),tK=WT('kyun','h5');
 const a=T(r,'anton c',`top:330px;font-size:96px;color:#fff;line-height:1.05`,'DUNIYA KA <span style="color:'+OR+'">AKELA</span><br>BUSINESS');K.in(a,tD-.1,'up',.35);sfx(tD,'whoosh2',.4);
 const row=T(r,'',`left:${CX-330}px;top:640px;width:660px;height:220px`,'');
 const us=[0,1,2].map(i=>{const c=h(row,'abs',`left:${i*230}px;top:0;width:200px;height:200px;border-radius:50%;background:rgba(255,210,31,.12);border:4px solid ${GOLD}`);icon(c,'crown',70,GOLD,'left:63px;top:22px',2);icon(c,'user',90,'#fff','left:55px;top:80px',2);K.in(c,tA-.1+i*.08,'pop',.3);return c});sfx(tA,'pop',.4);
 K.fn(t=>{const p=Ez.in(P(t,tBh,.45));us.forEach((c,i)=>{c.style.transform+=` translate(${(i-1)*60*p}px,${-20*p}px)`;c.style.opacity=String(parseFloat(c.style.opacity||1)*(1-p*.85))})});
 const arr=T(r,'anton c',`top:880px;font-size:70px;color:${RED}`,'← BHAGATA HAI →');K.in(arr,tBh,'zoom',.3);sfx(tBh,'swoosh',.45);
 const q=T(r,'anton c',`top:600px;font-size:300px;color:${GOLD};line-height:1;text-shadow:0 0 80px rgba(255,210,31,.5)`,'KYUN?');K.in(q,tK-.08,'slam',.3);sfx(tK,'bigimpact',.55);shakeAt(tK+.03,14,.3);
 K.fn(t=>{if(t>tK-.1){row.style.opacity=String(1-P(t,tK-.1,.15));arr.style.opacity=String(1-P(t,tK-.1,.15))}});
},{dim:.66,tint:'#3a1e0a'});

// ---------- CONTEXT ----------
G(['c1','c2','c3'],(r,K,s,e)=>{
 const tD=WT('demand','c1'),tZ=WT('zyada','c2'),tBe=WT('becho','c2'),tH=WT('Hermès','c3'),tU=WT('ulta','c3');
 const hd=T(r,'',`left:0;right:0;top:320px;text-align:center`,'');h(hd,'chip',`font-size:46px;background:#fff;color:#111`,'NORMAL ECONOMICS');K.in(hd,s,'down',.3);sfx(s,'whoosh2',.35);
 const rowF=(y,ic,txt,col,t0)=>{const c=card(r,`left:170px;top:${y}px;width:740px;height:150px;display:flex;align-items:center;gap:28px;padding:0 40px`);const ib=h(c,'',`position:relative;width:90px;height:90px;flex:none`);icon(ib,ic,90,col,'left:0;top:0',2.2);h(c,'anton',`font-size:70px;color:#fff`,txt);K.in(c,t0-.12,'left',.32);sfx(t0,'pop',.4);return c};
 const r1=rowF(440,'trending-up','DEMAND ↑',GREEN,tD),r2=rowF(620,'factory','ZYADA BANAO',BLUE,tZ),r3=rowF(800,'shopping-bag','ZYADA BECHO',GOLD,tBe);
 // Hermès flips it
 K.fn(t=>{const p=Ez.io(P(t,tH-.1,.4));[r1,r2,r3,hd].forEach(x=>{x.style.opacity=String(parseFloat(x.style.opacity||1)*(1-p))})});
 const pl=plate(r,`left:${CX-220}px;top:380px;width:440px;height:260px;display:flex;align-items:center;justify-content:center`);LG(pl,'Hermes.svg',215,'position:relative');K.in(pl,tH-.1,'toss',.4,{r:-4});sfx(tH,'whoosh',.4);
 const ul=T(r,'anton c',`top:720px;font-size:230px;color:${RED};line-height:1;text-shadow:0 10px 40px rgba(0,0,0,.8)`,'ULTA!');K.in(ul,tU-.06,'slam',.28);sfx(tU,'impact',.55);shakeAt(tU+.03,16,.3);
 K.fn(t=>{if(t>tU){const p=Ez.out(P(t,tU,.5));ul.style.transform+=` rotate(${180*p}deg)`}});
},{dim:.7,tint:'#1e2a3a'});

G(['c4','c5'],(r,K,s,e)=>{
 const tO=WT('operating','c4'),t42=WT('42.1%','c4'),tA=WT('Apple','c5'),tL=WT('Louis','c5'),tZ=WT('zyada','c5');
 const lb=T(r,'inter c',`top:330px;font-size:42px;color:rgba(255,255,255,.85);font-weight:800;letter-spacing:6px`,'OPERATING PROFIT MARGIN');K.in(lb,tO-.1,'up',.3);sfx(tO,'whoosh2',.35);
 const n=T(r,'anton c',`top:400px;font-size:250px;color:${OR};line-height:1;text-shadow:0 0 70px rgba(243,112,33,.5)`,'');count(K,n,0,42.1,t42-.2,.9,v=>v.toFixed(1)+'%');K.in(n,t42-.2,'zoom',.35);sfx(t42,'bigimpact',.55);shakeAt(t42+.05,12,.3);
 const yr=T(r,'inter c',`top:670px;font-size:30px;color:rgba(255,255,255,.6);font-weight:700;letter-spacing:4px`,'HERMÈS · 2023');K.in(yr,t42+.2,'fade',.3);
 // comparison bars
 const box=card(r,`left:110px;top:740px;width:860px;padding:34px 40px`);K.in(box,tA-.25,'up',.35);
 const rows=[['Hermes.svg',42.1,OR,'42.1%',tA-.2],['Apple_logo_black.svg',29.8,'#c9ccd3','~30%',tA],['Louis_Vuitton_logo_and_wordmark.svg',40,'#8a6a3a','~40%*',tL]];
 rows.forEach(([lg,v,col,txt,t0],i)=>{const rw=h(box,'',`position:relative;height:96px;margin-top:${i?22:0}px`);const lp=h(rw,'abs',`left:0;top:3px;width:150px;height:90px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center`);im(lp,'../assets/'+lg,'',`max-height:72px;max-width:128px`);
  const tr=h(rw,'abs',`left:170px;top:18px;right:150px;height:60px;border-radius:12px;background:rgba(255,255,255,.08);overflow:hidden`);const f=h(tr,'abs',`left:0;top:0;height:100%;width:${v/45*100}%;background:${col};transform-origin:0 50%;border-radius:12px`);
  const tv=h(rw,'abs anton',`right:0;top:10px;font-size:62px;color:${col}`,txt);K.fn(t=>{f.style.transform=`scaleX(${Ez.out(P(t,t0,.5))})`;tv.style.opacity=String(P(t,t0+.2,.2))});sfx(t0,'pop2',.4)});
 h(box,'inter',`font-size:22px;color:rgba(255,255,255,.55);margin-top:18px;font-weight:600`,'*LVMH Fashion &amp; Leather Goods segment, 2023. Apple FY23.');
 const z=T(r,'',`left:0;right:0;top:1200px;text-align:center`,'');h(z,'chip',`font-size:50px;background:${GREEN};color:#03301a`,'DONO SE ZYADA!');K.in(z,tZ-.1,'slam',.3);sfx(tZ,'impact',.45);
},{dim:.72,tint:'#3a1e0a'});

// ---------- STORY ----------
G('s1',(r,K,s,e)=>{
 const tR=WT('reverse','s1'),tF=WT('funnel','s1');
 const a=T(r,'anton c',`top:330px;font-size:110px;color:#fff;line-height:1`,'REVERSE<br><span style="color:'+OR+'">SALES FUNNEL</span>');K.in(a,tR-.1,'up',.35);sfx(tR,'whoosh2',.4);
 const fn=T(r,'',`left:${CX-260}px;top:640px;width:520px;height:420px`,`<svg viewBox="0 0 520 420" width="100%" height="100%"><path d="M20 20 L500 20 L320 230 L320 400 L200 400 L200 230 Z" fill="rgba(243,112,33,.25)" stroke="${OR}" stroke-width="10" stroke-linejoin="round"/><path d="M60 80 H460 M120 150 H400" stroke="rgba(255,255,255,.5)" stroke-width="6" stroke-dasharray="14 10"/></svg>`);
 K.in(fn,tF-.15,'pop',.35);sfx(tF,'pop2',.45);K.fn(t=>{const p=Ez.back(P(t,tF+.25,.55));fn.style.transform+=` rotate(${180*p}deg)`});sfx(tF+.3,'swoosh',.4);
},{dim:.66,tint:'#3a1e0a'});

G(['s2','s3'],(r,K,s,e)=>{
 const tF=WT('France','s2'),tS=WT('single','s3'),t18=WT('18','s3'),tG=WT('ghante','s3'),tHa=WT('haath','s3');
 const pin=T(r,'',`left:0;right:0;top:330px;text-align:center`,'');h(pin,'chip',`font-size:52px;background:#fff;color:#111`,'📍 MADE IN FRANCE'.replace('📍 ',''));K.in(pin,tF-.1,'drop',.35);sfx(tF,'pop',.4);
 const c=card(r,`left:140px;top:500px;width:800px;height:230px;display:flex;align-items:center;gap:30px;padding:0 44px`);const ib=h(c,'',`position:relative;width:130px;height:130px;flex:none;border-radius:50%;background:${OR}`);icon(ib,'user',86,'#fff','left:22px;top:20px',2.2);
 h(c,'anton',`font-size:84px;color:#fff;line-height:1`,'1 ARTISAN<br><span style="font-size:44px;color:rgba(255,255,255,.7)">EK BAG, SHURU SE AAKHIR TAK</span>');K.in(c,tS-.12,'left',.35);sfx(tS,'whoosh',.4);
 const ck=card(r,`left:140px;top:770px;width:800px;height:230px;display:flex;align-items:center;gap:30px;padding:0 44px`);const ib2=h(ck,'',`position:relative;width:130px;height:130px;flex:none`);const cicon=icon(ib2,'clock',130,GOLD,'left:0;top:0',2);
 const gn=h(ck,'anton',`font-size:110px;color:${GOLD};line-height:1`,'');count(K,gn,0,25,t18-.1,1.0,v=>v<18?Math.round(v)+'':'18–'+Math.round(v));h(ck,'anton',`font-size:60px;color:#fff;margin-left:6px`,'GHANTE');
 K.in(ck,t18-.15,'left',.35);sfx(t18,'type',.35);K.fn(t=>{cicon.style.transform=`rotate(${t>t18?(t-t18)*220:0}deg)`});
 const hs=T(r,'',`left:0;right:0;top:1040px;text-align:center`,'');h(hs,'chip',`font-size:50px;background:${OR};color:#fff`,'✋ HAATH SE SILAI'.replace('✋ ',''));K.in(hs,tHa-.1,'pop',.3);sfx(tHa,'pop2',.4);
},{dim:.6,tint:'#3a1e0a'});

G('s4',(r,K,s,e)=>{
 const tSu=WT('Supply','s4'),tK=WT('kam','s4');
 const c=card(r,`left:140px;top:420px;width:800px;padding:40px 44px`);h(c,'anton',`font-size:70px;color:#fff`,'SUPPLY');
 const tr=h(c,'',`position:relative;margin-top:20px;height:70px;border-radius:35px;background:#2a2d34;overflow:hidden`);const f=h(tr,'abs',`left:0;top:0;height:100%;width:100%;background:linear-gradient(90deg,${GREEN},${GOLD},${RED});transform-origin:0 50%`);
 K.in(c,tSu-.12,'up',.35);sfx(tSu,'whoosh2',.35);K.fn(t=>{f.style.transform=`scaleX(${1-.88*Ez.io(P(t,tSu+.2,.7))})`});
 h(c,'',`display:flex;justify-content:space-between;margin-top:14px;font-family:Anton;font-size:40px;color:rgba(255,255,255,.6)`,'<span>KAM</span><span>ZYADA</span>');
 const lk=T(r,'',`left:${CX-110}px;top:760px;width:220px;height:220px;border-radius:50%;background:rgba(255,59,59,.15);border:5px solid ${RED}`,'');icon(lk,'lock',120,RED,'left:45px;top:42px',2.2);K.in(lk,tK-.1,'slam',.3);sfx(tK,'impact',.5);
 const jb=T(r,'hand c',`top:1010px;font-size:76px;color:${GOLD}`,'jaan-boojh kar!');write(K,jb,tK+.1,.6);
},{dim:.66,tint:'#3a1e0a'});

G(['s5','s6','s7'],(r,K,s,e)=>{
 const tR=WT('Retail','s5'),t9=WT('₹9','s5'),tRe=WT('resale','s6'),tT=WT('turant','s7'),t20=WT('₹20','s7');
 const bg=bag(r,`left:${CX-170}px;top:300px;width:340px;height:289px;filter:drop-shadow(0 26px 40px rgba(0,0,0,.7))`);K.in(bg,s,'rise',.4);sfx(s,'whoosh2',.35);
 const t1=tagEl(r,'RETAIL: ₹9–11 LAKH','#fff','#111',`left:120px;top:660px;transform:rotate(-4deg)`,70);K.in(t1,t9-.12,'left',.35,{r:-4});sfx(t9,'pop',.45);
 const t2=tagEl(r,'RESALE: ₹20 LAKH+',GREEN,'#03301a',`left:180px;top:880px;transform:rotate(3deg)`,80);K.in(t2,t20-.12,'slam',.3,{r:3});sfx(t20,'bigimpact',.5);shakeAt(t20+.03,12,.3);
 const ar=icon(r,'trending-up',130,GREEN,`left:800px;top:740px`,2.6);K.in(ar,tRe-.05,'pop',.3);sfx(tRe,'swoosh',.35);
 const dx=T(r,'anton c',`top:1080px;font-size:120px;color:${GOLD};text-shadow:0 0 50px rgba(255,210,31,.5)`,'~2X 🤯'.replace(' 🤯',''));K.in(dx,t20+.35,'zoom',.3);sfx(t20+.35,'ding',.45);
},{dim:.66,tint:'#3a1e0a'});

G('s8',(r,K,s,e)=>{
 const tL=WT('lottery','s8');
 const tk=T(r,'',`left:${CX-380}px;top:430px;width:760px;height:400px;border-radius:30px;background:linear-gradient(135deg,#ffd21f,#ff9f1a);box-shadow:0 40px 80px rgba(0,0,0,.6);transform:rotate(-5deg);overflow:hidden`,'');
 h(tk,'abs',`left:0;top:0;bottom:0;width:150px;border-right:8px dashed rgba(0,0,0,.25);background:rgba(0,0,0,.08)`);icon(tk,'ticket',100,'#3a2400','left:25px;top:150px',2.2);
 h(tk,'abs anton',`left:190px;top:50px;font-size:130px;color:#3a2400;line-height:1`,'LOTTERY');h(tk,'abs anton',`left:190px;top:200px;font-size:72px;color:#7a3a00`,'BIRKIN = JACKPOT');
 K.in(tk,s,'toss',.45,{r:-5});sfx(s,'whoosh2',.4);
 const w=stamp(r,'WINNER',GREEN,`left:560px;top:760px;font-size:90px;transform:rotate(10deg);background:rgba(0,30,10,.92);-webkit-mask:none;mask:none`);K.in(w,tL+.05,'slam',.28,{r:10});sfx(tL+.05,'impact',.5);
 const sp=[0,1,2,3,4].map(i=>{const x=icon(r,'sparkles',70+i*8,GOLD,`left:${120+i*190}px;top:${330+(i%2)*600}px`,2);K.in(x,tL+.1+i*.05,'pop',.3);return x});sfx(tL+.15,'ding',.4);
},{dim:.62,tint:'#3a2a0a'});

G(['s9','s10','s11','s12'],(r,K,s,e)=>{
 const tO=WT('offer','s9'),tP=WT('pehle','s10'),t10=WT('₹10','s10'),tSc=WT('scarves','s11'),tJ=WT('joote','s11'),tG=WT('ghadiyan','s11'),tPl=WT('plates','s11'),tSa=WT('sales','s12'),tLo=WT('loyal','s12');
 // locked Birkin offer
 const lk=card(r,`left:${CX-330}px;top:300px;width:660px;height:150px;display:flex;align-items:center;gap:24px;padding:0 36px;border-color:${OR}`);const lb=h(lk,'',`position:relative;width:90px;height:90px;flex:none`);const lic=icon(lb,'lock',90,OR,'left:0;top:0',2.2);const uic=icon(lb,'lock-open',90,GREEN,'left:0;top:0;opacity:0',2.2);
 const lt=h(lk,'anton',`font-size:62px;color:#fff`,'BIRKIN "OFFER"');K.in(lk,tO-.15,'down',.35);sfx(tO,'click',.5);
 // spend meter
 const sm=card(r,`left:110px;top:480px;width:860px;padding:28px 36px`);h(sm,'inter',`font-size:30px;color:rgba(255,255,255,.7);font-weight:800;letter-spacing:4px`,'PEHLE KHARCH KARO (MAHINO TAK)');
 const sv=h(sm,'anton',`font-size:96px;color:${GOLD};line-height:1.1`,'₹0');const trk=h(sm,'',`position:relative;margin-top:8px;height:28px;border-radius:14px;background:#2a2d34;overflow:hidden`);const fl=h(trk,'abs',`left:0;top:0;height:100%;width:100%;background:${GOLD};transform-origin:0 50%`);
 K.in(sm,tP-.15,'up',.35);sfx(tP,'whoosh2',.35);
 const steps=[[t10,4],[tSc,6],[tJ,9],[tG,12],[tPl,15]];
 K.fn(t=>{let v=0;steps.forEach(([tt,val],i)=>{const prev=i?steps[i-1][1]:0;v=t>tt?lerp(prev,val,Ez.out(P(t,tt,.35))):v});sv.innerHTML=v<.05?'₹0':(v<10?'₹'+v.toFixed(1):'₹10–'+Math.round(v))+' LAKH';fl.style.transform=`scaleX(${v/15})`});
 // items
 const items=[['ribbon','SCARVES',tSc],['footprints','JOOTE',tJ],['watch','GHADIYAN',tG],['utensils','PLATES',tPl]];
 items.forEach(([ic,lab,t0],i)=>{const c=card(r,`left:${110+(i%2)*440}px;top:${780+Math.floor(i/2)*230}px;width:420px;height:200px;text-align:center;padding-top:22px;border-color:${OR}88`);const ib=h(c,'',`position:relative;display:inline-block;width:90px;height:90px`);icon(ib,ic,90,OR,'left:0;top:0',2);h(c,'anton',`font-size:54px;color:#fff;margin-top:6px`,lab);K.in(c,t0-.12,'pop',.32);sfx(t0,'pop',.42)});
 // loyal client badge → unlock
 const lc=T(r,'',`left:0;right:0;top:1250px;text-align:center`,'');h(lc,'chip',`font-size:54px;background:${GREEN};color:#03301a`,'✔ "LOYAL CLIENT"'.replace('✔ ',''));K.in(lc,tLo-.1,'slam',.3);sfx(tLo,'impact',.5);
 K.fn(t=>{const p=P(t,tLo,.25);lic.style.opacity=String(1-p);uic.style.opacity=String(p);if(t>tLo){lk.style.borderColor=GREEN;lk.style.boxShadow=`0 0 ${50*p}px rgba(47,224,138,.6)`}});sfx(tLo+.1,'ding',.45);
 const sa=T(r,'hand c',`top:1170px;font-size:56px;color:#fff`,'sales associate ki nazar mein');write(K,sa,tSa,.5);K.out(sa,tLo-.15,.15);
},{dim:.72,tint:'#3a1e0a'});

// ---------- REVELATION ----------
G(['r1','r2','r3','r4'],(r,K,s,e)=>{
 const tFY=WT('FY23','r1'),t13=WT('€13.4','r2'),t59=WT('59%','r3'),tLe=WT('leather','r3'),tSi=WT('side','r3'),t0=WT('0%','r4'),t4=WT('4%','r4');
 const fy=T(r,'',`left:0;right:0;top:310px;text-align:center`,'');h(fy,'chip',`font-size:46px;background:#fff;color:#111`,'HERMÈS · FY23');K.in(fy,tFY-.1,'down',.3);sfx(tFY,'whoosh2',.35);
 const n=T(r,'anton c',`top:390px;font-size:180px;color:#fff;line-height:1`,'');count(K,n,0,13.4,t13-.15,.8,v=>'€'+v.toFixed(1)+'B');K.in(n,t13-.2,'zoom',.35);sfx(t13,'impact',.5);
 const sl=T(r,'inter c',`top:580px;font-size:40px;color:rgba(255,255,255,.75);font-weight:800;letter-spacing:6px`,'TOTAL SALES');K.in(sl,t13+.2,'up',.3);
 // donut 59 / 41
 const R=190,C=2*Math.PI*R;const dn=T(r,'',`left:${CX-240}px;top:650px;width:480px;height:480px`,`<svg viewBox="0 0 480 480" width="100%" height="100%"><circle cx="240" cy="240" r="${R}" fill="none" stroke="#5a4a3a" stroke-width="70"/><circle id="dA" cx="240" cy="240" r="${R}" fill="none" stroke="${OR}" stroke-width="70" stroke-dasharray="0 ${C}" transform="rotate(-90 240 240)"/></svg>`);
 const dA=dn.querySelector('#dA');K.in(dn,t59-.3,'pop',.35);K.fn(t=>{const p=Ez.out(P(t,t59-.1,.8))*.59;dA.setAttribute('stroke-dasharray',`${C*p} ${C}`)});sfx(t59,'pop2',.45);
 const cn=T(r,'anton c',`top:810px;font-size:130px;color:${OR};line-height:1`,'59%');K.in(cn,t59,'zoom',.3);
 const lL=T(r,'',`left:60px;top:1150px;width:440px;text-align:center`,'');h(lL,'chip',`font-size:38px;background:#5a4a3a;color:#fff`,'41% LEATHER BAGS');K.in(lL,tLe-.1,'up',.3);sfx(tLe,'pop',.35);
 const lS=T(r,'',`left:560px;top:1150px;width:460px;text-align:center`,'');h(lS,'chip',`font-size:38px;background:${OR};color:#fff`,'59% SIDE PRODUCTS');K.in(lS,tSi-.1,'up',.3);sfx(tSi,'pop',.35);
 [fy,n,sl,dn,cn,lL,lS].forEach(x=>K.out(x,t0-.3,.25));
 const b1=card(r,`left:110px;top:440px;width:860px;height:300px;text-align:center;padding-top:30px;border-color:${GREEN}`);h(b1,'anton',`font-size:170px;color:${GREEN};line-height:1`,'0%');h(b1,'anton',`font-size:60px;color:#fff`,'DISCOUNT');K.in(b1,t0-.15,'slam',.3);sfx(t0,'impact',.5);
 const b2=card(r,`left:110px;top:780px;width:860px;height:300px;text-align:center;padding-top:30px;border-color:${GOLD}`);h(b2,'anton',`font-size:170px;color:${GOLD};line-height:1`,'~4%');h(b2,'anton',`font-size:60px;color:#fff`,'MARKETING SPEND');K.in(b2,t4-.15,'slam',.3);sfx(t4,'impact',.5);
},{dim:.74,tint:'#3a1e0a'});

G(['r5','r6','r7'],(r,K,s,e)=>{
 const tM=WT('March','r5'),tAm=WT('America','r5'),tAn=WT('antitrust','r6'),tL=WT('lawsuit','r6'),tD=WT('deny','r7'),tS=WT('strictly','r7');
 const dt=T(r,'',`left:0;right:0;top:310px;text-align:center`,'');h(dt,'chip',`font-size:48px;background:#fff;color:#111`,'MARCH 2024 · USA');K.in(dt,tM-.1,'down',.3);sfx(tM,'whoosh2',.35);
 const doc=paper(r,`left:${CX-320}px;top:420px;width:640px;height:720px;transform:rotate(-3deg);padding:50px`);
 h(doc,'mono',`font-size:30px;color:#555;letter-spacing:3px;text-align:center`,'UNITED STATES DISTRICT COURT');h(doc,'anton',`font-size:88px;color:#111;text-align:center;margin-top:30px;line-height:1`,'ANTITRUST<br>LAWSUIT');
 for(let i=0;i<7;i++)h(doc,'',`height:16px;margin-top:${i?18:50}px;border-radius:8px;background:#d4d0c4;width:${90-rnd(i+3)*30}%`);
 K.in(doc,tAm-.1,'toss',.45,{r:-3});sfx(tAm,'shutter',.4);
 const gv=icon(r,'gavel',200,'#c98a3a',`left:800px;top:430px`,2);K.in(gv,tL-.1,'drop',.3);sfx(tL,'bigimpact',.5);shakeAt(tL+.05,14,.3);
 K.fn(t=>{if(t>tL-.1){const k=t-tL+.1;gv.style.transform+=` rotate(${-30*Math.exp(-k*6)*Math.cos(k*14)}deg)`}});
 const pl=plate(r,`left:${CX-200}px;top:1000px;width:400px;height:200px;display:flex;align-items:center;justify-content:center`);LG(pl,'Hermes.svg',165,'position:relative');K.in(pl,tS-.25,'up',.3);
 const dn=stamp(r,'DENIED',RED,`left:560px;top:930px;font-size:100px;transform:rotate(-10deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(dn,tD-.05,'slam',.28,{r:-10});sfx(tD,'impact',.55);
},{dim:.72,tint:'#2a1e2a'});

// ---------- ENDING ----------
G('e1',(r,K,s,e)=>{
 const t50=WT('"50%','e1'),tC=WT('customer','e1'),tBh=WT('bhaag','e1');
 const tags=[[120,340,-10],[600,300,8],[300,560,4],[700,620,-6],[140,820,9],[560,880,-4]].map(([x,y,rt],i)=>{const tg=tagEl(r,'50% OFF',i%2?RED:GOLD,i%2?'#fff':'#221a00',`left:${x}px;top:${y}px;transform:rotate(${rt}deg)`,72);K.in(tg,t50-.15+i*.07,'pop',.3,{r:rt});K.fn(t=>{tg.style.transform+=` translateY(${Math.sin(t*3+i)*8}px)`});return tg});sfx(t50,'pop',.45);sfx(t50+.2,'pop2',.4);
 const ch=T(r,'anton c',`top:1100px;font-size:90px;color:#fff;line-height:1`,'CUSTOMER KE <span style="color:'+RED+'">PEECHE</span>');K.in(ch,tBh-.15,'up',.3);sfx(tBh,'swoosh',.45);
 K.fn(t=>{if(t>tBh){const p=P(t,tBh,.5);tags.forEach((tg,i)=>{tg.style.transform+=` translateX(${(i%2?1:-1)*30*p}px)`})}});
},{dim:.62,tint:'#3a0a0a'});

G(['e2','e3'],(r,K,s,e)=>{
 const tP=WT('prove','e2'),tB=WT('brand','e3'),tSc=WT('scarcity','e3'),tCh=WT('chase','e3'),tPe=WT('permission','e3');
 leak(s-.1,.9,.1);
 const pl=plate(r,`left:${CX-260}px;top:320px;width:520px;height:300px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 90px rgba(243,112,33,.55)`);LG(pl,'Hermes.svg',250,'position:relative');K.in(pl,s,'zoom',.4);sfx(s,'whoosh2',.4);
 const cr=icon(r,'crown',120,GOLD,`left:${CX-60}px;top:200px`,2.2);K.in(cr,tP-.05,'drop',.35);sfx(tP,'ding',.45);
 const eq=T(r,'anton c',`top:670px;font-size:84px;color:#fff;line-height:1.1`,'');
 const a1=h(eq,'',`display:inline-block`,'POSITIONING');const pl2=h(eq,'',`display:inline-block;color:${GOLD};margin:0 20px`,'+');const a2=h(eq,'',`display:inline-block;color:${OR}`,'SCARCITY');
 K.in(a1,tB-.1,'left',.3);K.in(pl2,tSc-.2,'pop',.25);K.in(a2,tSc-.1,'right',.3);sfx(tB,'pop',.4);sfx(tSc,'impact',.45);
 const r1=card(r,`left:110px;top:820px;width:860px;height:150px;display:flex;align-items:center;gap:26px;padding:0 40px`);const i1=h(r1,'',`position:relative;width:90px;height:90px;flex:none`);icon(i1,'circle-x',90,RED,'left:0;top:0',2.2);h(r1,'anton',`font-size:60px;color:#fff`,'CUSTOMERS KO CHASE');K.in(r1,tCh-.15,'left',.32);sfx(tCh,'buzzer',.3);
 const r2=card(r,`left:110px;top:1000px;width:860px;height:170px;display:flex;align-items:center;gap:26px;padding:0 40px;border-color:${GREEN}`);const i2=h(r2,'',`position:relative;width:100px;height:100px;flex:none`);icon(i2,'badge-check',100,GREEN,'left:0;top:0',2.2);h(r2,'anton',`font-size:58px;color:#fff;line-height:1.05`,'CUSTOMERS <span style="color:'+GREEN+'">PERMISSION</span><br>MAANGTE HAIN');K.in(r2,tPe-.2,'up',.35);sfx(tPe,'impact',.5);punch(tPe,1.04);
},{dim:.7,tint:'#3a1e0a'});

G('#END',(r,K,s,e)=>{
 leak(s-.15,1.0,.12);
 const a=T(r,'anton c',`top:430px;font-size:118px;color:#fff;line-height:1.05`,'DEMAND <span style="color:'+GOLD+'">&gt;</span> SUPPLY<br><span style="color:'+OR+'">= POWER</span>');K.in(a,s,'zoom',.4);sfx(s,'impact',.45);
 const q=T(r,'',`left:0;right:0;top:760px;text-align:center`,'');h(q,'chip',`font-size:42px;background:#fff;color:#000`,'Aap ₹15 lakh pehle kharchoge? 👇'.replace(' 👇',''));K.in(q,s+.4,'up',.35);sfx(s+.4,'pop',.4);
 const n=T(r,'hand c',`top:880px;font-size:64px;color:${GOLD}`,'comment karo · save karo · share karo');write(K,n,s+.8,.7);
 K.fn(t=>{r.style.opacity=1-P(t,e-.4,.4)});
},{caps:false,dim:.85,tint:'#1a0e05'});
