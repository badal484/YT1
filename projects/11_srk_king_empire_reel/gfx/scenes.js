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


function step(r,K,lab,title,t0,col){const c=T(r,'',`left:40px;top:150px;display:flex;align-items:center;gap:14px`,'');h(c,'chip',`font-size:40px;background:${col};color:#fff`,lab);h(c,'inter',`font-size:32px;font-weight:800;color:rgba(255,255,255,.88);letter-spacing:3px;text-shadow:0 2px 10px #000`,title);K.in(c,t0,'left',.3);return c}
function logoPlate(r,f,hh,css){const p=plate(r,`display:flex;align-items:center;justify-content:center;${css}`);LG(p,f,hh,'position:relative');return p}
function pillSVG(c1,c2){return `<svg viewBox="0 0 300 120" width="100%" height="100%"><rect x="6" y="6" width="288" height="108" rx="54" fill="${c2}"/><path d="M60 6 H150 V114 H60 A54 54 0 0 1 60 6Z" fill="${c1}"/><rect x="30" y="22" width="110" height="18" rx="9" fill="rgba(255,255,255,.45)"/></svg>`}
function priceTag(r,lab,val,col,css,K,t0){const c=card(r,`text-align:center;padding:26px 10px;border-color:${col};${css}`);h(c,'inter',`font-size:30px;font-weight:800;letter-spacing:4px;color:rgba(255,255,255,.75)`,lab);const v=h(c,'anton',`font-size:120px;line-height:1.05;color:${col}`,val);K.in(c,t0-.12,'pop',.32);return {c,v}}
const KPUR='#5b2a86',KGOLD='#f3c646';
function photo(r,f,css,pos='center'){return h(r,'abs',`background:url(../assets/${f}) ${pos}/cover;border-radius:26px;border:5px solid ${KGOLD};box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 60px rgba(243,198,70,.3);${css}`,'')}
function avatar(parent,f,sz,pos='center 20%'){return h(parent,'',`width:${sz}px;height:${sz}px;flex:none;border-radius:50%;background:url(../assets/${f}) ${pos}/cover;border:4px solid ${KGOLD};box-shadow:0 0 30px rgba(243,198,70,.45)`,'')}
function srkCut(r,css){return im(r,'../assets/srk_cut.png','abs',`filter:drop-shadow(0 0 40px rgba(243,198,70,.45)) drop-shadow(0 30px 40px rgba(0,0,0,.8));${css}`)}
function nameTag(r,txt,sub,css,fs=96){const c=T(r,'',`text-align:center;${css}`,'');h(c,'',`display:inline-block;padding:14px 46px;border-radius:22px;background:linear-gradient(135deg,#1b1b1f,#2c2c33);border:3px solid ${KGOLD};box-shadow:0 0 70px rgba(243,198,70,.35);font-family:Anton;font-size:${fs}px;color:#fff;letter-spacing:3px`,txt);if(sub)h(c,'inter',`font-size:30px;font-weight:800;color:${KGOLD};letter-spacing:6px;margin-top:12px`,sub);return c}
function kkr(parent,css,fs=90){return h(parent,'abs',`padding:12px 40px;border-radius:24px;background:linear-gradient(135deg,#6b35a0,#3a1760);border:4px solid ${KGOLD};color:${KGOLD};font-family:Anton;font-size:${fs}px;letter-spacing:4px;box-shadow:0 30px 70px rgba(91,42,134,.6);white-space:nowrap;${css}`,'KKR')}
function rce(parent,css,fs=56){return h(parent,'abs',`padding:14px 34px;border-radius:20px;background:#d71920;color:#fff;font-family:Mont;font-weight:900;font-size:${fs}px;letter-spacing:1px;box-shadow:0 30px 70px rgba(215,25,32,.45);white-space:nowrap;text-align:center;line-height:1.05;${css}`,'RED CHILLIES<br><span style="font-size:.5em;letter-spacing:6px">ENTERTAINMENT</span>')}
function engineCard(r,K,n,title,sub,col,t0,ic){const c=card(r,`left:90px;top:400px;width:900px;height:560px;text-align:center;padding-top:36px;border:4px solid ${col};box-shadow:0 0 100px ${col}77`);
 h(c,'anton',`font-size:66px;color:${col};letter-spacing:8px`,'ENGINE #'+n);const ib=h(c,'',`position:relative;display:inline-block;width:160px;height:160px;margin:8px 0`);const i=icon(ib,ic,160,'#fff','left:0;top:0',2);
 h(c,'anton',`font-size:${title.length>24?64:80}px;color:#fff;line-height:1.05`,title);if(sub)h(c,'inter',`font-size:32px;color:rgba(255,255,255,.75);font-weight:800;margin-top:12px;letter-spacing:2px`,sub);
 K.in(c,t0-.1,'slam',.32);sfx(t0,'bigimpact',.6);shakeAt(t0+.04,16,.3);flashAt(t0,.28);return {c,i}}
function crownSVG(col){return `<svg viewBox="0 0 300 200" width="100%" height="100%"><path d="M20 170 L40 50 L100 110 L150 20 L200 110 L260 50 L280 170 Z" fill="${col}" stroke="#7a5a00" stroke-width="6"/><rect x="20" y="165" width="260" height="28" rx="8" fill="#e0a800"/><circle cx="150" cy="20" r="14" fill="#fff6c8"/><circle cx="40" cy="50" r="11" fill="#fff6c8"/><circle cx="260" cy="50" r="11" fill="#fff6c8"/><circle cx="100" cy="140" r="10" fill="#d71920"/><circle cx="150" cy="140" r="12" fill="#2fe08a"/><circle cx="200" cy="140" r="10" fill="#4da3ff"/></svg>`}

