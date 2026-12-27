const fs=require('fs');const dir='node_modules/lucide-static/icons/';
const names=['fuel','percent','ticket','plane','wrench','factory','banknote','trending-down','trending-up','graduation-cap','repeat','building-2','triangle-alert','lock-open','piggy-bank','circle-help','calendar'];
const ic={};names.forEach(n=>{ic[n]=fs.readFileSync(dir+n+'.svg','utf8').replace(/<!--.*?-->/gs,'').trim()});
let s=fs.readFileSync('template.html','utf8').replace('/*ICONS*/',JSON.stringify(ic)).replace('/*TIMELINE*/',fs.readFileSync('../build/timeline.json','utf8'));
fs.writeFileSync('index.html',s);console.log('built',s.length);
