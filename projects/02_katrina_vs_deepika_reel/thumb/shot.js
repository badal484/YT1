const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:2700}});
await p.goto('file://'+__dirname+'/thumb.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await (await p.$('#v')).screenshot({path:'/home/user/v2/output/thumbnail_vertical_1080x1920.jpg',type:'jpeg',quality:95});
await (await p.$('#h')).screenshot({path:'/home/user/v2/output/thumbnail_youtube_1280x720.jpg',type:'jpeg',quality:95});
await b.close()})();