// ---------- HOOK ----------
G('h1',(r,K,s,e)=>{
 const tAa=WT('Aaj','h1'),tIn=WT('India','h1'),tSh=WT('Shah','h1'),tKi=WT('King','h1'),tBa=WT('baat','h1');
 const ai=T(r,'',`left:0;right:0;top:250px;text-align:center`,'');h(ai,'chip',`font-size:44px;background:#fff;color:#111`,'AAJ POORA INDIA 🇮🇳'.replace(' 🇮🇳',''));K.in(ai,tAa-.1,'down',.3);sfx(tAa,'whoosh2',.4);
 const sc=srkCut(r,`left:150px;top:470px;width:780px;-webkit-mask-image:linear-gradient(#000 65%,transparent 95%)`);K.in(sc,tSh-.2,'up',.4);sfx(tSh-.1,'whoosh',.4);K.out(sc,tKi-.25,.18);
 const nm=nameTag(r,'SHAH RUKH KHAN','',`left:0;right:0;top:360px`,86);K.in(nm,tSh-.12,'zoom',.35);sfx(tSh,'impact',.5);
 const kp=photo(r,'king2.jpg',`left:${CX-235}px;top:470px;width:470px;height:588px;transform:rotate(-3deg)`);K.in(kp,tKi-.2,'slam',.3,{r:-3});
 const cr=h(r,'abs',`left:${CX-160}px;top:330px;width:320px;height:213px;filter:drop-shadow(0 0 40px rgba(243,198,70,.6))`,crownSVG(KGOLD));K.in(cr,tKi-.3,'drop',.35);K.out(nm,tKi-.3,.15);
 const kg=T(r,'anton c',`top:1000px;font-size:260px;line-height:1;color:${KGOLD};letter-spacing:20px;text-shadow:0 0 90px rgba(243,198,70,.6),0 10px 0 #7a5a00,0 0 30px #000`,'KING');K.in(kg,tKi-.08,'slam',.32);sfx(tKi,'bigimpact',.7);shakeAt(tKi+.04,22,.4);flashAt(tKi,.4);
 const dt=T(r,'',`left:0;right:0;top:1300px;text-align:center`,'');h(dt,'chip',`font-size:40px;background:${RED};color:#fff`,'IN CINEMAS · 24 DEC 2026');K.in(dt,tBa-.1,'up',.3);sfx(tBa,'pop',.4);
 K.fn(t=>{if(t>tKi)cr.style.transform+=` translateY(${Math.sin((t-tKi)*3)*8}px)`});
},{dim:.66,tint:'#2a1e05'});

G(['h2','h3','h4','h5'],(r,K,s,e)=>{
 const t99=WT('99%','h2'),tNa=WT('nahi','h3'),tSR=WT('SRK','h3'),t73=WT('₹7,300+','h4'),tWe=WT('wealth','h4'),tAc=WT('acting','h5'),tBa=WT('bani','h5');
 const n=T(r,'anton c',`top:280px;font-size:280px;line-height:1;color:#fff`,'');count(K,n,0,99,t99-.1,.45,v=>Math.round(v)+'%');K.in(n,t99-.15,'zoom',.3);sfx(t99,'impact',.5);
 const nj=T(r,'',`left:0;right:0;top:580px;text-align:center`,'');h(nj,'chip',`font-size:48px;background:${RED};color:#fff`,'LOG NAHI JAANTE');K.in(nj,tNa-.1,'up',.3);sfx(tNa,'pop',.4);
 [n,nj].forEach(x=>K.out(x,t73-.3,.2));
 const sk=nameTag(r,'SRK','',`left:0;right:0;top:290px`,110);K.in(sk,tSR-.1,'pop',.3);sfx(tSR,'whoosh',.4);K.out(sk,t73-.3,.2);
 const wc=card(r,`left:110px;top:340px;width:860px;height:360px;text-align:center;padding-top:30px;border-color:${KGOLD};box-shadow:0 0 90px rgba(243,198,70,.3)`);h(wc,'inter',`font-size:34px;font-weight:800;letter-spacing:6px;color:rgba(255,255,255,.75)`,'SRK KI WEALTH');
 const wv=h(wc,'anton',`font-size:190px;line-height:1.1;color:${KGOLD}`,'');count(K,wv,0,7300,t73-.1,.8,v=>'₹'+fmtIN(Math.round(v))+'+ Cr');K.in(wc,t73-.2,'up',.32);sfx(t73,'bigimpact',.55);shakeAt(t73+.6,12,.3);
 const mn=photo(r,'mannat.jpg',`left:190px;top:730px;width:700px;height:420px`,'center 40%');const ml=T(mn,'',`left:0;right:0;bottom:-30px;text-align:center`,'');h(ml,'chip',`font-size:36px;background:${KGOLD};color:#221a00`,'MANNAT · MUMBAI');K.in(mn,tWe-.1,'pop',.35);sfx(tWe,'pop2',.45);K.out(mn,tAc-.25,.18);
 const af=card(r,`left:240px;top:760px;width:600px;height:170px;display:flex;align-items:center;justify-content:center;gap:24px;border-color:${RED}`);const ib=h(af,'',`position:relative;width:100px;height:100px`);icon(ib,'clapperboard',100,'#fff','left:0;top:0',2);h(af,'anton',`font-size:66px;color:#fff`,'ACTING FEES?');K.in(af,tAc-.12,'pop',.3);sfx(tAc,'pop2',.4);
 const x=scrib(r,'cross',250,760,580,170,RED,14,3);draw(K,x,tBa-.1,.3);sfx(tBa,'buzzer',.45);
 const nb=T(r,'anton c',`top:970px;font-size:110px;color:${RED};text-shadow:0 0 50px rgba(255,59,59,.5)`,'SIRF YE NAHI!');K.in(nb,tBa+.15,'slam',.28);sfx(tBa+.15,'impact',.45);
},{dim:.7,tint:'#1a1205'});

