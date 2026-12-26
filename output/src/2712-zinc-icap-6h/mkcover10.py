s=open('scenes.js').read();h=s[:s.index("scene({s:0,e:3.1")]
c=r'''
// ten covers 1:1, safe frame x 112–968, y 268–973 (of 1080). Titles are shrunk to fit by shotc10.js (.fit)
const TT=(sc,a,b)=>[[a,'#fff',100,378],[b,'#FFD766',102,500]].forEach(([t,c,fs,y])=>A(sc,`<text class="fit" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${c}" stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round" xml:space="preserve">${t}</text>`,{x:540,y}));
const CV=(i,f)=>scene({s:i*10,e:i*10+10,cam:[[0,1,540,540],[99,1,540,540]],caps:[],build:f});
const GS=(sc,L)=>L.forEach(([x,y,r,a,o])=>A(sc,`<g opacity="${o??1}">${gem(r)}</g>`,{x,y,r:a||0}));
const jarC=w=>`<image href="jar.png" x="${-w/2}" y="${-w*JR/2}" width="${w}" height="${w*JR}" style="filter:drop-shadow(0 0 1.5px rgba(255,255,255,.5)) drop-shadow(0 10px 12px rgba(0,0,0,.55))"/>`;
const caps=(L,H)=>`<g ${SH}>${half(-1,L,H,'#F7F3EA')}${half(1,L,H,'#DDE1E8')}</g>`;
const dial=(r,hr,from,to,c)=>{const P=(a,q)=>`${Math.sin(a*Math.PI/6)*q} ${-Math.cos(a*Math.PI/6)*q}`;let k='';for(let i=0;i<12;i++)k+=`<path d="M${P(i,r*.8)}L${P(i,r*.9)}" stroke="${INK}" stroke-width="${i%3?5:11}" stroke-linecap="round"/>`;
 return `<g ${SH}><circle r="${r}" fill="${CRM}" ${K6}/></g>${to!=null?`<path d="M0 0L${P(from,r*.76)}A${r*.76} ${r*.76} 0 ${to-from>6?1:0} 1 ${P(to,r*.76)}Z" fill="${c}"/>`:''}${k}<path d="M0 0L${P(hr,r*.46)}" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M0 0L${P(0,r*.68)}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><circle r="14" fill="${RED}" stroke="${INK}" stroke-width="5"/>`};
const face=(sad)=>`<ellipse cx="${BX-42}" cy="270" rx="14" ry="19" fill="${INK}"/><ellipse cx="${BX+50}" cy="270" rx="14" ry="19" fill="${INK}"/><circle cx="${BX-37}" cy="262" r="5.5" fill="#fff"/><circle cx="${BX+55}" cy="262" r="5.5" fill="#fff"/><ellipse cx="${BX+4}" cy="348" rx="20" ry="22" fill="#7A1F2B" ${K6}/>`;
// 1
CV(0,sc=>{TT(sc,'กินซิงค์ทั้งที','ได้แค่ 2 ชม. จริงดิ ?');A(sc,dial(196,2,0,2,'#F2685C'),{x:700,y:762});A(sc,caps(150,128),{x:300,y:700,r:-22});
 A(sc,`<path d="M330 850C390 900 440 890 478 850M478 850l-10 -38M478 850l-40 4" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:0,y:0})});
// 2 a day is 24 h
CV(1,sc=>{TT(sc,'วันนึงมี 24 ชม.','ซิงค์อยู่กับเรากี่ชม. ?');let k='';for(let i=0;i<24;i++){const a=(i*15+7.5)*Math.PI/180;k+=`<rect x="-19" y="-196" width="38" height="66" rx="12" fill="${i<2?GLD:'#343A46'}" ${K6} transform="rotate(${i*15+7.5})"/>`}
 A(sc,`<g ${SH}>${k}</g>${txt('?',190,'#FFD766',18,66)}`,{x:715,y:768});A(sc,caps(142,118),{x:300,y:768,r:-22})});
// 3 hold on before buying
CV(2,sc=>{TT(sc,'อย่าเพิ่งซื้อซิงค์','ถ้ายังไม่รู้ข้อนี้ !');[[270,'#5AA9FF',.94],[540,'#F6C343',1.08],[810,'#F2685C',.94]].forEach(([x,c,z])=>A(sc,`<g transform="scale(${z})" ${SH}><rect x="-62" y="-190" width="124" height="58" rx="12" fill="#C9D0DA" ${K6}/><path d="M-50 -132H50V-112C92 -102 104 -78 104 -44V150Q104 182 72 182H-72Q-104 182 -104 150V-44C-104 -78 -92 -102 -50 -112Z" fill="#3A3F4C" ${K6}/><rect x="-104" y="-50" width="208" height="178" fill="${c}" ${K6}/>${txt('Zn',50,INK,0,2)}${txt('? ชม.',64,'#fff',12,84)}</g>`,{x,y:768}))});
// 4 quiz
CV(3,sc=>{TT(sc,'ซิงค์ 2 เม็ดนี้','เม็ดไหนอยู่ได้นานกว่า ?');
 A(sc,`<rect x="-196" y="-150" width="392" height="300" rx="28" fill="#2A3040" stroke="#fff" stroke-width="12" ${SH}/>`,{x:326,y:726});A(sc,caps(142,112),{x:326,y:726,r:-24});
 A(sc,photo('cap1.jpg',380,288),{x:754,y:726});
 [[326,'A',BLU,'#fff'],[754,'B',GLD,INK]].forEach(([x,t,b,f])=>A(sc,`<g ${SH}><circle r="56" fill="${b}" ${K6}/></g><text y="27" text-anchor="middle" font-family="K" font-weight="900" font-size="78" fill="${f}">${t}</text>`,{x,y:906}));
 A(sc,txt('VS',70,'#fff',16,24),{x:540,y:726})});
// 5 real pellets, magnified
CV(4,sc=>{TT(sc,'ในเม็ดซิงค์มีเม็ดจิ๋ว','ใส่มาทำไมเยอะแยะ ?');A(sc,`<g ${SH}><path d="M140 140L226 226" stroke="${INK}" stroke-width="64" stroke-linecap="round"/><path d="M150 150L222 222" stroke="${ORG}" stroke-width="42" stroke-linecap="round"/><circle r="206" fill="#fff" ${K6}/></g><clipPath id="mg"><circle r="186"/></clipPath><g clip-path="url(#mg)"><image href="cap1.jpg" x="-590" y="-900" width="1640" height="1640"/></g><path d="M-140 -70A156 156 0 0 1 -60 -144" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity=".75"/>`,{x:500,y:742})});
// 6 coating layers
CV(5,sc=>{TT(sc,'ซิงค์เม็ดเดียว','เคลือบหลายชั้นทำไม ?');A(sc,`<g ${SH}><circle r="208" fill="${GLD}" ${K6}/></g><circle r="160" fill="#FFF8EA" ${K6}/><circle r="112" fill="${GRN}" ${K6}/><path d="M-158 -92A184 184 0 0 1 -92 -158" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity=".8"/>${gem(66)}`,{x:390,y:760});A(sc,jarC(216),{x:800,y:768})});
// 7
CV(6,sc=>{TT(sc,'ถามจริง กินซิงค์อยู่','รู้ไหมมันอยู่ได้กี่ชม. ?');A(sc,`<g transform="translate(330 552) scale(.74) translate(${-BX} -118)" ${SH}>${bodyS}${face()}</g>`,{x:0,y:0});
 A(sc,`<g ${SH}><path d="M-178 -128H178Q214 -128 214 -92V62Q214 98 178 98H-110L-196 150L-172 98Q-214 98 -214 62V-92Q-214 -128 -178 -128Z" fill="#fff" ${K6}/></g>`,{x:744,y:710});A(sc,caps(74,62),{x:668,y:696,r:-22});A(sc,`<text y="50" text-anchor="middle" font-family="K" font-weight="900" font-size="150" fill="${RED}">??</text>`,{x:838,y:696})});
// 8 fast is not the same as good
CV(7,sc=>{TT(sc,'ซิงค์ดูดซึมเร็ว','แปลว่าดีจริงไหม ?');A(sc,[-78,-26,30,82].map((y,i)=>`<path d="M${[-430,-500,-470,-400][i]} ${y}H${[-250,-300,-280,-240][i]}" stroke="${['#fff','#FFD766','#fff','#FFD766'][i]}" stroke-width="16" stroke-linecap="round" opacity=".9"/>`).join(''),{x:680,y:712});
 A(sc,caps(236,196),{x:690,y:712,r:-6});
 A(sc,`<g ${SH}><rect x="-150" y="-52" width="300" height="104" rx="52" fill="${GR2}" ${K6}/></g><text y="22" text-anchor="middle" font-family="K" font-weight="900" font-size="62" fill="#fff">ดี ?</text>`,{x:350,y:902});
 A(sc,`<g ${SH}><rect x="-150" y="-52" width="300" height="104" rx="52" fill="${RED}" ${K6}/></g><text y="22" text-anchor="middle" font-family="K" font-weight="900" font-size="62" fill="#fff">ไม่ดี ?</text>`,{x:730,y:902})});
// 9 phone battery
CV(8,sc=>{TT(sc,'ซิงค์ในตัวเรา','หมดไวเหมือนแบตไหม ?');A(sc,`<g ${SH}><rect x="-150" y="-212" width="300" height="424" rx="44" fill="#0E1016" stroke="#C9D0DA" stroke-width="12"/></g><circle cy="-184" r="8" fill="#3A3F4C"/><rect x="-32" y="-128" width="64" height="24" rx="8" fill="#fff"/><rect x="-74" y="-104" width="148" height="196" rx="24" fill="none" stroke="#fff" stroke-width="12"/><rect x="-56" y="44" width="112" height="30" rx="8" fill="${RED}"/>${txt('ใกล้หมด',58,'#FF6B5E',0,166)}`,{x:540,y:762,r:-4,s:.95});
 GS(sc,[[250,660,48,-12],[205,800,40,16],[300,900,34,-20,.55],[830,650,46,14],[885,790,38,-10],[790,900,34,22,.55]])});
// 10 8 am -> 4 pm
CV(9,sc=>{TT(sc,'กินซิงค์ 8 โมงเช้า','4 โมงเย็นเหลือเท่าไหร่ ?');A(sc,dial(142,8),{x:290,y:696});A(sc,dial(142,4),{x:790,y:696});
 A(sc,`<path d="M462 696H606M606 696l-38 -34M606 696l-38 34" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:0,y:0});
 GS(sc,[[170,910,38,-8],[250,910,38,10],[330,910,38,-6],[410,910,38,12]]);A(sc,`<text y="44" text-anchor="middle" font-family="K" font-weight="900" font-size="130" fill="#FF6B5E" stroke="${INK}" stroke-width="16" paint-order="stroke">?</text>`,{x:790,y:912})});
'''
p=open('index.html').read();assert s in p
open('cover.html','w').write(p.replace(s,h+c))
