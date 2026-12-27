import * as THREE from 'three';
export const fontsReady=()=>(typeof document!=='undefined'?document.fonts.ready:Promise.resolve());
const mk=(w:number,h:number,draw:(g:CanvasRenderingContext2D)=>void)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d')!;draw(g);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;};
const R=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
export const digitsTex=(seed:number,col:string,rows=60,cols=20)=>mk(cols*36,rows*52,(g)=>{g.font="800 44px 'JetBrains Mono'";g.fillStyle=col;g.shadowColor=col;g.shadowBlur=10;
  for(let r=0;r<rows;r++){let s='';for(let c=0;c<cols;c++)s+=Math.floor(R(seed*999+r*31+c)*10);g.globalAlpha=0.55+0.45*R(seed+r);g.fillText(s,4,r*52+44);}});
export const qrTex=()=>mk(1024,1024,(g)=>{g.fillStyle='#ffffff';g.fillRect(0,0,1024,1024);const n=29,s=1024/(n+4);g.fillStyle='#07080B';
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const f=(x<8&&y<8)||(x>n-9&&y<8)||(x<8&&y>n-9);if(!f&&R(x*57+y*131)>0.52)g.fillRect((x+2)*s,(y+2)*s,s+0.5,s+0.5);}
  [[2,2],[n-5,2],[2,n-5]].forEach(([x,y])=>{g.fillRect(x*s,y*s,7*s,7*s);g.fillStyle='#fff';g.fillRect((x+1)*s,(y+1)*s,5*s,5*s);g.fillStyle='#07080B';g.fillRect((x+2)*s,(y+2)*s,3*s,3*s);});
  g.fillStyle='#fff';g.fillRect(392,392,240,240);g.fillStyle='#FFB800';g.font="900 120px 'Montserrat'";g.textAlign='center';g.fillText('₹20',512,555);});
export const labelTex=(text:string,col:string,w=1024,h=256,size=110,bg='rgba(7,8,11,0.0)')=>mk(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.font=`900 ${size}px 'Montserrat'`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.shadowColor=col;g.shadowBlur=24;g.fillText(text,w/2,h/2);});
export const monoTex=(text:string,col:string,w=1024,h=256,size=80)=>mk(w,h,(g)=>{g.font=`800 ${size}px 'JetBrains Mono'`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.shadowColor=col;g.shadowBlur=18;g.fillText(text,w/2,h/2);});
export const glowTex=(col:string)=>mk(256,256,(g)=>{const gr=g.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,col);gr.addColorStop(0.25,col+'88');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);});
export const steamTex=()=>mk(256,512,(g)=>{for(let i=0;i<40;i++){const x=128+Math.sin(i*0.6)*40*(i/40),y=500-i*12;const gr=g.createRadialGradient(x,y,0,x,y,30+i);gr.addColorStop(0,'rgba(255,255,255,0.10)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,256,512);}});
export const hoodTex=()=>mk(512,640,(g)=>{g.fillStyle='#000';g.strokeStyle='#FF2A3C';g.lineWidth=8;g.shadowColor='#FF2A3C';g.shadowBlur=30;g.beginPath();g.moveTo(256,30);g.bezierCurveTo(110,30,70,180,80,300);g.bezierCurveTo(85,380,120,430,150,460);g.lineTo(30,620);g.lineTo(482,620);g.lineTo(362,460);g.bezierCurveTo(392,430,427,380,432,300);g.bezierCurveTo(442,180,402,30,256,30);g.closePath();g.fill();g.stroke();
  g.shadowBlur=40;g.fillStyle='#FF2A3C';g.beginPath();g.arc(205,300,14,0,7);g.arc(307,300,14,0,7);g.fill();});
export const gridTex=(col:string)=>mk(512,512,(g)=>{g.strokeStyle=col;g.globalAlpha=0.7;g.lineWidth=2;for(let i=0;i<=512;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,512);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(512,i);g.stroke();}});
