import {bundle} from '@remotion/bundler';import {renderStill,selectComposition} from '@remotion/renderer';import path from 'path';
const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts')});
const be='/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
for(const v of (process.argv[2]||"1,2,3").split(",").map(Number)){const inputProps={v};const composition=await selectComposition({serveUrl,id:'Thumb',inputProps,browserExecutable:be,chromiumOptions:{gl:'angle'}});
 await renderStill({composition,serveUrl,output:`build/thumb/bg${v}.png`,frame:0,inputProps,browserExecutable:be,scale:1,chromiumOptions:{gl:'angle'},timeoutInMilliseconds:180000});console.log('bg',v);}
