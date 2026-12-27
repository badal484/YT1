import {spring} from 'remotion';import tl from './data/short2_timeline.json';import env from './data/audio_envelope_1.10x.json';
export const FPS=30;export const L=tl.lines;export const W=tl.words;export const END=+(L[L.length-1].e+1.3).toFixed(2);
export const cl=(v:number,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const P=(t:number,t0:number,d:number)=>cl((t-t0)/d);
export const eo=(x:number)=>1-Math.pow(1-x,3);export const eio=(x:number)=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
export const lerp=(a:number,b:number,p:number)=>a+(b-a)*p;
export const norm=(s:string)=>s.toLowerCase().replace(/[^a-z0-9₹%+-]/g,'');
export const wt=(i:number,w:string,n=0)=>{const c=W.filter(x=>x.line===i&&norm(x.w).startsWith(w.toLowerCase()));return c[n]?c[n].s:L[i].s;};
export const sp=(t:number,t0:number,cfg:any={})=>t<t0?0:spring({frame:(t-t0)*FPS,fps:FPS,config:{damping:14,stiffness:180,mass:1,...cfg}});
export const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
export const amp=(t:number)=>{const i=Math.floor(t*30);return env.rms[Math.max(0,Math.min(env.rms.length-1,i))]||0;};
// ---- key beats (1.10x) ----
export const T={
  open:wt(0,'open'), hacker:wt(1,'hacker'), pause1:L[1].e, dec:wt(2,'december'), s1end:L[2].e+0.12,
  simple:wt(3,'simple'), d300:wt(3,'300'), prime:wt(3,'prime'), mult:wt(3,'multiply'), d600:wt(3,'600'), bana:wt(3,'bana'),
  duniya:wt(4,'bank'), phone:wt(5,'aapka'), lock:wt(5,'lock'), taala:wt(6,'par'), todna:wt(6,'todna'), jismein:wt(7,'jismein'), lakhon:wt(7,'lakhon'), s2end:L[7].e+0.15,
  twist:wt(8,'par'), future:wt(8,'future'), quantum:wt(8,'quantum'), minutes:wt(8,'minutes'), tod:wt(8,'tod'), bologe:wt(9,'aap'), nahi:wt(9,'nahi'),
  nsaLine:L[10].s, nsa:wt(10,'nsa'), harvest:wt(11,'harvest'), decrypt:wt(11,'decrypt'), matlab:wt(12,'matlab'), defence:wt(12,'defence'), banking:wt(12,'banking'), sensitive:wt(12,'sensitive'), chura:wt(12,'chura'), ten:wt(12,'10'), khol:wt(12,'khol'), s3end:L[12].e+0.15,
  password:wt(13,'password'), badal:wt(13,'badal'), medical:wt(14,'medical'), biometric:wt(14,'biometric'), secrets:wt(14,'secrets'), wahi:wt(14,'wahi'), pause2:L[14].e,
  isliye:L[15].s, pq:wt(15,'post-quantum'), shift:wt(15,'shift'),
};
export const SCENES=[['hook',0,T.s1end],['rsa',T.s1end,T.s2end],['quantum',T.s2end,T.nsaLine-0.1],['doc',T.nsaLine-0.1,T.matlab-0.1],['vault',T.matlab-0.1,T.s3end],['bio',T.s3end,T.pause2],['final',T.pause2,END]] as [string,number,number][];
