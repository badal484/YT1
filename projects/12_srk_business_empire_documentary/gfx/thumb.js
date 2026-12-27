const {chromium}=require('playwright');const A='file:///home/user/v12/assets/';const NM='file://'+__dirname+'/node_modules/@fontsource/';
const css=`@font-face{font-family:Anton;src:url(${NM}anton/files/anton-latin-400-normal.woff2)}@font-face{font-family:Inter;font-weight:800;src:url(${NM}inter/files/inter-latin-800-normal.woff2)}
body{margin:0;width:1280px;height:720px;overflow:hidden;position:relative;background:#0B0D12;font-family:Inter}
.abs{position:absolute}.gold{background:linear-gradient(180deg,#fff6cf 0%,#f1cf6e 35%,#E5B84B 60%,#9c6c18 100%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 6px 0 #3a2706) drop-shadow(0 14px 30px rgba(0,0,0,.9))}
.chip{font-weight:800;letter-spacing:4px;border-radius:8px;padding:10px 20px}`;
const V={A:`<div class="abs" style="inset:0;background:radial-gradient(ellipse 55% 75% at 76% 45%,rgba(229,184,75,.42),rgba(229,184,75,.05) 55%,transparent 70%),radial-gradient(ellipse 60% 60% at 10% 100%,rgba(229,184,75,.12),transparent 70%)"></div>
<div class="abs" style="inset:0;opacity:.09;background:repeating-linear-gradient(115deg,#E5B84B 0 2px,transparent 2px 26px)"></div>
<img class="abs" src="${A}srk_cut.png" style="right:-40px;top:20px;height:760px;filter:drop-shadow(-14px 0 0 rgba(229,184,75,.35)) drop-shadow(0 30px 40px rgba(0,0,0,.9)) contrast(1.08) saturate(1.05)">
<div class="abs chip" style="left:54px;top:58px;background:#E5B84B;color:#0B0D12;font-size:30px">4 SAAL · 0 FILMS</div>
<div class="abs gold" style="left:44px;top:120px;font-family:Anton;font-size:228px;line-height:1;letter-spacing:-2px">₹7,300</div>
<div class="abs" style="left:52px;top:352px;font-family:Anton;font-size:120px;line-height:1;color:#fff;text-shadow:0 8px 30px #000">CRORE</div>
<div class="abs" style="left:54px;top:500px;font-family:Anton;font-size:84px;line-height:1;color:#fff;text-shadow:0 6px 24px #000">KAISE<span style="color:#E5B84B">?</span></div>
<div class="abs" style="left:54px;top:612px;display:flex;gap:16px;align-items:center"><img src="${A}rc_logo.png" style="height:60px;background:#fff;border-radius:6px;padding:4px"><img src="${A}kkr_full.png" style="height:66px"></div>
<div class="abs" style="inset:0;box-shadow:inset 0 0 0 6px #E5B84B,inset 0 0 120px rgba(0,0,0,.6)"></div>`,
B:`<img class="abs" src="${A}srk.jpg" style="left:0;top:-150px;width:1280px;filter:blur(18px) brightness(.28) saturate(.6)">
<div class="abs" style="inset:0;background:linear-gradient(90deg,rgba(11,13,18,.96) 0%,rgba(11,13,18,.8) 45%,rgba(11,13,18,.1) 75%)"></div>
<div class="abs" style="left:640px;top:60px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(229,184,75,.45),transparent 65%)"></div>
<img class="abs" src="${A}srk_cut.png" style="left:640px;top:40px;height:740px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.9)) drop-shadow(0 0 2px #E5B84B)">
<div class="abs" style="left:50px;top:70px;font-family:Anton;font-size:110px;line-height:1;color:#fff">BOX OFFICE</div>
<div class="abs gold" style="left:50px;top:180px;font-family:Anton;font-size:196px;line-height:1">KING</div>
<div class="abs" style="left:50px;top:385px;font-family:Anton;font-size:64px;color:#fff;line-height:1">→ <span style="color:#E5B84B">BUSINESS EMPIRE</span></div>
<div class="abs" style="left:50px;top:480px;display:grid;grid-template-columns:repeat(2,280px);gap:14px">${['EQUITY','IP','VFX','CRICKET'].map(x=>`<div class="chip" style="border:3px solid #E5B84B;color:#fff;font-size:30px;text-align:center;background:rgba(11,13,18,.7)">${x}</div>`).join('')}</div>
<div class="abs" style="inset:0;box-shadow:inset 0 0 0 6px #E5B84B"></div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5});
for(const k in V){require("fs").writeFileSync(__dirname+"/_thumb.html",`<html><head><style>${css}</style></head><body>${V[k]}</body></html>`);await p.goto("file://"+__dirname+"/_thumb.html");await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:`/home/user/v12/build/thumb_${k}.png`})}await b.close();console.log('ok')})();
