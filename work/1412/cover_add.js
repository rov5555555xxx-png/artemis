window.cover=function(){
 document.getElementById('cap').innerHTML='';document.getElementById('rfb').setAttribute('stdDeviation',0);
 let s=roomNight(2.6);
 s+=`<rect width="1440" height="1440" fill="#0A0D1E" opacity=".35"/>`;
 s+=`<ellipse cx="450" cy="1100" rx="380" ry="420" fill="#8FA8FF" opacity=".16" filter="url(#b40)"/>`;
 s+=`<g transform="translate(450 1410) scale(0.8)">${man({expr:'pain',pose:'belly',t:0.3})}</g>`;
 s+=`<g transform="translate(450 850)">${[0,1,2].map(i=>`<path d="M${-60+i*45} -10 l12 -16 l12 16 l12 -16" fill="none" stroke="${RD}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
 s+=`<g transform="translate(660 900)"><circle r="62" fill="#fff" filter="url(#ds)"/>${txt(0,34,'?',96,NV)}</g>`;
 s+=`<ellipse cx="1060" cy="1120" rx="260" ry="320" fill="#FFE9B0" opacity=".22" filter="url(#b40)"/>`+bottle(1060,1410,560);
 s+=`<g transform="translate(1060 800) rotate(-4)">${chip('ทางแก้?',54,YL,NV,250)}</g>`;
 document.getElementById('scene').innerHTML=s;
 const ov=document.createElement('div');ov.style.cssText='position:absolute;left:0;top:360px;width:1440px;text-align:center;font-family:K;font-weight:900;line-height:1.05';
 ov.innerHTML=`<div style="font-size:112px;color:#fff;-webkit-text-stroke:0;text-shadow:0 8px 0 #0A0D1E,0 0 30px rgba(0,0,0,.6)">กินแมกนีเซียมแล้ว</div><div style="display:inline-block;margin-top:18px;font-size:176px;color:#fff;background:${RD};border-radius:34px;padding:0 44px 18px;transform:rotate(-2deg);box-shadow:0 14px 0 #7A1420,0 20px 40px rgba(0,0,0,.5)">ท้องเสีย?</div>`;
 document.body.appendChild(ov)}
