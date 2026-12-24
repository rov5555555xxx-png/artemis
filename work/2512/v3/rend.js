// node rend.js stills <outdir> t... | node rend.js seg <from> <to> <out.mp4>
const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{const [,,mode,...a]=process.argv;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const p=await b.newPage({viewport:{width:1440,height:1440},deviceScaleFactor:1.5});p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>window.ready);await p.evaluate(()=>document.fonts.ready);
 if(mode==='stills'){for(const t of a.slice(1)){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`${a[0]}/m${t}.jpg`,type:'jpeg',quality:85,scale:'css'})}}
 else{const [from,to,out]=[+a[0],+a[1],a[2]];const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18',out],{stdio:['pipe','inherit','inherit']});
  for(let i=from;i<to;i++){await p.evaluate(t=>render(t),i/30);await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));const buf=await p.screenshot({type:'jpeg',quality:95});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if((i-from)%50==0)console.log(i)}
  ff.stdin.end();await new Promise(r=>ff.on('close',r))}
 await b.close()})();
