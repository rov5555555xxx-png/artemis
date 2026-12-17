// ===== scenes: zinc for men who "play with water" (voiceover lv_0_20261218004952, 35.6 s) =====
const hy=(t,c)=>`<span class="hy"${c?` style="--hc:${c}"`:''}>${t}</span>`;
const WAT='#ECE8DF',GOLDC='#E6C68A';
function drop(r,c){r=r||20;const P=`M0 ${-r*1.55}C${r*.55} ${-r*.6} ${r} ${-r*.1} ${r} ${r*.35}A${r} ${r} 0 0 1 ${-r} ${r*.35}C${-r} ${-r*.1} ${-r*.55} ${-r*.6} 0 ${-r*1.55}z`;return `<path d="${P}" fill="${c||WAT}" stroke="${INK}" stroke-width="${Math.max(3,r/6)}" stroke-linejoin="round"/><ellipse cx="${r*.15}" cy="${r*.6}" rx="${r*.7}" ry="${r*.42}" fill="#CFC8BA" opacity=".55"/><ellipse cx="${-r*.1}" cy="${-r*.05}" rx="${r*.5}" ry="${r*.45}" fill="#fff" opacity=".6"/><ellipse cx="${-r*.42}" cy="${r*.1}" rx="${r*.15}" ry="${r*.28}" fill="#fff" opacity=".95"/>`}
function coin(r){r=r||24;return `<circle r="${r}" fill="${GOLDC}" stroke="#7A5B2E" stroke-width="${Math.max(3,r/6)}"/><text y="${r*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*.9}" fill="#4A3A1E">Zn</text>`}
function zbat(id,s){return `<g transform="scale(${s||1})">${battery(id)}<g transform="translate(-128 0)">${coin(30)}</g></g>`}
let PEL='';{let sd=3;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};for(let i=0;i<26;i++){const x=-68+r()*62,y=-24+r()*48;if(x<-48&&Math.hypot(x+48,y)>26)continue;PEL+=`<circle cx="${x}" cy="${y}" r="${4+r()*2}" fill="#fff" stroke="#C9C2B4" stroke-width="1.5"/>`}}
function capsule(s){return `<g transform="scale(${s||1})" style="filter:drop-shadow(0 10px 12px rgba(0,0,0,.45))"><path d="M0 -32H-44A32 32 0 0 0 -44 32H0z" fill="#EAF4FF" fill-opacity=".35"/>${PEL}<path d="M0 -32H-44A32 32 0 0 0 -44 32H0z" fill="none" stroke="${INK}" stroke-width="5"/><path d="M0 -32H44A32 32 0 0 1 44 32H0z" fill="#F3E3C3" stroke="${INK}" stroke-width="5"/><text x="34" y="11" text-anchor="middle" font-family="K" font-weight="900" font-size="28" fill="#7A5B2E">Zn</text><path d="M-60 -18q8-8 20-10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g>`}
function factory(id){return `<path d="M-150 -40L-150 -120L-90 -80L-90 -120L-30 -80L-30 -120L30 -80V-150H80V-80H150V120H-150z" fill="#3A4258" ${OL}/><rect x="-128" y="-26" width="256" height="128" rx="10" fill="#2A3044" stroke="${INK}" stroke-width="5"/>
<g id="${id}g" transform="translate(-60 38)"><circle r="40" fill="${GOLDC}" stroke="#7A5B2E" stroke-width="6"/>${[0,1,2,3,4,5,6,7].map(i=>`<rect transform="rotate(${i*45})" x="-9" y="-54" width="18" height="18" rx="3" fill="${GOLDC}" stroke="#7A5B2E" stroke-width="4"/>`).join('')}<circle r="14" fill="#2A3044" stroke="#7A5B2E" stroke-width="5"/></g>
<rect x="10" y="0" width="96" height="76" rx="10" fill="#4A5268" stroke="${INK}" stroke-width="5"/><g transform="translate(58 44)">${drop(16)}</g>
<path d="M150 -10H200V20H150" fill="#8A93A6" ${OL}/><path d="M-200 30H-150V60H-200" fill="#8A93A6" ${OL}/>
<g id="${id}s"><circle cx="58" cy="-180" r="16" fill="#fff" opacity=".35"/><circle cx="80" cy="-214" r="22" fill="#fff" opacity=".25"/></g>`}
function tankSvg(id){return `<rect x="-78" y="-160" width="156" height="320" rx="30" fill="#16171B" ${OL}/><clipPath id="${id}c"><rect x="-64" y="-146" width="128" height="292" rx="20"/></clipPath><g clip-path="url(#${id}c)"><rect id="${id}" x="-64" y="-146" width="128" height="292" fill="${GOLDC}"/><g id="${id}cs" opacity=".55">${[[-30,100],[20,120],[0,60],[-34,10],[28,-30],[-8,-80],[30,-110],[-30,-130]].map(([x,y])=>`<g transform="translate(${x} ${y})">${coin(16)}</g>`).join('')}</g></g><rect x="-50" y="-140" width="14" height="270" rx="7" fill="#fff" opacity=".18"/><text id="${id}t" y="214" text-anchor="middle" font-family="K" font-weight="900" font-size="46" fill="#fff">100%</text>`}
function iconX(kind){if(kind==='water')return `<circle r="62" fill="#3A4258" ${OL}/><g transform="translate(-14 8)">${drop(22)}</g><g transform="translate(20 -8)">${drop(15)}</g><g transform="translate(18 30)">${drop(10)}</g>`;return iconFace(kind)}
function pulseDrops(sc,x,y,t0,n,spread){for(let i=0;i<n;i++){const ang=-Math.PI/2+(i/(n-1)-.5)*spread;const it=A(sc,drop(9+(i%3)*3),{x,y,at:t0,an:'fade'});
 it.fn=(it,t)=>{const c=((t-t0+i*0.23)%1.1+1.1)%1.1/1.1;it.X=x+Math.cos(ang)*170*c;it.Y=y+Math.sin(ang)*150*c+160*c*c;it.O=t<t0?0:cl(1-c)*cl(c*6);it.S=.6+.6*c}}}

