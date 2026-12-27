const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of process.argv.slice(2)){await p.goto('file:///home/user/v10/thumb/t.html?v='+v);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:'/home/user/v10/thumb/v'+v+'.jpg',type:'jpeg',quality:93});}await b.close()})();
