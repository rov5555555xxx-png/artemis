const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:2});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/cover.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
for(let i=0;i<4;i++){await p.evaluate(t=>{render(t);document.querySelectorAll('.fit').forEach(e=>{const w=e.getBBox().width;if(w>826&&!e.dataset.f){e.setAttribute('font-size',e.getAttribute('font-size')*826/w);e.dataset.f=1}})},i*10+5);
await p.screenshot({path:`cv${i+1}.png`})}await b.close()})()