// S1 0-4.12 men who "play with water" / release often -> higher chance of low zinc than ordinary men
scene({s:0,e:4.12,cam:[[0,1.18,420,500],[2.2,1.18,420,500],[3.2,1,540,500],[4.12,1,540,500]],
 caps:[{at:-1,out:1.98,html:`ผู้ชายสาย${hy('เล่นน้ำ','#8FD3FF')}`,cls:'big'},{at:2.02,out:3.32,html:`มีโอกาส<span class="rd">ขาดซิงค์</span>`},{at:3.36,html:`<span class="rd">มากกว่า</span> ผู้ชายทั่วไป`}],
 build(sc){
  const m=A(sc,person({g:'m',shirt:BLUE,mood:'grin',armR:'thumb'}),{x:330,y:790,s:.92,at:-1});m.fn=(it,t)=>faceSwap(it.inner,t>2.3?'wow':'grin');
  A(sc,`<circle r="96" fill="rgba(240,236,226,.14)"/>`,{x:560,y:420,at:-1,pulse:5});
  const bd=A(sc,drop(54),{x:560,y:430,at:-1,float:.5});bd.fn=(it,t)=>{it.S=1+0.06*Math.sin(t*7)};
  pulseDrops(sc,560,370,0,7,2.2);
  A(sc,zbat('b1L',.95),{x:350,y:250,at:-1});
  A(sc,chip('ขาดซิงค์!',RED,'#fff',30),{x:350,y:160,at:2.4,an:'stamp',pulse:9});
  A(sc,person({g:'m',shirt:'#8A93A6',mood:'neutral'}),{x:810,y:790,s:.92,at:3.3,an:'right'});
  A(sc,zbat('b1R',.95),{x:830,y:250,at:3.35,an:'pop'});
  A(sc,chip('ผู้ชายทั่วไป','#fff',INK,30),{x:810,y:160,at:3.45,an:'pop'});
  sc.upd=t=>{const k=eIO(cl((t-2.1)/0.8));$('b1L').setAttribute('width',126*(1-0.85*k));$('b1L').setAttribute('fill',k<.5?TEAL:(Math.floor(t*4)%2?RED:'#F7A49B'))};
 }});

