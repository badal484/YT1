const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();for(const m of ['long','s1','s2','s3']){const L=m==='long';const p=await b.newPage({viewport:{width:L?1280:1080,height:L?720:1920}});
await p.goto('file:///home/user/v3/thumb/thumb2.html#'+m);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
await p.screenshot({path:`/home/user/v3/thumb/thumb2_${m}.jpg`,type:'jpeg',quality:93});await p.close()}await b.close()})();
