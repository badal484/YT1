const {chromium}=require('playwright');const [,,name,...ts]=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/'+name+'.html');await p.evaluate(()=>document.fonts.ready);if(errs.length)console.log('ERR',errs);
for(const t of ts){await p.evaluate(async t=>await window.render(t),+t);await p.screenshot({path:`../build/shot_${name}_${t}.jpg`,type:'jpeg',quality:85})}
const c=await p.evaluate(()=>window.CUES);require('fs').writeFileSync(`../build/${name}_cues.json`,JSON.stringify(c));console.log('sfx',c.sfx.length,errs.slice(0,3));await b.close()})();
