s=open('scenes.js').read();h=s[:s.index("scene({s:0,e:3.1")]
c=r'''
// covers 1:1, safe frame x 112–968, y 268–973 (of 1080)
const WH=(sc,t,fs,y)=>A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#fff" stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round" xml:space="preserve">${t.replace(/\[(.*?)\]/g,'<tspan fill="#FFD766">$1</tspan>')}</text>`,{x:540,y});
const CV=(i,f)=>scene({s:i*10,e:i*10+10,cam:[[0,1,540,540],[99,1,540,540]],caps:[],build:f});
const GS=(sc,L)=>L.forEach(([x,y,r,a,o])=>A(sc,`<g opacity="${o??1}">${gem(r)}</g>`,{x,y,r:a||0}));
const RC=(sc,L)=>L.forEach(([x,y])=>A(sc,cell(24),{x,y}));
// 1 zinc dropping out of the blood
CV(0,sc=>{glow(sc,540,700,340);WH(sc,'กินซิงค์ไปแค่ 2 ชม.',92,364);WH(sc,'[แล้วมันหายไปไหน ?]',98,486);
 A(sc,vessel(1500,190),{x:540,y:655});RC(sc,[[90,690],[330,620],[560,700],[800,625],[1010,690]]);
 GS(sc,[[190,640,40,-10],[440,672,40,12],[690,640,40,-6],[900,672,40,14]]);
 GS(sc,[[250,790,42,20],[380,850,40,-18],[520,800,44,8],[655,862,40,25],[790,798,42,-14],[300,922,36,30,.6],[480,930,34,-10,.5],[600,935,32,12,.35],[770,922,36,-24,.6]])});
// 2 same zinc, different time in the blood
CV(1,sc=>{WH(sc,'กินซิงค์เหมือนกัน',100,366);WH(sc,'[ทำไมอยู่ไม่เท่ากัน ?]',98,488);
 A(sc,vessel(1500,120),{x:540,y:594});RC(sc,[[60,578],[400,612],[690,574],[1010,610]]);GS(sc,[[545,588,32,-8],[850,600,32,14]]);
 A(sc,vessel(1500,196),{x:540,y:826});RC(sc,[[60,850],[1030,790]]);GS(sc,[[438,792,37,-8],[515,860,37,12],[592,792,37,20],[669,860,37,-14],[746,792,37,6]]);
 A(sc,pill('2 ชม.',BLU,'#fff',62,200),{x:220,y:594});A(sc,pill('6 ชม.',GLD,INK,84,256),{x:246,y:826});
 A(sc,`<image href="jar.png" x="-83" y="${-83*JR}" width="166" height="${166*JR}" style="filter:drop-shadow(0 10px 12px rgba(0,0,0,.55))"/>`,{x:880,y:814})});
// 3 real capsule photo
CV(2,sc=>{glow(sc,540,720,340);WH(sc,'เม็ดซิงค์แบบนี้',98,378);WH(sc,'[ทำไมข้างในเป็นเม็ดๆ ?]',88,484);
 A(sc,photo('cap1.jpg',780,400),{x:540,y:748});});
// 4 morning dose, is any left by evening
CV(3,sc=>{glow(sc,540,720,340);WH(sc,'กินซิงค์ตอนเช้า',104,368);WH(sc,'[ตอนเย็นยังเหลือไหม ?]',87,488);
 const f=`<ellipse cx="${BX-40}" cy="268" rx="13" ry="17" fill="${INK}"/><ellipse cx="${BX+52}" cy="268" rx="13" ry="17" fill="${INK}"/><circle cx="${BX-35}" cy="260" r="5" fill="#fff"/><circle cx="${BX+57}" cy="260" r="5" fill="#fff"/><path d="M${BX-20} 350Q${BX+4} 332 ${BX+28} 350" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
 A(sc,`<g transform="translate(328 530) scale(.72) translate(${-BX} -118)" ${SH}>${bodyS}${f}</g>`,{x:0,y:0});
 const b=A(sc,`<g transform="scale(.6)">${battery()}</g>`,{x:735,y:800});setBat(b.inner,.2,.11);b.fn=it=>setBat(it.inner,.2,.11);
 A(sc,pill('ซิงค์ในเลือด',CRM,INK,58,380),{x:735,y:640});});
'''
p=open('index.html').read();assert s in p
open('cover.html','w').write(p.replace(s,h+c))
