const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();for(const n of ['long','s1','s2','s3']){const p=await b.newPage();await p.goto('file:///home/user/v3/gfx/'+n+'.html');
const c=await p.evaluate(()=>window.CUES);fs.writeFileSync(`../build/${n}_cues.json`,JSON.stringify(c));console.log(n,c.sfx.length);await p.close()}await b.close()})();