// ---------- CONTEXT ----------
G(['c1','c2','c3','c4'],(r,K,s,e)=>{
 const tHu=WT('Hurun','c1'),t24=WT('2024','c2'),tSR=WT('SRK','c3'),t73=WT('₹7,300','c3'),tDe=WT('debut','c4');
 const hp=card(r,`left:140px;top:280px;width:800px;height:250px;text-align:center;padding-top:30px;border-color:#fff`);h(hp,'serif',`font-size:84px;color:#fff;line-height:1`,'HURUN');h(hp,'inter',`font-size:40px;font-weight:800;letter-spacing:8px;color:${KGOLD};margin-top:12px`,'INDIA RICH LIST');K.in(hp,tHu-.12,'zoom',.35);sfx(tHu,'whoosh',.45);
 const yr=T(r,'',`left:0;right:0;top:550px;text-align:center`,'');h(yr,'chip',`font-size:50px;background:#fff;color:#111`,'2024');K.in(yr,t24-.1,'pop',.3);sfx(t24,'pop',.4);
 const rw=card(r,`left:110px;top:680px;width:860px;height:200px;display:flex;align-items:center;gap:30px;padding:0 40px;border-color:${KGOLD}`);avatar(rw,'srk.jpg',130,'center 22%');h(rw,'anton',`font-size:64px;color:#fff;flex:1`,'SHAH RUKH KHAN');const rv=h(rw,'anton',`font-size:70px;color:${GREEN}`,'');count(K,rv,0,7300,t73-.1,.6,v=>'₹'+fmtIN(Math.round(v))+' Cr');K.in(rw,tSR-.12,'left',.32);sfx(tSR,'impact',.45);
 const st=stamp(r,'NEW ENTRY',GREEN,`left:300px;top:920px;font-size:110px;transform:rotate(-6deg);background:rgba(0,25,10,.92);-webkit-mask:none;mask:none`);K.in(st,tDe-.05,'slam',.28,{r:-6});sfx(tDe,'bigimpact',.55);shakeAt(tDe+.04,14,.3);
},{dim:.72,tint:'#0a1a12'});

