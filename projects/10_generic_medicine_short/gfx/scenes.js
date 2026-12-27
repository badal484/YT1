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

// ---------- HOOK ----------
G(['h1','h2','h3'],(r,K,s,e)=>{
 const tC=WT('cancer','h1'),tFo=WT('formula','h1'),tEf=WT('effect','h1'),tFp=WT('foreign','h2'),t12=WT('₹1.2','h2'),tMa=WT('mahine','h2'),tIn=WT('India','h3'),t8=WT('₹8,000','h3');
 const cd=T(r,'',`left:0;right:0;top:240px;text-align:center`,'');h(cd,'chip',`font-size:46px;background:#fff;color:#111`,'EK HI CANCER KI DAWAI');K.in(cd,tC-.1,'down',.3);sfx(tC,'whoosh2',.4);
 const pl=[0,1].map(i=>{const p=h(r,'abs',`left:${i?600:180}px;top:360px;width:300px;height:120px;filter:drop-shadow(0 20px 30px rgba(0,0,0,.5))`,pillSVG(i?'#ff3b3b':'#ff3b3b','#fff'));K.in(p,tC+.1+i*.12,'toss',.35,{r:i?12:-12});return p});
 const eq=T(r,'anton',`left:${CX-40}px;top:360px;font-size:110px;color:${GOLD}`,'=');K.in(eq,tFo-.1,'pop',.25);sfx(tFo,'pop',.4);
 const fe=T(r,'',`left:0;right:0;top:500px;text-align:center`,'');h(fe,'chip',`font-size:36px;background:${GREEN};color:#03301a`,'SAME FORMULA · SAME EFFECT');K.in(fe,tEf-.1,'up',.3);sfx(tEf,'pop2',.35);
 const a=priceTag(r,'FOREIGN PHARMA','',RED,`left:90px;top:640px;width:430px`,K,tFp);count(K,a.v,0,1.2,t12-.1,.5,v=>'₹'+v.toFixed(1)+'L');sfx(t12,'impact',.5);
 const am=h(a.c,'inter',`font-size:28px;font-weight:800;color:#fff`,'/ MAHINA');
 const b=priceTag(r,'INDIA','',GREEN,`left:560px;top:640px;width:430px`,K,tIn);count(K,b.v,0,8000,t8-.1,.5,v=>'₹'+fmtIN(Math.round(v)));h(b.c,'inter',`font-size:28px;font-weight:800;color:#fff`,'/ MAHINA');sfx(t8,'ding',.5);
 K.fn(t=>{pl.forEach((p,i)=>p.style.transform+=` translateY(${Math.sin(t*2+i)*8}px)`)});
},{dim:.66,tint:'#0a2a2a'});

G('h4',(r,K,s,e)=>{
 const t15=WT('15','h4'),tSa=WT('sasti','h4'),tJa=WT('jaadu','h4'),tKa=WT('kaise','h4');
 const n=T(r,'anton c',`top:330px;font-size:400px;line-height:1;color:${GOLD};text-shadow:0 0 80px rgba(255,210,31,.45)`,'');count(K,n,1,15,t15-.1,.5,v=>Math.round(v)+'X');K.in(n,t15-.15,'zoom',.35);sfx(t15,'bigimpact',.6);shakeAt(t15+.05,18,.35);flashAt(t15,.3);
 const sa=T(r,'anton c',`top:740px;font-size:150px;color:#fff`,'SASTI!');K.in(sa,tSa-.1,'slam',.28);sfx(tSa,'impact',.45);
 const q=T(r,'',`left:0;right:0;top:960px;text-align:center`,'');h(q,'chip',`font-size:52px;background:${TEAL};color:#012a27`,'YE JAADU KAISE? 🤔'.replace(' 🤔',''));K.in(q,tJa-.1,'up',.3);sfx(tJa,'whoosh',.4);
 const sp=icon(r,'sparkles',140,GOLD,`left:820px;top:330px`,2);K.in(sp,tJa,'pop',.3);K.fn(t=>{sp.style.transform+=` rotate(${Math.sin(t*4)*15}deg)`});
},{dim:.7,tint:'#2a2205'});

