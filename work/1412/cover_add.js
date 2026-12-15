window.cover=function(){
 document.getElementById('cap').innerHTML='';document.getElementById('rfb').setAttribute('stdDeviation',0);
 let s=darkBase();
 s+=`<ellipse cx="720" cy="1090" rx="420" ry="380" fill="#FFE9B0" opacity=".22" filter="url(#b40)"/>`+bottle(720,1425,660);
 s+=`<ellipse cx="290" cy="1130" rx="240" ry="300" fill="#FF8A8A" opacity=".10" filter="url(#b40)"/><g transform="translate(280 1425) scale(0.74)">${man({expr:'pain',pose:'belly',t:0.3})}</g>`;
 s+=`<g transform="translate(280 920)">${[0,1,2].map(i=>`<path d="M${-60+i*45} -10 l12 -16 l12 16 l12 -16" fill="none" stroke="${RD}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
 s+=`<g transform="translate(1110 960) rotate(-6)"><rect x="-150" y="-62" width="300" height="124" rx="62" fill="#000" opacity=".3" transform="translate(0 10)"/><rect x="-150" y="-62" width="300" height="124" rx="62" fill="${GR}"/>${txt(-22,24,'ตัวนี้',66,'#fff')}<g transform="translate(92 0)"><circle r="34" fill="#0F6B37"/><path d="M-15 1 L-4 12 L17 -11" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
 document.getElementById('scene').innerHTML=s;
 const ov=document.createElement('div');ov.style.cssText='position:absolute;left:0;top:345px;width:1440px;text-align:center;font-family:K;font-weight:900;line-height:1.05';
 ov.innerHTML=`<div style="font-size:120px;color:#fff;text-shadow:0 8px 0 #0A0D1E,0 0 30px rgba(0,0,0,.6)">แมกนีเซียมตัวไหน</div><div style="display:inline-block;margin-top:16px;font-size:170px;color:#1A1A2E;background:${YL};border-radius:34px;padding:0 46px 16px;transform:rotate(-2deg);box-shadow:0 14px 0 #A07800,0 20px 40px rgba(0,0,0,.5)">ไม่ท้องเสีย?</div>`;
 document.body.appendChild(ov)}