G(['c5','c6'],(r,K,s,e)=>{
 const tAs=WT('asli','c5'),tRa=WT('raaz','c5'),tSa=WT('salary','c5'),tNa=WT('nahi','c5'),tBa=WT('balki','c6'),tTe=WT('teen','c6'),tSi=WT('silent','c6'),tEn=WT('engines','c6');
 const q=T(r,'anton c',`top:270px;font-size:110px;color:#fff`,'ASLI <span style="color:'+KGOLD+'">RAAZ?</span>');K.in(q,tAs-.1,'zoom',.3);sfx(tRa,'impact',.45);
 const ch=h(r,'abs',`left:130px;top:430px;width:820px;height:320px;border-radius:18px;background:linear-gradient(160deg,#f4f1e6,#e3dcc4);box-shadow:0 30px 60px rgba(0,0,0,.6);padding:26px 36px;font-family:Inter;color:#333`,'<div style="display:flex;justify-content:space-between;font-weight:800;font-size:30px"><span>FILM SALARY CHEQUE</span><span>DATE: ____</span></div><div style="margin-top:40px;font-size:34px;font-weight:700">PAY: <span style="font-family:Hand;font-size:56px;color:#1e3a8a">Shah Rukh Khan</span></div><div style="margin-top:30px;font-size:34px;font-weight:700">₹ <span style="font-family:Hand;font-size:56px;color:#1e3a8a">Acting Fees Only</span></div><div style="position:absolute;right:40px;bottom:24px;font-family:Hand;font-size:44px;color:#1e3a8a">Producer</div>');
 K.in(ch,tSa-.12,'toss',.35,{r:-4});sfx(tSa,'swoosh',.4);
 const nt=stamp(r,'NAHI!',RED,`left:560px;top:600px;font-size:110px;transform:rotate(-10deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(nt,tNa-.05,'slam',.28,{r:-10});sfx(tNa,'impact',.5);
 [q,ch,nt].forEach(x=>K.out(x,tBa-.2,.2));
 const t3=T(r,'anton c',`top:270px;font-size:120px;line-height:1;color:#fff`,'<span style="color:'+KGOLD+'">3</span> SILENT ENGINES');K.in(t3,tTe-.1,'slam',.3);sfx(tTe,'bigimpact',.5);
 [['film','RED CHILLIES · IP',RED],['wand-sparkles','RED CHILLIES VFX','#4da3ff'],['trophy','KOLKATA KNIGHT RIDERS',KGOLD]].forEach(([ic,lab,col],i)=>{const c=card(r,`left:110px;top:${450+i*200}px;width:860px;height:170px;display:flex;align-items:center;gap:30px;padding:0 40px;border-color:${col}`);h(c,'anton',`font-size:86px;color:${col};width:60px`,String(i+1));const ib=h(c,'',`position:relative;width:90px;height:90px;flex:none`);icon(ib,ic,90,col,'left:0;top:0',2.2);h(c,'anton',`font-size:58px;color:#fff`,lab);K.in(c,tSi-.1+i*.22,'left',.3);sfx(tSi+i*.22,'pop',.42)});
 K.fn(t=>{if(t>tEn){const g=.5+.5*Math.sin((t-tEn)*8);t3.style.textShadow=`0 0 ${30+40*g}px rgba(243,198,70,.6)`}});sfx(tEn,'whoosh2',.4);
},{dim:.72,tint:'#1a1205'});

// ---------- ENGINE 1 ----------
G('a1',(r,K,s,e)=>{
 const tPe=WT('Pehla','a1'),tRe=WT('Red','a1'),tPr=WT('Profit','a1');
 const ec=engineCard(r,K,1,'ZERO-FEE IP MODEL','',RED,tPe+.1,'film');
 const rc=h(r,'abs',`left:${CX-260}px;top:990px;width:520px;height:150px;border-radius:24px;background:#fff url(../assets/rc_logo.png) center/115% no-repeat;box-shadow:0 30px 70px rgba(215,25,32,.45)`,'');K.in(rc,tRe-.1,'pop',.32);sfx(tRe,'impact',.45);
 const ps=T(r,'',`left:0;right:0;top:1160px;text-align:center`,'');h(ps,'chip',`font-size:42px;background:${KGOLD};color:#221a00`,'+ PROFIT SHARING');ps.style.top='1170px';K.in(ps,tPr-.1,'up',.3);sfx(tPr,'pop2',.4);
 K.fn(t=>{ec.i.style.transform=`rotate(${(t-s)*40}deg)`});
},{dim:.76,tint:'#2a0505'});

G('a2',(r,K,s,e)=>{
 const tAa=WT('Aam','a2'),t50=WT('₹50–100','a2'),tFe=WT('fee','a2'),tCh=WT('chal','a2');
 step(r,K,'ENGINE #1','ZERO-FEE IP MODEL',s,RED);
 const ac=card(r,`left:140px;top:300px;width:800px;height:280px;text-align:center;padding-top:30px`);const ia=h(ac,'',`position:relative;display:inline-block;width:120px;height:120px`);icon(ia,'users',120,'#aaa','left:0;top:0',2);h(ac,'anton',`font-size:70px;color:#fff;margin-top:6px`,'AAM ACTORS');K.in(ac,tAa-.12,'down',.32);sfx(tAa,'whoosh2',.4);
 const fv=T(r,'anton c',`top:620px;font-size:180px;line-height:1;color:${GREEN}`,'₹50–100 CR');K.in(fv,t50-.1,'zoom',.32);sfx(t50,'impact',.5);
 const fl=T(r,'',`left:0;right:0;top:820px;text-align:center`,'');h(fl,'chip',`font-size:42px;background:#fff;color:#111`,'FEE LI… AUR CHAL DIYE');K.in(fl,tFe-.1,'up',.3);
 const ex=icon(r,'log-out',150,'#fff',`left:${CX-75}px;top:930px`,2.2);K.in(ex,tCh-.1,'pop',.3);sfx(tCh,'swoosh',.45);K.fn(t=>{if(t>tCh)ex.style.transform+=` translateX(${Math.min(1,(t-tCh)*1.5)*380}px)`});
},{dim:.74,tint:'#1a1a1a'});

G(['a3','a4','a5'],(r,K,s,e)=>{
 const tSR=WT('SRK','a3'),tUp=WT('upfront','a3'),tCh=WT('chhod','a3'),tCo=WT('co-producer','a4'),tBa=WT('backend','a4'),tJa=WT('Jawan','a5'),tKi=WT('King','a5');
 step(r,K,'ENGINE #1','ZERO-FEE IP MODEL',s,RED);
 const sk=T(r,'',`left:0;right:0;top:240px;display:flex;justify-content:center;align-items:center;gap:24px`,'');avatar(sk,'srk.jpg',150,'center 22%');h(sk,'anton',`font-size:110px;color:#fff`,'SRK');K.in(sk,tSR-.1,'pop',.3);sfx(tSR,'whoosh',.4);
 const uf=card(r,`left:190px;top:430px;width:700px;height:170px;display:flex;align-items:center;justify-content:center;gap:24px;border-color:#888`);const iu=h(uf,'',`position:relative;width:100px;height:100px`);icon(iu,'banknote',100,'#bbb','left:0;top:0',2);h(uf,'anton',`font-size:64px;color:#ddd`,'UPFRONT FEE');K.in(uf,tUp-.12,'pop',.3);sfx(tUp,'pop',.4);
 const x=scrib(r,'cross',200,430,680,170,RED,14,3);draw(K,x,tCh-.05,.3);sfx(tCh,'buzzer',.4);
 const a=card(r,`left:90px;top:640px;width:430px;height:250px;text-align:center;padding-top:26px;border-color:${GREEN}`);const i1=h(a,'',`position:relative;display:inline-block;width:100px;height:100px`);icon(i1,'handshake',100,GREEN,'left:0;top:0',2);h(a,'anton',`font-size:54px;color:#fff;margin-top:8px`,'CO-PRODUCER');K.in(a,tCo-.12,'left',.32);sfx(tCo,'impact',.45);
 const b=card(r,`left:560px;top:640px;width:430px;height:250px;text-align:center;padding-top:26px;border-color:${KGOLD}`);const i2=h(b,'',`position:relative;display:inline-block;width:100px;height:100px`);icon(i2,'percent',100,KGOLD,'left:0;top:0',2);h(b,'anton',`font-size:50px;color:#fff;margin-top:8px`,'BACKEND PROFIT');K.in(b,tBa-.12,'right',.32);sfx(tBa,'impact',.45);
 const jw=card(r,`left:90px;top:940px;width:430px;height:300px;padding-top:70px !important;text-align:center;padding-top:24px;border-color:${RED}`);h(jw,'anton',`font-size:80px;color:#fff;letter-spacing:6px`,'JAWAN');h(jw,'anton',`font-size:44px;color:${GREEN}`,'₹1,148+ CR GROSS');K.in(jw,tJa-.12,'pop',.32);sfx(tJa,'pop2',.45);
 const kg=photo(r,'king1.jpg',`left:560px;top:940px;width:430px;height:300px`,'center 25%');const kt=h(kg,'abs',`left:0;right:0;bottom:0;height:110px;border-radius:0 0 22px 22px;background:linear-gradient(transparent,rgba(0,0,0,.9));text-align:center;padding-top:40px`,'');h(kt,'anton',`font-size:44px;color:#fff`,'KING · 24 DEC 2026');K.in(kg,tKi-.12,'slam',.3);sfx(tKi,'bigimpact',.55);shakeAt(tKi+.04,12,.3);
},{dim:.76,tint:'#2a0505'});

G('a6',(r,K,s,e)=>{
 const tOT=WT('OTT','a6'),tSa=WT('satellite','a6'),tMu=WT('music','a6'),tPe=WT('permanent','a6'),tIn=WT('Intellectual','a6'),tUn=WT('unhi','a6'),t20=WT('20','a6'),tPa=WT('paisa','a6');
 step(r,K,'ENGINE #1','ZERO-FEE IP MODEL',s,RED);
 const rows=[['tv','OTT RIGHTS',tOT,'#4da3ff'],['satellite-dish','SATELLITE RIGHTS',tSa,GREEN],['music','MUSIC RIGHTS',tMu,KGOLD]];
 rows.forEach(([ic,lab,t0,col],i)=>{const c=card(r,`left:110px;top:${270+i*165}px;width:860px;height:140px;display:flex;align-items:center;gap:28px;padding:0 36px;border-color:${col}`);const ib=h(c,'',`position:relative;width:84px;height:84px;flex:none`);icon(ib,ic,84,col,'left:0;top:0',2.2);h(c,'anton',`font-size:60px;color:#fff;flex:1`,lab);const lk=h(c,'',`position:relative;width:70px;height:70px;flex:none`);icon(lk,'lock',70,KGOLD,'left:0;top:0',2.4);K.in(c,t0-.12,'left',.3);sfx(t0,'pop',.42)});
 const ip=card(r,`left:140px;top:790px;width:800px;height:200px;text-align:center;padding-top:22px;border-color:${KGOLD};box-shadow:0 0 90px rgba(243,198,70,.35)`);h(ip,'inter',`font-size:30px;font-weight:800;letter-spacing:6px;color:rgba(255,255,255,.75)`,'PERMANENT');h(ip,'anton',`font-size:80px;color:${KGOLD}`,'INTELLECTUAL PROPERTY');K.in(ip,tPe-.12,'slam',.3);sfx(tIn,'bigimpact',.55);shakeAt(tIn+.04,12,.3);
 const own=T(r,'',`left:0;right:0;top:1010px;text-align:center`,'');h(own,'chip',`font-size:40px;background:#fff;color:#111`,'SRK KE PAAS 🔒'.replace(' 🔒',''));K.in(own,tUn-.1,'up',.3);
 const yr=T(r,'anton c',`top:1080px;font-size:120px;color:${GREEN}`,'');count(K,yr,1,20,t20-.15,.8,v=>Math.round(v)+' SAAL TAK ₹₹₹');K.in(yr,t20-.2,'pop',.3);sfx(t20,'impact',.45);sfx(tPa,'ding',.45);
},{dim:.76,tint:'#2a1a05'});

// ---------- ENGINE 2 ----------
G('b1',(r,K,s,e)=>{
 const tDo=WT('Doosra','b1'),tVF=WT('VFX','b1');
 const ec=engineCard(r,K,2,'RED CHILLIES VFX','',BLUE,tDo+.1,'wand-sparkles');
 K.fn(t=>{ec.i.style.transform=`rotate(${Math.sin(t*5)*14}deg)`});sfx(tVF,'impact',.45);
 for(let i=0;i<8;i++){const sp=icon(r,'sparkles',60,BLUE,`left:${120+rnd(i+3)*840}px;top:${380+rnd(i+11)*600}px`,2);K.fn(t=>{const k=t-(tVF+i*.05);sp.style.opacity=k<0?0:String(Math.max(0,1-k/1.2));sp.style.transform=`scale(${.5+k})`})}
},{dim:.76,tint:'#051a2a'});

G(['b2','b3','b4'],(r,K,s,e)=>{
 const tLo=WT('Logon','b2'),tRa=WT('Ra.One','b2'),tZe=WT('Zero','b2'),tWa=WT('waste','b2'),tPa=WT('Par','b3'),tRD=WT('R&D','b4'),tTo=WT('top','b4'),tB2=WT('B2B','b4'),tDo=WT('doosre','b4'),tSa=WT('saal','b4'),tRe=WT('revenue','b4');
 step(r,K,'ENGINE #2','RED CHILLIES VFX',s,BLUE);
 const lk=T(r,'',`left:0;right:0;top:260px;text-align:center`,'');h(lk,'chip',`font-size:42px;background:#fff;color:#111`,'LOGON KO LAGA…');K.in(lk,tLo-.1,'down',.3);sfx(tLo,'whoosh2',.35);
 const r1=photo(r,'raone.jpg',`left:120px;top:360px;width:380px;height:570px;transform:rotate(-5deg)`,'center 20%');K.in(r1,tRa-.1,'toss',.32,{r:-4});sfx(tRa,'pop',.42);
 const z1=photo(r,'zero.jpg',`left:580px;top:360px;width:380px;height:570px;transform:rotate(5deg)`);K.in(z1,tZe-.1,'toss',.32,{r:4});sfx(tZe,'pop',.42);
 const ws=stamp(r,'WASTE?',RED,`left:300px;top:960px;font-size:110px;transform:rotate(-8deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(ws,tWa-.05,'slam',.28,{r:-8});sfx(tWa,'buzzer',.45);
 [lk,r1,z1,ws].forEach(x=>K.out(x,tPa-.15,.2));
 const rd=card(r,`left:110px;top:290px;width:360px;height:220px;text-align:center;padding-top:30px;border-color:${BLUE}`);const i1=h(rd,'',`position:relative;display:inline-block;width:100px;height:100px`);icon(i1,'sparkles',100,BLUE,'left:0;top:0',2);h(rd,'anton',`font-size:64px;color:#fff`,'R&D');K.in(rd,tRD-.12,'left',.32);sfx(tRD,'pop',.42);
 const ar=scrib(r,'arrowR',490,370,110,60,'#fff',7,2);draw(K,ar,tTo-.3,.25);
 const st=card(r,`left:620px;top:290px;width:360px;height:220px;text-align:center;padding-top:24px;border-color:${KGOLD};box-shadow:0 0 70px rgba(243,198,70,.3)`);const i2=h(st,'',`position:relative;display:inline-block;width:90px;height:90px`);icon(i2,'building-2',90,KGOLD,'left:0;top:0',2);h(st,'anton',`font-size:44px;color:#fff;line-height:1.05`,'INDIA KA TOP<br>VFX STUDIO');K.in(st,tTo-.1,'zoom',.32);sfx(tTo,'impact',.5);
 const b2=T(r,'anton c',`top:560px;font-size:150px;color:${BLUE};text-shadow:0 0 60px rgba(77,163,255,.5)`,'B2B');K.in(b2,tB2-.1,'slam',.28);sfx(tB2,'bigimpact',.5);shakeAt(tB2+.04,12,.3);
 const op=T(r,'',`left:0;right:0;top:760px;text-align:center`,'');h(op,'chip',`font-size:38px;background:#fff;color:#111`,'DOOSRE PRODUCERS KI FILMEIN');K.in(op,tDo-.1,'up',.3);sfx(tDo,'pop2',.4);
 const bw=card(r,`left:110px;top:860px;width:860px;height:300px;padding:24px 30px`);h(bw,'inter',`font-size:28px;font-weight:800;letter-spacing:4px;color:rgba(255,255,255,.7)`,'SAAL BHAR REVENUE');const bars=h(bw,'',`display:flex;align-items:flex-end;gap:14px;height:200px;margin-top:14px`);
 const bs=[...Array(12)].map((_,i)=>h(bars,'',`flex:1;background:linear-gradient(${GREEN},#0b7a3e);border-radius:8px 8px 2px 2px;height:${40+i*12+rnd(i+5)*30}px;transform-origin:50% 100%`));
 K.in(bw,tSa-.2,'up',.3);K.fn(t=>{bs.forEach((b,i)=>{b.style.transform=`scaleY(${Ez.back(P(t,tSa+i*.06,.3))})`})});sfx(tRe,'ding',.5);
},{dim:.76,tint:'#051a2a'});

// ---------- ENGINE 3 ----------
G('k1',(r,K,s,e)=>{
 const tTe=WT('teesra','k1'),tJa=WT('jackpot','k1'),tKo=WT('Kolkata','k1'),tRi=WT('Riders','k1');
 const ec=engineCard(r,K,3,'SABSE BADA JACKPOT','',KGOLD,tTe+.05,'trophy');sfx(tJa,'ding',.55);
 const k=h(r,'abs',`left:${CX-210}px;top:980px;width:420px;height:280px;border-radius:26px;background:url(../assets/kkr_full.png) center/cover;border:4px solid ${KGOLD};box-shadow:0 30px 80px rgba(91,42,134,.7)`,'');K.in(k,tKo-.1,'zoom',.35);sfx(tKo,'bigimpact',.6);shakeAt(tKo+.04,18,.35);flashAt(tKo,.35);
 const kn=T(r,'anton c',`top:1280px;font-size:58px;color:#fff;letter-spacing:4px`,'KOLKATA KNIGHT RIDERS');K.in(kn,tRi-.2,'up',.3);
 K.fn(t=>{ec.i.style.transform=`scale(${1+.06*Math.sin(t*6)})`});leak(tKo-.1,.8,.12);
},{dim:.72,tint:'#1e0a30'});

G('k2',(r,K,s,e)=>{
 const t08=WT('2008','k2'),tSR=WT('SRK','k2'),tMe=WT('Mehta','k2'),tKK=WT('KKR','k2'),t75=WT('$75','k2'),tKh=WT('kharida','k2');
 step(r,K,'ENGINE #3','KKR',s,KPUR);
 const yr=T(r,'',`left:0;right:0;top:260px;text-align:center`,'');h(yr,'chip',`font-size:50px;background:#fff;color:#111`,'2008 · IPL AUCTION');K.in(yr,t08-.1,'down',.3);sfx(t08,'whoosh2',.4);
 const pie=T(r,'',`left:${CX-210}px;top:380px;width:420px;height:420px`,`<svg viewBox="0 0 420 420" width="100%" height="100%"><circle cx="210" cy="210" r="190" fill="#2a2d34"/><path id="sl" d="" fill="${KGOLD}"/><circle cx="210" cy="210" r="95" fill="#0d0e12"/></svg>`);
 const sl=pie.querySelector('#sl');K.in(pie,tSR-.15,'pop',.32);
 K.fn(t=>{const p=Ez.out(P(t,tSR,.7))*.55,a=p*2*Math.PI;const x=210+190*Math.sin(a),y=210-190*Math.cos(a);sl.setAttribute('d',p<=0?'':`M210 210 L210 20 A190 190 0 ${a>Math.PI?1:0} 1 ${x} ${y} Z`)});
 const pc=T(r,'anton',`left:${CX-110}px;top:540px;width:220px;text-align:center;font-size:84px;color:${KGOLD}`,'');count(K,pc,0,55,tSR,.7,v=>Math.round(v)+'%');sfx(tSR,'impact',.45);
 const l1=T(r,'',`left:90px;top:500px`,'');h(l1,'chip',`font-size:36px;background:${KGOLD};color:#221a00`,'SRK · 55%');K.in(l1,tSR+.3,'left',.3);
 const l2=T(r,'',`left:780px;top:640px`,'');h(l2,'chip',`font-size:34px;background:#555;color:#fff`,'MEHTA GROUP');K.in(l2,tMe-.1,'right',.3);sfx(tMe,'pop',.4);
 const pr=card(r,`left:140px;top:860px;width:800px;height:260px;text-align:center;padding-top:24px;border-color:${KGOLD}`);h(pr,'inter',`font-size:30px;font-weight:800;letter-spacing:5px;color:rgba(255,255,255,.7)`,'KKR KHARIDA');const pv=h(pr,'anton',`font-size:140px;color:${GREEN};line-height:1.1`,'');count(K,pv,0,75,t75-.1,.6,v=>'$'+Math.round(v)+'M');h(pr,'inter',`font-size:32px;font-weight:800;color:#fff`,'≈ ₹300 CRORE (2008)');K.in(pr,tKK-.15,'up',.32);sfx(t75,'bigimpact',.55);shakeAt(t75+.5,12,.3);
},{dim:.74,tint:'#1e0a30'});

G(['k3','k4','k5'],(r,K,s,e)=>{
 const tAa=WT('Aaj','k3'),tBC=WT('BCCI','k3'),t48=WT('₹48,390','k3'),tMe=WT('media','k3'),tDe=WT('decision','k4'),t4=WT('4','k4'),tIn=WT('India','k4'),tUS=WT('US','k4'),tUA=WT('UAE','k4'),tCa=WT('Caribbean','k4'),tWe=WT('wealth','k5'),tPi=WT('pillar','k5');
 step(r,K,'ENGINE #3','KKR',s,KPUR);
 const bc=logoPlate(r,'BCCI.svg',170,`left:${CX-110}px;top:260px;width:220px;height:220px;border-radius:50%`);K.in(bc,tBC-.12,'drop',.35);sfx(tBC,'impact',.45);
 const mr=card(r,`left:140px;top:510px;width:800px;height:260px;text-align:center;padding-top:24px;border-color:${GREEN}`);h(mr,'inter',`font-size:30px;font-weight:800;letter-spacing:5px;color:rgba(255,255,255,.7)`,'IPL MEDIA RIGHTS · 2023–27');const mv=h(mr,'anton',`font-size:140px;color:${GREEN};line-height:1.15`,'');count(K,mv,0,48390,t48-.1,.8,v=>'₹'+fmtIN(Math.round(v))+' Cr');K.in(mr,t48-.2,'up',.32);sfx(t48,'bigimpact',.55);shakeAt(t48+.7,14,.3);
 [bc,mr].forEach(x=>K.out(x,t4-.3,.2));
 const tt=T(r,'anton c',`top:260px;font-size:100px;color:#fff;line-height:1`,'<span style="color:'+KGOLD+'">4</span> GLOBAL TEAMS');K.in(tt,t4-.1,'slam',.3);sfx(t4,'impact',.5);
 const teams=[['KOLKATA KNIGHT RIDERS','INDIA · IPL',tIn],['LOS ANGELES KNIGHT RIDERS','USA · MLC',tUS],['ABU DHABI KNIGHT RIDERS','UAE · ILT20',tUA],['TRINBAGO KNIGHT RIDERS','CARIBBEAN · CPL',tCa]];
 const tcs=[];teams.forEach(([n,sub,t0],i)=>{const c=card(r,`left:90px;top:${400+i*175}px;width:900px;height:150px;display:flex;align-items:center;gap:26px;padding:0 30px;border-color:${KGOLD};background:linear-gradient(90deg,rgba(91,42,134,.9),rgba(12,13,16,.9))`);const ib=h(c,'',`position:relative;width:80px;height:80px;flex:none`);icon(ib,'trophy',80,KGOLD,'left:0;top:0',2.2);const tx=h(c,'',`flex:1`);h(tx,'anton',`font-size:48px;color:#fff;line-height:1.05`,n);h(tx,'inter',`font-size:26px;font-weight:800;color:${KGOLD};letter-spacing:4px`,sub);K.in(c,t0-.12,'left',.3);sfx(t0,'pop',.42);K.out(c,tWe-.2,.15)});
 const tm=photo(r,'kkr_team.jpg',`left:90px;top:400px;width:900px;height:600px`);K.in(tm,tWe-.15,'zoom',.35);sfx(tWe,'whoosh2',.45);
 const pl=T(r,'anton c',`top:1060px;font-size:96px;color:${KGOLD};text-shadow:0 0 60px rgba(243,198,70,.55)`,'SABSE BADA PILLAR');K.in(pl,tPi-.15,'slam',.3);sfx(tPi,'bigimpact',.6);shakeAt(tPi+.04,16,.35);flashAt(tPi,.3);
},{dim:.74,tint:'#1e0a30'});

// ---------- ENDING ----------
G(['e1','e2','e3','e4','e5'],(r,K,s,e)=>{
 const t18=WT('2018','e1'),t4=WT('4','e2'),tLe=WT('lead','e2'),tPh=WT('phir','e3'),tEm=WT('empire','e3'),tBa=WT('badhta','e3'),tVe=WT('Venky','e4'),tCE=WT('CEO','e4'),tAp=WT('appoint','e5');
 const tl=card(r,`left:90px;top:280px;width:900px;height:260px;padding:30px 40px`);const line=h(tl,'abs',`left:80px;right:80px;top:110px;height:12px;border-radius:6px;background:#333`);const fill=h(tl,'abs',`left:80px;top:110px;height:12px;border-radius:6px;background:${RED};width:0`);
 h(tl,'abs anton',`left:40px;top:150px;font-size:60px;color:#fff`,'2018');const y2=h(tl,'abs anton',`right:40px;top:150px;font-size:60px;color:#fff`,'2023');h(tl,'abs inter',`left:40px;top:220px;font-size:22px;font-weight:700;color:rgba(255,255,255,.6)`,'Zero (Dec 2018)');h(tl,'abs inter',`right:40px;top:220px;font-size:22px;font-weight:700;color:rgba(255,255,255,.6)`,'Pathaan (Jan 2023)');
 K.in(tl,t18-.12,'down',.32);sfx(t18,'whoosh2',.4);K.fn(t=>{fill.style.width=(740*Ez.io(P(t,t18+.2,1.6)))+'px'});
 const nl=T(r,'anton c',`top:300px;font-size:72px;color:${RED}`,'4 SAAL · NO LEAD FILM');K.in(nl,tLe-.15,'pop',.3);sfx(tLe,'buzzer',.4);
 // empire chart
 const ch=card(r,`left:90px;top:600px;width:900px;height:420px;padding:26px 34px;border-color:${GREEN}`);h(ch,'inter',`font-size:30px;font-weight:800;letter-spacing:5px;color:rgba(255,255,255,.75)`,'PHIR BHI EMPIRE ↑');
 const sv=h(ch,'abs',`left:30px;top:80px;width:840px;height:310px`,`<svg viewBox="0 0 840 310" width="100%" height="100%"><path id="ln" d="M10 290 C 180 270, 300 240, 420 200 S 640 90, 830 20" fill="none" stroke="${GREEN}" stroke-width="12" stroke-linecap="round" stroke-dasharray="1100" stroke-dashoffset="1100"/></svg>`);
 const ln=sv.querySelector('#ln');K.in(ch,tPh-.15,'up',.32);sfx(tEm,'impact',.45);K.fn(t=>{ln.setAttribute('stroke-dashoffset',String(1100*(1-Ez.io(P(t,tBa-.1,1.0)))))});
 const up=icon(r,'trending-up',120,GREEN,`left:830px;top:610px`,2.4);K.in(up,tBa+.6,'pop',.3);sfx(tBa+.6,'ding',.45);
 // CEO card
 const vc=card(r,`left:140px;top:1060px;width:800px;height:190px;display:flex;align-items:center;gap:26px;padding:0 34px;border-color:${KGOLD}`);avatar(vc,'venky.jpg',150,'center 15%');const tx=h(vc,'',`flex:1`);h(tx,'anton',`font-size:66px;color:#fff;line-height:1`,'VENKY MYSORE');h(tx,'inter',`font-size:28px;font-weight:800;letter-spacing:4px;color:${KGOLD}`,'CORPORATE CEO · KKR');K.in(vc,tVe-.12,'left',.32);sfx(tVe,'impact',.45);
 const ap=stamp(r,'APPOINTED',GREEN,`left:560px;top:1200px;font-size:60px;transform:rotate(-6deg);background:rgba(0,25,10,.92);-webkit-mask:none;mask:none`);K.in(ap,tAp-.05,'slam',.28,{r:-6});sfx(tAp,'bigimpact',.5);
},{dim:.76,tint:'#0a1a12'});

G('e6',(r,K,s,e)=>{
 const tYa=WT('Yaad','e6'),tSa=WT('Salary','e6'),tAm=WT('ameer','e6'),tEq=WT('Equity','e6'),tIn=WT('Intellectual','e6'),tKi=WT('King','e6');
 leak(s-.1,.9,.1);
 const t=T(r,'anton c',`top:260px;font-size:96px;color:#fff`,'YAAD RAKHNA');K.in(t,tYa-.1,'zoom',.32);sfx(tYa,'impact',.45);
 const a=card(r,`left:110px;top:400px;width:860px;height:170px;display:flex;align-items:center;gap:28px;padding:0 40px;border-color:#888`);const ia=h(a,'',`position:relative;width:96px;height:96px;flex:none`);icon(ia,'wallet',96,'#ccc','left:0;top:0',2);h(a,'anton',`font-size:66px;color:#fff;flex:1`,'SALARY');h(a,'anton',`font-size:54px;color:#ccc`,'= AMEER');K.in(a,tSa-.12,'left',.32);sfx(tSa,'pop',.42);
 const b=card(r,`left:110px;top:610px;width:860px;height:240px;display:flex;align-items:center;gap:28px;padding:0 40px;border-color:${KGOLD};box-shadow:0 0 90px rgba(243,198,70,.35)`);const ib=h(b,'',`position:relative;width:110px;height:110px;flex:none`);icon(ib,'gem',110,KGOLD,'left:0;top:0',2);h(b,'anton',`font-size:60px;color:#fff;flex:1;line-height:1.05`,'EQUITY +<br>INTELLECTUAL PROPERTY');K.in(b,tEq-.12,'left',.32);sfx(tEq,'impact',.5);
 [a,b,t].forEach(x=>K.out(x,tKi-.45,.2));
 const sc=srkCut(r,`left:200px;top:470px;width:760px;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 12%,#000 100%),linear-gradient(#000 70%,transparent 98%);-webkit-mask-composite:source-in`);K.in(sc,tKi-.45,'up',.35);
 const cr=h(r,'abs',`left:${200+260-150}px;top:330px;width:300px;height:200px;transform:rotate(-10deg);filter:drop-shadow(0 0 50px rgba(243,198,70,.8))`,crownSVG(KGOLD));K.in(cr,tKi-.12,'drop',.3,{r:-10});
 const kg=T(r,'anton c',`top:1040px;font-size:200px;line-height:1;color:${KGOLD};letter-spacing:16px;text-shadow:0 0 80px rgba(243,198,70,.6),0 8px 0 #7a5a00`,'= KING');K.in(kg,tKi-.08,'slam',.32);sfx(tKi,'bigimpact',.7);shakeAt(tKi+.04,22,.45);flashAt(tKi,.4);
},{dim:.74,tint:'#2a1e05'});

G('#END',(r,K,s,e)=>{
 leak(s-.15,1.0,.12);
 const cr=h(r,'abs',`left:${CX-130}px;top:330px;width:260px;height:173px`,crownSVG(KGOLD));K.in(cr,s,'drop',.4);
 const a=T(r,'anton c',`top:520px;font-size:96px;color:#fff;line-height:1.1`,'SALARY ya <span style="color:'+KGOLD+'">EQUITY?</span>');K.in(a,s+.1,'zoom',.4);sfx(s,'impact',.45);
 const q=T(r,'',`left:0;right:0;top:680px;text-align:center`,'');h(q,'chip',`font-size:40px;background:#fff;color:#000`,'Aapka engine kaunsa hai? Comment karo');K.in(q,s+.45,'up',.35);sfx(s+.45,'pop',.4);
 const n=T(r,'hand c',`top:790px;font-size:62px;color:${KGOLD}`,'save karo · share karo');write(K,n,s+.8,.7);
 K.fn(t=>{r.style.opacity=1-P(t,e-.4,.4)});
},{caps:false,dim:.82,tint:'#1a1205'});
