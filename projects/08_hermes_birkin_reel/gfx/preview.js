const {chromium}=require('playwright');const [,,name,...ts]=process.argv;
const L=name==='long';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:L?1920:1080,height:L?1080:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/'+name+'.html');await p.evaluate(()=>document.fonts.ready);
for(const t of ts){await p.evaluate(async t=>await window.render(t),+t);await p.screenshot({path:`/tmp/claude-0/s/942154599484/scratchpad/pv_${name}_${t}.jpg`,type:'jpeg',quality:80})}
if(errs.length)console.log('ERR',errs.slice(0,5).join('\n'));await b.close()})();
