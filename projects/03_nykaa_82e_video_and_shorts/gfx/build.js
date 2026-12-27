const fs=require('fs');const [,,name]=process.argv;
const O=name==='long'?'L':'P';const W=O==='L'?1920:1080,H=O==='L'?1080:1920;
const dir='node_modules/lucide-static/icons/';
const names=['eye','shopping-cart','heart','ticket','trending-up','trending-down','indian-rupee','leaf','flask-conical','message-circle','send','plane','target','repeat','lightbulb','clock','sparkles'];
const ic={};names.forEach(n=>{ic[n]=fs.readFileSync(dir+n+'.svg','utf8').replace(/<!--.*?-->/gs,'').trim()});
const hooks={s1:'CELEBRITY = <span style="color:#ffd21f">FREE MARKETING?</span>',s2:'₹52 CR FUNDING → <span style="color:#ff3b3b">₹5.67 CR</span>',s3:'KAY BEAUTY JEETA. <span style="color:#ffd21f">82°E KYUN HAARA?</span>'};
const LG={nykaa:'commons_Nykaa_New_Logo.svg',facebook:'facebook.svg',instagram:'instagram.svg',google:'google.svg',meta:'meta.svg'};
const extra={fenty:/fenty/i,kay:/kay_beauty/i,rare:/rare_beauty/i,rhode:/rhode/i};
for(const f of fs.readdirSync('../logos_dl'))for(const k in extra)if(extra[k].test(f)&&!LG[k])LG[k]=f;
const logos={};for(const k in LG){const f='../logos_dl/'+LG[k];if(f.endsWith('.svg')){let t=fs.readFileSync(f,'utf8').replace(/<\?xml[^>]*>/,'').replace(/<title>.*?<\/title>/,'');const vb=t.match(/viewBox="([^"]+)"/)[1].split(/[ ,]+/).map(Number);logos[k]={svg:t.replace(/\s(width|height)="[^"]*"/g,''),ar:vb[2]/vb[3]}}else logos[k]={png:'../logos_dl/'+LG[k]}}
const cfg={W,H,O,name,selena:fs.existsSync('../assets/selena_sq.jpg'),hook:hooks[name]||null,hookDur:3.4};
const br=JSON.parse(fs.readFileSync(`../build/${name}_broll.json`));br.forEach(b=>{if(b.c)b.frames=fs.readdirSync(`../frames/${name}/${b.n}`).length});
let s=fs.readFileSync('template.html','utf8').replace('/*W*/',W).replace('/*H*/',H).replace('/*CFG*/',JSON.stringify(cfg)).replace('/*ICONS*/',JSON.stringify(ic)).replace('/*LOGOS*/',()=>JSON.stringify(logos))
 .replace('/*TIMELINE*/',()=>fs.readFileSync(`../build/${name}_tl.json`,'utf8')).replace('/*BROLL*/',()=>JSON.stringify(br)).replace('/*SCENES*/',()=>fs.readFileSync('scenes.js','utf8'));
fs.writeFileSync(`${name}.html`,s);console.log('built',name,s.length);
