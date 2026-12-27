// ===== scene library (timing relative to voice segments) =====
const A='../assets/';
const s=id=>ST[id].start,e=id=>ST[id].end;
const nx=id=>{const i=TL.segs.findIndex(x=>x.id===id);return TL.segs[i+1]?TL.segs[i+1].start:DUR};
const W_=(w,id,n=0)=>WT(w,id,n);
function broll(t0,t1,clip,off=0,dim=.35){BR.push({t0,t1,n:`${String(BR.length).padStart(3,'0')}_${clip}`,clip,off,dim,frames:Math.ceil((t1-t0)*30)+3})}
// text atoms
function kick(el,K,t,txt,css=''){const k=T(el,'inter',`font-size:28px;letter-spacing:7px;color:${GOLD};text-transform:uppercase;${css}`,txt);K.in(k,t,'up',.4);return k}
function head(el,K,t,txt,css='',kind='blur',cls='anton goldg'){const k=T(el,cls,`font-size:120px;${css}`,txt);K.in(k,t,kind,.42);return k}
function line(el,K,t,css){const l=goldLine(el,css);grow(K,l,t,.45);return l}
function chipT(el,K,t,txt,css='',kind='pop'){const c=T(el,'chip',`background:${GOLD};color:${OBS};${css}`,txt);K.in(c,t,kind,.4);return c}
function chipD(el,K,t,txt,css=''){const c=T(el,'chip',`background:rgba(11,13,18,.78);color:${GOLD};border:1px solid rgba(229,184,75,.6);${css}`,txt);K.in(c,t,'pop',.4);return c}
function strike(K,el,t,color=RED){const l=h(el,'abs',`left:-2%;top:52%;height:8px;width:104%;background:${color};transform-origin:0 50%;transform:scaleX(0);border-radius:4px;box-shadow:0 0 14px ${color}`);K.fn(tt=>{l.style.transform=`scaleX(${Ez.out(P(tt,t,.3))})`;if(tt>t)el.style.opacity=Math.min(+el.style.opacity||1,1-.45*P(tt,t,.3))});sfx(t,'swoosh',.4);return l}
// --- chapter title card ---
function chapterCard(mark,num,title,sub,red=false){const t0=s(mark),t1=t0+2.35;const col=red?RED:GOLD;
 G(t0,t1,(el,K)=>{const g=T(el,'',`left:0;right:0;top:0;bottom:0;background:radial-gradient(ellipse 60% 50% at 50% 50%,${red?'rgba(120,20,20,.35)':'rgba(229,184,75,.16)'},transparent 70%)`);
  const n=T(el,'anton',`left:0;right:0;text-align:center;top:250px;font-size:250px;color:transparent;-webkit-text-stroke:3px ${col};opacity:.9;letter-spacing:10px`,'CHAPTER '+num);K.in(n,t0+.02,'blur',.6);
  const tt=T(el,'serif',`left:0;right:0;text-align:center;top:520px;font-size:124px;color:#fff`,title);K.in(tt,t0+.25,'up',.55);
  const l=goldLine(el,`left:760px;top:690px;width:400px;${red?`background:${RED};box-shadow:0 0 16px ${RED}`:''}`);grow(K,l,t0+.45,.5);
  if(sub){const sb=T(el,'inter',`left:0;right:0;text-align:center;top:720px;font-size:30px;letter-spacing:8px;color:rgba(255,255,255,.75);text-transform:uppercase`,sub);K.in(sb,t0+.6,'up',.5)}
  const sw=T(el,'',`left:-40%;top:0;width:30%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,236,180,.12),transparent)`);K.fn(t=>{sw.style.transform=`translateX(${P(t,t0+.2,1.4)*2600}px) skewX(-15deg)`});
  [n,tt].forEach(x=>K.out(x,t1-.3,.3))},{fi:.12,fo:.2});
 sfx(t0-.85,'riser',.6);sfx(t0+.02,'bigimpact',.85);flashAt(t0+.02,.3);}
