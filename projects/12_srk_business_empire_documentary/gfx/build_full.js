const fs=require('fs');const [,,name,tlf,...scenes]=process.argv;
const tl=JSON.parse(fs.readFileSync(tlf));
const titles=['The ₹7,300 Cr Question','Pehli Galti','Fee vs Owner','Red Chillies VFX','KKR Masterstroke','Silent Pillars','The Dark Side','The Ripple Effect','4 Wealth Rules'];
const marks=[0,...['#CH2','#CH3','#CH4','#CH5','#CH6','#CH7','#CH8','#CH9'].map(k=>tl.segs.find(s=>s.id===k).start),tl.duration];
const chapters=titles.map((t,i)=>({t,s:marks[i],e:marks[i+1]}));
const world=JSON.parse(fs.readFileSync('../assets/world.json'));
const cfg={name,chapters,fadeOut:null,world};
let s=fs.readFileSync('doc_template.html','utf8').replace('/*CFG*/',()=>JSON.stringify(cfg)).replace('/*TIMELINE*/',()=>JSON.stringify(tl)).replace('/*BROLL*/','[]').replace('/*SCENES*/',()=>scenes.map(f=>fs.readFileSync(f,'utf8')).join('\n'));
fs.writeFileSync(`${name}.html`,s);console.log('built',name,(s.length/1e6).toFixed(2)+'MB');
