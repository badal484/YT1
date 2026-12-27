import fs from 'fs';import {geoNaturalEarth1,geoPath} from 'd3-geo';import {feature} from 'topojson-client';
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json'));
const land=feature(w,w.objects.countries);const pr=geoNaturalEarth1().fitSize([1800,940],land);const p=geoPath(pr);
const paths=land.features.filter(f=>f.properties.name!=='Antarctica').map(f=>`<path d="${p(f)}" data-n="${f.properties.name}"/>`).join('');
const pins={Kolkata:[88.36,22.57],Trinidad:[-61.22,10.65],AbuDhabi:[54.37,24.45],LosAngeles:[-118.24,34.05],Mumbai:[72.88,19.08],Dubai:[55.27,25.2],London:[-0.13,51.5]};
const P={};for(const k in pins)P[k]=pr(pins[k]).map(v=>Math.round(v));
fs.writeFileSync('../assets/world.json',JSON.stringify({w:1800,h:940,paths,pins:P}));console.log(P);