// --- b-roll with headline ---
function brHead(t0,t1,clip,off,{k,kAt,hd,hdAt,sz=130,x=120,y=360,align='left',dim=.42,st,stAt,stCol=RED,sub,subAt}){broll(t0,t1,clip,off,dim);
 G(t0,t1,(el,K)=>{const pos=align==='center'?`left:0;right:0;text-align:center`:`left:${x}px`;
  if(k)kick(el,K,kAt??t0+.15,k,`${pos};top:${y-60}px`);
  if(hd){head(el,K,hdAt??t0+.3,hd,`${pos};top:${y}px;font-size:${sz}px;line-height:1.02`);sfx((hdAt??t0+.3)-.03,'swoosh',.4)}
  if(sub)T(el,'inter sh',`${pos};top:${y+sz*1.15*(hd.split('<br>').length)+20}px;font-size:34px;letter-spacing:3px;color:${CREAM}`,sub)&&K.in(el.lastChild,subAt??t0+.6,'up',.4);
  if(st){const sp=stamp(el,st,stCol,align==='center'?`left:50%;margin-left:-260px;top:${y+300}px;font-size:110px;background:rgba(11,13,18,.6)`:`left:${x}px;top:${y+sz*1.2*(hd?hd.split('<br>').length:0)+40}px;font-size:110px;background:rgba(11,13,18,.6)`);stampIn(K,sp,stAt,-6)}
 },{fi:.1,fo:.12})}
// --- plain obsidian headline (procedural) ---
function plainHead(t0,t1,{k,kAt,hd,hdAt,sz=150,y=380,sub,subAt,st,stAt,stCol=RED,glow=true}){G(t0,t1,(el,K)=>{
 if(glow)T(el,'',`left:0;right:0;top:0;bottom:0;background:radial-gradient(ellipse 50% 45% at 50% 50%,rgba(229,184,75,.12),transparent 70%)`);
 if(k)kick(el,K,kAt??t0+.1,k,`left:0;right:0;text-align:center;top:${y-70}px`);
 if(hd){head(el,K,hdAt??t0+.25,hd,`left:0;right:0;text-align:center;top:${y}px;font-size:${sz}px;line-height:1.02`);sfx((hdAt??t0+.25)-.03,'swoosh',.4)}
 if(sub){const sb=T(el,'inter',`left:0;right:0;text-align:center;top:${y+sz*1.1*(hd.split('<br>').length)+30}px;font-size:34px;letter-spacing:4px;color:${CREAM}`,sub);K.in(sb,subAt??t0+.6,'up',.45)}
 if(st){const sp=stamp(el,st,stCol,`left:0;right:0;margin:auto;width:fit-content;top:${y+sz*1.1*(hd?hd.split('<br>').length:1)+110}px;font-size:96px;background:rgba(11,13,18,.6)`);stampIn(K,sp,stAt,-5)}
},{fi:.12,fo:.12})}
// --- photo / poster card with text ---
function photoCard(t0,t1,src,{side='left',w=440,hh=600,gray=false,grayAt,k,kAt,hd,hdAt,hdCls='serif',hdSz=130,sub,subAt,chip,chipAt,st,stAt,stCol=RED,cite:ct,bgBr=.3}){
 G(t0,t1,(el,K)=>{const bg=blurBg(el,src,K,t0,t1,{br:bgBr,sat:.75});const px=side==='left'?330:1920-330-w;const tx=side==='left'?px+w+110:150;
  const p=poster(el,src,px,(1080-hh)/2+10,w,hh,K,t0,t1,{ry0:side==='left'?14:-14,ry1:side==='left'?5:-5});
  if(gray)K.fn(t=>{const g=grayAt?P(t,grayAt,.4):1;p._img.style.filter=`grayscale(${g}) brightness(${1-g*.25})`});
  let y=330;if(chip){chipT(el,K,chipAt??t0+.2,chip,`left:${tx}px;top:${y-40}px`);y+=40}
  if(k){kick(el,K,kAt??t0+.2,k,`left:${tx}px;top:${y}px`);y+=50}
  if(hd){const hh2=T(el,hdCls,`left:${tx}px;top:${y}px;font-size:${hdSz}px;color:#fff;line-height:1.02;max-width:${1920-tx-120}px`,hd);K.in(hh2,hdAt??t0+.35,'up',.5);y+=hdSz*1.08*hd.split('<br>').length+20}
  if(sub){const sb=T(el,'inter',`left:${tx+4}px;top:${y}px;font-size:32px;letter-spacing:3px;color:${CREAM};line-height:1.4;max-width:${1920-tx-140}px`,sub);K.in(sb,subAt??t0+.6,'up',.45);y+=110}
  if(st){const sp=stamp(el,st,stCol,`left:${tx}px;top:${y}px;font-size:100px;background:rgba(11,13,18,.6)`);stampIn(K,sp,stAt,-6)}
  if(ct)cite(t0+.2,t1,ct)},{fi:.12,fo:.12})}
