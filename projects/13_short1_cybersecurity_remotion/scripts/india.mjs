import fs from 'fs';import {feature} from 'topojson-client';import {geoMercator,geoPath} from 'd3-geo';
const topo=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const fc=feature(topo,topo.objects.countries);const ind=fc.features.find(f=>f.id==='356');
const pr=geoMercator().fitSize([760,820],ind);const p=geoPath(pr);
const cities={Mumbai:[72.88,19.08],Delhi:[77.21,28.61],Bengaluru:[77.59,12.97],Kolkata:[88.36,22.57],Chennai:[80.27,13.08],Hyderabad:[78.49,17.39]};
const pins=Object.fromEntries(Object.entries(cities).map(([k,v])=>[k,pr(v).map(n=>+n.toFixed(1))]));
fs.writeFileSync('src/data/india.json',JSON.stringify({w:760,h:820,d:p(ind),pins}));console.log('ok',p(ind).length,pins);
