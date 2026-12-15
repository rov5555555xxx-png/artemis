function plainJar(){return `<ellipse cx="0" cy="4" rx="90" ry="14" fill="#000" opacity=".4" filter="url(#b8)"/><rect x="-66" y="-250" width="132" height="44" rx="10" fill="#9AA1AE"/><rect x="-84" y="-212" width="168" height="214" rx="30" fill="#6E7482"/><rect x="-84" y="-160" width="168" height="110" fill="#C9CED8"/>${txt(0,-92,'Mg',46,'#5A606C')}${txt(0,-58,'ทั่วไป',30,'#5A606C')}<rect x="-70" y="-200" width="18" height="180" rx="9" fill="#fff" opacity=".18"/>`}
window.cover=function(){
 document.getElementById('cap').innerHTML='';document.getElementById('rfb').setAttribute('stdDeviation',0);
 let s=roomNight(2.6);
 s+=`<rect width="1440" height="1440" fill="#0A0D1E" opacity=".45"/>`;
 // panels
 s+=`<rect x="30" y="680" width="660" height="740" rx="40" fill="#151B36" opacity=".94"/><rect x="750" y="680" width="660" height="740" rx="40" fill="#151B36" opacity=".94"/><rect x="30" y="680" width="660" height="740" rx="40" fill="${RD}" opacity=".13"/><rect x="30" y="680" width="660" height="740" rx="40" fill="none" stroke="${RD}" stroke-width="5" opacity=".7"/>`;
 s+=`<rect x="750" y="680" width="660" height="740" rx="40" fill="${GR}" opacity=".12"/><rect x="750" y="680" width="660" height="740" rx="40" fill="none" stroke="${GR}" stroke-width="5" opacity=".75"/>`;
 // left: problem
 s+=`<g transform="translate(225 1395) scale(0.8)">${man({expr:'pain',pose:'belly',t:0.3})}</g>`;
 s+=`<g transform="translate(225 855)">${[0,1,2].map(i=>`<path d="M${-60+i*45} -10 l12 -16 l12 16 l12 -16" fill="none" stroke="${RD}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
 s+=`<g transform="translate(525 1395) scale(1.3)">${plainJar()}</g><g transform="translate(525 1165)">${cross(62)}</g>`;
 // right: solution
 s+=`<ellipse cx="1080" cy="1090" rx="280" ry="330" fill="#B8FFD6" opacity=".16" filter="url(#b40)"/>`+bottle(1080,1400,620);
 // arrow between panels
 s+=`<g transform="translate(720 1060)"><circle r="44" fill="${GR}" filter="url(#ds)"/><path d="M-18 0 H16 M2 -16 L18 0 L2 16" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 document.getElementById('scene').innerHTML=s;
 const ov=document.createElement('div');ov.style.cssText='position:absolute;left:0;top:0;width:1440px;height:1440px;font-family:K;font-weight:900;line-height:1.05';
 const box=(cx,txt_,bg,sh,fg,rot,extra)=>`<div style="position:absolute;left:${cx}px;top:520px;transform:translate(-50%,0) rotate(${rot}deg);white-space:nowrap;display:flex;align-items:center;font-size:120px;color:${fg};background:${bg};border-radius:30px;padding:0 40px 14px;box-shadow:0 12px 0 ${sh},0 20px 40px rgba(0,0,0,.5)"><span>${txt_}</span>${extra?`<span style="display:inline-block;width:40px"></span>`+extra:''}</div>`;
 ov.innerHTML=`<div style="position:absolute;left:0;top:350px;width:1440px;text-align:center;font-size:104px;color:#fff;text-shadow:0 8px 0 #0A0D1E,0 0 30px rgba(0,0,0,.6)">แมกนีเซียมตัวไหน<span style="color:${YL}">ไม่ท้องเสีย?</span></div>`
  +box(360,'ทั่วไป',RD,'#7A1420','#fff',-2,`<svg width="96" height="96" viewBox="-50 -50 100 100" style="position:static;flex:none;margin-top:12px"><circle r="46" fill="#7A1420"/><path d="M-17 -17 L17 17 M17 -17 L-17 17" stroke="#fff" stroke-width="12" stroke-linecap="round"/></svg>`)+box(1080,'ตัวนี้',GR,'#0F6B37','#fff',2,`<svg width="96" height="96" viewBox="-50 -50 100 100" style="position:static;flex:none;margin-top:12px"><circle r="46" fill="#0F6B37"/><path d="M-22 1 L-6 17 L24 -15" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
 document.body.appendChild(ov)}