// S2+S3 4.12-10.26 zinc = raw material -> factory makes "it"; the more released the faster it burns zinc -> not enough
const TK=[190,470],FX=[560,500];
function flowPhase(t){let p=0;const dt=0.02;for(let u=4.12;u<t;u+=dt){let v=0.55;v+=1.7*eIO(cl((u-6.6)/0.8));v*=1-0.9*cl((u-9.5)/0.5);p+=v*dt}return p}
scene({s:4.12,e:10.26,tr:'slide',cam:[[4.12,1,540,500],[6.4,1,540,500],[6.95,1.3,700,500],[8.45,1.3,700,500],[9.0,1.25,360,500],[10.26,1.27,360,500]],
 caps:[{at:4.16,out:5.6,html:`ซิงค์ = ${hy('วัตถุดิบสำคัญ')}`},{at:5.64,out:6.52,html:`ใช้${hy('สร้างมัน')}ขึ้นมา`},{at:6.56,out:7.42,html:`ยิ่ง${hy('ปล่อยเยอะ','#8FD3FF')}`},{at:7.46,out:8.6,html:`ยิ่ง<span class="rd">ใช้ซิงค์เยอะ</span>`},{at:8.64,html:`ซิงค์<span class="rd">ไม่พอ!</span>`,cls:'big'}],
 build(sc){
  A(sc,`<path d="M268 575H410" stroke="${INK}" stroke-width="44" stroke-linecap="round"/><path d="M268 575H410" stroke="#5A6278" stroke-width="30" stroke-linecap="round"/>`,{at:4.12});
  A(sc,tankSvg('tk'),{x:TK[0],y:TK[1],at:4.12});
  A(sc,chip('ซิงค์ในร่างกาย',YEL,INK,28),{x:TK[0],y:262,at:4.2,an:'pop'});
  // coins along the pipe
  for(let i=0;i<3;i++){const it=A(sc,coin(18),{x:0,y:575,at:4.12});it.fn=(it,t)=>{const f=((flowPhase(t)+i/3)%1+1)%1;it.X=268+150*f;it.O=t>9.9?0:1}}
  const fc=A(sc,factory('fa'),{x:FX[0],y:FX[1],at:4.12});
  fc.fn=(it,t)=>{const v=eIO(cl((t-6.6)/0.8))*(1-cl((t-9.5)/0.5));it.R=Math.sin(t*50)*1.6*v;it.X=FX[0]+Math.sin(t*61)*3*v};
  A(sc,chip('โรงงานผลิต','#fff',INK,28),{x:FX[0],y:300,at:4.3,an:'pop',out:6.6});
  const sp=A(sc,chip('เร่งผลิต x3',RED,'#fff',32),{x:FX[0],y:300,at:6.75,an:'stamp',pulse:10});
  // water drops out of the nozzle
  for(let i=0;i<9;i++){const it=A(sc,drop(14),{x:0,y:0,at:4.6});it.fn=(it,t)=>{const f=((flowPhase(t)*1.4+i/9)%1+1)%1;it.X=FX[0]+205+230*f;it.Y=FX[1]+5-70*f+300*f*f;it.O=(t<4.6||t>10)?0:cl((1-f)*4)*cl(f*8)}}
  // empty tank warning
  const rr=A(sc,`<ellipse class="drw" rx="118" ry="210" fill="none" stroke="${RED}" stroke-width="9"/>`,{x:TK[0],y:TK[1],at:9.4,an:'fade'});rr.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-9.4)/0.35)));
  A(sc,`<path d="M0 -60V20M-26 -6L0 24L26 -6" stroke="${RED}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:330,y:300,at:9.5,an:'drop',r:40});
  sc.upd=t=>{const lv=t<6.6?1-0.12*cl((t-4.12)/2.5):0.88*(1-eIO(cl((t-6.6)/2.9)));
   const h=292*Math.max(0.04,lv);$('tk').setAttribute('y',146-h);$('tk').setAttribute('height',h);
   $('tk').setAttribute('fill',lv<.3?(Math.floor(t*5)%2?RED:'#F7A49B'):GOLDC);$('tkcs').setAttribute('opacity',.55*cl(lv*2));
   $('tkt').textContent=Math.round(Math.max(lv,0.04)*100)+'%';$('tkt').setAttribute('fill',lv<.3?'#FF6B6E':'#fff');
   $('fag').setAttribute('transform',`translate(-60 38) rotate(${flowPhase(t)*240})`)};
  sc.shake=t=>(t>9.45&&t<9.75)?Math.sin(t*90)*6:0;
  FLASH.push(9.45);
 }});

// S4 10.26-13.52 pulls zinc from other parts -> those parts get problems
const BADGE=[['hair','ผม',250,300],['skin','ผิว',830,300],['shield','ภูมิคุ้มกัน',250,640],['nail','เล็บ',830,640]];
scene({s:10.26,e:13.52,tr:'iris',cam:[[10.26,1,540,490],[12.2,1,540,490],[12.6,1.12,540,480],[13.52,1.12,540,480]],
 caps:[{at:10.3,out:12.25,html:`ไป<span class="rd">ดึงซิงค์</span>จากส่วนอื่น`},{at:12.3,html:`ส่วนอื่น<span class="rd">มีปัญหา!</span>`,cls:'big'}],
 build(sc){
  A(sc,`<circle r="190" fill="rgba(255,107,110,.12)"/>`,{x:540,y:470,at:10.26,pulse:6});
  const fc=A(sc,`<g transform="scale(.82)">${factory('fb')}</g>`,{x:540,y:480,at:10.26});fc.fn=(it,t)=>{it.R=Math.sin(t*50)*1.2};
  A(sc,chip('ซิงค์ไม่พอ!',RED,'#fff',28),{x:540,y:300,at:10.3,an:'pop',pulse:9});
  BADGE.forEach(([k,lab,x,y],i)=>{
   const ar=A(sc,`<path class="drw" d="M${x} ${y}Q${(x+540)/2} ${(y+480)/2-90} ${540+(x<540?-130:130)} ${480+(y<480?-40:40)}" stroke="#FF6B6E" stroke-width="7" fill="none" stroke-dasharray="4 16" stroke-linecap="round"/>`,{at:10.7,an:'fade',out:12.2});ar.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-10.7-i*.08)/0.45)));
   const b=A(sc,`<g transform="scale(1.15)">${iconX(k)}</g>`,{x,y,at:10.3+i*.08,an:'pop'});
   b.fn=(it,t)=>{it.R=t>12.3?Math.sin(t*30)*4*cl(1-(t-12.3)/0.8):0};
   if(k==='skin'){A(sc,`<g transform="scale(1.15)">${iconX('acne')}</g>`,{x,y,at:12.3,an:'pop'})}
   const ch=A(sc,chip(lab,'#fff',INK,28),{x,y:y+105,at:10.4+i*.08,an:'pop',out:12.3});
   A(sc,chip(lab,RED,'#fff',28),{x,y:y+105,at:12.3,an:'pop'});
   A(sc,`<g transform="scale(.62)">${cross()}</g>`,{x:x+58,y:y-56,at:12.35+i*.1,an:'stamp'});
   for(let j=0;j<2;j++){const c=A(sc,coin(20),{x,y,at:10.4});c.fn=(it,t)=>{const k2=eIO(cl((t-10.85-j*.35-i*.06)/0.65));const tx=540,ty=470;it.X=x+(x<540?50:-50)+(tx-x)*k2;it.Y=y-40+(ty-y)*k2-Math.sin(k2*Math.PI)*90;it.O=k2>=1?0:1;it.S=1-.4*k2}}
  });
 }});

// S5 13.52-16.12 the more you use, the more you must take enough (balance scale)
const BC=[540,380],BL=250;
scene({s:13.52,e:16.12,tr:'slide',cam:[[13.52,1,540,500],[14.6,1,540,500],[15.0,1.25,700,480],[15.8,1.25,700,480],[16.12,1.05,540,490]],
 caps:[{at:13.56,out:14.7,html:`ยิ่ง${hy('ใช้เยอะ')}`},{at:14.74,html:`ยิ่งต้อง<span class="tl">กินให้เพียงพอ</span>`}],
 build(sc){
  const ang=t=>{const n=[14.9,15.2,15.5,15.8].filter(x=>t>=x+0.25).length;const base=-15+15*n/4;return base+Math.sin(t*3)*1.2*(n<4?1:0)};
  A(sc,`<path d="M0 0V330M-120 334H120" stroke="#D9B98A" stroke-width="16" stroke-linecap="round"/><circle r="22" fill="${YEL}" ${OL}/>`,{x:BC[0],y:BC[1],at:13.52});
  const bm=A(sc,`<path d="M${-BL} 0H${BL}" stroke="#D9B98A" stroke-width="16" stroke-linecap="round"/>`,{x:BC[0],y:BC[1],at:13.52});bm.fn=(it,t)=>{it.R=ang(t)};
  const pan=(sd)=>`<path d="M0 0L-80 110M0 0L80 110" stroke="#D9B98A" stroke-width="4"/><path d="M-110 110Q0 170 110 110z" fill="#3A3D44" stroke="#D9B98A" stroke-width="6"/>`;
  const pos=(sd,t)=>{const a=ang(t)*Math.PI/180;return [BC[0]+sd*BL*Math.cos(a),BC[1]+sd*BL*Math.sin(a)]};
  [-1,1].forEach(sd=>{const p=A(sc,pan(sd),{at:13.52});p.fn=(it,t)=>{[it.X,it.Y]=pos(sd,t)}});
  // left: lots of drops (used)
  [[-50,92],[0,86],[50,92],[-25,52],[25,52]].forEach(([dx,dy],i)=>{const d=A(sc,drop(20),{at:13.6+i*.06,an:'pop'});d.fn=(it,t)=>{const[x,y]=pos(-1,t);it.X=x+dx;it.Y=y+dy}});
  A(sc,chip('ใช้',WAT,INK,32),{x:BC[0]-BL,y:240,at:13.7,an:'pop'});
  A(sc,chip('กิน',GOLDC,INK,32),{x:BC[0]+BL,y:240,at:14.75,an:'pop'});
  [[-48,92],[0,92],[48,92],[0,56]].forEach(([dx,dy],i)=>{const t0=14.9+i*.3;const c=A(sc,coin(24),{at:t0,an:'fade'});c.fn=(it,t)=>{const[x,y]=pos(1,t);const k=eBn(cl((t-t0)/0.3));it.X=x+dx;it.Y=y+dy-260*(1-k)}});
  A(sc,`<g transform="scale(1.1)">${check()}</g>`,{x:540,y:220,at:16.0,an:'stamp'});
 }});

// S6 16.12-18.32 recommended per day: 15 mg
scene({s:16.12,e:18.32,tr:'iris',cam:[[16.12,1,540,490],[17.3,1,540,490],[17.8,1.1,620,470],[18.32,1.11,620,470]],
 caps:[{at:16.16,out:17.42,html:`ต่อวัน ${hy('แนะนำให้กิน')}`},{at:17.46,html:`<span class="hy">15</span> มิลลิกรัม`,cls:'big'}],
 build(sc){
  A(sc,`<rect x="-130" y="-150" width="260" height="290" rx="26" fill="#fff" ${OL}/><path d="M-130 -96V-124Q-130 -150 -104 -150H104Q130 -150 130 -124V-96z" fill="${RED}" ${OL}/><rect x="-80" y="-176" width="20" height="50" rx="10" fill="#8A93A6" ${OL}/><rect x="60" y="-176" width="20" height="50" rx="10" fill="#8A93A6" ${OL}/>${label('ต่อวัน',34,'#fff').replace('<text','<text y="-110"')}${label('1',150).replace('<text','<text y="60"')}${label('วัน',40).replace('<text','<text y="116"')}`,{x:300,y:470,at:16.12,an:'pop',r:-4,float:.4});
  const big=A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="280" fill="#F3D9A4" stroke="#7A5B2E" stroke-width="12" paint-order="stroke">15</text><text y="120" text-anchor="middle" font-family="K" font-weight="900" font-size="64" fill="#fff">มิลลิกรัม</text>`,{x:700,y:520,at:16.5,an:'stamp'});
  big.fn=(it,t)=>{it.S=1+0.03*Math.sin(t*5)};
  const rr=A(sc,`<ellipse class="drw" rx="190" ry="128" fill="none" stroke="${RED}" stroke-width="10" transform="rotate(-6)"/>`,{x:700,y:425,at:17.5,an:'fade'});rr.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-17.5)/0.35)));
  A(sc,`<path d="M0 -70V10M-28 -16L0 14L28 -16" stroke="${RED}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:880,y:250,at:17.7,an:"drop",r:35});
  A(sc,`<path d="M-40 0H40M14 -26L42 0L14 26" stroke="#D9B98A" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:480,y:470,at:16.4,an:'pop'});
 }});

