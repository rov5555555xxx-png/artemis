// ===== zinc iCAP 27/12/69 (32.33 s) — CoQ10-style captions / dark studio / zooms, new drawings =====
const hy=t=>`<span class="hy">${t}</span>`,rd=t=>`<span class="rd">${t}</span>`,tl=t=>`<span class="tl">${t}</span>`;
const GLD='#F6C343',ORG='#F6961E',GRN='#5EE0C8',GR2='#35C46A',CRM='#FFF3DC',PANEL='#1B1E25';
const SH=`style="filter:drop-shadow(0 14px 16px rgba(0,0,0,.45))"`;
const K6=`stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
const Z=(s,x,y)=>[s,x,y+(540-470)/s]; // camera focus: world point lands at screen (540,470)
function ring(sc,x,y,rx,ry,t0,rot,out,w,c){const r=A(sc,`<ellipse class="drw" rx="${rx}" ry="${ry}" fill="none" stroke="${c||RED}" stroke-width="${w||9}" transform="rotate(${rot??-3})"/>`,{x,y,at:t0,an:'fade',out});r.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-t0)/0.35)));return r}
function redArrow(sc,x,y,t0,rot,out,len,w){len=len||100;w=w||16;const q=(rot||0)*Math.PI/180;const a=A(sc,`<g transform="rotate(${rot||0})"><path d="M0 ${-len}V-14M${-w*1.7} ${-14-w*1.7}L0 -12L${w*1.7} ${-14-w*1.7}" stroke="${RED}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,{x,y,at:t0,an:'fade',out});
 a.fn=(it,t)=>{const d=(1-eOB(cl((t-t0)/0.4)))*-80+Math.sin(t*9)*6*cl(t-t0-.4);it.X=x-Math.sin(q)*d;it.Y=y+Math.cos(q)*d};return a}
function txt(t,fs,c,o,y){return `<text y="${y||0}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${c||'#fff'}" stroke="${INK}" stroke-width="${o??8}" paint-order="stroke" stroke-linejoin="round">${t}</text>`}
const big=(t,fs)=>`<g transform="translate(0 10)">${txt(t,fs,'#8A4A0C',22)}</g>${txt(t,fs,'#FFC93C',14)}`;
const glow=(sc,x,y,r,c,o)=>A(sc,`<circle r="${r}" fill="${c||'rgba(246,150,30,.2)'}" style="filter:blur(28px)"/>`,{x,y,...o});
function pill(t,bg,fg,fs,w){return `<g ${SH}><rect x="${-w/2}" y="${-fs*.85}" width="${w}" height="${fs*1.7}" rx="${fs*.85}" fill="${bg}" ${K6}/></g><text y="${fs*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${fg}">${t}</text>`}
function fade(sc){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(11,12,15,.6) 0,rgba(11,12,15,0) 12%,rgba(11,12,15,0) 77%,rgba(11,12,15,.93) 83%,rgba(11,12,15,1) 100%)';sc.el.insertBefore(d,sc.el.querySelector('.cap'))}
function gem(r,c){r=r||30;c=c||SLV;const P=[...Array(6)].map((_,i)=>{const a=Math.PI/6+i*Math.PI/3;return `${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`}).join(' ');
 const Q=[...Array(6)].map((_,i)=>{const a=Math.PI/6+i*Math.PI/3;return `${(Math.cos(a)*r*.55).toFixed(1)},${(Math.sin(a)*r*.55).toFixed(1)}`}).join(' ');
 return `<polygon points="${P}" fill="${c}" stroke="${INK}" stroke-width="${Math.max(3,r/8)}" stroke-linejoin="round"/><polygon points="${Q}" fill="#fff" fill-opacity=".35"/><path d="M${(-r*.5).toFixed(1)} ${(-r*.62).toFixed(1)}L${(-r*.15).toFixed(1)} ${(-r*.8).toFixed(1)}" stroke="#fff" stroke-width="${r/7}" stroke-linecap="round" opacity=".8"/><text y="${r*.3}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*.78}" fill="${INK}">Zn</text>`}


