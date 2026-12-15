window.cover=function(){
 document.getElementById('cap').innerHTML='';document.getElementById('rfb').setAttribute('stdDeviation',0);
 let s=darkBase();
 s+=`<ellipse cx="400" cy="1110" rx="300" ry="340" fill="#FF8A8A" opacity=".12" filter="url(#b40)"/><g transform="translate(400 1430) scale(0.92)">${man({expr:'pain',pose:'belly',t:0.3})}</g>`;
 s+=`<g transform="translate(400 820)">${[0,1,2].map(i=>`<path d="M${-60+i*45} -10 l12 -16 l12 16 l12 -16" fill="none" stroke="${RD}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
 s+=`<ellipse cx="1080" cy="1150" rx="280" ry="320" fill="#B8FFD6" opacity=".16" filter="url(#b40)"/>`+bottle(1080,1425,560);
 s+=`<g transform="translate(1080 790) rotate(-4)"><rect x="-245" y="-62" width="490" height="124" rx="62" fill="#000" opacity=".3" transform="translate(0 10)"/><rect x="-245" y="-62" width="490" height="124" rx="62" fill="${GR}"/>${txt(-30,22,'เปลี่ยนมาตัวนี้',58,'#fff')}<g transform="translate(190 0)"><circle r="34" fill="#0F6B37"/><path d="M-15 1 L-4 12 L17 -11" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
 s+=`<g transform="translate(745 1130)"><path d="M-40 0 H34 M6 -30 L38 0 L6 30" fill="none" stroke="${GR}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 document.getElementById('scene').innerHTML=s;
 const ov=document.createElement('div');ov.style.cssText='position:absolute;left:0;top:345px;width:1440px;text-align:center;font-family:K;font-weight:900;line-height:1.05';
 ov.innerHTML=`<div style="font-size:116px;color:#fff;text-shadow:0 8px 0 #0A0D1E,0 0 30px rgba(0,0,0,.6)">กินแมกนีเซียมแล้ว</div><div style="display:inline-block;margin-top:14px;font-size:170px;color:#fff;background:${RD};border-radius:34px;padding:0 46px 16px;transform:rotate(-2deg);box-shadow:0 14px 0 #7A1420,0 20px 40px rgba(0,0,0,.5)">ท้องเสีย?</div>`;
 document.body.appendChild(ov)}
