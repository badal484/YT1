import {bundle} from '@remotion/bundler';import {renderStill,selectComposition} from '@remotion/renderer';import path from 'path';
const [,,comp,times,outdir,guides]=process.argv;
const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts')});
const be='/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const inputProps={vfx:comp==='ShortB',guides:guides==='1'};
const composition=await selectComposition({serveUrl,id:comp,inputProps,browserExecutable:be});
for(const ts of times.split(',')){const [n,t]=ts.includes('=')?ts.split('='):[ts,ts];
 await renderStill({composition,serveUrl,output:`${outdir}/${n}.png`,frame:Math.round(+t*30),inputProps,browserExecutable:be,scale:outdir.includes('previews')?1:0.5,chromiumOptions:{gl:'swangle'}});}
console.log('done');
