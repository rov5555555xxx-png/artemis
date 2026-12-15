function plainJar(){return `<ellipse cx="0" cy="4" rx="90" ry="14" fill="#000" opacity=".4" filter="url(#b8)"/><rect x="-66" y="-250" width="132" height="44" rx="10" fill="#9AA1AE"/><rect x="-84" y="-212" width="168" height="214" rx="30" fill="#6E7482"/><rect x="-84" y="-160" width="168" height="110" fill="#C9CED8"/>${txt(0,-92,'Mg',46,'#5A606C')}${txt(0,-58,'ตัวเดิม',30,'#5A606C')}`}
window.cover=function(){
 document.getElementById('cap').innerHTML='';document.getElementById('rfb').setAttribute('stdDeviation',0);
 let s=`<g filter="url(#b8)">${roomDay(30)}</g><rect width="1440" height="1440" fill="#FFF6E6" opacity=".25"/><ellipse cx="720" cy="1120" rx="640" ry="420" fill="#fff" opacity=".55" filter="url(#b40)"/>`;
 s+=`<g transform="translate(450 1430) scale(0.92)">${man({expr:'happy',pose:'belly',t:0})}</g>`;
 s+=``+bottle(1000,1425,620);
 s+=`<g transform="translate(1210 860) rotate(-6)"><rect x="-150" y="-62" width="300" height="124" rx="62" fill="#000" opacity=".3" transform="translate(0 10)"/><rect x="-150" y="-62" width="300" height="124" rx="62" fill="${GR}"/>${txt(-22,22,'ตัวนี้',58,'#fff')}<g transform="translate(92 0)"><circle r="34" fill="#0F6B37"/><path d="M-15 1 L-4 12 L17 -11" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
 document.getElementById('scene').innerHTML=s;
 const ov=document.createElement('div');ov.style.cssText='position:absolute;left:0;top:345px;width:1440px;text-align:center;font-family:K;font-weight:900;line-height:1.05';
 ov.innerHTML=`<div style="font-size:116px;color:#1A2340;text-shadow:0 6px 0 #fff,0 0 26px rgba(255,255,255,.95)">แมกนีเซียมที่กินแล้ว</div><div style="display:inline-block;margin-top:14px;font-size:170px;color:#fff;background:${GR};border-radius:34px;padding:0 46px 16px;transform:rotate(-2deg);box-shadow:0 14px 0 #0F6B37,0 20px 40px rgba(0,0,0,.5)">สบายท้อง</div>`;
 document.body.appendChild(ov)}
