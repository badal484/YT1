const {chromium}=require('playwright');const {spawn}=require('child_process');
const FPS=30;const [,,name,wi,wn,dur]=process.argv;const WI=+wi,NW=+wn,D=+dur;const L=name==='long';
const total=Math.ceil(D*FPS);const per=Math.ceil(total/NW);const f0=WI*per,f1=Math.min(total,f0+per);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:L?1920:1080,height:L?1080:1920}});
await p.goto('file://'+__dirname+'/'+name+'.html');await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p',`/home/user/v11/build/${name}_part${WI}.mp4`]);
for(let f=f0;f<f1;f++){await p.evaluate(async t=>await window.render(t),f/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(WI===0&&f%300===0)console.log('frame',f,'/',f1);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',WI)})();
