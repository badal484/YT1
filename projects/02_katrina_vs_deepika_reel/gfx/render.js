const {chromium}=require('playwright');const {spawn}=require('child_process');
const FPS=30;const [,,wi,wn,dur]=process.argv;const W=+wi,NW=+wn,D=+dur;
const total=Math.ceil(D*FPS);const per=Math.ceil(total/NW);const f0=W*per,f1=Math.min(total,f0+per);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>document.fonts.ready);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p',`/home/user/v2/build/part${W}.mp4`]);
for(let f=f0;f<f1;f++){await p.evaluate(async t=>await window.render(t),f/FPS);const buf=await p.screenshot({type:'jpeg',quality:93});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(W===0&&f%150===0)console.log('frame',f,'/',f1);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',W)})();
