import {bundle} from '@remotion/bundler';import {renderStill,selectComposition} from '@remotion/renderer';import path from 'path';
const [,,times,outdir,guides,scale]=process.argv;
const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts')});
const be='/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const inputProps={guides:false,clean:true};
const composition=await selectComposition({serveUrl,id:'Short2',inputProps,browserExecutable:be,chromiumOptions:{gl:'angle'}});
for(const ts of times.split(',')){const [n,t]=ts.includes('=')?ts.split('='):[ts,ts];
 const s=Date.now();await renderStill({composition,serveUrl,output:`${outdir}/${n}.png`,frame:Math.round(+t*30),inputProps,browserExecutable:be,scale:+(scale||0.5),chromiumOptions:{gl:'angle'},timeoutInMilliseconds:120000});console.log(n,Date.now()-s,'ms');}