// --- big counter stat ---
function bigStat(t0,t1,{k,kAt,a=0,b,fmt=v=>fmtIN(v),at,dur=.9,unit,sub,subAt,clip,off=0,dim=.7,ct,srk=false,y=330}){if(clip)broll(t0,t1,clip,off,dim);
 G(t0,t1,(el,K)=>{if(srk){blurBg(el,A+'srk.jpg',K,t0,t1,{bl:40,br:.3,sat:.7});const c=im(el,A+'srk_cut.png','abs',`left:1060px;top:110px;height:1060px;filter:drop-shadow(0 40px 60px rgba(0,0,0,.8));-webkit-mask-image:linear-gradient(180deg,#000 82%,transparent 99%)`);K.fn(t=>{const p=Ez.sine(P(t,t0,t1-t0));c.style.transform=`translateX(${lerp(40,-20,p)}px) scale(${lerp(1,1.04,p)})`})}
  const left=srk?'left:110px':'left:0;right:0;text-align:center';
  if(k)kick(el,K,kAt??t0+.1,k,`${left};top:${y-70}px`);
  const n=T(el,'anton goldg',`${left};top:${y}px;font-size:230px;white-space:nowrap`,fmt(a));const t=at??t0+.25;K.in(n,t,'blur',.3);count(K,n,a,b,t,dur,fmt);
  for(let q=t+.04;q<t+dur-.05;q+=.075)sfx(q,'tick',.45);sfx(t+dur-.08,'impact',.7);flashAt(t+dur-.06,.25,.18);shakeAt(t+dur-.05,9,.3);
  if(unit){const u=T(el,'anton',`${left};top:${y+235}px;font-size:110px;color:#fff;letter-spacing:6px`,unit);K.in(u,t+dur-.12,'slam',.4)}
  if(sub){const sb=T(el,'inter',`${left};top:${y+(unit?370:260)}px;font-size:32px;letter-spacing:5px;color:${CREAM};text-transform:uppercase`,sub);K.in(sb,subAt??t+dur+.2,'up',.45)}
  if(ct)cite(t0+.1,t1,ct)},{fi:.12,fo:.12})}
// --- list card (✓ / ✗ items) ---
function listCard(t0,t1,{title,items,x=360,w=1200,y=210,clip,off=0,dim=.72}){if(clip)broll(t0,t1,clip,off,dim);
 G(t0,t1,(el,K)=>{const c=h(el,'abs glass',`left:${x}px;top:${y}px;width:${w}px;padding:50px 64px 40px`);K.in(c,t0+.02,'rise',.5);
  if(title)h(c,'mono',`font-size:30px;letter-spacing:8px;color:${GOLD};margin-bottom:16px`,title);
  items.forEach(([txt,at,ok])=>{const r=h(c,'',`display:flex;align-items:center;gap:26px;font-family:Inter;font-weight:800;font-size:44px;color:#fff;padding:20px 0;border-top:1px solid rgba(255,255,255,.08)`,
   `<span style="width:58px;height:58px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:34px;background:${ok===false?'rgba(255,71,71,.16)':ok===true?'rgba(229,184,75,.18)':'rgba(255,255,255,.08)'};color:${ok===false?RED:ok===true?GOLD:'#fff'};border:2px solid ${ok===false?RED:ok===true?GOLD:'rgba(255,255,255,.3)'}">${ok===false?'✕':ok===true?'✓':'•'}</span><span class="tx">${txt}</span>`);
   K.in(r,at,'left',.4);sfx(at,ok===false?'buzzer':'click',ok===false?.25:.55);if(ok===false)K.fn(t=>{const tx=r.querySelector('.tx');tx.style.textDecoration=t>at+.35?'line-through':'none';tx.style.textDecorationColor=RED;tx.style.color=t>at+.35?'rgba(255,255,255,.5)':'#fff'})})},{fi:.12,fo:.12})}
// --- flow of steps ---
function flow(t0,t1,{title,titleAt,steps,y=470,clip,off=0,dim=.72,last}){if(clip)broll(t0,t1,clip,off,dim);
 G(t0,t1,(el,K)=>{if(title)kick(el,K,titleAt??t0+.1,title,`left:0;right:0;text-align:center;top:${y-170}px;font-size:32px`);
  const n=steps.length,bw=n>3?370:440,gap=(1920-120*2-bw*n)/(n-1);
  steps.forEach(([txt,at,col],i)=>{const x=120+i*(bw+gap);const b=h(el,'abs glass',`left:${x}px;top:${y}px;width:${bw}px;height:210px;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;font-family:Inter;font-weight:800;font-size:40px;line-height:1.2;color:${col||'#fff'};${col===RED?'border-color:rgba(255,71,71,.6)':''}`,txt);K.in(b,at,'pop',.4);sfx(at,'pop',.5);
   if(i<n-1){const ar=T(el,'anton',`left:${x+bw+gap/2-26}px;top:${y+62}px;font-size:80px;color:${GOLD}`,'→');K.in(ar,steps[i+1][1]-.12,'left',.3)}})},{fi:.12,fo:.12})}
