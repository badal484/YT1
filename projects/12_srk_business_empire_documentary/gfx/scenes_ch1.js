// ===== CH1 COLD OPEN (0 – 40.6s preview) =====
const A='../assets/';
const s=id=>ST[id].start,e=id=>ST[id].end;
// --- S1: cinema crowd -> KING ---
G(0,1.75,(el,K)=>{const c=T(el,'chip',`left:64px;top:110px;background:rgba(11,13,18,.72);color:${GOLD};border:1px solid rgba(229,184,75,.5)`,'● NOW IN CINEMAS');K.in(c,.25,'left',.5)},{fi:0,fo:.12});
sfx(1.62,'whoosh2',.55);
G(1.75,3.73,(el,K,t0,t1)=>{blurBg(el,A+'king1.jpg',K,t0,t1,{br:.34});
 poster(el,A+'king1.jpg',300,150,450,600,K,t0,t1,{ry0:16,ry1:6});
 const tK=WT('King','c1a');
 const ttl=T(el,'anton goldg',`left:860px;top:300px;font-size:330px;letter-spacing:18px`,'KING');K.in(ttl,tK-.04,'slam',.5);
 const sub=T(el,'inter',`left:872px;top:640px;font-size:30px;letter-spacing:9px;color:${CREAM}`,'SHAH RUKH KHAN &nbsp;·&nbsp; 2026');K.in(sub,tK+.35,'up',.5);
 const ln=goldLine(el,`left:872px;top:620px;width:640px`);grow(K,ln,tK+.2,.5);
 sfx(tK-.9,'riser',.55);sfx(tK-.04,'bigimpact',.8);flashAt(tK-.02,.35);shakeAt(tK,10,.35);cite(t0+.2,t1,'<b>POSTER</b> King © Red Chillies Entertainment / Marflix');},{fi:.08,fo:.1});
// --- S2: box office / action / stardom ---
G(s('c1b')-.05,7.45,(el,K)=>{[['BOX OFFICE','box'],['ACTION','action'],['STARDOM','stardom']].forEach(([w,k],i)=>{const t=WT(k,'c1b');
  const e1=T(el,'anton sh',`left:120px;top:${330+i*150}px;font-size:132px;color:#fff`,w);K.in(e1,t-.05,'blur',.35);
  const u=goldLine(el,`left:124px;top:${452+i*150}px;width:${w.length*58}px`);grow(K,u,t+.08,.3);sfx(t-.05,'click',.7);
  K.fn(tt=>{const cur=tt>=t&&(i===2||tt<WT(['action','stardom'][i]||k,'c1b'));e1.style.color=cur?GOLD:'#fff'})})},{fi:0,fo:.12});
// --- S3: bahar niklo ---
G(7.45,9.80,(el,K)=>{const a=T(el,'inter sh',`left:0;right:0;top:400px;text-align:center;font-size:40px;letter-spacing:8px;color:${CREAM}`,'CINEMA HALL SE');K.in(a,7.6,'up',.4);
 const b=T(el,'anton goldg',`left:0;right:0;top:460px;text-align:center;font-size:200px;letter-spacing:10px`,'BAHAR NIKLO →');const tb=WT('bahar','c1c');K.in(b,tb-.05,'blur',.4);
 K.fn(t=>{if(t>tb)b.style.transform+=` translateX(${Ez.in(P(t,9.35,.45))*380}px)`});sfx(tb-.05,'swoosh',.6);sfx(9.55,'whoosh',.7)},{fi:.1,fo:.1});
// --- S4: balance sheet ---
G(9.80,11.98,(el,K)=>{const c=h(el,'abs glass',`left:410px;top:210px;width:1100px;height:640px;padding:46px 60px`);K.in(c,9.82,'rise',.5);
 h(c,'mono',`font-size:30px;letter-spacing:10px;color:${GOLD}`,'BALANCE SHEET');h(c,'',`height:2px;background:rgba(229,184,75,.4);margin:22px 0 26px`);
 const rows=[['Revenue','████ ███'],['Assets','███ ████'],['Equity','█ ████ ███'],['Intellectual Property','██ ███'],['Liabilities','███ ██']];
 rows.forEach(([k,v],i)=>{const r=h(c,'',`display:flex;justify-content:space-between;font-family:Inter;font-weight:700;font-size:34px;color:#e9e4d6;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.08)`,`<span>${k}</span><span style="color:rgba(229,184,75,.75);letter-spacing:2px;filter:blur(3px)">₹ ${v}</span>`);K.in(r,10.0+i*.12,'left',.35)});
 const mg=T(el,'',`left:0;top:0;width:230px;height:230px;border-radius:50%;border:6px solid ${GOLD};box-shadow:0 0 40px rgba(229,184,75,.5),inset 0 0 60px rgba(229,184,75,.18);backdrop-filter:blur(0px) brightness(1.4)`);
 K.fn(t=>{const p=Ez.io(P(t,10.3,1.5));S(mg,{x:lerp(560,1250,p),y:lerp(330,560,p)+Math.sin(p*6)*30,o:cl(P(t,10.2,.3))})});
 sfx(9.82,'whoosh2',.5);sfx(WT('andar','c1d'),'type',.35)},{fi:0,fo:.15});
