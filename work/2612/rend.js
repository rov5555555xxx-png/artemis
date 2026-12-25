const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{const [,,out,a,b]=process.argv;const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:2});
 p.on('pageerror',e=>console.log('ERR',''+e));await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-preset','veryfast',out],{stdio:['pipe','inherit','inherit']});
 for(let i=+a;i<+b;i++){await p.evaluate(t=>{render(t);return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},i/30);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close();})();