// ---------- CONTEXT ----------
G('c1',(r,K,s,e)=>{
 const tKa=WT('kahani','c1'),tBr=WT('brilliant','c1'),tLa=WT('law','c1'),tBu=WT('businessman','c1'),tPh=WT('pharma','c1'),tNe=WT('neend','c1');
 const a=card(r,`left:90px;top:320px;width:420px;height:330px;text-align:center;padding-top:30px;border-color:${GOLD}`);const ia=h(a,'',`position:relative;display:inline-block;width:130px;height:130px`);icon(ia,'scroll-text',130,GOLD,'left:0;top:0',2);h(a,'anton',`font-size:58px;color:#fff;margin-top:10px;line-height:1.05`,'1 BRILLIANT<br>LAW');K.in(a,tBr-.12,'left',.32);sfx(tBr,'pop',.42);
 const pl=T(r,'anton',`left:${CX-28}px;top:420px;font-size:110px;color:#fff`,'+');K.in(pl,tBu-.3,'pop',.25);
 const b=card(r,`left:570px;top:320px;width:420px;height:330px;text-align:center;padding-top:30px;border-color:${TEAL}`);const ib=h(b,'',`position:relative;display:inline-block;width:130px;height:130px`);icon(ib,'user',130,TEAL,'left:0;top:0',2);h(b,'anton',`font-size:58px;color:#fff;margin-top:10px;line-height:1.05`,'1 INDIAN<br>BUSINESSMAN');K.in(b,tBu-.12,'right',.32);sfx(tBu,'pop',.42);
 const vs=T(r,'anton c',`top:700px;font-size:80px;color:rgba(255,255,255,.8)`,'VS');K.in(vs,tPh-.2,'pop',.25);
 const g=card(r,`left:140px;top:810px;width:800px;height:200px;display:flex;align-items:center;justify-content:center;gap:30px;border-color:${RED}`);const ig=h(g,'',`position:relative;width:110px;height:110px`);icon(ig,'building-2',110,RED,'left:0;top:0',2);h(g,'anton',`font-size:76px;color:#fff`,'GLOBAL PHARMA GIANTS');K.in(g,tPh-.1,'up',.32);sfx(tPh,'impact',.45);
 const n=T(r,'hand c',`top:1050px;font-size:72px;color:${GOLD}`,'neend uda di! 😴'.replace(' 😴',''));write(K,n,tNe,.5);sfx(tNe,'whoosh',.4);
},{dim:.72,tint:'#0a1a2a'});

// ---------- STORY: 1970 ----------
G(['s1','s2','s3'],(r,K,s,e)=>{
 const t19=WT('1970','s1'),tGe=WT('genius','s1'),tPa=WT('Patents','s2'),tKa=WT('kaha','s3');
 step(r,K,'1970','THE GENIUS LAW',s,GOLD);
 const yr=T(r,'anton c',`top:300px;font-size:260px;line-height:1;color:#fff`,'1970');K.in(yr,t19-.1,'zoom',.35);sfx(t19,'impact',.5);
 const em=logoPlate(r,'Emblem_of_India.svg',230,`left:${CX-120}px;top:610px;width:240px;height:270px;background:#f3efe2`);K.in(em,tGe-.1,'drop',.35);sfx(tGe,'pop',.4);
 const ac=card(r,`left:110px;top:920px;width:860px;height:200px;text-align:center;padding-top:20px;border-color:${GOLD}`);h(ac,'anton',`font-size:84px;color:${GOLD};line-height:1.05`,'INDIAN PATENTS ACT');h(ac,'inter',`font-size:34px;color:#fff;font-weight:800;letter-spacing:6px`,'1970');K.in(ac,tPa-.15,'slam',.3);sfx(tPa,'bigimpact',.5);shakeAt(tPa+.03,12,.3);
 K.fn(t=>{if(t>tKa-.3){const p=P(t,tKa-.3,.25);[yr,em].forEach(x=>x.style.opacity=String(parseFloat(x.style.opacity||1)*(1-p)))}});
},{dim:.72,tint:'#2a2205'});

G(['s4','s5'],(r,K,s,e)=>{
 const tDa=WT('dawai','s4'),tMo=WT('monopoly','s4'),tNa=WT('nahi','s4'),tSi=WT('sirf','s5'),tTa=WT('tareeke','s5'),tPa=WT('patent','s5');
 step(r,K,'1970','THE GENIUS LAW',s,GOLD);
 const a=card(r,`left:90px;top:300px;width:900px;height:330px;text-align:center;padding-top:26px;border-color:${RED}`);h(a,'inter',`font-size:32px;font-weight:800;letter-spacing:5px;color:rgba(255,255,255,.7)`,'PRODUCT PATENT');
 const ar=h(a,'',`position:relative;display:inline-block;width:150px;height:150px;margin:10px 0`);icon(ar,'pill',150,'#fff','left:0;top:0',2);h(a,'anton',`font-size:66px;color:#fff`,'DAWAI PAR MONOPOLY');K.in(a,tDa-.15,'up',.32);sfx(tDa,'pop',.4);
 const lk=icon(r,'lock',110,RED,`left:820px;top:330px`,2.4);K.in(lk,tMo-.1,'pop',.3);
 const x=scrib(r,'cross',120,320,840,300,RED,14,3);draw(K,x,tNa-.1,.3);sfx(tNa,'buzzer',.4);shakeAt(tNa+.05,10,.25);
 const b=card(r,`left:90px;top:690px;width:900px;height:360px;text-align:center;padding-top:26px;border-color:${GREEN};box-shadow:0 0 80px rgba(47,224,138,.3)`);h(b,'inter',`font-size:32px;font-weight:800;letter-spacing:5px;color:rgba(255,255,255,.7)`,'PROCESS PATENT');
 const br=h(b,'',`position:relative;display:inline-block;width:150px;height:150px;margin:10px 0`);icon(br,'flask-conical',150,GREEN,'left:0;top:0',2);h(b,'anton',`font-size:66px;color:#fff`,'SIRF BANANE KA TAREEKA');K.in(b,tSi-.15,'up',.32);sfx(tSi,'whoosh2',.4);
 const ck=icon(r,'circle-check',110,GREEN,`left:820px;top:720px`,2.4);K.in(ck,tPa-.1,'slam',.3);sfx(tPa,'ding',.5);
},{dim:.74,tint:'#0a2a1a'});

