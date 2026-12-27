const {chromium}=require('playwright');const fs=require('fs');const A='file:///home/user/v12/assets/';const NM='file://'+__dirname+'/node_modules/@fontsource/';
const css=`@font-face{font-family:Anton;src:url(${NM}anton/files/anton-latin-400-normal.woff2)}@font-face{font-family:Inter;font-weight:800;src:url(${NM}inter/files/inter-latin-800-normal.woff2)}
body{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;background:#0B0D12;font-family:Inter}.abs{position:absolute}
.gold{background:linear-gradient(180deg,#fff6cf 0%,#f1cf6e 35%,#E5B84B 60%,#9c6c18 100%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 6px 0 #3a2706) drop-shadow(0 14px 30px rgba(0,0,0,.9))}
.w{color:#fff;text-shadow:0 8px 30px #000}.c{left:0;right:0;text-align:center}.A{font-family:Anton;line-height:1}
.chip{font-weight:800;letter-spacing:5px;border-radius:10px;padding:14px 26px;width:fit-content;margin:auto}
.fr{inset:0;box-shadow:inset 0 0 0 8px #E5B84B}.glow{border-radius:50%;background:radial-gradient(circle,rgba(229,184,75,.5),transparent 65%)}
.tag{bottom:120px;font:800 30px Inter;letter-spacing:8px;color:#E5B84B}`;
const fade=`<div class="abs" style="inset:0;background:linear-gradient(180deg,rgba(11,13,18,.2) 0%,rgba(11,13,18,.0) 30%,rgba(11,13,18,.75) 55%,rgba(11,13,18,.97) 75%)"></div>`;
const C={
1:`<div class="abs glow" style="left:90px;top:120px;width:900px;height:900px"></div>
<img class="abs" src="${A}srk_cut.png" style="left:110px;top:100px;width:860px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.9)) contrast(1.06)">${fade}
<div class="abs c" style="top:930px"><div class="chip" style="background:#E5B84B;color:#0B0D12;font-size:40px">4 SAAL · 0 FILMS</div></div>
<div class="abs c gold A" style="top:1030px;font-size:250px">₹7,300 CR</div>
<div class="abs c w A" style="top:1300px;font-size:150px">KAISE<span style="color:#E5B84B">?</span></div>
<div class="abs c tag">SRK BUSINESS EMPIRE</div>`,
2:`<img class="abs" src="${A}kkr_team.jpg" style="left:-460px;top:-230px;height:1330px;filter:brightness(.6) saturate(1.1)">${fade}<div class="abs" style="left:0;right:0;top:0;height:330px;background:linear-gradient(180deg,#0B0D12 35%,transparent)"></div>
<img class="abs" src="${A}kkr_full.png" style="left:290px;top:640px;width:500px;filter:drop-shadow(0 0 40px rgba(140,90,220,.7))">
<div class="abs c w A" style="top:1000px;font-size:120px">2008 MEIN</div>
<div class="abs c gold A" style="top:1120px;font-size:250px">$75M</div>
<div class="abs c w A" style="top:1380px;font-size:96px">→ <span style="color:#E5B84B">BILLION $</span> TEAM</div>
<div class="abs c tag">THE KKR MASTERSTROKE</div>`,
3:`<div class="abs" style="inset:0;background:repeating-linear-gradient(0deg,rgba(229,184,75,.16) 0 2px,transparent 2px 70px),repeating-linear-gradient(90deg,rgba(229,184,75,.16) 0 2px,transparent 2px 70px)"></div>
<div class="abs" style="left:110px;top:170px;width:440px;height:660px;transform:rotate(-6deg);box-shadow:0 40px 80px #000,0 0 0 3px #E5B84B;overflow:hidden"><img src="${A}raone.jpg" style="width:100%;height:100%;object-fit:cover"></div>
<div class="abs" style="left:540px;top:230px;width:430px;height:620px;transform:rotate(5deg);box-shadow:0 40px 80px #000,0 0 0 3px #E5B84B;overflow:hidden"><img src="${A}zero.jpg" style="width:100%;height:100%;object-fit:cover"></div>
<div class="abs" style="left:0;right:0;top:600px;height:1320px;background:linear-gradient(180deg,transparent,rgba(11,13,18,.95) 30%)"></div>
<div class="abs c" style="top:900px"><div class="chip" style="border:3px solid #ff4747;color:#ff4747;font-size:36px">“PAISA BARBAAD” — TROLLS</div></div>
<div class="abs c w A" style="top:1020px;font-size:130px">SRK KA SECRET</div>
<div class="abs c gold A" style="top:1160px;font-size:170px;white-space:nowrap">B2B BUSINESS</div>
<div class="abs c w A" style="top:1370px;font-size:72px">COST CENTER → <span style="color:#E5B84B">PROFIT CENTER</span></div>
<div class="abs c tag">RED CHILLIES VFX</div>`,
4:`<img class="abs" src="${A}srk.jpg" style="left:-130px;top:0;width:1340px;filter:brightness(.62) contrast(1.05)">${fade}
<div class="abs c w A" style="top:820px;font-size:120px">SRK KE</div>
<div class="abs c gold A" style="top:930px;font-size:270px">4 WEALTH</div>
<div class="abs c gold A" style="top:1190px;font-size:270px">RULES</div>
<div class="abs" style="left:0;right:0;top:1480px;display:flex;justify-content:center;gap:20px">${[1,2,3,4].map(n=>`<div style="width:110px;height:110px;border:4px solid #E5B84B;border-radius:14px;display:flex;align-items:center;justify-content:center;font:80px Anton;color:#fff;background:rgba(11,13,18,.7)">${n}</div>`).join('')}</div>
<div class="abs c tag" style="bottom:80px">FROM THE KING'S PLAYBOOK</div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const k in C){fs.writeFileSync(__dirname+'/_cv.html',`<html><head><style>${css}</style></head><body>${C[k]}<div class="abs fr"></div></body></html>`);await p.goto('file://'+__dirname+'/_cv.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:`/home/user/v12/out/SRK_Short_${k}_Cover.jpg`,type:'jpeg',quality:93})}await b.close();console.log('ok')})();