const BLU='#5AA9FF',SLV='#CBD3DE',GOLDC='#E6C68A';
const JR=810/434,jarI=w=>`<image href="jar.png" x="${-w/2}" y="${-w*JR/2}" width="${w}" height="${w*JR}" style="filter:drop-shadow(0 0 2.5px rgba(255,255,255,.9)) drop-shadow(0 22px 24px rgba(0,0,0,.6))"/>`;
let PP=0;function photo(src,w,h){const id='ph'+(PP++);return `<rect x="${-w/2-12}" y="${-h/2-12}" width="${w+24}" height="${h+24}" rx="28" fill="#fff" style="filter:drop-shadow(0 18px 26px rgba(0,0,0,.55))"/><clipPath id="${id}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="18"/></clipPath><image href="${src}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`}
// ordinary capsule: two plain white halves (d=-1 left, 1 right), length L, height H
const half=(d,L,H,c)=>`<path d="M0 ${-H/2}H${d*(L-H/2)}A${H/2} ${H/2} 0 0 ${d>0?1:0} ${d*(L-H/2)} ${H/2}H0Z" fill="${c}" ${K6}/><path d="M${d*18} ${-H*.27}H${d*(L-H*.6)}" stroke="#fff" stroke-width="${H*.11}" stroke-linecap="round" opacity=".9"/>`;
// clock face with a swept sector; hours on a 12 h dial
function clock(r,c){let s=`<g ${SH}><circle r="${r}" fill="${CRM}" ${K6}/></g><path class="sec" fill="${c}" opacity=".85"/>`;
 for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=`<path d="M${Math.sin(a)*r*.8} ${-Math.cos(a)*r*.8}L${Math.sin(a)*r*.9} ${-Math.cos(a)*r*.9}" stroke="${INK}" stroke-width="${i%3?5:10}" stroke-linecap="round"/>`}
 return s+`<path class="hd" d="M0 0V${-r*.68}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><circle r="15" fill="${RED}" stroke="${INK}" stroke-width="5"/>`}
function setClock(el,r,h){const a=h*Math.PI/6;el.querySelector('.hd').setAttribute('transform',`rotate(${h*30})`);const q=r*.76;el.querySelector('.sec').setAttribute('d',h<.01?'M0 0':`M0 0V${-q}A${q} ${q} 0 ${h>6?1:0} 1 ${Math.sin(a)*q} ${-Math.cos(a)*q}Z`)}
// zinc-in-blood battery
const BW=640,BH=270;
function battery(){let s=`<g ${SH}><rect x="${BW/2-4}" y="-52" width="44" height="104" rx="16" fill="#8C93A0" ${K6}/><rect x="${-BW/2}" y="${-BH/2}" width="${BW}" height="${BH}" rx="44" fill="#12141A" stroke="#E9EDF3" stroke-width="12"/></g>`;
 for(let i=0;i<5;i++)s+=`<rect x="${-BW/2+28+i*118.5}" y="${-BH/2+28}" width="110" height="${BH-56}" rx="18" fill="#262A33"/><rect class="cell" x="${-BW/2+28+i*118.5}" y="${-BH/2+28}" width="110" height="${BH-56}" rx="18"/>`;return s}
function setBat(el,v,t){const c=v>.62?GR2:v>.3?GLD:RED;el.querySelectorAll('.cell').forEach((e,i)=>{const k=cl(v*5-i);e.setAttribute('fill',c);e.setAttribute('width',Math.max(.1,110*k));e.setAttribute('opacity',k<.02?0:(v<.15?.6+.4*Math.sin(t*14):1))})}
// blood vessel
let VC=0;
const bloodG=id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C2454C"/><stop offset=".45" stop-color="#DB6063"/><stop offset="1" stop-color="#B93E47"/></linearGradient>`;
function vessel(w,h){const id='vs'+(VC++);return `<defs>${bloodG(id)}</defs><g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h*.3}" fill="#F7B7AC" ${K6}/><rect x="${-w/2}" y="${-h/2+h*.11}" width="${w}" height="${h*.78}" fill="url(#${id})"/><rect x="${-w/2}" y="${-h/2+h*.17}" width="${w}" height="${h*.07}" rx="${h*.035}" fill="#fff" opacity=".22"/></g>`}
const cell=r=>`<ellipse rx="${r}" ry="${r*.76}" fill="#F08A84"/><ellipse rx="${r*.56}" ry="${r*.38}" cy="${r*.04}" fill="#D9615F"/><path d="M${-r*.6} ${-r*.36}Q0 ${-r*.74} ${r*.5} ${-r*.42}" stroke="#FFD2CB" stroke-width="${r*.13}" fill="none" stroke-linecap="round" opacity=".9"/>`;
function flow(sc,y,v,n,h){for(let i=0;i<n;i++){const o=i*1700/n;const c=A(sc,cell(26),{x:0,y:0});c.fn=(it,t)=>{it.X=-310+((o+v*t)%1700);it.Y=y+Math.sin(i*2.4+t*1.4)*h;it.R=Math.sin(i+t)*20}}}
// release chart (blue 2 h peak / gold plateau to 6 h — the curve pair the user picked)
const CX0=205,CX1=885,CY0=650,CYH=330,hx=h=>CX0+(CX1-CX0)*h/8,vy=v=>CY0-CYH*v;
const LOW=.88,vBlue=h=>.9*Math.pow(h/2,2)*Math.exp(2*(1-h/2)),vB7=h=>vBlue(h)*LOW,vG7=h=>vGold(h)*LOW,vGold=h=>.82*(1-Math.exp(-h*1.1))*(h<6?1:Math.exp(-(h-6)*.3));
function pathTo(f,h1){let d='';for(let h=0;h<=h1+1e-6;h+=.05)d+=(d?'L':'M')+hx(h).toFixed(1)+' '+vy(f(h)).toFixed(1);return d}
function axes(){let s='';for(let h=0;h<=8;h+=2)s+=`<path d="M${hx(h)} ${CY0-CYH-10}V${CY0}" stroke="#fff" opacity=".09" stroke-width="3"/><text x="${hx(h)}" y="${CY0+48}" text-anchor="middle" font-family="K" font-weight="900" font-size="42" fill="#E9EDF3">${h}</text>`;
 return s+`<path d="M${CX0} ${CY0-CYH-20}V${CY0}H${CX1+20}" stroke="#E9EDF3" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="${CX1+30}" y="${CY0+48}" font-family="K" font-weight="900" font-size="36" fill="#E9EDF3">ชม.</text>`}


