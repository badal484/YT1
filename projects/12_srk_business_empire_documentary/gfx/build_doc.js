const fs=require('fs');const [,,name,scenes,dur]=process.argv;
const tl=JSON.parse(fs.readFileSync('../build/doc_tl.json'));
const titles=['The ₹7,300 Cr Question','Pehli Galti','Fee vs Owner','Red Chillies VFX','KKR Masterstroke','Silent Pillars','The Dark Side','The Ripple Effect','4 Wealth Rules'];
const marks=[0,...['#CH2','#CH3','#CH4','#CH5','#CH6','#CH7','#CH8','#CH9'].map(k=>tl.segs.find(s=>s.id===k).start),tl.duration];
const chapters=titles.map((t,i)=>({t,s:marks[i],e:marks[i+1]}));
const cfg={name,chapters,fadeOut:dur?+dur-.5:null};
const br=JSON.parse(fs.readFileSync(`../build/${name}_br.json`));
let s=fs.readFileSync('doc_template.html','utf8').replace('/*CFG*/',JSON.stringify(cfg)).replace('/*TIMELINE*/',()=>JSON.stringify(tl)).replace('/*BROLL*/',()=>JSON.stringify(br)).replace('/*SCENES*/',()=>fs.readFileSync(scenes,'utf8'));
fs.writeFileSync(`${name}.html`,s);console.log('built',name,s.length);
