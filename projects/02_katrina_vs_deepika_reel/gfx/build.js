const fs=require('fs');const dir='node_modules/lucide-static/icons/';
const names=['handshake','file-text','store','users','package','truck','megaphone','shopping-bag','crown','circle-x','circle-check','cog','sparkles','calendar','newspaper','trending-down','trending-up','triangle-alert','banknote','zap','network','warehouse'];
const ic={};names.forEach(n=>{ic[n]=fs.readFileSync(dir+n+'.svg','utf8').replace(/<!--.*?-->/gs,'').trim()});
const br=JSON.parse(fs.readFileSync('../build/broll.json'));br.forEach(b=>{b.frames=fs.readdirSync('../frames/'+b.n).filter(f=>/^\d/.test(f)).length});
let s=fs.readFileSync('template.html','utf8').replace('/*ICONS*/',JSON.stringify(ic)).replace('/*TIMELINE*/',fs.readFileSync('../build/timeline.json','utf8')).replace('/*BROLL*/',JSON.stringify(br));
fs.writeFileSync('index.html',s);console.log('built',s.length);
