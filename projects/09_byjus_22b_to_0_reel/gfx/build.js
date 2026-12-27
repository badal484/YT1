const fs=require('fs');const [,,name]=process.argv;
const O='P';const W=O==='L'?1920:1080,H=O==='L'?1080:1920;
const dir='node_modules/lucide-static/icons/';
const names=['bomb','landmark','users','user','receipt','calendar','check','x','circle-x','circle-check','file-text','gavel','scale','flame','zap','trending-down','trending-up','banknote','gauge','school','graduation-cap','shirt','trophy','ban','triangle-alert','building-2','handshake','user-x','crown','sparkles','clock','hourglass'];
const ic={};names.forEach(n=>{ic[n]=fs.readFileSync(dir+n+'.svg','utf8').replace(/<!--.*?-->/gs,'').trim()});
const hooks={reel:'<span style="color:#2fe08a">$22B</span> SE <span style="color:#ff3b3b">$0</span> — KYA HUA?'};
const LG={};
const extra={fenty:/fenty/i,kay:/kay_beauty/i,rare:/rare_beauty/i,rhode:/rhode/i};
if(fs.existsSync('../logos_dl'))for(const f of fs.readdirSync('../logos_dl'))for(const k in extra)if(extra[k].test(f)&&!LG[k])LG[k]=f;
const logos={};for(const k in LG){const f='../logos_dl/'+LG[k];if(f.endsWith('.svg')){let t=fs.readFileSync(f,'utf8').replace(/<\?xml[^>]*>/,'').replace(/<title>.*?<\/title>/,'');const vb=t.match(/viewBox="([^"]+)"/)[1].split(/[ ,]+/).map(Number);logos[k]={svg:t.replace(/\s(width|height)="[^"]*"/g,''),ar:vb[2]/vb[3]}}else logos[k]={png:'../logos_dl/'+LG[k]}}
const cfg={W,H,O,name,hook:hooks[name]||null,hookDur:3.4};
const br=JSON.parse(fs.readFileSync(`../build/${name}_broll.json`));br.forEach(b=>{if(b.c)b.frames=fs.readdirSync(`../frames/${name}/${b.n}`).length});
let s=fs.readFileSync('template.html','utf8').replace('/*W*/',W).replace('/*H*/',H).replace('/*CFG*/',JSON.stringify(cfg)).replace('/*ICONS*/',JSON.stringify(ic)).replace('/*LOGOS*/',()=>JSON.stringify(logos))
 .replace('/*TIMELINE*/',()=>fs.readFileSync(`../build/${name}_tl.json`,'utf8')).replace('/*BROLL*/',()=>JSON.stringify(br)).replace('/*SCENES*/',()=>fs.readFileSync('scenes.js','utf8'));
fs.writeFileSync(`${name}.html`,s);console.log('built',name,s.length);
