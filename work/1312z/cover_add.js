window.cover=function(){
 render(0.5);document.getElementById('cap').innerHTML='';document.getElementById('jar').innerHTML='';
 let s='';
 // left: generic old curve card
 let g=graph(0,{old:8,oldC:GY,oldF:'url(#gry)',band:[4,8,RD,1]});
 g+=`<g transform="translate(${hx(6)} ${vy(.5)})">${chip('หมด',64,RD,'#fff',190)}</g>`;
 s+=`<g transform="translate(380 1080) scale(0.5)">${g}</g>`;
 s+=`<g transform="translate(380 880)">${chip('ซิงค์ทั่วไป',46,GY,'#fff',290)}</g>`;
 // arrow
 s+=`<g transform="translate(745 1080)"><path d="M-46 0 H40 M8 -36 L46 0 L8 36" fill="none" stroke="${GR}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 // right: jar
 const h=560,w=h*AR,cx=1070,base=1400;
 s+=`<ellipse cx="${cx}" cy="1100" rx="260" ry="300" fill="#fff" opacity=".7" filter="url(#b30)"/><ellipse cx="${cx}" cy="${base-5}" rx="${w*0.47}" ry="12" fill="#3A2E24" opacity=".42" filter="url(#b6)"/><image href="jar.png" x="${cx-w/2}" y="${base-h}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
 s+=`<g transform="translate(${cx} 810) rotate(-3)">${chip('อยู่ได้ 6 ชม.',50,GR,'#fff',340)}<g transform="translate(-170 -10)">${check(34)}</g></g>`;
 document.getElementById('fx').innerHTML=s;
 const ov=document.createElement('div');ov.style.cssText='position:absolute;left:0;top:350px;width:1440px;text-align:center;font-family:K;font-weight:900;line-height:1.05;color:#1B2A4A';
 ov.innerHTML=`<div style="font-size:116px;text-shadow:0 6px 0 #fff,0 0 30px rgba(255,255,255,.9)">ซิงค์ที่กินอยู่</div><div style="display:inline-block;margin-top:16px;font-size:150px;color:#fff;background:${RD};border-radius:34px;padding:0 40px 16px;transform:rotate(-2deg);box-shadow:0 14px 0 #8E1F24,0 20px 40px rgba(27,42,74,.3)">หมดใน 2-3 ชม.?</div>`;
 document.body.appendChild(ov)}