// --- split screen ---
function split(t0,t1,{L,R,vs=true}){G(t0,t1,(el,K)=>{
 const side=(o,x,isR)=>{const p=h(el,'abs',`left:${x}px;top:0;width:960px;height:1080px;background:${o.bad?'linear-gradient(180deg,#160c0e,#0b0d12)':'linear-gradient(180deg,#1b1810,#0b0d12)'};overflow:hidden`);K.in(p,o.at??t0,isR?'right':'left',.5);
  if(o.img){const i=im(p,o.img,'abs',`left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:.28;filter:${o.bad?'grayscale(1)':'none'} blur(2px)`)}
  const k=h(p,'abs inter',`left:0;right:0;text-align:center;top:280px;font-size:28px;letter-spacing:8px;color:${o.bad?RED:GOLD}`,o.k||'');
  const hh=h(p,'abs anton',`left:40px;right:40px;text-align:center;top:340px;font-size:${o.sz||110}px;line-height:1.02;color:${o.bad?'rgba(255,255,255,.55)':'#fff'}`,o.hd);K.in(hh,(o.at??t0)+.2,'blur',.4);
  (o.lines||[]).forEach(([tx,at],i)=>{const l=h(p,'abs inter',`left:0;right:0;text-align:center;top:${600+i*66}px;font-size:36px;color:${o.bad?'rgba(255,255,255,.6)':CREAM}`,tx);K.in(l,at,'up',.35)});
  if(o.strikeAt)strike(K,hh,o.strikeAt);if(o.goldAt){const g=h(p,'abs',`inset:0;border:4px solid ${GOLD};box-shadow:inset 0 0 80px rgba(229,184,75,.3)`);K.in(g,o.goldAt,'pop',.3);sfx(o.goldAt,'ding',.45)}return p};
 side(L,0,false);side(R,960,true);T(el,'',`left:958px;top:0;width:4px;height:1080px;background:${GOLD};box-shadow:0 0 20px ${GOLD}`);
 if(vs){const v=T(el,'anton',`left:910px;top:490px;width:100px;height:100px;border-radius:50%;background:${OBS};border:4px solid ${GOLD};color:${GOLD};font-size:46px;display:flex;align-items:center;justify-content:center`,'VS');K.in(v,(R.at??t0)+.1,'pop',.35)}
 sfx(t0,'whoosh2',.5)},{fi:.1,fo:.12})}
// --- horizontal bars ---
function bars(t0,t1,{title,rows,max,ct,y=300,clip,off=0,dim=.75,note}){if(clip)broll(t0,t1,clip,off,dim);
 G(t0,t1,(el,K)=>{const c=h(el,'abs glass',`left:260px;top:${y-80}px;width:1400px;padding:50px 64px 46px`);K.in(c,t0+.02,'rise',.5);
  if(title)h(c,'mono',`font-size:30px;letter-spacing:7px;color:${GOLD};margin-bottom:24px`,title);
  rows.forEach(([lb,v,disp,at,col])=>{const r=h(c,'',`margin:22px 0`);h(r,'',`display:flex;justify-content:space-between;font-family:Inter;font-weight:800;font-size:36px;color:#fff;margin-bottom:12px`,`<span>${lb}</span><span class="v" style="color:${col||GOLD}">${disp}</span>`);
   const tr=h(r,'',`height:44px;border-radius:8px;background:rgba(255,255,255,.07);overflow:hidden`);const f=h(tr,'',`height:100%;width:0;border-radius:8px;background:linear-gradient(90deg,${col===RED?'#6e1616':'#8a6420'},${col||GOLD});box-shadow:0 0 22px ${col||GOLD}66`);
   K.fn(t=>{f.style.width=(Math.max(v/max,.012)*100*Ez.out(P(t,at,.8)))+'%'});K.in(r,at-.05,'left',.35);sfx(at,'swoosh',.4)});
  if(note)h(c,'inter',`font-size:22px;color:rgba(255,255,255,.5);margin-top:16px;font-weight:500`,note);
  if(ct)cite(t0+.1,t1,ct)},{fi:.12,fo:.12})}
