const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/index.html');const s=await p.evaluate(()=>window.SFX);
require('fs').writeFileSync('../build/cues.json',JSON.stringify(s));console.log(s.shakes.length,s.flashes.length,s.scenes.length);await b.close()})();
