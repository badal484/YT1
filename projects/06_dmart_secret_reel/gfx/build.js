const fs=require('fs');const [,,name]=process.argv;
const O='P';const W=O==='L'?1920:1080,H=O==='L'?1080:1920;
const dir='node_modules/lucide-static/icons/';
const names=['book-open','graduation-cap','user','store','trending-up','trending-down','tv','ban','circle-x','circle-check','hourglass','calendar','truck','percent','users','shopping-cart','indian-rupee','key-round','building-2','lock','zap','timer','landmark','refresh-cw','tag','check','x','arrow-right','highlighter','weight','bike','smartphone','crown','trophy','sparkles'];
const ic={};names.forEach(n=>{ic[n]=fs.readFileSync(dir+n+'.svg','utf8').replace(/<!--.*?-->/gs,'').trim()});
const hooks={reel:'DMART KA <span style="color:#2fe08a">₹50,000 CR</span> SECRET'};
const LG={};
const extra={fenty:/fenty/i,kay:/kay_beauty/i,rare:/rare_beauty/i,rhode:/rhode/i};
if(fs.existsSync('../logos_dl'))for(const f of fs.readdirSync('../logos_dl'))for(const k in extra)if(extra[k].test(f)&&!LG[k])LG[k]=f;
const logos={};for(const k in LG){const f='../logos_dl/'+LG[k];if(f.endsWith('.svg')){let t=fs.readFileSync(f,'utf8').replace(/<\?xml[^>]*>/,'').replace(/<title>.*?<\/title>/,'');const vb=t.match(/viewBox="([^"]+)"/)[1].split(/[ ,]+/).map(Number);logos[k]={svg:t.replace(/\s(width|height)="[^"]*"/g,''),ar:vb[2]/vb[3]}}else logos[k]={png:'../logos_dl/'+LG[k]}}
const cfg={W,H,O,name,damani:fs.existsSync('../assets/damani.jpg'),hook:hooks[name]||null,hookDur:3.4};
const br=JSON.parse(fs.readFileSync(`../build/${name}_broll.json`));br.forEach(b=>{if(b.c)b.frames=fs.readdirSync(`../frames/${name}/${b.n}`).length});
let s=fs.readFileSync('template.html','utf8').replace('/*W*/',W).replace('/*H*/',H).replace('/*CFG*/',JSON.stringify(cfg)).replace('/*ICONS*/',JSON.stringify(ic)).replace('/*LOGOS*/',()=>JSON.stringify(logos))
 .replace('/*TIMELINE*/',()=>fs.readFileSync(`../build/${name}_tl.json`,'utf8')).replace('/*BROLL*/',()=>JSON.stringify(br)).replace('/*SCENES*/',()=>fs.readFileSync('scenes.js','utf8'));
fs.writeFileSync(`${name}.html`,s);console.log('built',name,s.length);