// --- S5: Zero flop ---
G(12.0,14.95,(el,K,t0,t1)=>{const bg=blurBg(el,A+'zero.jpg',K,t0,t1,{br:.3,sat:.6});
 const p=poster(el,A+'zero.jpg',360,140,440,634,K,t0,t1,{ry0:14,ry1:5});
 const chip=T(el,'chip',`left:930px;top:300px;background:${GOLD};color:${OBS}`,'December 2018');K.in(chip,12.2,'left',.4);
 const tt=T(el,'serif',`left:930px;top:380px;font-size:150px;color:#fff`,'Zero');K.in(tt,12.35,'up',.5);
 const sub=T(el,'inter',`left:934px;top:560px;font-size:30px;letter-spacing:4px;color:rgba(255,255,255,.7)`,'BOX OFFICE VERDICT');K.in(sub,12.6,'up',.4);
 const tf=WT('flop','c1e');const st=stamp(el,'FLOP',RED,`left:928px;top:620px;font-size:140px`);stampIn(K,st,tf,-7);
 K.fn(t=>{const g=P(t,tf,.4);p._img.style.filter=`grayscale(${g}) contrast(${1+g*.15}) brightness(${1-g*.25})`;bg.style.filter=`blur(34px) brightness(.3) saturate(${.6*(1-g)})`});
 cite(t0+.2,t1,'<b>POSTER</b> Zero (2018) © Red Chillies Entertainment')},{fi:.12,fo:.12});
// --- S6: timeline gap ---
G(14.95,20.95,(el,K)=>{const L=300,R=1620,Y=560;
 const ln=T(el,'',`left:${L}px;top:${Y}px;width:${R-L}px;height:5px;background:rgba(255,255,255,.25);transform-origin:0 50%`);const lg=goldLine(el,`left:${L}px;top:${Y}px;width:${R-L}px;height:5px`);
 K.fn(t=>{ln.style.transform=`scaleX(${Ez.out(P(t,15.0,.5))})`;lg.style.transform=`scaleX(${Ez.io(P(t,15.3,1.2))})`});
 const node=(x,top,bot,t,src,pw,ph,gray)=>{const d=T(el,'',`left:${x-20}px;top:${Y-17}px;width:40px;height:40px;border-radius:50%;background:${OBS};border:6px solid ${GOLD};box-shadow:0 0 26px rgba(229,184,75,.8)`);K.in(d,t,'pop',.4);
  const c=h(el,'card',`left:${x-pw/2}px;top:${Y-60-ph}px;width:${pw}px;height:${ph}px`);const ci=im(c,src,'',gray?'filter:grayscale(1) brightness(.75) contrast(1.1)':'filter:saturate(1.1) contrast(1.05)');
  K.in(c,t-.05,'rise',.5);if(!gray){K.fn(tt=>{c.style.boxShadow=`0 40px 90px rgba(0,0,0,.75),0 0 0 2px ${GOLD},0 0 ${30+14*Math.sin(tt*3)}px rgba(229,184,75,.55)`})}
  const a=T(el,'anton',`left:${x-300}px;width:600px;text-align:center;top:${Y+44}px;font-size:66px;color:#fff`,top);K.in(a,t+.05,'up',.4);
  const b=T(el,'inter',`left:${x-300}px;width:600px;text-align:center;top:${Y+118}px;font-size:28px;letter-spacing:6px;color:${GOLD}`,bot);K.in(b,t+.15,'up',.4);return c};
 node(L+40,'DEC 2018','ZERO · FLOP',15.05,A+'zero.jpg',210,303,true);const tj=WT('January','c1f');node(R-40,'JAN 2023','PATHAAN',tj,A+'pathaan.jpg',300,300,false);sfx(15.05,'whoosh2',.45);sfx(tj-.05,'whoosh',.55);sfx(tj+.05,'impact',.45);flashAt(tj,.22,.15);
 cite(tj,20.9,'<b>POSTERS</b> Zero (2018), Pathaan (2023) © Red Chillies Ent. / Yash Raj Films');
 const tc=s('c1g');const yrs=[2019,2020,2021,2022];yrs.forEach((y,i)=>{const x=L+(R-L)*(i+1)/5;const tk=tc+.15+i*.32;
  const m=T(el,'',`left:${x-3}px;top:${Y-22}px;width:6px;height:48px;background:rgba(255,255,255,.75)`);K.in(m,tk,'pop',.25);
  const lb=T(el,'mono',`left:${x-90}px;width:180px;text-align:center;top:${Y+48}px;font-size:34px;color:rgba(255,255,255,.85)`,y);K.in(lb,tk,'up',.3);sfx(tk,'tick',.8)});
 K.fn(t=>{const g=P(t,tc,.3);el.querySelectorAll('.anton,.inter').forEach(x=>{});});
 const big=T(el,'anton goldg',`left:0;right:0;text-align:center;top:250px;font-size:170px;letter-spacing:6px`,'4 SAAL');K.in(big,WT('chaar','c1g')-.05,'blur',.4);sfx(WT('chaar','c1g')-.05,'impact',.5);
 const tl=WT('lead','c1g');const st=stamp(el,'0 LEAD FILMS',RED,`left:620px;top:770px;font-size:96px;background:rgba(11,13,18,.6)`);stampIn(K,st,tl,-4);
 K.fn(t=>{if(t>tl)el.querySelectorAll('.mono').forEach(x=>{x.style.textDecoration='line-through';x.style.textDecorationColor=RED;x.style.textDecorationThickness='4px';x.style.color='rgba(255,255,255,.5)'})})},{fi:.15,fo:.15});