const burst=(sc,x,y,t0,r1,r2,c)=>{for(let i=0;i<10;i++){const a=i*.628,p=A(sc,`<path d="M0 0H32" stroke="${c||'#FFE27A'}" stroke-width="10" stroke-linecap="round"/>`,{x,y,r:a*57.3,at:t0,out:t0+.2});p.fn=(it,t)=>{const k=eOC(cl((t-t0)/.35));it.X=x+(r1+r2*k)*Math.cos(a);it.Y=y+(r1+r2*k)*Math.sin(a)}}};
const thump=(it,t,t0,a)=>{const k=t-t0;it.S=1+(k>0?(a||.08)*Math.exp(-k*5)*Math.cos(k*16):0)};
// ===== zinc iCAP "1 or 2 a day?" 29/12/26 (36.8 s) =====
const chk=r=>`<circle r="${r}" fill="${GR2}" ${K6}/><path d="M${-r*.46} ${r*.04}L${-r*.14} ${r*.38}L${r*.5} ${-r*.36}" stroke="#fff" stroke-width="${r*.28}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
let IC=0;
// the real iCAP: clear half packed with white pellets, cream half with Zn
function icap(L){const w=2*L,h=w/2.733;return `<image href="realcap.png" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" style="filter:drop-shadow(0 0 1.5px rgba(20,24,34,.7)) drop-shadow(0 10px 10px rgba(0,0,0,.45))"/>`}
// TikTok's top bar covers the first ~150 px: squeeze the whole picture down (y -> .92y+108), captions follow in head.html
const scene_=scene;const low=o=>{o.cam=o.cam.map(([t,z,x,y])=>[t,z*.92,x,y-64.8/(z*.92)]);return scene_(o)};
// zinc dial: too little | just right | too much. v 0..1
function dial(r){const w=r*.42,P=a=>[r*Math.cos(a),-r*Math.sin(a)],seg=(a,b,c)=>{const[x,y]=P(a),[X,Y]=P(b);return `<path d="M${x} ${y}A${r} ${r} 0 0 1 ${X} ${Y}" stroke="${c}" stroke-width="${w}" fill="none"/>`},T=Math.PI/3,g=.025;
 const lab=(a,t)=>{const[x,y]=P(a);return `<g transform="translate(${x} ${y}) rotate(${90-a*57.2958})"><text y="${r*.08}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*.235}" fill="#fff" stroke="${INK}" stroke-width="${r*.045}" paint-order="stroke" stroke-linejoin="round">${t}</text></g>`};
 return `<g ${SH}><path d="M${-r} 0A${r} ${r} 0 0 1 ${r} 0" stroke="${INK}" stroke-width="${w+16}" fill="none"/>${seg(Math.PI,2*T+g,ORG)}${seg(2*T-g,T+g,GR2)}${seg(T-g,0,RED)}</g>${lab(2.5*T,'ขาด')}${lab(1.5*T,'พอดี')}${lab(.5*T,'เกิน')}<g class="nd"><path d="M-15 0L0 ${-r*.74}L15 0Z" fill="#fff" ${K6}/></g><circle r="${r*.12}" fill="${CRM}" ${K6}/>`}