// S7a 18.32-21.02 this one: 1 capsule = 15 mg = what men need
scene({s:18.32,e:21.02,tr:'slide',cam:[[18.32,1,540,500],[19.9,1,540,500],[20.4,1.08,620,480],[21.02,1.08,620,480]],
 caps:[{at:18.36,out:19.18,html:`ตัวนี้ ${hy('1 เม็ด')}`},{at:19.22,out:20.0,html:`= <span class="hy">15 มก.</span>`,cls:'big'},{at:20.04,html:`${hy('เท่าที่ผู้ชายต้องการ')}`,size:66}],
 build(sc){
  A(sc,`<circle r="170" fill="rgba(255,226,170,.16)"/>`,{x:230,y:520,at:18.32,pulse:3});
  A(sc,jar(190),{x:230,y:720,at:18.32,an:'left',float:.2});
  const cp=A(sc,capsule(1.55),{x:520,y:470,at:18.55,an:'pop'});cp.fn=(it,t)=>{it.R=-12+4*Math.sin(t*3)};
  A(sc,chip('1 เม็ด',YEL,INK,32),{x:520,y:340,at:18.7,an:'pop'});
  A(sc,label('=',110,'#D9B98A'),{x:665,y:505,at:19.15,an:'pop'});
  A(sc,`<circle r="128" fill="#F3D9A4" stroke="#7A5B2E" stroke-width="10"/><circle r="108" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 10"/>${label('15',110,'#4A3A1E').replace('<text','<text y="22"')}${label('มก.',40,'#4A3A1E').replace('<text','<text y="72"')}`,{x:830,y:470,at:19.22,an:'stamp',pulse:5});
  A(sc,`<g transform="translate(-118 0) scale(.62)">${male('#9CC2FF')}</g>${chip('ที่ผู้ชายต้องการ','#fff',INK,28)}`,{x:850,y:660,at:20.05,an:'pop'});
  A(sc,`<g transform="scale(.75)">${check()}</g>`,{x:950,y:355,at:20.3,an:'stamp'});
 }});