G(['s6','s7'],(r,K,s,e)=>{
 const tSc=WT('scientists','s6'),tAl=WT('alag','s6'),tWa=WT('wahi','s6'),tSa=WT('saste','s7'),tSe=WT('seekh','s7');
 step(r,K,'1970','THE GENIUS LAW',s,GOLD);
 const sc=T(r,'',`left:0;right:0;top:290px;text-align:center`,'');h(sc,'chip',`font-size:46px;background:#fff;color:#111`,'INDIAN SCIENTISTS 🇮🇳'.replace(' 🇮🇳',''));K.in(sc,tSc-.1,'down',.3);sfx(tSc,'whoosh2',.35);
 const p1=card(r,`left:90px;top:400px;width:420px;height:330px;text-align:center;padding-top:26px;border-color:${RED}`);h(p1,'inter',`font-size:30px;font-weight:800;letter-spacing:4px;color:rgba(255,255,255,.7)`,'PROCESS A');const i1=h(p1,'',`position:relative;display:inline-block;width:120px;height:120px;margin:10px 0`);icon(i1,'lock',120,RED,'left:0;top:0',2);h(p1,'anton',`font-size:48px;color:#fff`,'FOREIGN PATENT');K.in(p1,tSc+.1,'left',.32);
 const p2=card(r,`left:570px;top:400px;width:420px;height:330px;text-align:center;padding-top:26px;border-color:${GREEN}`);h(p2,'inter',`font-size:30px;font-weight:800;letter-spacing:4px;color:rgba(255,255,255,.7)`,'PROCESS B');const i2=h(p2,'',`position:relative;display:inline-block;width:120px;height:120px;margin:10px 0`);icon(i2,'flask-conical',120,GREEN,'left:0;top:0',2);h(p2,'anton',`font-size:48px;color:#fff`,'INDIAN TAREEKA');K.in(p2,tAl-.1,'right',.32);sfx(tAl,'pop',.42);
 const a1=scrib(r,'arrowD',280,750,60,90,'#fff',6,2),a2=scrib(r,'arrowD',760,750,60,90,'#fff',6,3);draw(K,a1,tWa-.2,.25);draw(K,a2,tWa-.1,.25);
 const same=card(r,`left:240px;top:860px;width:600px;height:170px;display:flex;align-items:center;justify-content:center;gap:24px;border-color:${GOLD}`);const ip=h(same,'',`position:relative;width:110px;height:110px`);icon(ip,'pill',110,GOLD,'left:0;top:0',2);h(same,'anton',`font-size:68px;color:#fff`,'WAHI DAWAI');K.in(same,tWa-.05,'pop',.3);sfx(tWa,'impact',.45);
 const ch=T(r,'anton c',`top:1060px;font-size:120px;color:${GREEN};text-shadow:0 0 50px rgba(47,224,138,.5)`,'SASTE MEIN!');K.in(ch,tSa-.1,'slam',.28);sfx(tSa,'bigimpact',.5);shakeAt(tSa+.03,12,.3);
},{dim:.74,tint:'#0a2a1a'});