const setDial=(it,v)=>it.inner.querySelector('.nd').setAttribute('transform',`rotate(${-90+180*v})`);
const jig=t=>.007*Math.sin(t*13);
// exact wording of the viewer's comment (their screenshot), redrawn sharp
const shade0=sc=>{const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(11,12,15,0) 77%,rgba(11,12,15,.93) 83%,rgba(11,12,15,1) 100%)';sc.el.insertBefore(d,sc.el.querySelector('.cap'))};
let AV=0;
function comment(w){const id='av'+(AV++),h=230;return `<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="38" fill="#fff"/><path d="M${-w/2+90} ${h/2-4}L${-w/2+74} ${h/2+44}L${-w/2+150} ${h/2-4}Z" fill="#fff"/></g><clipPath id="${id}"><circle cx="${-w/2+104}" cy="-18" r="62"/></clipPath><image href="av.jpg" x="${-w/2+42}" y="-80" width="124" height="124" clip-path="url(#${id})"/><text x="${-w/2+192}" y="-42" font-family="K" font-weight="600" font-size="38" fill="#80828A">khowoad</text><text x="${-w/2+192}" y="24" font-family="K" font-weight="700" font-size="55" fill="#15161A">ถ้ากินวันล่ะ2เม็ดจะเป็นไรไหม</text><text x="${-w/2+192}" y="82" font-family="K" font-weight="600" font-size="32" fill="#9A9CA4">20 ชม.<tspan dx="34" fill="#6B6D75">ตอบกลับ</tspan></text>`}
function wall(sc,src,t0,out,y,z){const it=A(sc,`<image href="${src}" x="-600" y="-600" width="1200" height="1200" preserveAspectRatio="xMidYMid slice"/>`,{x:540,y:y||480,at:t0,an:'fade',out});it.fn=(i,t)=>{i.S=1+(z||.05)*cl((t-t0)/2)};return it}
function shade(sc){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(11,12,15,.25) 0,rgba(11,12,15,0) 20%,rgba(11,12,15,0) 62%,rgba(11,12,15,.88) 79%,rgba(11,12,15,1) 93%)';sc.el.insertBefore(d,sc.el.querySelector('.cap'))}
const drop=(sc,x,y0,y1,t0,d,L,H,o)=>{const c=A(sc,icap(L,H),{x,y:y0,...o});c.fn=(it,t)=>{const k=cl((t-t0)/d);it.Y=y0+(y1-y0)*k*k;it.R=-18+50*k;it.O=k>=1?0:1};return c};

// ===================== 1 0–4.5 the viewer's comment + the question =====================
low({s:0,e:4.5,cam:[[0,1,540,540],[4.9,1.02,540,535]],
 caps:[{at:-1,out:1.86,html:`ควรกิน${hy('กี่เม็ดดี?')}`,cls:'big'},{at:1.96,out:2.86,html:`วันละ ${hy('1 เม็ด')} ?`,cls:'big'},{at:2.96,html:`หรือ ${rd('2 เม็ด')} ?`,cls:'big'}],
 build(sc){glow(sc,540,520,360);
  A(sc,jarI(216),{x:540,y:580});
  const L=A(sc,`${icap(126)}<g transform="translate(0 128)">${pill('1 เม็ด?',CRM,INK,54,230)}</g>`,{x:200,y:535}),R=A(sc,`<g transform="translate(0 -56)">${icap(118)}</g><g transform="translate(0 46)">${icap(118)}</g><g transform="translate(0 150)">${pill('2 เม็ด?',CRM,INK,54,230)}</g>`,{x:880,y:515});
  L.fn=(it,t)=>{const on=cl((t-1.96)/.2)*(1-cl((t-2.9)/.2));it.S=1+.16*on;it.R=on*4*Math.sin(t*9);it.O=1-.6*cl((t-2.96)/.2)};R.fn=(it,t)=>{const on=cl((t-2.98)/.2);it.S=1+.14*on;it.R=on*4*Math.sin(t*9);it.O=1-.6*cl((t-1.96)/.2)*(1-cl((t-2.96)/.15))};
  const c=A(sc,comment(900),{x:540,y:222});c.fn=(it,t)=>{it.S=1+.05*Math.exp(-t*7)*Math.cos(t*22)+.035*cl((t-3)/.2)};
  A(sc,`<path class="drw" d="M-66 0Q0 13 74 -4" stroke="${RED}" stroke-width="13" fill="none" stroke-linecap="round"/>`,{x:590,y:272,at:3.2}).fn=(it,t)=>drawOn(it.inner,eOC(cl((t-3.2)/.3)));
  shade0(sc)}});

