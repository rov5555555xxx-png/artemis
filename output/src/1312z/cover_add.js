window.cover=function(){
 render(0.5);document.getElementById('cap').innerHTML='';document.getElementById('jar').innerHTML='';
 let s='';
 // left: clock + body with question
 s+=`<g transform="translate(400 1040) scale(0.78)">${BODY}${ZP.map(([x,y,ph])=>`<g transform="translate(${x} ${y})">${zn(11,.95)}</g>`).join('')}</g>`;
 s+=`<g transform="translate(190 830)"><circle r="92" fill="#fff" stroke="${NV}" stroke-width="10" filter="url(#ds)"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<path d="M0 -76 V${i%3?-68:-62}" stroke="${NV}" stroke-width="${i%3?4:7}" stroke-linecap="round" transform="rotate(${i*30})"/>`).join('')}<path d="M0 0 L-30 -26" stroke="${NV}" stroke-width="11" stroke-linecap="round"/><path d="M0 0 L40 -42" stroke="${BL}" stroke-width="9" stroke-linecap="round"/><circle r="10" fill="${RD}"/></g>`;
 s+=`<g transform="translate(590 820)"><circle r="78" fill="#fff" filter="url(#ds)"/>${txt(0,44,'?',130,BL)}</g>`;
 // right: jar
 const h=560,w=h*AR,cx=1070,base=1400;
 s+=`<ellipse cx="${cx}" cy="1100" rx="260" ry="300" fill="#fff" opacity=".7" filter="url(#b30)"/><ellipse cx="${cx}" cy="${base-5}" rx="${w*0.47}" ry="12" fill="#3A2E24" opacity=".42" filter="url(#b6)"/><image href="jar.png" x="${cx-w/2}" y="${base-h}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
 s+=`<g transform="translate(${cx} 810) rotate(-3)">${chip('อยู่ได้ 6 ชม.',50,GR,'#fff',340)}</g>`;
 document.getElementById('fx').innerHTML=s;
 const ov=document.createElement('div');ov.style.cssText='position:absolute;left:0;top:340px;width:1440px;text-align:center;font-family:K;font-weight:900;line-height:1.05;color:#1B2A4A';
 const H=window.HL||['ซิงค์ที่อยู่ได้นาน','ดียังไง?',BL,'#1A4F99',180];
 ov.innerHTML=`<div style="font-size:118px;text-shadow:0 6px 0 #fff,0 0 30px rgba(255,255,255,.9)">${H[0]}</div><div style="display:inline-block;margin-top:16px;font-size:${H[4]}px;color:#fff;background:${H[2]};border-radius:34px;padding:0 48px 16px;transform:rotate(-2deg);box-shadow:0 14px 0 ${H[3]},0 20px 40px rgba(27,42,74,.3)">${H[1]}</div>`;
 document.body.appendChild(ov)}