// ---------- STORY: 2001 CIPLA ----------
G(['p1','p2'],(r,K,s,e)=>{
 const tRe=WT('Result','p1'),t20=WT('2001','p1'),tWe=WT('Western','p1'),tAf=WT('Africa','p1'),tHI=WT('HIV','p1'),t10=WT('$10','p2'),t15=WT('$15','p2'),tSa=WT('saal','p2');
 step(r,K,'2001','AFRICA · HIV',s,RED);
 const rs=T(r,'anton c',`top:280px;font-size:150px;color:${GOLD}`,'RESULT?');K.in(rs,tRe-.1,'zoom',.3);sfx(tRe,'impact',.45);K.out(rs,t20-.15,.15);
 const yr=T(r,'',`left:0;right:0;top:290px;text-align:center`,'');h(yr,'chip',`font-size:50px;background:#fff;color:#111`,'2001');K.in(yr,t20-.1,'down',.3);sfx(t20,'whoosh2',.4);
 const we=card(r,`left:90px;top:410px;width:420px;height:250px;text-align:center;padding-top:26px;border-color:${RED}`);const iw=h(we,'',`position:relative;display:inline-block;width:100px;height:100px`);icon(iw,'building-2',100,RED,'left:0;top:0',2);h(we,'anton',`font-size:50px;color:#fff;margin-top:8px`,'WESTERN PHARMA');K.in(we,tWe-.12,'left',.32);sfx(tWe,'pop',.4);
 const af=card(r,`left:570px;top:410px;width:420px;height:250px;text-align:center;padding-top:26px;border-color:${GOLD}`);const ia=h(af,'',`position:relative;display:inline-block;width:100px;height:100px`);icon(ia,'globe',100,GOLD,'left:0;top:0',2);h(af,'anton',`font-size:50px;color:#fff;margin-top:8px`,'AFRICA · HIV');K.in(af,tAf-.12,'right',.32);sfx(tAf,'pop',.4);
 const pr=card(r,`left:140px;top:720px;width:800px;height:300px;text-align:center;padding-top:26px;border-color:${RED};box-shadow:0 0 80px rgba(255,59,59,.3)`);h(pr,'inter',`font-size:32px;font-weight:800;letter-spacing:5px;color:rgba(255,255,255,.7)`,'HIV DAWAI · PER PATIENT / SAAL');
 const pv=h(pr,'anton',`font-size:140px;color:${RED};line-height:1.15`,'');K.fn(t=>{if(t<t10-.1)pv.innerHTML='';else if(t<t15-.1){const p=Ez.out(P(t,t10-.1,.4));pv.innerHTML='$'+fmtIN(Math.round(10000*p))}else{const p=Ez.out(P(t,t15-.1,.4));pv.innerHTML='$10K–'+(Math.round((10+5*p)))+'K'}});
 K.in(pr,t10-.2,'up',.3);sfx(t10,'impact',.5);sfx(t15,'impact',.5);shakeAt(t15+.1,14,.3);
},{dim:.74,tint:'#3a0a0a'});

G(['p3','p4','p5','p6','p7'],(r,K,s,e)=>{
 const tCi=WT('Cipla','p3'),tYu=WT('Yusuf','p3'),t3=WT('3-in-1','p4'),tSi=WT('sirf','p4'),t350=WT('$350','p5'),t1=WT('1','p5'),tOf=WT('offer','p6'),tLa=WT('lakhon','p7'),tZi=WT('zindagiyan','p7'),tBa=WT('bach','p7');
 step(r,K,'2001','CIPLA KA DHAMAKA',s,TEAL);
 const cl=logoPlate(r,'Cipla_logo.svg',110,`left:${CX-240}px;top:280px;width:480px;height:170px`);K.in(cl,tCi-.1,'zoom',.35);sfx(tCi,'whoosh',.45);
 const yh=T(r,'',`left:0;right:0;top:475px;text-align:center`,'');h(yh,'chip',`font-size:44px;background:#fff;color:#111`,'DR. YUSUF HAMIED');K.in(yh,tYu-.1,'up',.3);sfx(tYu,'pop',.4);
 const ps=[0,1,2].map(i=>{const p=h(r,'abs',`left:${200+i*240}px;top:590px;width:200px;height:80px`,pillSVG(['#ff3b3b','#4da3ff','#ffd21f'][i],'#fff'));K.in(p,t3-.15+i*.08,'toss',.3,{r:-10+i*10});return p});sfx(t3,'pop2',.45);
 K.fn(t=>{const p=Ez.io(P(t,t3+.45,.4));ps.forEach((x,i)=>{x.style.transform+=` translateX(${(1-i)*240*p}px) scale(${1+.3*p})`;if(i!==1)x.style.opacity=String(parseFloat(x.style.opacity||1)*(1-p))})});
 const tl=T(r,'',`left:0;right:0;top:690px;text-align:center`,'');h(tl,'chip',`font-size:36px;background:${TEAL};color:#012a27`,'3 DAWAIYAN → 1 COMBO');K.in(tl,t3+.6,'pop',.3);
 // price smash
 const old=T(r,'anton c',`top:780px;font-size:110px;color:rgba(255,255,255,.55)`,'$10,000+');K.in(old,tSi-.1,'fade',.2);const st=scrib(r,'strike',260,830,560,40,RED,12,2);draw(K,st,t350-.25,.2);
 const nv=T(r,'anton c',`top:900px;font-size:250px;line-height:1;color:${GREEN};text-shadow:0 0 70px rgba(47,224,138,.5)`,'$350');K.in(nv,t350-.08,'slam',.3);sfx(t350,'bigimpact',.6);shakeAt(t350+.04,20,.4);flashAt(t350,.3);
 const pd=T(r,'',`left:0;right:0;top:1160px;text-align:center`,'');h(pd,'chip',`font-size:46px;background:${GOLD};color:#221a00`,'≈ $1 PER DAY');K.in(pd,t1-.1,'pop',.3);sfx(t1,'ding',.5);
 // lives saved
 [old,nv,pd,ps[0],ps[1],ps[2],tl].forEach(x=>K.out(x,tLa-.25,.2));K.out(st.el,tLa-.25,.2);
 const ls=T(r,'anton c',`top:780px;font-size:150px;line-height:1;color:#fff`,'LAKHON<br><span style="color:'+GREEN+'">ZINDAGIYAN</span>');K.in(ls,tLa-.08,'zoom',.35);sfx(tLa,'impact',.5);
 const hp=icon(r,'heart-pulse',150,RED,`left:${CX-75}px;top:1110px`,2.2);K.in(hp,tBa-.1,'pop',.3);sfx(tBa,'heartbeat',.5);K.fn(t=>{if(t>tBa)hp.style.transform+=` scale(${1+.12*Math.max(0,Math.sin((t-tBa)*9))})`});
},{dim:.74,tint:'#062a2a'});

