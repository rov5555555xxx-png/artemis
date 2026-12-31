// use after helpers.js + the part of main.js before scene 1, then shotc.js
// covers 1:1, safe frame x 112–968, y 268–973 (of 1080)
const TT=(sc,a,b,d=0)=>[[a,'#fff',100,370+d],[b,'#FFD766',102,492+d]].forEach(([t,c,fs,y])=>A(sc,`<text class="fit" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${c}" stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round" xml:space="preserve">${t}</text>`,{x:540,y}));
const CV=(i,f)=>scene({s:i*10,e:i*10+10,cam:[[0,1,540,540],[99,1,540,540]],caps:[],build:f});
const jarC=w=>`<image href="jar.png" x="${-w/2}" y="${-w*JR/2}" width="${w}" height="${w*JR}" style="filter:drop-shadow(0 0 1.5px rgba(255,255,255,.6)) drop-shadow(0 10px 12px rgba(0,0,0,.55))"/>`;
const T=(t,fs,c,y)=>`<text y="${y}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${c}">${t}</text>`;
const tagc=(a,n,bg,fg)=>`<g ${SH}><rect x="-140" y="-138" width="280" height="276" rx="34" fill="${bg}" ${K6}/></g>${T(a,52,fg,-60)}${T(n,150,fg,62)}${T('มก.',52,fg,110)}`;
CV(0,sc=>{TT(sc,'ซิงค์กระปุกเดียวกัน','ทำไมเลขไม่ตรงกัน ?');A(sc,jarC(222),{x:540,y:766});A(sc,tagc('หน้าปก','15',CRM,INK),{x:264,y:766});A(sc,tagc('ด้านหลัง','75',RED,'#fff'),{x:816,y:766})});
CV(1,sc=>{TT(sc,'ซิงค์ 75 มก.','เยอะเกินไปไหม ?');const W=820,H=386,k=W/912,px=743*k-W/2,py=393*k-H/2-34*k;
 A(sc,`<g ${SH}><rect x="${-W/2-10}" y="${-H/2-10}" width="${W+20}" height="${H+20}" rx="28" fill="#fff"/></g><clipPath id="cb"><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="20"/></clipPath><image href="box1.jpg" x="${-W/2}" y="${-H/2-34*k}" width="${W}" height="${560*k}" preserveAspectRatio="none" clip-path="url(#cb)"/><ellipse cx="${px}" cy="${py}" rx="92" ry="42" fill="none" stroke="${RED}" stroke-width="13" transform="rotate(-3 ${px} ${py})"/>`,{x:540,y:762})});
CV(2,sc=>{TT(sc,'ไม่ควรกินเกิน 40 มก.','แต่ฉลากเขียน 75 ?!');A(sc,`<g ${SH}><circle r="186" fill="#fff" ${K6}/></g><circle r="154" fill="none" stroke="${RED}" stroke-width="42"/>${T('40',178,INK,42)}${T('มก.',58,INK,98)}`,{x:312,y:766});
 A(sc,jarC(222),{x:768,y:762});A(sc,`<g ${SH}><rect x="-168" y="-62" width="336" height="124" rx="30" fill="${RED}" stroke="#fff" stroke-width="9"/></g>${T('75 มก.',96,'#fff',34)}`,{x:776,y:846,r:-5})});
CV(3,sc=>{TT(sc,'ใน 75 มก. นี้','เป็นซิงค์แค่เท่าไหร่ ?',16);const W=836;
 A(sc,`<g ${SH}><rect x="${-W/2}" y="-88" width="${W}" height="176" rx="34" fill="${CRM}" ${K6}/></g><path d="M${-W/2+W*.2} -88H${-W/2+34}Q${-W/2} -88 ${-W/2} -54V54Q${-W/2} 88 ${-W/2+34} 88H${-W/2+W*.2}Z" fill="${GLD}" ${K6}/><g transform="translate(${-W/2+W*.1} 0)">${T('?',140,INK,50)}</g><g transform="translate(${W*.1} 0)">${T('แล้วที่เหลือคืออะไร',68,INK,24)}</g>`,{x:540,y:830});
 A(sc,`<path d="M${-W/2} 0V-34H${W/2}V0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>${txt('75 มก.',96,'#FF6B5E',16,-58)}`,{x:540,y:722})});

buildAll();if(location.hash==="#safe")$("safe").style.display="block";window.render(0);