// S7b 21.02-23.80 enough for what the body uses each day (ring around face fills to 100%)
scene({s:21.02,e:23.8,tr:'iris',cam:[[21.02,1.15,540,470],[22.9,1.0,540,500],[23.8,1.0,540,500]],
 caps:[{at:21.06,out:22.5,html:`<span class="tl">เพียงพอ</span> ต่อวัน`},{at:22.55,html:`ที่ร่างกาย${hy('ต้องใช้')}`}],
 build(sc){
  const FY=440;
  const m=A(sc,person({g:'m',shirt:TEAL,mood:'neutral'}),{x:540,y:FY+430,at:21.02});m.fn=(it,t)=>faceSwap(it.inner,t>22.8?'grin':'neutral');
  A(sc,`<circle r="150" fill="none" stroke="#3A3D44" stroke-width="22"/><circle id="ring7" r="150" fill="none" stroke="${TEAL}" stroke-width="22" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="0 2000"/>`,{x:540,y:FY,at:21.02});
  A(sc,`<rect x="-80" y="-36" width="160" height="72" rx="36" fill="#16171B" stroke="#D9B98A" stroke-width="5"/><text id="pc7" y="18" text-anchor="middle" font-family="K" font-weight="900" font-size="46" fill="#fff">0%</text>`,{x:790,y:260,at:21.1,an:'pop'});
  const cp=A(sc,capsule(1),{x:860,y:520,at:21.05,an:'pop'});cp.fn=(it,t)=>{const k=eIO(cl((t-21.35)/0.55));it.X=860+(540-860)*k;it.Y=520+(FY+150-520)*k-Math.sin(k*Math.PI)*120;it.S=1-.5*k;it.O=k>=1?0:1;it.R=k*360};
  [[360,260],[720,640],[350,620]].forEach(([x,y],i)=>A(sc,star(18,YEL),{x,y,at:22.9+i*.1,an:'pop',spin:90}));
  A(sc,chip('ครบ!',TEAL,'#fff',34),{x:300,y:330,at:22.95,an:'stamp',pulse:7});
  sc.upd=t=>{const k=eIO(cl((t-21.8)/1.1));const L=2*Math.PI*150;$('ring7').setAttribute('stroke-dasharray',`${L*k} ${L}`);$('pc7').textContent=Math.round(k*100)+'%';$('pc7').setAttribute('fill',k>=1?'#5EE0C8':'#fff')};
 }});

