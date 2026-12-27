const {chromium}=require('playwright');const fs=require('fs');const [,,name,frac='0.8']=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/'+name+'.html');await p.evaluate(()=>document.fonts.ready);
const ts=await p.evaluate(f=>SC.map(s=>+(s.t0+(s.t1-s.t0)*f).toFixed(2)),+frac);fs.mkdirSync('../build/qc',{recursive:true});
for(const [i,t] of ts.entries()){await p.evaluate(async t=>await window.render(t),t);await p.screenshot({path:`../build/qc/${String(i).padStart(3,'0')}_${t}.jpg`,type:'jpeg',quality:70})}
console.log(ts.length,'scenes',errs.slice(0,5));await b.close()})();