// ===================== 2 4.5–8.12 one a day is enough =====================
low({s:4.5,e:8.12,tr:'zoom',cam:[[4.5,1,540,540],[8.6,1.03,540,535]],
 caps:[{at:4.6,out:6.24,html:`วันละ ${hy('1 เม็ด')} ก็พอ`,cls:'big'},{at:6.36,html:`ร่างกาย${hy('ไม่ต้องการเยอะ')}`,size:88}],
 build(sc){glow(sc,540,450,360);const O=6.28;
  A(sc,photo('pinch.jpg',532,630),{x:320,y:410,out:O});
  A(sc,txt('1',360,'#FFC93C',26,120),{x:810,y:370,at:5.24,an:'stamp',out:O});A(sc,txt('เม็ด / วัน',80,'#fff',15),{x:810,y:630,at:5.5,an:'pop',out:O});
  A(sc,person({shirt:BLUE,mood:'happy'}),{x:215,y:770,s:1.12,at:6.3,an:'up'});
  const d=A(sc,dial(255),{x:705,y:590,at:6.34,an:'pop'});d.fn=(it,t)=>setDial(it,.12+.38*eOB(cl((t-7.05)/.5))+jig(t));
  drop(sc,705,150,470,6.62,.42,82,62,{at:6.5,an:'fade'});
  A(sc,chk(50),{x:705,y:705,at:7.5,an:'stamp'});fade(sc)}});

// ===================== 3 8.12–11.58 two = more than needed → flushed out =====================
low({s:8.12,e:11.58,tr:'slide',cam:[[8.12,1,540,540],[10.4,1.03,540,530],[10.6,1,540,540],[12,1.03,540,540]],
 caps:[{at:8.2,out:9.36,html:`ถ้ากิน ${rd('2 เม็ด')}`,cls:'big'},{at:9.44,out:10.5,html:`${rd('เกิน')}ความจำเป็น`,cls:'big'},{at:10.62,html:`โดน${rd('ขับออก')}เยอะ`,cls:'big'}],
 build(sc){const O=10.52;glow(sc,540,450,360);
  const d=A(sc,dial(330),{x:540,y:660,out:O});d.fn=(it,t)=>{setDial(it,.12+.38*eOB(cl((t-8.98)/.35))+.36*eOB(cl((t-9.4)/.4))+jig(t));it.X=540+(t>9.6&&t<10.1?6*Math.sin(t*70):0)};
  drop(sc,400,110,500,8.62,.36,96,74,{at:8.3,an:'pop',out:O});drop(sc,680,110,500,9.04,.36,96,74,{at:8.5,an:'pop',out:O});
  // toilet, side view
  A(sc,`<g ${SH}><rect x="150" y="-290" width="150" height="270" rx="22" fill="#EEF2F7" ${K6}/><rect x="138" y="-318" width="174" height="44" rx="16" fill="#fff" ${K6}/><path d="M-60 190L-20 330H190L215 -20H-10Z" fill="#DDE4EC" ${K6}/><path d="M-250 -10H230C230 130 120 210 -10 210C-150 210 -245 110 -250 -10Z" fill="#fff" ${K6}/><ellipse cx="-10" cy="-10" rx="242" ry="46" fill="#CBD6E2" ${K6}/><ellipse cx="-10" cy="-4" rx="200" ry="30" fill="#6FB7F0"/></g>`,{x:590,y:420,at:O,an:'pop'});
  for(let i=0;i<20;i++){const g=A(sc,gem(30),{x:0,y:0,at:O+.1});g.fn=(it,t)=>{const q=((t-10.7)*1.1+i*.0713*1.4)%1.4/1.0,k=cl(q);const sx=150+(i*67)%180,ex=470+(i*53)%220;it.X=sx+(ex-sx)*k;it.Y=150+(i*31)%90-150*Math.sin(Math.PI*k)*.5+(415-190)*k*k;it.R=k*260;it.O=t<10.72||q<0||k>=1?0:Math.min(1,k*8);it.S=1-.35*k}}
  fade(sc)}});