// --- S7a: aam superstar ---
G(21.15,24.6,(el,K)=>{const a=T(el,'inter sh',`left:120px;top:380px;font-size:40px;letter-spacing:6px;color:${CREAM}`,'AGAR KOI AAM SUPERSTAR');K.in(a,21.35,'left',.45);
 const b=T(el,'anton goldg',`left:112px;top:445px;font-size:150px;line-height:1`,'4 SAAL<br>CAMERA SE DOOR');K.in(b,WT('chaar','c1h')-.05,'blur',.45);sfx(21.2,'whoosh2',.5);sfx(WT('chaar','c1h')-.05,'swoosh',.5)},{fi:.12,fo:.15});
// --- S7b: meters drain ---
G(24.6,28.85,(el,K)=>{const c=h(el,'abs glass',`left:360px;top:250px;width:1200px;height:520px;padding:56px 70px`);K.in(c,24.62,'rise',.5);
 [['CASH FLOW','cash'],['RELEVANCE','relevance']].forEach(([n,k],i)=>{const tt=WT(k,'c1h');
  const lb=h(c,'',`display:flex;justify-content:space-between;font-family:Inter;font-weight:800;font-size:36px;letter-spacing:6px;color:#fff;margin-top:${i?70:10}px`,`<span>${n}</span><span class="pct">100%</span>`);
  const tr=h(c,'',`height:38px;margin-top:20px;border-radius:19px;background:rgba(255,255,255,.08);overflow:hidden;border:1px solid rgba(255,255,255,.12)`);const f=h(tr,'',`height:100%;width:100%;border-radius:19px;background:linear-gradient(90deg,#a67a22,${GOLD})`);
  const pc=lb.querySelector('.pct');const d0=tt,d=1.6;
  K.fn(t=>{const p=Ez.io(P(t,d0,d));f.style.width=(100-p*96)+'%';pc.textContent=Math.round(100-p*96)+'%';const r=p;f.style.background=`linear-gradient(90deg,${r>.5?'#7a1a1a':'#a67a22'},${r>.5?RED:GOLD})`;pc.style.color=r>.5?RED:'#fff'});
  sfx(tt,'glitch',.35)});
 const tk=WT('khatam','c1h');const st=stamp(el,'KHATAM',RED,`left:1150px;top:690px;font-size:110px;background:rgba(11,13,18,.7)`);stampIn(K,st,tk,-8);sfx(24.7,'heartbeat',.45)},{fi:.12,fo:.15});