// --- pie / donut ---
function donut(t0,t1,{pct,at,lblA,lblB,centre,centreSub,ct,side}){G(t0,t1,(el,K)=>{const R=230,C=2*Math.PI*R;
 const sv=h(el,'abs',`left:${side?260:740}px;top:240px;width:600px;height:600px`,`<svg width="600" height="600" viewBox="0 0 600 600"><circle cx="300" cy="300" r="${R}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="90"/><circle class="b" cx="300" cy="300" r="${R}" fill="none" stroke="#5b6170" stroke-width="90" stroke-dasharray="${C} ${C}" stroke-dashoffset="${C}" transform="rotate(-90 300 300)"/><circle class="a" cx="300" cy="300" r="${R}" fill="none" stroke="${GOLD}" stroke-width="90" stroke-dasharray="${C} ${C}" stroke-dashoffset="${C}" transform="rotate(-90 300 300)" style="filter:drop-shadow(0 0 18px rgba(229,184,75,.6))"/></svg>`);
 K.in(sv,t0+.02,'pop',.5);const a=sv.querySelector('.a'),b=sv.querySelector('.b');K.fn(t=>{const p=Ez.out(P(t,at,1));a.style.strokeDashoffset=C*(1-pct/100*p);b.style.strokeDashoffset=C*(1-Math.min(1,P(t,at+.5,.8)))});
 const cx=side?260:740;const ce=T(el,'anton goldg',`left:${cx}px;width:600px;text-align:center;top:450px;font-size:150px`,centre);K.in(ce,at+.4,'slam',.4);sfx(at+.4,'impact',.55);
 if(centreSub){const cs=T(el,'inter',`left:${cx}px;width:600px;text-align:center;top:610px;font-size:26px;letter-spacing:5px;color:${CREAM}`,centreSub);K.in(cs,at+.6,'up',.4)}
 const la=T(el,'',`left:${side?960:1420}px;top:380px;font-family:Inter;font-weight:800;font-size:38px;color:#fff;line-height:1.5`,`<span style="display:inline-block;width:26px;height:26px;background:${GOLD};border-radius:5px;margin-right:16px"></span>${lblA}<br><span style="display:inline-block;width:26px;height:26px;background:#5b6170;border-radius:5px;margin-right:16px"></span>${lblB}`);K.in(la,at+.3,'left',.45);
 if(ct)cite(t0+.1,t1,ct)},{fi:.12,fo:.12})}
// --- world map with pins ---
function worldMap(t0,t1,{pins,title,ct}){G(t0,t1,(el,K)=>{const M=CFG.world;const sc=1.0,ox=(1920-M.w*sc)/2,oy=120;
 const m=h(el,'abs',`left:${ox}px;top:${oy}px;width:${M.w}px;height:${M.h}px`,`<svg width="${M.w}" height="${M.h}"><g fill="#1c2230" stroke="rgba(229,184,75,.25)" stroke-width=".7">${M.paths}</g><g class="arcs" fill="none" stroke="${GOLD}" stroke-width="3.5" stroke-linecap="round" style="filter:drop-shadow(0 0 6px ${GOLD})"></g></svg>`);K.in(m,t0,'blur',.6);
 const ag=m.querySelector('.arcs');if(title)kick(el,K,t0+.2,title,`left:0;right:0;text-align:center;top:84px`);
 pins.forEach(([key,at,lab,sub,lo],i)=>{const [x,y]=M.pins[key];lo=lo||[26,-44];
  const d=T(m,'',`left:${x-14}px;top:${y-14}px;width:28px;height:28px;border-radius:50%;background:${GOLD};box-shadow:0 0 0 8px rgba(229,184,75,.25),0 0 30px ${GOLD}`);K.in(d,at,'pop',.4);
  const rg=T(m,'',`left:${x-60}px;top:${y-60}px;width:120px;height:120px;border-radius:50%;border:3px solid ${GOLD}`);K.fn(t=>{const p=((t-at)%1.6)/1.6;rg.style.opacity=t<at?0:(1-p)*.8;rg.style.transform=`scale(${.2+p})`});
  const lb=T(m,'',`left:${x+lo[0]}px;top:${y+lo[1]}px;white-space:nowrap;font-family:Inter;font-weight:800;font-size:30px;color:#fff;text-shadow:0 2px 10px #000`,`${lab}${sub?`<br><span style="font-size:20px;letter-spacing:3px;color:${GOLD}">${sub}</span>`:''}`);K.in(lb,at+.1,'left',.4);sfx(at,'pop',.55);
  if(i){const [x0,y0]=M.pins[pins[i-1][0]];const mx=(x0+x)/2,my=Math.min(y0,y)-160;const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',`M${x0} ${y0} Q ${mx} ${my} ${x} ${y}`);p.setAttribute('pathLength','1');p.style.strokeDasharray='1 1';ag.appendChild(p);
   K.fn(t=>{p.style.strokeDashoffset=1-Ez.io(P(t,at-.5,.55))});sfx(at-.5,'whoosh2',.35)}});
 K.fn(t=>{m.style.transform+=` scale(${1+.03*P(t,t0,t1-t0)})`});if(ct)cite(t0+.1,t1,ct)},{fi:.15,fo:.15})}