// ===================== 4 11.58–15.82 real food photos (CC0) =====================
const kc=(sc,t,x,y,at)=>A(sc,`<g transform="scale(1.25)">${gem(44)}</g>`,{x,y,at,an:'pop',float:x});
scene({s:11.58,e:15.82,tr:'zoom',cam:[[11.58,1,540,540],[16,1,540,540]],
 caps:[{at:11.66,out:13.1,html:`ชอบกิน${hy('เนื้อวัว')}`,cls:'big'},{at:13.2,out:14.3,html:`ชอบ${hy('อาหารทะเล')}`,cls:'big'},{at:14.42,html:`กินเยอะ${rd('เป็นประจำ')}`,cls:'big'}],
 build(sc){wall(sc,'cc/steak2.jpg',11.2,null,470);wall(sc,'cc/sea.jpg',13.16,null,400);
  [[190,270,12.5],[880,250,12.62],[830,600,12.74]].forEach(([x,y,a])=>{const g=kc(sc,'',x,y,a);g.out=13.1});[[200,270,13.6],[860,260,13.7],[880,610,13.8]].forEach(([x,y,a])=>{const g=kc(sc,'',x,y,a);g.out=14.32});
  A(sc,`<rect x="-700" y="-700" width="1400" height="1400" fill="#14161B"/>`,{x:540,y:540,at:14.36,an:'fade'});
  [['steak2',285,322],['sea',795,322],['oyster',285,658],['shrimp',795,658]].forEach(([n,x,y],i)=>A(sc,photo('cc/'+n+'.jpg',462,290),{x,y,at:14.38+i*.13,an:'pop',r:[-1.5,1.5,1.2,-1.2][i]}));
  shade(sc)}});

// ===================== 5 15.82–18.26 food zinc + 2 capsules may be too much =====================
low({s:15.82,e:18.26,tr:'slide',cam:[[15.82,1,540,540],[19,1.03,540,535]],
 caps:[{at:15.9,out:17.12,html:`แล้วยังกิน ${rd('2 เม็ด')}`,cls:'big'},{at:17.22,html:`ซิงค์${rd('อาจเกิน')}ได้`,cls:'big'}],
 build(sc){glow(sc,540,500,360);
  A(sc,photo('cc/steak2.jpg',210,190),{x:160,y:170,r:-2});A(sc,photo('cc/sea.jpg',210,190),{x:415,y:170,r:2});
  A(sc,txt('+',150,'#fff',16,50),{x:610,y:170,at:16.2,an:'pop'});
  A(sc,icap(100,78),{x:830,y:120,at:16.4,an:'pop',r:-8});A(sc,icap(100,78),{x:850,y:228,at:16.6,an:'pop',r:-8});
  const d=A(sc,dial(275),{x:540,y:685});d.fn=(it,t)=>{setDial(it,.3+.2*eIO(cl((t-15.9)/.4))+.38*eOB(cl((t-17.1)/.45))+jig(t));it.X=540+(t>17.3&&t<17.9?6*Math.sin(t*70):0)};
  fade(sc)}});

// ===================== 6 18.26–22.4 ordinary people: one a day, not short, not over =====================
low({s:18.26,e:22.4,tr:'iris',cam:[[18.26,1,540,540],[20.5,1.03,540,535],[20.7,1,540,540],[23,1.03,540,535]],
 caps:[{at:18.34,out:19.3,html:`คนทั่วไป`,cls:'big'},{at:19.4,out:20.56,html:`วันละ ${hy('1 เม็ด')} พอแล้ว`,size:92},{at:20.7,html:`${tl('ไม่ขาด')} ${tl('ไม่เกิน')}`,cls:'big'}],
 build(sc){const O=20.6;glow(sc,540,450,360);
  [[200,{shirt:BLUE,mood:'happy'}],[540,{g:'f',shirt:PINK,mood:'happy'}],[880,{shirt:TEAL,mood:'happy',age:2}]].forEach(([x,o],i)=>{A(sc,person(o),{x,y:775,s:1.08,at:18.3+i*.1,an:'up',out:O});A(sc,icap(84,64),{x,y:205,at:19.4+i*.12,an:'drop',r:-10,out:O})});
  const d=A(sc,dial(330),{x:540,y:640,at:20.64,an:'pop'});d.fn=(it,t)=>{const k=t-20.9;setDial(it,k<0?.1:.5+.4*Math.exp(-k*3.2)*Math.cos(k*7.5+Math.PI)+jig(t)*.5)};
  A(sc,chk(62),{x:540,y:158,at:21.7,an:'stamp'}).fn=()=>{};fade(sc)}});