// S8 23.80-28.04 acne, skin, hair, nails, hormones, immunity ... and "water" (tasteful)
const CARDS8=[['acne','สิว',24.16],['skin','ผิว',24.56],['hair','ผม',24.82],['nail','เล็บ',25.08],['balance','ฮอร์โมน',25.3],['shield','ภูมิคุ้มกัน',25.82],['water','เล่นน้ำ เสียน้ำ',26.98]];
const C8XY=[[195,270],[415,270],[635,270],[855,270],[300,540],[520,540],[780,540]];
scene({s:23.8,e:28.04,tr:'zoom',cam:[[23.8,1.04,540,440],[26.5,1.04,540,440],[27.1,1.3,700,500],[28.04,1.32,700,500]],
 caps:[{at:23.84,out:25.25,html:`ทั้ง สิว ผิว ผม เล็บ`,size:70},{at:25.28,out:26.32,html:`ฮอร์โมน ${hy('ภูมิคุ้มกัน')}`},{at:26.36,html:`จนถึง${hy('เล่นน้ำ เสียน้ำ','#8FD3FF')}`,size:68}],
 build(sc){
  CARDS8.forEach(([k,lab,t0],i)=>{const [x,y]=C8XY[i];const r=[-4,3,-2,2,-3,4,-2][i];const big=k==='water'?1.1:.86;
   A(sc,`<g transform="scale(${big})"><rect x="-108" y="-104" width="216" height="214" rx="12" fill="#fff" stroke="${k==='water'?'#D9B98A':INK}" stroke-width="${k==='water'?9:5}" style="filter:drop-shadow(6px 8px 0 rgba(0,0,0,.35))"/><g transform="translate(0 -18) scale(.95)">${iconX(k)}</g>${label(lab,lab.length>8?24:32).replace('<text','<text y="84"')}</g>`,{x,y,r,at:t0-0.2,an:'stamp'});
   A(sc,`<g transform="scale(.5)">${check()}</g>`,{x:x+80*big,y:y-80*big,at:t0+0.12,an:'stamp'})});
  pulseDrops(sc,780,470,27.1,5,1.6);
 }});

