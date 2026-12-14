function plainJar(){return `<ellipse cx="0" cy="4" rx="90" ry="14" fill="#000" opacity=".4" filter="url(#b8)"/><rect x="-66" y="-250" width="132" height="44" rx="10" fill="#9AA1AE"/><rect x="-84" y="-212" width="168" height="214" rx="30" fill="#6E7482"/><rect x="-84" y="-160" width="168" height="110" fill="#C9CED8"/>${txt(0,-92,'Mg',46,'#5A606C')}${txt(0,-58,'ทั่วไป',30,'#5A606C')}<rect x="-70" y="-200" width="18" height="180" rx="9" fill="#fff" opacity=".18"/>`}
window.cover=function(){
 document.getElementById('cap').innerHTML='';document.getElementById('rfb').setAttribute('stdDeviation',0);
 let s=roomNight(2.6);
 s+=`<rect width="1440" height="1440" fill="#0A0D1E" opacity=".35"/>`;
 s+=`<ellipse cx="330" cy="1110" rx="330" ry="380" fill="#8FA8FF" opacity=".14" filter="url(#b40)"/>`;
 s+=`<g transform="translate(250 1410) scale(0.74)">${man({expr:'pain',pose:'belly',t:0.3})}</g>`;
 s+=`<g transform="translate(250 900)">${[0,1,2].map(i=>`<path d="M${-60+i*45} -10 l12 -16 l12 16 l12 -16" fill="none" stroke="${RD}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
 s+=`<g transform="translate(500 1400) scale(0.95)">${plainJar()}</g><g transform="translate(500 1240)">${cross(46)}</g>`;
 s+=`<g transform="translate(705 1130)"><path d="M-46 0 H40 M8 -36 L46 0 L8 36" fill="none" stroke="${GR}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 s+=`<ellipse cx="1080" cy="1120" rx="270" ry="330" fill="#FFE9B0" opacity=".26" filter="url(#b40)"/>`+bottle(1080,1410,560);
 s+=`<g transform="translate(1080 800) rotate(-3)">${chip('ทางแก้',54,GR,'#0E2A1A',260)}<g transform="translate(-130 -6)">${check(36)}</g></g>`;
 document.getElementById('scene').innerHTML=s;
 const ov=document.createElement('div');ov.style.cssText='position:absolute;left:0;top:360px;width:1440px;text-align:center;font-family:K;font-weight:900;line-height:1.05';
 ov.innerHTML=`<div style="font-size:112px;color:#fff;text-shadow:0 8px 0 #0A0D1E,0 0 30px rgba(0,0,0,.6)">กินแมกนีเซียมแล้ว</div><div style="display:inline-block;margin-top:18px;font-size:176px;color:#fff;background:${RD};border-radius:34px;padding:0 44px 18px;transform:rotate(-2deg);box-shadow:0 14px 0 #7A1420,0 20px 40px rgba(0,0,0,.5)">ท้องเสีย?</div>`;
 document.body.appendChild(ov)}