// ===================== 7 22.4–27.06 short of zinc → topped up · not short → still fine =====================
const TH=430;
function tube(){return `<g ${SH}><rect x="-70" y="${-TH/2}" width="140" height="${TH}" rx="44" fill="#23262E" ${K6}/></g><rect x="-62" y="${TH/2-TH*.76}" width="124" height="${TH*.36}" fill="${GR2}" opacity=".26"/><rect class="lv" x="-54" width="108" rx="26"/><path d="M-70 ${TH/2-TH*.76}H70M-70 ${TH/2-TH*.4}H70" stroke="${GR2}" stroke-width="7" stroke-dasharray="16 11"/><rect x="-70" y="${-TH/2}" width="140" height="${TH}" rx="44" fill="none" stroke="#E9EDF3" stroke-width="8"/><text x="0" y="${TH/2-TH*.55}" text-anchor="middle" font-family="K" font-weight="900" font-size="42" fill="#fff" stroke="${INK}" stroke-width="9" paint-order="stroke">พอดี</text>`}
const setTube=(it,v)=>{const l=it.inner.querySelector('.lv'),h=(TH-24)*v;l.setAttribute('y',TH/2-12-h);l.setAttribute('height',h);l.setAttribute('fill',v<.38?ORG:v<.78?GR2:RED)};
low({s:22.4,e:27.06,tr:'slide',cam:[[22.4,1,540,540],[24.8,1,540,540],[27.5,1.02,540,535]],
 caps:[{at:22.5,out:23.5,html:`คนที่${rd('ขาด')}`,cls:'big'},{at:23.6,out:24.84,html:`ตัวนี้${tl('ช่วยเสริม')}`,cls:'big'},{at:24.96,out:25.96,html:`คนที่${hy('ไม่ค่อยขาด')}`,cls:'big'},{at:26.04,html:`กินแล้ว${tl('ไม่เกิน')}`,cls:'big'}],
 build(sc){[[280,'คนที่ขาด',ORG,.14,.55,23.66,{shirt:BLUE,mood:'sad'},{shirt:BLUE,mood:'happy'},22.4],[820,'ไม่ค่อยขาด',GR2,.46,.66,25.98,{g:'f',shirt:PINK,mood:'happy'},{g:'f',shirt:PINK,mood:'happy'},24.92]].forEach(([x,n,c,a,b,td,p0,p1,at],i)=>{
   const dim=(it,t)=>{it.O=i?.28+.72*cl((t-24.86)/.3):1-.55*cl((t-24.9)/.3)};
   A(sc,pill(n,c,INK,48,300),{x,y:130}).fn=dim;
   A(sc,person(p0),{x:x-120,y:775,s:1.02}).fn=(it,t)=>{dim(it,t);if(t>=td+.6)it.O=0};A(sc,person(p1),{x:x-120,y:775,s:1.02}).fn=(it,t)=>{dim(it,t);if(t<td+.6)it.O=0;it.Y=775-16*Math.abs(Math.sin((t-td)*6))*(t<td+1.8?1:0)};
   const u=A(sc,tube(),{x:x+95,y:520});u.fn=(it,t)=>{dim(it,t);setTube(it,a+(b-a)*eOC(cl((t-td-.36)/.6)))};
   drop(sc,x+95,235,420,td,.36,74,56,{at:td-.35,an:'pop'});
   A(sc,chk(44),{x:x+165,y:320,at:td+.8,an:'stamp'}).fn=dim});
  A(sc,`<path d="M0 -330V330" stroke="#fff" stroke-width="5" stroke-dasharray="14 16" opacity=".25"/>`,{x:548,y:460});fade(sc)}});

// ===================== 8 27.06–28.74 one capsule is the answer =====================
low({s:27.06,e:28.74,tr:'zoom',cam:[[27.06,1,540,540],[29.2,1.05,540,520]],
 caps:[{at:27.12,html:`1 เม็ด ${hy('ตอบโจทย์สุด')}`,size:92}],
 build(sc){glow(sc,540,450,400);A(sc,photo('hold.jpg',560,644),{x:325,y:425});A(sc,icap(185),{x:845,y:330,at:27.2,an:'pop',r:-14});A(sc,big('1 เม็ด',130),{x:845,y:590,at:27.45,an:'stamp',r:-3});fade(sc)}});

