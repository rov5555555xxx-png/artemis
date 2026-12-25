# covers 1:1: helpers from scenes.js + six still scenes -> cov.html
s=open('scenes.js').read();h=s[:s.index("// ===================== 1a")]
c=r'''
function T(sc,html,fs,y){const d=document.createElement('div');d.className='cap';d.style.cssText=`opacity:1;top:${y||262}px;font-size:${fs}px;transform:translateX(-50%)`;d.innerHTML=html.replace(/class="hy"/g,'class="hy" style="background-size:100% 100%"');sc.el.appendChild(d)}
function PILL(sc,html,fs){const d=document.createElement('div');d.style.cssText=`position:absolute;left:50%;top:918px;transform:translateX(-50%);white-space:nowrap;background:#E5483A;border:6px solid #23283B;border-radius:60px;box-shadow:0 10px 0 #7E1D16,0 22px 30px rgba(0,0,0,.45);padding:12px 44px;font-weight:900;font-size:${fs||54}px;line-height:1.3;color:#fff`;d.innerHTML=html.replace(/\[(.*?)\]/g,'<span style="color:#FFE27A">$1</span>');sc.el.appendChild(d)}
const glow=(sc,x,y,r)=>A(sc,`<circle r="${r}" fill="rgba(246,195,67,.2)" style="filter:blur(30px)"/>`,{x,y});
const C=(i,build)=>scene({s:i*10,e:i*10+9.9,cam:[[i*10,1,540,540]],caps:[],build});
// 1 hands fighting
C(0,sc=>{T(sc,`แย่งกัน${hy('ทำไม')} ?`,112,246);PILL(sc,'กล่องนี้[มีอะไร]?',58);glow(sc,540,645,330);
 const o={x:548,y:655,r:6,s:1.06};const pt=(lx,ly)=>{const a=o.r*Math.PI/180,c=Math.cos(a),n=Math.sin(a);return[o.x+o.s*(lx*c-ly*n),o.y+o.s*(lx*n+ly*c)]};
 A(sc,box(320),{x:o.x,y:o.y,r:o.r,s:o.s});
 [[-1,-70,-90,470,'#3C8DDE','#D9A273'],[1,-30,1170,520,'#6C5CE7','#F5D0B0'],[-1,62,-90,890,'#E58C3A','#F2C29B'],[1,100,1170,880,'#3CB371','#E6B48A']].forEach(([d,ly,ax,ay,c,sk])=>{const p=pt(d*160,ly),L=Math.hypot(p[0]-ax,p[1]-ay),ux=(p[0]-ax)/L,uy=(p[1]-ay)/L,at=m=>`${p[0]-ux*m} ${p[1]-uy*m}`,ln=(m,w,c,x)=>`<path d="M${x||ax+' '+ay}L${at(m)}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  A(sc,ln(44,74,INK)+ln(44,62,sk)+ln(150,112,INK)+ln(156,100,c)+`<path d="M${at(176)}L${at(156)}" stroke="#fff" stroke-width="100" opacity=".28"/><g transform="translate(${p[0]} ${p[1]}) rotate(${Math.atan2(uy,ux)*57.2958}) scale(1 ${d})">${gripHand(sk)}</g>`,{x:0,y:0})})});
// 2 label close-up
C(1,sc=>{T(sc,`ก่อนซื้อ ${hy('CoQ10')}`,108,246);PILL(sc,'เห็น[คำนี้]บนกล่องหรือยัง?',54);
 A(sc,`<clipPath id="cc"><rect x="-330" y="-232" width="660" height="464" rx="26"/></clipPath><g ${SH}><rect x="-344" y="-246" width="688" height="492" rx="36" fill="#fff"/><g clip-path="url(#cc)"><image href="box.png" x="-450" y="-246" width="800" height="${800*BR}"/></g></g>`,{x:540,y:650,r:-2});
 ring(sc,558,533,252,76,10,-3,null,13);redArrow(sc,560,626,10,180,null,120,20)});
// 3 shelf
C(2,sc=>{T(sc,`เลือก ${hy('CoQ10')} ยังไง ?`,92,256);PILL(sc,'ดู[ตรงไหน]บนฉลาก?',56);glow(sc,540,620,260);
 A(sc,`<g ${SH}><rect x="-450" y="0" width="900" height="28" rx="6" fill="#7A5B2E" ${K6}/></g>`,{x:540,y:842});
 [[190,jar(150,216,'#5B7FB8','#E9EDF3','#5B7FB8')],[335,bottle(118,262,'#B4692E','#F7F3EC','#C9794A')],[748,bottle(122,248,'#4E8A68','#23283B','#4E8A68')],[894,jar(150,204,'#8E6BA8','#F3D9A0','#8E6BA8')]].forEach(([x,q])=>A(sc,q,{x,y:842}));
 A(sc,box(300),{x:540,y:652});ring(sc,540+lab(300).x,652+lab(300).y,112,50,20,-3,null,9)});
// 4 two names
C(3,sc=>{T(sc,`ชื่อคล้ายกัน ${hy('ต่างกันยังไง')} ?`,74,268);PILL(sc,'CoQ10 มี[สองฟอร์ม]',58);
 [[320,0,'ยูบิควินอล',GLD,INK],[760,1,'ยูบิควิโนน','#8D5A3E','#fff']].forEach(([x,o,n,b,f])=>{A(sc,`<g ${SH}><rect x="-195" y="-225" width="390" height="450" rx="36" fill="#1B1E25" stroke="${b}" stroke-width="8"/></g>`,{x,y:640});A(sc,bead(118,o),{x,y:590});A(sc,chip(n,b,f,50),{x,y:800})});
 A(sc,`<g ${SH}><circle r="54" fill="${RED}" stroke="${INK}" stroke-width="7"/></g><text y="25" text-anchor="middle" font-family="K" font-weight="900" font-size="72" fill="#fff">?</text>`,{x:540,y:640})});
// 5 hidden word
C(4,sc=>{T(sc,`หลายคนหา ${hy('CoQ10 ฟอร์มนี้')}`,76,266);PILL(sc,'คำที่ซ่อนอยู่[คืออะไร]?',56);glow(sc,540,640,340);
 A(sc,box(390),{x:540,y:640});const l=lab(390);A(sc,`<g ${SH}><rect x="-150" y="-54" width="300" height="108" rx="18" fill="${GLD}" ${K6}/></g><text y="31" text-anchor="middle" font-family="K" font-weight="900" font-size="88" fill="${INK}" letter-spacing="14">???</text>`,{x:540+l.x+4,y:640+l.y+6,r:-4});
 redArrow(sc,755,475,40,75,null,140,22)});
// 6 capsule + box
C(5,sc=>{T(sc,`ใน ${hy('1 แคปซูล')} มีอะไร ?`,92,256);PILL(sc,'[CoQ10 30 มก.] ตามฉลาก',56);glow(sc,760,640,250);
 const W=470,H=214;let q='';for(let r=0;r<3;r++){const n=[6,7,6][r];for(let c=0;c<n;c++)q+=`<g transform="translate(${(c-(n-1)/2)*58} ${(r-1)*56})">${bead(27,0)}</g>`}
 A(sc,`<g ${SH}><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="${H/2}" fill="#14161B" stroke="#F7F3EC" stroke-width="13"/></g>${q}<path d="M${-W/2+84} ${-H/2+22}H${W/2-150}" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".45"/>`,{x:345,y:640,r:-24});
 A(sc,box(320),{x:765,y:645,r:3})});
'''
import re
p=open('index.html').read();assert s in p
open('cov.html','w').write(p.replace(s,h+c))