// S9 28.04-29.74 15 mg handles it all
scene({s:28.04,e:29.74,tr:'zoom',cam:[[28.04,1.2,540,460],[29.74,1.0,540,480]],
 caps:[{at:28.08,html:`<span class="hy">15 มก.</span> เอาอยู่!`,cls:'big'}],
 build(sc){
  A(sc,`<g fill="rgba(255,226,170,.22)">${[...Array(16)].map((_,i)=>`<path transform="rotate(${i*22.5})" d="M-22 -60L0 -420L22 -60z"/>`).join('')}</g>`,{x:540,y:440,at:28.04,an:'fade',spin:14});
  A(sc,`<circle r="170" fill="rgba(255,226,170,.22)"/>`,{x:540,y:440,at:28.04,pulse:3});
  A(sc,jar(200),{x:540,y:630,at:28.06,an:'pop'});
  const K=['acne','skin','hair','nail','balance','shield','water'];
  K.forEach((k,i)=>{const it=A(sc,`<g transform="scale(.9)">${iconX(k)}</g>`,{x:540,y:440,at:28.1+i*.06,an:'pop'});
   it.fn=(it,t)=>{const a=i/K.length*Math.PI*2+t*0.6-Math.PI/2;const rr=eOC(cl((t-28.1)/0.5));it.X=540+Math.cos(a)*360*rr;it.Y=440+Math.sin(a)*280*rr}});
  A(sc,`<circle r="72" fill="#F3D9A4" stroke="#7A5B2E" stroke-width="8"/>${label('15',56,'#4A3A1E').replace('<text','<text y="12"')}${label('มก.',24,'#4A3A1E').replace('<text','<text y="42"')}`,{x:660,y:330,at:28.3,an:'stamp',pulse:7});
  FLASH.push(28.1);
 }});