// ---------- 2005 SECTION 3(d) ----------
G(['r1','r2'],(r,K,s,e)=>{
 const t05=WT('2005','r1'),tSe=WT('Section','r1'),tFo=WT('foreign','r2'),tPu=WT('purani','r2'),tCh=WT('chhota','r2'),t20=WT('20-saal','r2'),tNa=WT('na','r2',0);
 step(r,K,'2005','ANTI-EVERGREENING',s,PUR);
 const yr=T(r,'',`left:0;right:0;top:270px;text-align:center`,'');h(yr,'chip',`font-size:50px;background:#fff;color:#111`,'2005');K.in(yr,t05-.1,'down',.3);sfx(t05,'whoosh2',.4);
 const sd=T(r,'anton c',`top:370px;font-size:170px;line-height:1;color:${GOLD};text-shadow:0 0 70px rgba(255,210,31,.45)`,'SECTION 3<span style="text-transform:none">(d)</span>');K.in(sd,tSe-.1,'slam',.32);sfx(tSe,'bigimpact',.55);shakeAt(tSe+.04,14,.3);
 const old=card(r,`left:90px;top:640px;width:380px;height:260px;text-align:center;padding-top:26px`);const io=h(old,'',`position:relative;display:inline-block;width:110px;height:110px`);icon(io,'pill',110,'#aaa','left:0;top:0',2);h(old,'anton',`font-size:50px;color:#fff;margin-top:6px`,'PURANI DAWAI');K.in(old,tPu-.12,'left',.32);sfx(tPu,'pop',.4);
 const tw=T(r,'',`left:470px;top:720px;width:140px;text-align:center`,'');h(tw,'chip',`font-size:28px;background:${GOLD};color:#221a00`,'+ CHHOTA<br>CHANGE');K.in(tw,tCh-.1,'pop',.3);sfx(tCh,'pop2',.4);
 const nw=card(r,`left:610px;top:640px;width:380px;height:260px;text-align:center;padding-top:26px;border-color:${RED}`);const iN=h(nw,'',`position:relative;display:inline-block;width:110px;height:110px`);icon(iN,'lock',110,RED,'left:0;top:0',2);h(nw,'anton',`font-size:50px;color:#fff;margin-top:6px`,'NAYA 20-SAAL PATENT');K.in(nw,t20-.12,'right',.32);sfx(t20,'impact',.45);
 const bn=stamp(r,'BLOCKED',RED,`left:250px;top:940px;font-size:130px;transform:rotate(-7deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(bn,t20+.7,'slam',.28,{r:-7});sfx(t20+.7,'bigimpact',.5);shakeAt(t20+.74,14,.3);
 const ev=T(r,'hand c',`top:1150px;font-size:60px;color:${GOLD}`,'"evergreening" ka khel khatam');write(K,ev,t20+1.1,.6);
},{dim:.74,tint:'#1a0a2a'});

G(['r3','r4'],(r,K,s,e)=>{
 const tIs=WT('Isi','r3'),t1=WT('1','r3'),tSu=WT('Supreme','r3'),tSw=WT('Swiss','r3'),tNo=WT('Novartis','r3'),t12=WT('₹1.2','r3'),tGl=WT('Glivec','r4'),tRe=WT('reject','r4');
 step(r,K,'2013','INDIA vs NOVARTIS',s,PUR);
 const dt=T(r,'',`left:0;right:0;top:270px;text-align:center`,'');h(dt,'chip',`font-size:46px;background:#fff;color:#111`,'1 APRIL 2013');K.in(dt,t1-.1,'down',.3);sfx(t1,'whoosh2',.4);
 const em=logoPlate(r,'Emblem_of_India.svg',190,`left:90px;top:380px;width:230px;height:230px;background:#f3efe2`);K.in(em,tSu-.1,'drop',.35);sfx(tSu,'impact',.45);
 const sc=T(r,'anton',`left:350px;top:420px;font-size:84px;color:#fff;line-height:1`,'SUPREME COURT<br><span style="font-size:48px;color:rgba(255,255,255,.7)">OF INDIA</span>');K.in(sc,tSu+.05,'left',.3);
 const vs=T(r,'anton c',`top:640px;font-size:80px;color:${GOLD}`,'VS');K.in(vs,tSw-.2,'pop',.25);
 const nv=logoPlate(r,'Novartis-Logo.svg',80,`left:${CX-300}px;top:750px;width:600px;height:150px`);K.in(nv,tNo-.12,'zoom',.35);sfx(tNo,'pop',.45);
 const sw=T(r,'',`left:0;right:0;top:920px;text-align:center`,'');h(sw,'chip',`font-size:36px;background:${RED};color:#fff`,'SWISS GIANT · GLIVEC ₹1.2 LAKH/MAHINA');K.in(sw,t12-.1,'up',.3);sfx(t12,'pop2',.4);
 const st=stamp(r,'PATENT REJECTED',RED,`left:110px;top:1060px;font-size:100px;transform:rotate(-6deg);background:rgba(20,0,0,.92);-webkit-mask:none;mask:none`);K.in(st,tRe-.05,'slam',.28,{r:-6});sfx(tRe,'bigimpact',.65);shakeAt(tRe+.04,24,.45);flashAt(tRe,.4);
 const gv=icon(r,'gavel',170,'#c98a3a',`left:820px;top:400px`,2);K.in(gv,tGl-.2,'drop',.3);K.fn(t=>{if(t>tRe-.1){const k=t-tRe+.1;gv.style.transform+=` rotate(${-30*Math.exp(-k*6)*Math.cos(k*14)}deg)`}});
},{dim:.74,tint:'#1a0a2a'});

// ---------- TWIST: BRANDED GENERICS ----------
G(['g1','g2'],(r,K,s,e)=>{
 const tTw=WT('twist','g1'),tAn=WT('andar','g1'),tBr=WT('Branded','g1'),tMe=WT('medical','g2'),tEx=WT('exact','g2'),tCh=WT('chemical','g2');
 step(r,K,'TWIST','INDIA KE ANDAR',s,GOLD);
 const tw=T(r,'anton c',`top:300px;font-size:170px;color:${GOLD};text-shadow:0 0 60px rgba(255,210,31,.5)`,'PAR EK TWIST…');K.in(tw,tTw-.15,'zoom',.32);sfx(tTw,'glitch',.4);
 const bg=card(r,`left:140px;top:520px;width:800px;height:180px;display:flex;align-items:center;justify-content:center;gap:26px;border-color:${GOLD}`);const ib=h(bg,'',`position:relative;width:110px;height:110px`);icon(ib,'pill-bottle',110,GOLD,'left:0;top:0',2);h(bg,'anton',`font-size:82px;color:#fff`,'BRANDED GENERICS');K.in(bg,tBr-.12,'slam',.3);sfx(tBr,'impact',.5);
 K.out(tw,tMe-.25,.2);K.out(bg,tMe-.25,.2);
 const ms=T(r,'',`left:0;right:0;top:300px;text-align:center`,'');h(ms,'chip',`font-size:44px;background:#fff;color:#111`,'AAPKA MEDICAL STORE');K.in(ms,tMe-.1,'down',.3);sfx(tMe,'whoosh2',.35);
 const sl=card(r,`left:140px;top:420px;width:800px;height:300px;text-align:center;padding-top:30px;border-color:${TEAL}`);h(sl,'inter',`font-size:32px;font-weight:800;letter-spacing:5px;color:rgba(255,255,255,.7)`,'EXACT SAME');const ii=h(sl,'',`position:relative;display:inline-block;width:120px;height:120px;margin:8px 0`);icon(ii,'flask-conical',120,TEAL,'left:0;top:0',2);h(sl,'anton',`font-size:74px;color:#fff`,'CHEMICAL SALT');K.in(sl,tEx-.12,'pop',.32);sfx(tCh,'ding',.45);
},{dim:.74,tint:'#2a2205'});

G(['g3','g4'],(r,K,s,e)=>{
 const tAl=WT('alag','g3'),tNa=WT('naam','g3'),t150=WT('₹150','g3'),tJa=WT('Jan','g4'),t20=WT('₹20','g4');
 step(r,K,'TWIST','INDIA KE ANDAR',s,GOLD);
 const hd=T(r,'',`left:0;right:0;top:280px;text-align:center`,'');h(hd,'chip',`font-size:40px;background:#fff;color:#111`,'SAME SALT · ALAG NAAM');K.in(hd,tAl-.1,'down',.3);sfx(tAl,'whoosh2',.35);
 const a=card(r,`left:90px;top:400px;width:430px;height:520px;text-align:center;padding-top:30px;border-color:${RED}`);const ia=h(a,'',`position:relative;display:inline-block;width:130px;height:130px`);icon(ia,'pill-bottle',130,RED,'left:0;top:0',2);h(a,'anton',`font-size:52px;color:#fff;margin-top:10px`,'BIG BRAND');const av=h(a,'anton',`font-size:150px;color:${RED};line-height:1.1;margin-top:20px`,'');count(K,av,0,150,t150-.1,.5,v=>'₹'+Math.round(v));K.in(a,tNa-.12,'left',.32);sfx(t150,'impact',.5);
 const b=card(r,`left:560px;top:400px;width:430px;height:520px;text-align:center;padding-top:30px;border-color:${GREEN};box-shadow:0 0 80px rgba(47,224,138,.3)`);const ib=h(b,'',`position:relative;display:inline-block;width:130px;height:130px`);icon(ib,'store',130,GREEN,'left:0;top:0',2);h(b,'anton',`font-size:52px;color:#fff;margin-top:10px;line-height:1.05`,'JAN AUSHADHI<br><span style="font-size:36px">KENDRA</span>');const bv=h(b,'anton',`font-size:150px;color:${GREEN};line-height:1.1`,'');count(K,bv,0,20,t20-.1,.4,v=>'₹'+Math.round(v));K.in(b,tJa-.12,'right',.32);sfx(tJa,'pop',.42);sfx(t20,'bigimpact',.6);shakeAt(t20+.04,16,.35);flashAt(t20,.3);
 const sv=T(r,'anton c',`top:960px;font-size:110px;color:${GOLD};text-shadow:0 0 50px rgba(255,210,31,.45)`,'7X+ SASTA!');K.in(sv,t20+.45,'slam',.3);sfx(t20+.45,'impact',.45);
 const fn=T(r,'inter c',`top:1100px;font-size:24px;color:rgba(255,255,255,.6);font-weight:700`,'*example prices · alag dawai par alag');K.in(fn,t20+.5,'fade',.3);
},{dim:.74,tint:'#0a2a1a'});

// ---------- ENDING ----------
G(['e1','e2'],(r,K,s,e)=>{
 const tAg=WT('Agli','e1'),tPk=WT('packet','e1'),tBr=WT('brand','e1'),tNe=WT('neeche','e2'),tCh=WT('Chemical','e2'),tCo=WT('Composition','e2'),tDo=WT('doctor','e2'),tPo=WT('poochhna','e2');
 const hd=T(r,'',`left:0;right:0;top:250px;text-align:center`,'');h(hd,'chip',`font-size:44px;background:${GOLD};color:#221a00`,'AGLI BAAR DAWAI LETE WAQT');K.in(hd,tAg-.1,'down',.3);sfx(tAg,'whoosh2',.4);
 // medicine box
 const bx=h(r,'abs',`left:160px;top:360px;width:760px;height:560px;border-radius:24px;background:linear-gradient(160deg,#fff,#e8eef5);box-shadow:0 40px 80px rgba(0,0,0,.6);overflow:hidden`);
 h(bx,'abs',`left:0;top:0;right:0;height:120px;background:linear-gradient(90deg,#1e4fa8,#16c7b7)`);
 const bn=h(bx,'abs',`left:0;right:0;top:170px;text-align:center;font-family:Mont;font-weight:900;font-size:110px;color:#1e2a44`,'BRANDEX®');
 h(bx,'abs',`left:0;right:0;top:310px;text-align:center;font-family:Inter;font-weight:700;font-size:32px;color:#556`,'Tablets IP · 10 x 10');
 const cp=h(bx,'abs',`left:40px;right:40px;top:400px;padding:14px 20px;border-radius:12px;background:#f1f4f8;font-family:Inter;font-weight:700;font-size:30px;color:#334;line-height:1.3`,'<b>Composition:</b> Each tablet contains<br>Chemical Salt ... 500 mg');
 K.in(bx,tPk-.15,'up',.35);sfx(tPk,'pop',.45);
 const x=scrib(r,'cross',220,520,640,140,RED,12,3);draw(K,x,tBr-.05,.3);sfx(tBr,'buzzer',.4);
 const gl=icon(r,'search',220,GOLD,`left:620px;top:690px`,2.4);K.in(gl,tNe-.1,'pop',.3);sfx(tNe,'whoosh',.4);
 K.fn(t=>{const p=Ez.io(P(t,tNe,.5));gl.style.transform+=` translate(${-300*p}px,${-20*p}px)`;if(t>tCh-.1){cp.style.background='#fff3b0';cp.style.boxShadow='0 0 0 6px '+GOLD;cp.style.transform=`scale(${1+.04*Math.min(1,(t-tCh+.1)*4)})`}});
 const rd=T(r,'anton c',`top:960px;font-size:84px;color:#fff`,'<span style="color:'+GOLD+'">SALT</span> PADHO');K.in(rd,tCo-.1,'slam',.3);sfx(tCo,'impact',.45);
 const dc=T(r,'',`left:0;right:0;top:1080px;text-align:center`,'');h(dc,'chip',`font-size:44px;background:${TEAL};color:#012a27`,'DOCTOR SE POOCHHO');K.in(dc,tDo-.1,'up',.3);sfx(tDo,'pop2',.4);
 const st=icon(r,'stethoscope',120,TEAL,`left:820px;top:1050px`,2);K.in(st,tPo-.1,'pop',.3);
},{dim:.78,tint:'#0a1a2a'});

G(['e3','e4'],(r,K,s,e)=>{
 const tDu=WT('Duniya','e3'),tAk=WT('akela','e3'),tLa=WT('law','e3'),tTr=WT('trillion-dollar','e4'),tMo=WT('monopolies','e4'),tGh=WT('ghutno','e4');
 leak(s-.1,.9,.1);
 const one=card(r,`left:${CX-220}px;top:300px;width:440px;height:340px;text-align:center;padding-top:30px;border-color:${GOLD};box-shadow:0 0 90px rgba(255,210,31,.4)`);const io=h(one,'',`position:relative;display:inline-block;width:150px;height:150px`);icon(io,'scroll-text',150,GOLD,'left:0;top:0',2);h(one,'anton',`font-size:64px;color:#fff;margin-top:10px`,'1 SMART LAW');K.in(one,tAk-.12,'zoom',.35);sfx(tAk,'impact',.45);
 const tr=T(r,'anton c',`top:690px;font-size:96px;line-height:1;color:${RED}`,'$1,000,000,000,000');K.in(tr,tTr-.1,'up',.3);sfx(tTr,'whoosh2',.4);
 const mo=T(r,'anton c',`top:810px;font-size:96px;color:#fff`,'MONOPOLIES');K.in(mo,tMo-.1,'pop',.3);sfx(tMo,'pop',.4);
 const gh=T(r,'anton c',`top:950px;font-size:150px;color:${GOLD};text-shadow:0 0 60px rgba(255,210,31,.55)`,'GHUTNO PAR!');K.in(gh,tGh-.08,'slam',.3);sfx(tGh,'bigimpact',.65);shakeAt(tGh+.04,24,.45);flashAt(tGh,.35);
 K.fn(t=>{if(t>tGh){const k=t-tGh;[tr,mo].forEach(x=>x.style.transform+=` translateY(${Math.min(1,k*3)*40}px) rotate(${Math.min(1,k*3)*4}deg)`)}});
},{dim:.72,tint:'#2a1a05'});

G('#END',(r,K,s,e)=>{
 leak(s-.15,1.0,.12);
 const a=T(r,'anton c',`top:380px;font-size:120px;color:#fff;line-height:1.05`,'<span style="color:'+RED+'">₹1.2 LAKH</span><br>vs <span style="color:'+GREEN+'">₹8,000</span>');K.in(a,s,'zoom',.4);sfx(s,'impact',.45);
 const q=T(r,'',`left:0;right:0;top:680px;text-align:center`,'');h(q,'chip',`font-size:40px;background:#fff;color:#000`,'Kya aap salt padh ke dawai lete ho? 👇'.replace(' 👇',''));K.in(q,s+.4,'up',.35);sfx(s+.4,'pop',.4);
 const n=T(r,'hand c',`top:790px;font-size:62px;color:${GOLD}`,'family group mein share karo 💊'.replace(' 💊',''));write(K,n,s+.8,.7);
 K.fn(t=>{r.style.opacity=1-P(t,e-.4,.4)});
},{caps:false,dim:.82,tint:'#062020'});
