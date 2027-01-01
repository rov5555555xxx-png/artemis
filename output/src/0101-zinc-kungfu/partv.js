// node part.js out.mp4 f0 f1 : render frames [f0,f1) at 2160x2160
const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{const [,,out,a,b]=process.argv;const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:2});
await p.goto('file://'+process.cwd()+'/'+process.argv[5]+'');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','veryfast','-threads','2',out],{stdio:['pipe','inherit','inherit']});
for(let i=+a;i<+b;i++){await p.evaluate(t=>render(t),i/30);const f=await p.screenshot({type:'jpeg',quality:95});if(!ff.stdin.write(f))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close();console.log('done',out)})();