// --- S8: Hurun ---
G(28.85,30.55,(el,K)=>{const c=T(el,'chip',`left:120px;top:440px;font-size:40px;background:${GOLD};color:${OBS}`,'AUGUST 2024');K.in(c,WT('August','c1i')-.05,'pop',.4);sfx(WT('August','c1i')-.05,'pop',.6)},{fi:.12,fo:.1});
G(30.55,32.55,(el,K,t0,t1)=>{const pp=h(el,'abs',`left:460px;top:190px;width:1000px;height:640px;background:${CREAM};border-radius:6px;box-shadow:0 50px 110px rgba(0,0,0,.8);padding:70px 80px;color:#1b1a17`);
 K.in(pp,30.57,'rise',.55,(t,p)=>({r:lerp(-3,-1.2,p)}));
 h(pp,'mono',`font-size:28px;letter-spacing:9px;color:#8a6a24;white-space:nowrap`,'HURUN RESEARCH INSTITUTE');
 const seal=h(pp,'abs',`right:70px;top:250px;width:190px;height:190px;border-radius:50%;border:5px double #b8862c;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#8a6a24;font-family:Inter;font-weight:800;letter-spacing:3px;font-size:22px;transform:rotate(-12deg)`,'<span style="font-size:56px;font-family:Serif;color:#b8862c">₹</span>RICH LIST<br>2024');K.in(seal,31.2,'pop',.4);sfx(31.2,'impact',.35);
 h(pp,'serif',`font-size:96px;margin-top:30px;color:#14130f`,'India Rich List');h(pp,'serif',`font-size:150px;color:#b8862c;margin-top:-6px`,'2024');
 h(pp,'',`height:3px;background:#b8862c;margin:26px 0 22px;width:560px`);h(pp,'inter',`font-size:28px;letter-spacing:4px;color:#3b372e;font-weight:700`,'RELEASED · AUGUST 2024');
 sfx(30.57,'whoosh',.6);sfx(30.9,'shutter',.4);cite(29.0,t1+3.8,'<b>SOURCE</b> Hurun India Rich List 2024 (Aug 2024)')},{fi:.08,fo:.15});
// --- S9+S10: SRK #1 -> ₹7,300 CR ---
G(32.55,40.6,(el,K,t0,t1)=>{blurBg(el,A+'srk.jpg',K,t0,t1,{bl:40,br:.32,sat:.7});
 const glow=T(el,'',`left:1000px;top:120px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(229,184,75,.38),rgba(229,184,75,0) 65%)`);
 const cut=im(el,A+'srk_cut.png','abs',`left:1010px;top:90px;height:1080px;filter:drop-shadow(0 40px 60px rgba(0,0,0,.8)) drop-shadow(0 0 2px rgba(229,184,75,.6));-webkit-mask-image:linear-gradient(180deg,#000 82%,transparent 99%)`);
 K.fn(t=>{const p=Ez.sine(P(t,t0,t1-t0));const pin=Ez.out(P(t,t0,.7));cut.style.transform=`translate(${lerp(120,0,pin)+lerp(0,-30,p)}px,${lerp(20,0,pin)}px) scale(${lerp(1,1.05,p)})`;cut.style.opacity=cl(pin*2);glow.style.opacity=.6+.4*Math.sin(t*2)});
 const tTop=WT('top','c1j');
 const n1=T(el,'anton goldg',`left:110px;top:170px;font-size:360px`,'#1');K.in(n1,tTop-.1,'slam',.45);sfx(tTop-.1,'impact',.6);
 const l1=T(el,'inter sh',`left:122px;top:540px;font-size:42px;letter-spacing:5px;color:#fff;line-height:1.35`,'INDIA KA SABSE<br>AMEER ACTOR');K.in(l1,s('c1j')+.2,'left',.45);
 const ch=T(el,'chip',`left:122px;top:690px;background:rgba(11,13,18,.75);color:${GOLD};border:1px solid rgba(229,184,75,.6)`,'★ RICH LIST DEBUT');const td=WT('debut','c1j');K.in(ch,td-.05,'pop',.4);sfx(td-.05,'ding',.45);
 [n1,l1,ch].forEach(x=>K.out(x,36.2,.3,'up'));
 // counter
 const t7=s('c1k'),land=t7+.95;
 const num=T(el,'anton goldg',`left:100px;top:300px;font-size:250px;white-space:nowrap`,'₹0');K.in(num,t7,'blur',.3);count(K,num,0,7300,t7+.02,land-t7,v=>'₹'+fmtIN(v));
 const cr=T(el,'anton',`left:110px;top:560px;font-size:132px;color:#fff;letter-spacing:8px`,'CRORE');K.in(cr,land-.1,'slam',.4);
 const sb=T(el,'inter',`left:116px;top:720px;font-size:30px;letter-spacing:6px;color:${CREAM}`,'ESTIMATED WEALTH &nbsp;·&nbsp; HURUN 2024');K.in(sb,land+.35,'up',.5);
 const ul=goldLine(el,`left:116px;top:705px;width:760px`);grow(K,ul,land+.15,.5);
 for(let k=t7+.04;k<land-.05;k+=.075)sfx(k,'tick',.5);sfx(land-.1,'bigimpact',.9);flashAt(land-.08,.5,.22);shakeAt(land-.06,16,.45);punch(land-.1,40.6,1.035);
 K.fn(t=>{if(t>land)num.style.filter=`drop-shadow(0 0 ${20+12*Math.sin(t*3)}px rgba(229,184,75,.55)) drop-shadow(0 8px 26px rgba(0,0,0,.8))`});
},{fi:.15,fo:.01});