// --- dossier card (dark) ---
function dossier(t0,t1,{num,title,lines,img,st,stAt,ct}){G(t0,t1,(el,K)=>{T(el,'',`inset:0;left:0;top:0;right:0;bottom:0;background:radial-gradient(ellipse 70% 60% at 50% 50%,rgba(90,15,15,.35),transparent 70%)`);
 const f=h(el,'abs',`left:260px;top:160px;width:1400px;height:760px;background:linear-gradient(170deg,#1d1a16,#121013);border:1px solid rgba(255,71,71,.35);border-radius:10px;box-shadow:0 50px 120px rgba(0,0,0,.85);padding:56px 70px`);K.in(f,t0+.02,'rise',.55,(t,p)=>({r:lerp(-2,-.6,p)}));
 h(f,'mono',`font-size:26px;letter-spacing:8px;color:${RED}`,`CASE FILE ${num} · CONFIDENTIAL`);h(f,'',`height:2px;background:rgba(255,71,71,.4);margin:18px 0 26px;width:${img?820:1260}px`);
 const tt=h(f,'serif',`font-size:84px;color:#fff;max-width:${img?820:1260}px`,title);
 if(img){const ph=h(f,'abs',`right:70px;top:70px;width:380px;height:540px;border:10px solid #e9e3d2;box-shadow:0 20px 40px rgba(0,0,0,.6);transform:rotate(3deg);overflow:hidden`,`<img src="${img}" style="width:100%;height:100%;object-fit:cover;filter:grayscale(.85) contrast(1.15) brightness(.8)">`);K.in(ph,t0+.4,'pop',.45);sfx(t0+.4,'shutter',.4)}
 lines.forEach(([tx,at],i)=>{const l=h(f,'mono',`font-size:38px;color:#e9e3d2;margin-top:${i?18:34}px;max-width:${img?820:1260}px;line-height:1.3`,'▸ '+tx);K.in(l,at,'left',.35);sfx(at,'type',.35)});
 if(st){const sp=stamp(el,st,RED,`right:300px;bottom:180px;font-size:90px;background:rgba(11,13,18,.55)`);stampIn(K,sp,stAt,-9)}
 if(ct)cite(t0+.1,t1,ct)},{fi:.12,fo:.12})}
// --- lesson card ---
function lesson(t0,t1,{n,title,body,bodyAt,icon}){G(t0,t1,(el,K)=>{T(el,'',`left:0;top:0;right:0;bottom:0;background:radial-gradient(ellipse 60% 55% at 30% 50%,rgba(229,184,75,.14),transparent 70%)`);
 const num=T(el,'anton',`left:110px;top:180px;font-size:520px;line-height:1;color:transparent;-webkit-text-stroke:4px ${GOLD}`,n);K.in(num,t0+.02,'slam',.5);sfx(t0+.02,'impact',.6);
 kick(el,K,t0+.15,'WEALTH RULE #'+n,`left:640px;top:250px;font-size:30px`);
 const tt=T(el,'serif',`left:640px;top:300px;font-size:92px;color:#fff;max-width:1180px;line-height:1.06`,title);K.in(tt,t0+.25,'up',.5);
 const l=goldLine(el,`left:644px;top:${300+92*1.06*Math.ceil(title.length/22)+34}px;width:520px`);grow(K,l,t0+.6,.5);
 const b=T(el,'inter',`left:644px;top:${300+92*1.06*Math.ceil(title.length/22)+70}px;font-size:38px;color:${CREAM};max-width:1120px;line-height:1.45;font-weight:700`,body);K.in(b,bodyAt,'up',.5);sfx(bodyAt,'swoosh',.35)},{fi:.12,fo:.12})}
