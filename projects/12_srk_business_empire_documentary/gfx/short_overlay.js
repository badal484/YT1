const {chromium}=require('playwright');
const S=[['s1','SRK BUSINESS EMPIRE','4 SAAL · 0 FILMS','PHIR BHI ₹7,300 CR?'],['s2','THE KKR MASTERSTROKE','$75M KA DAANV','BILLION-DOLLAR TEAM'],['s3','RED CHILLIES VFX','SRK KA SECRET','B2B BUSINESS'],['s4','FROM THE KING’S PLAYBOOK','SRK KE 4','WEALTH RULES']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [id,k,l1,l2] of S){require('fs').writeFileSync(__dirname+'/_ov.html',`<html><head><style>
@font-face{font-family:Anton;src:url(file://${__dirname}/node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2)}
@font-face{font-family:Inter;font-weight:800;src:url(file://${__dirname}/node_modules/@fontsource/inter/files/inter-latin-800-normal.woff2)}
body{margin:0;width:1080px;height:1920px;background:transparent;position:relative;overflow:hidden}
.k{position:absolute;top:150px;left:0;right:0;text-align:center;font:800 32px Inter;letter-spacing:9px;color:#E5B84B}
.h{position:absolute;top:205px;left:0;right:0;text-align:center;font-family:Anton;line-height:1.04;filter:drop-shadow(0 8px 20px rgba(0,0,0,.8))}
.l1{font-size:108px;color:#fff}.l2{font-size:108px;background:linear-gradient(180deg,#fff3c4,#E5B84B 55%,#a8781f);-webkit-background-clip:text;color:transparent}
.fr{position:absolute;left:0;top:600px;width:1080px;height:608px;box-shadow:0 0 0 4px #E5B84B,0 30px 80px rgba(0,0,0,.8)}
.cta{position:absolute;bottom:150px;left:0;right:0;margin:auto;width:fit-content;padding:16px 34px;border:3px solid #E5B84B;border-radius:60px;font:800 32px Inter;letter-spacing:5px;color:#fff;background:rgba(11,13,18,.75)}
.cta b{color:#E5B84B}</style></head><body><div class="k">${k}</div><div class="h"><div class="l1">${l1}</div><div class="l2">${l2}</div></div><div class="fr"></div><div class="cta">FULL DOCUMENTARY <b>▶ CHANNEL PE</b></div></body></html>`);await p.goto('file://'+__dirname+'/_ov.html');
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`/home/user/v12/shorts/${id}_ov.png`,omitBackground:true})}
await b.close();console.log('ok')})();
