const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/index.html');const s=await p.evaluate(()=>window.CUES);
require('fs').writeFileSync('../build/cues.json',JSON.stringify(s));console.log(s.sfx.length,'sfx');await b.close()})();
