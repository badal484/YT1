const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>document.fonts.ready);
const ts=process.argv.slice(2).map(Number);
for(const t of ts){await p.evaluate(t=>window.render(t),t);await p.screenshot({path:`/home/user/indigo/prev/f_${t.toFixed(2)}.jpg`,type:'jpeg',quality:80});}
console.log('errors:',errs.slice(0,5));await b.close()})();