// S10 29.74-31.66 just 1 a day after the first meal
scene({s:29.74,e:31.66,tr:'slide',cam:[[29.74,1,540,480],[30.7,1,540,480],[31.1,1.12,480,470],[31.66,1.12,480,470]],
 caps:[{at:29.78,out:30.78,html:`วันละ ${hy('1 เม็ด')}`,cls:'big'},{at:30.82,html:`หลัง${hy('อาหารมื้อแรก')}`,size:72}],
 build(sc){
  // morning sun
  const sun=A(sc,`<g fill="#FFD866" stroke="${INK}" stroke-width="4">${[...Array(10)].map((_,i)=>`<path transform="rotate(${i*36})" d="M-10 -66L0 -96L10 -66z"/>`).join('')}</g><circle r="56" fill="#FFD866" ${OL}/><path d="M-20 -6q8-8 16 0M4 -6q8-8 16 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-16 14q16 14 32 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,{x:200,y:230,at:29.74,an:'up'});sun.fn=(it,t)=>{it.R=Math.sin(t*2)*6};
  A(sc,chip('มื้อเช้า','#fff',INK,30),{x:200,y:350,at:29.9,an:'pop'});
  // plate with egg + toast
  A(sc,`<ellipse rx="210" ry="70" fill="#E8E2D6" ${OL}/><ellipse rx="160" ry="48" fill="#fff" stroke="#C9C2B4" stroke-width="4"/><g transform="translate(-60 -16)"><path d="M-70 10C-80 -30 -40 -44 -8 -36C30 -50 70 -26 60 6C66 34 20 44 -10 36C-40 44 -76 36 -70 10z" fill="#fff" ${OL}/><circle cx="-6" cy="0" r="24" fill="#FFB020" ${OL}/><ellipse cx="-14" cy="-8" rx="7" ry="5" fill="#fff" opacity=".8"/></g><g transform="translate(90 -30) rotate(8)"><path d="M-50 40V-20C-62 -26 -62 -56 -36 -58H36C62 -56 62 -26 50 -20V40z" fill="#E7A95A" ${OL}/><path d="M-38 30V-14C-48 -20 -46 -42 -28 -44H28C46 -42 48 -20 38 -14V30z" fill="#F6D9A4"/></g>`,{x:360,y:560,at:29.74,an:'pop'});
  A(sc,`<path class="drw" d="M600 520C650 470 700 470 740 500" stroke="#D9B98A" stroke-width="9" fill="none" stroke-linecap="round"/><path class="drw" d="M740 500l-28 -4M740 500l-10 26" stroke="#D9B98A" stroke-width="9" stroke-linecap="round"/>`,{at:30.85,an:'fade'}).fn=(it,t)=>drawOn(it.inner,eOC(cl((t-30.85)/0.35)));
  const cp=A(sc,capsule(1.5),{x:820,y:520,at:30.2,an:'drop'});cp.fn=(it,t)=>{it.R=-10+3*Math.sin(t*3)};
  A(sc,`<circle r="56" fill="${YEL}" ${OL}/>${label('1',70).replace('<text','<text y="24"')}`,{x:900,y:380,at:30.45,an:'stamp',pulse:8});
 }});

// S11 31.66-35.60 body has zinc to use -> doesn't run out during "activities"
scene({s:31.66,e:35.6,tr:'iris',cam:[[31.66,1,540,490],[33.1,1,540,490],[33.6,1.06,500,470],[35.6,1.07,500,470]],
 caps:[{at:31.7,out:33.18,html:`ร่างกาย${hy('มีซิงค์ใช้')}`},{at:33.22,html:`<span class="tl">ไม่ขาด</span> ตอนทำกิจกรรม`,size:68}],
 build(sc){
  A(sc,`<circle r="200" fill="rgba(255,226,170,.16)"/>`,{x:820,y:560,at:31.66,pulse:3});
  A(sc,jar(200),{x:820,y:760,at:31.66,an:'right',float:.2});
  A(sc,person({g:'m',shirt:TEAL,mood:'grin',armL:'flex',armR:'flex'}),{x:360,y:800,s:.95,at:31.66,bob:0});
  A(sc,zbat('b11',1.1),{x:380,y:250,at:31.7,an:'pop'});
  for(let i=0;i<4;i++){const c=A(sc,coin(18),{at:31.9});c.fn=(it,t)=>{const f=((t-31.9)*0.8+i/4)%1;it.X=760+(470-760)*f;it.Y=380+(250-380)*f-Math.sin(f*Math.PI)*90;it.O=t<31.9?0:cl(f*6)*cl((1-f)*6)}}
  const h=A(sc,heart(RED,.7),{x:560,y:350,at:33.25,an:'pop'});h.fn=(it,t)=>{const b=t-Math.floor(t*1.6)/1.6;it.S=1+0.14*Math.exp(-b*14)};
  A(sc,chip('ไม่ขาด!',TEAL,'#fff',34),{x:380,y:150,at:33.3,an:'stamp',pulse:7});
  [[180,330],[560,220],[620,520]].forEach(([x,y],i)=>A(sc,star(16,YEL),{x,y,at:33.4+i*.12,an:'pop',spin:80}));
  sc.upd=t=>{const k=eOC(cl((t-31.8)/0.8));$('b11').setAttribute('width',126*(0.3+0.7*k));$('b11').setAttribute('fill',k<.5?YEL:TEAL)};
 }});
