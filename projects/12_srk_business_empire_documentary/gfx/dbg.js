const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/user/v11/gfx/reel.html');await p.waitForTimeout(1500);await b.close()})();