// ===================== 9 28.74–32.08 the amount the FDA allows =====================
low({s:28.74,e:32.08,tr:'slide',cam:[[28.74,1,540,540],[32.6,1.03,540,535]],
 caps:[{at:28.82,out:30.36,html:`ปริมาณที่ ${tl('อย. อนุญาต')}`,size:92},{at:30.46,html:`คนทั่วไป${hy('กินได้')}`,cls:'big'}],
 build(sc){glow(sc,540,450,360);A(sc,photo('fda.jpg',404,657),{x:290,y:410});ring(sc,193,307,88,19,29.4,-1,null,7);
  A(sc,jarI(280),{x:760,y:420,at:28.9,an:'up'});A(sc,chk(64),{x:920,y:610,at:29.9,an:'stamp'});fade(sc)}});

// ===================== 10 32.08–36.8 worked out for you → every day =====================
low({s:32.08,e:36.82,tr:'zoom',cam:[[32.08,1,540,540],[34.2,1.02,540,535],[34.4,1,540,540],[37,1.03,540,535]],
 caps:[{at:32.16,out:33.2,html:`1 เม็ด ${hy('คำนวณมาแล้ว')}`,size:90},{at:33.3,out:34.26,html:`${tl('ไม่ขาด')} ${tl('ไม่เกิน')}`,cls:'big'},{at:34.42,html:`กินได้${hy('ทุกวัน')}`,cls:'big'}],
 build(sc){const O=34.28;glow(sc,540,450,380);
  A(sc,icap(150,116),{x:200,y:430,out:O,r:-8});A(sc,txt('=',150,'#fff',16,50),{x:425,y:430,at:32.4,an:'pop',out:O});
  const d=A(sc,dial(235),{x:755,y:530,at:32.55,an:'pop',out:O});d.fn=(it,t)=>setDial(it,.1+.4*eOB(cl((t-32.85)/.5))+jig(t)*.5);
  // tear-off calendar: one page a day, one capsule a day
  const D=['จันทร์','อังคาร','พุธ','พฤหัสฯ','ศุกร์','เสาร์','อาทิตย์'],T0=34.5,DT=.23;
  const page=(n,hc)=>`<g ${SH}><rect x="-225" y="-250" width="450" height="500" rx="34" fill="${CRM}" ${K6}/><path d="M-225 -110V-216Q-225 -250 -191 -250H191Q225 -250 225 -216V-110Z" fill="${hc}" ${K6}/></g><circle cx="-110" cy="-250" r="15" fill="${INK}"/><circle cx="110" cy="-250" r="15" fill="${INK}"/><text y="-146" text-anchor="middle" font-family="K" font-weight="900" font-size="92" fill="${hc==GR2?'#fff':INK}">${n}</text><g transform="translate(0 42)">${icap(165)}</g><text y="200" text-anchor="middle" font-family="K" font-weight="900" font-size="64" fill="${INK}">1 เม็ด</text>`;
  A(sc,jarI(262),{x:820,y:385,at:34.34,an:'up'}).fn=(it,t)=>{it.S=1+.02*Math.sin(t*5)};
  const L=A(sc,page('ทุกวัน',GR2),{x:330,y:385,at:T0+6*DT+.12,an:'none'});L.fn=(it,t)=>{const k=cl((t-T0-7*DT)/.35);it.S=1+.07*Math.sin(Math.PI*k)};
  for(let i=6;i>=0;i--){const g=A(sc,page(D[i],ORG),{x:330,y:385,at:i?T0+i*DT-.1:34.34,an:i?'none':'up'}),te=T0+(i+1)*DT;g.fn=(it,t)=>{const k=cl((t-te+.06)/.2);it.X=330-150*k;it.Y=385-330*k*k;it.R=-26*k;it.O=k>=1?0:1-k*k*.9;}}
  A(sc,chk(58),{x:530,y:610,at:T0+7*DT+.08,an:'stamp'});
  ['จ','อ','พ','พฤ','ศ','ส','อา'].forEach((n,i)=>{const x=144+i*132,te=T0+(i+1)*DT-.06;
   const o=A(sc,`<circle r="42" fill="#2A2E38" stroke="#6B7280" stroke-width="5"/>${txt(n,44,'#C9CED8',0,15)}`,{x,y:722,at:34.36,an:'pop'});
   A(sc,chk(44),{x,y:722,at:te,an:'pop'})});
  fade(sc)}});
