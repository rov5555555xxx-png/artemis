window.cover=function(){
 render(0.5);document.getElementById('cap').innerHTML='';document.getElementById('jar').innerHTML='';
 let s='';
 // left: two graphs compared
 const g1=graph(0,{old:8,oldC:GY,oldF:'url(#gry)'})+`<g transform="translate(250 -205)">${chip('ทั่วไป',84,GY,'#fff',320)}</g>`+`<g transform="translate(${hx(5.6)} ${vy(.55)})">${chip('หมดเร็ว',76,RD,'#fff',330)}</g>`;
 const g2=graph(0,{nw:8,vl:[6,GR,1]})+`<g transform="translate(-300 -215)">${chip('ตัวนี้',84,GR,'#fff',320)}</g>`+`<g transform="translate(${hx(3)} ${vy(.42)})">${chip('อยู่นาน 6 ชม.',70,GR,'#fff',470)}</g>`;
 s+=`<g transform="translate(395 935) scale(0.47)">${g1}</g><g transform="translate(395 1240) scale(0.47)">${g2}</g>`;
 // right: jar
 const h=560,w=h*AR,cx=1070,base=1400;
 s+=`<ellipse cx="${cx}" cy="1100" rx="260" ry="300" fill="#fff" opacity=".7" filter="url(#b30)"/><ellipse cx="${cx}" cy="${base-5}" rx="${w*0.47}" ry="12" fill="#3A2E24" opacity=".42" filter="url(#b6)"/><image href="jar.png" x="${cx-w/2}" y="${base-h}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
 s+=`<g transform="translate(${cx} 810) rotate(-3)">${chip('อยู่ได้ 6 ชม.',50,GR,'#fff',340)}</g>`;
 document.getElementById('fx').innerHTML=s;
 const ov=document.createElement('div');ov.style.cssText='position:absolute;left:0;top:340px;width:1440px;text-align:center;font-family:K;font-weight:900;line-height:1.05;color:#1B2A4A';
 const H=window.HL||['ซิงค์ที่อยู่ได้นานกว่า','ดีกว่ายังไง?',BL,'#1A4F99',170];
 ov.innerHTML=`<div style="font-size:118px;text-shadow:0 6px 0 #fff,0 0 30px rgba(255,255,255,.9)">${H[0]}</div><div style="display:inline-block;margin-top:16px;font-size:${H[4]}px;color:#fff;background:${H[2]};border-radius:34px;padding:0 48px 16px;transform:rotate(-2deg);box-shadow:0 14px 0 ${H[3]},0 20px 40px rgba(27,42,74,.3)">${H[1]}</div>`;
 document.body.appendChild(ov)}
