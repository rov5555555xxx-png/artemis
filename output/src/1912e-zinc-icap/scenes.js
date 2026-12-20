// ===== zinc iCAP 19/12/69/2 (48.5 s) — dark-gold explainer style, all-new drawings =====
const hy=(t)=>`<span class="hy">${t}</span>`;
const GOLDC='#E6C68A',BLU='#5AA9FF',GLD='#F6C343',SLV='#CBD3DE';
function ring(sc,x,y,rx,ry,t0,rot){const r=A(sc,`<ellipse class="drw" rx="${rx}" ry="${ry}" fill="none" stroke="${RED}" stroke-width="9" transform="rotate(${rot||-4})"/>`,{x,y,at:t0,an:'fade'});r.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-t0)/0.35)));return r}
function arrowDn(sc,x,y,t0,r){return A(sc,`<path d="M0 -64V14M-28 -14L0 18L28 -14" stroke="${RED}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x,y,at:t0,an:'drop',r:r||0})}
function photoPanel(src,w,h){const id='cp'+src.replace(/\W/g,'')+w;return `<rect x="${-w/2-12}" y="${-h/2-12}" width="${w+24}" height="${h+24}" rx="26" fill="#fff" style="filter:drop-shadow(0 18px 26px rgba(0,0,0,.55))"/><clipPath id="${id}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16"/></clipPath><image href="${src}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`}
const SH=`style="filter:drop-shadow(0 14px 16px rgba(0,0,0,.45))"`;

// ---------- NEW character "Nong Fit": chibi, big round head, hoodie, sneakers ----------
// pose: idle | point | cheer | think | thumb ; mood: happy | wow | puzzled | sad
let GID=0;
function guy(o){o=o||{};const c=o.c||'#3C8DDE',hair=o.hair||'#2B2230',sk=o.skin||'#F5C6A0',m=o.mood||'happy',p=o.pose||'idle';const id='gy'+(GID++);
 const K=`stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
 let s=`<g ${SH}>`;
 // legs + sneakers
 s+=`<path d="M-26 -70V-14M26 -70V-14" stroke="#2F3448" stroke-width="26" stroke-linecap="round"/><path d="M-50 -6C-50 -24 -10 -26 -6 -10V0H-50z" fill="#fff" ${K}/><path d="M50 -6C50 -24 10 -26 6 -10V0H50z" fill="#fff" ${K}/>`;
 // arms (behind body)
 const arm=(side,pose)=>{const sx=side*58;let d;
  if(pose==='cheer')d=`M${sx} -170C${sx+side*30} -200 ${sx+side*40} -240 ${sx+side*34} -270`;
  else if(pose==='point'&&side>0)d=`M${sx} -160C${sx+40} -170 ${sx+80} -180 ${sx+110} -190`;
  else if(pose==='think'&&side<0)d=`M${sx} -160C${sx-20} -190 ${sx+10} -230 ${sx+40} -248`;
  else if(pose==='thumb'&&side>0)d=`M${sx} -160C${sx+34} -170 ${sx+50} -200 ${sx+52} -228`;
  else d=`M${sx} -165C${sx+side*18} -140 ${sx+side*22} -115 ${sx+side*20} -92`;
  const end=d.split(' ').slice(-2).map(Number);
  let h=`<path d="${d}" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="${end[0]}" cy="${end[1]}" r="15" fill="${sk}" ${K}/>`;
  if(pose==='thumb'&&side>0)h+=`<path d="M${end[0]-3} ${end[1]-12}V${end[1]-34}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M${end[0]-3} ${end[1]-12}V${end[1]-34}" stroke="${sk}" stroke-width="7" stroke-linecap="round"/>`;
  if(pose==='point'&&side>0)h+=`<path d="M${end[0]+8} ${end[1]-3}L${end[0]+30} ${end[1]-10}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M${end[0]+8} ${end[1]-3}L${end[0]+30} ${end[1]-10}" stroke="${sk}" stroke-width="6" stroke-linecap="round"/>`;
  return h};
 s+=arm(-1,p)+arm(1,p);
 // hoodie body
 s+=`<path d="M-62 -70C-66 -130 -60 -170 -40 -182H40C60 -170 66 -130 62 -70z" fill="${c}" ${K}/><path d="M-20 -182C-14 -160 14 -160 20 -182" fill="none" ${K}/><path d="M-10 -160V-130M10 -160V-130" ${K}/><rect x="-30" y="-118" width="60" height="30" rx="10" fill="rgba(0,0,0,.18)"/>`;
 // head
 s+=`<circle cx="0" cy="-262" r="78" fill="${sk}" ${K}/><ellipse cx="-80" cy="-258" rx="12" ry="17" fill="${sk}" ${K}/><ellipse cx="80" cy="-258" rx="12" ry="17" fill="${sk}" ${K}/>`;
 // hair: swoopy fringe
 s+=`<path d="M-80 -270C-86 -330 -40 -356 4 -350C50 -346 84 -318 80 -272C66 -300 40 -306 22 -296C10 -318 -24 -322 -40 -300C-56 -306 -72 -296 -80 -270z" fill="${hair}" ${K}/>`;
 // face
 s+=`<g class="fc">${face(m)}</g>`;
 s+=`<ellipse cx="-44" cy="-232" rx="12" ry="7" fill="#F29A8E" opacity=".55"/><ellipse cx="44" cy="-232" rx="12" ry="7" fill="#F29A8E" opacity=".55"/>`;
 return s+'</g>'}
function face(m){const K=`stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"`;let e,b,mo;
 const eye=(x,big)=>`<ellipse cx="${x}" cy="-258" rx="${big?11:9}" ry="${big?14:12}" fill="${INK}"/><circle cx="${x+3}" cy="-262" r="3.5" fill="#fff"/>`;
 if(m==='wow'){e=eye(-28,1)+eye(28,1);b=`<path d="M-42 -286Q-28 -296 -14 -288M14 -288Q28 -296 42 -286" ${K}/>`;mo=`<ellipse cx="0" cy="-218" rx="12" ry="15" fill="#7A2E2E" stroke="${INK}" stroke-width="5"/>`}
 else if(m==='puzzled'){e=eye(-28)+eye(28);b=`<path d="M-42 -284L-14 -290M14 -294Q28 -300 42 -288" ${K}/>`;mo=`<path d="M-14 -216Q0 -224 16 -212" ${K}/>`}
 else if(m==='sad'){e=eye(-28)+eye(28);b=`<path d="M-42 -282L-16 -290M16 -290L42 -282" ${K}/>`;mo=`<path d="M-16 -210Q0 -224 16 -210" ${K}/>`}
 else {e=`<path d="M-38 -258Q-28 -270 -18 -258M18 -258Q28 -270 38 -258" ${K} stroke-width="6"/>`;b='';mo=`<path d="M-20 -226Q0 -200 20 -226Z" fill="#7A2E2E" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`}
 return e+b+mo}
function mood(it,m){const f=it.inner.querySelector('.fc');if(f&&f.dataset.m!==m){f.dataset.m=m;f.innerHTML=face(m)}}

// ---------- NEW zinc token: faceted hexagon crystal ----------
function gem(r,c){r=r||30;c=c||SLV;const P=[...Array(6)].map((_,i)=>{const a=Math.PI/6+i*Math.PI/3;return `${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`}).join(' ');
 const Q=[...Array(6)].map((_,i)=>{const a=Math.PI/6+i*Math.PI/3;return `${(Math.cos(a)*r*.55).toFixed(1)},${(Math.sin(a)*r*.55).toFixed(1)}`}).join(' ');
 return `<polygon points="${P}" fill="${c}" stroke="${INK}" stroke-width="${Math.max(3,r/8)}" stroke-linejoin="round"/><polygon points="${Q}" fill="#fff" fill-opacity=".35"/><path d="M${(-r*.5).toFixed(1)} ${(-r*.62).toFixed(1)}L${(-r*.15).toFixed(1)} ${(-r*.8).toFixed(1)}" stroke="#fff" stroke-width="${r/7}" stroke-linecap="round" opacity=".8"/><text y="${r*.3}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*.78}" fill="${INK}">Zn</text>`}

// ---------- NEW cutaway pellet: sphere with a quarter cut showing the coats ----------
const COAT=['#E4E7EB','#FFFFFF','#D3D7DD','#F6F7F9'];
function cutaway(id,R){R=R||170;let s=`<g ${SH}><circle r="${R}" fill="${COAT[0]}" stroke="${INK}" stroke-width="7"/><ellipse cx="${-R*.35}" cy="${-R*.42}" rx="${R*.28}" ry="${R*.14}" fill="#fff" opacity=".9" transform="rotate(-30)"/>`;
 const sec=(r,c,i)=>`<path id="${id}${i}" d="M0 0L${r} 0A${r} ${r} 0 0 0 0 ${-r}Z" fill="${c}" stroke="${INK}" stroke-width="4"/>`;
 COAT.forEach((c,i)=>{s+=sec(R*(1-i*.2),c,i)});
 s+=`<g transform="translate(${R*.16} ${-R*.16})">${gem(R*.22,SLV)}</g></g>`;return s}

// ---------- props ----------
function hourglass(id){return `<g ${SH}><rect x="-110" y="-200" width="220" height="26" rx="10" fill="${GOLDC}" stroke="${INK}" stroke-width="6"/><rect x="-110" y="174" width="220" height="26" rx="10" fill="${GOLDC}" stroke="${INK}" stroke-width="6"/>
<path d="M-90 -174C-90 -80 -14 -40 -14 0C-14 40 -90 80 -90 174H90C90 80 14 40 14 0C14 -40 90 -80 90 -174z" fill="rgba(200,225,255,.12)" stroke="${INK}" stroke-width="6"/>
<path d="M-90 -174C-90 -80 -14 -40 -14 0C-14 40 -90 80 -90 174H90C90 80 14 40 14 0C14 -40 90 -80 90 -174z" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>
<g id="${id}"></g></g>`}
function gauge(id){let s=`<g ${SH}><path d="M-170 0A170 170 0 0 1 170 0" fill="#1C1F27" stroke="${INK}" stroke-width="8"/>`;
 const seg=(a0,a1,c)=>{const p=a=>[Math.cos(Math.PI*(1-a))*140,-Math.sin(Math.PI*(1-a))*140];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A140 140 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${c}" stroke-width="26" fill="none"/>`};
 s+=seg(0,.4,TEAL)+seg(.4,.7,YEL)+seg(.7,1,RED);
 s+=`<g id="${id}"><path d="M0 -8L130 0L0 8z" fill="#fff" stroke="${INK}" stroke-width="3"/></g><circle r="20" fill="${GOLDC}" stroke="${INK}" stroke-width="6"/>`;
 return s+`<text x="-130" y="44" font-family="K" font-weight="900" font-size="26" fill="#9AA0AC">ช้า</text><text x="130" y="44" text-anchor="end" font-family="K" font-weight="900" font-size="26" fill="${RED}">เร็ว</text></g>`}
function beaker(id){return `<g ${SH}><path d="M-100 -180V150C-100 172 -82 184 -60 184H60C82 184 100 172 100 150V-180" fill="rgba(200,225,255,.10)" stroke="${INK}" stroke-width="8"/><clipPath id="${id}c"><path d="M-92 -180V150C-92 166 -78 176 -60 176H60C78 176 92 166 92 150V-180z"/></clipPath><g clip-path="url(#${id}c)"><rect id="${id}" x="-100" y="0" width="200" height="200" fill="${GOLDC}" opacity=".85"/><rect id="${id}w" x="-100" y="0" width="200" height="12" fill="#fff" opacity=".35"/></g>${[-120,-60,0,60,120].map(y=>`<path d="M60 ${y}H92" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>`).join('')}<path d="M-120 -180H120" stroke="${INK}" stroke-width="10" stroke-linecap="round"/></g>`}
function medal(){return `<g ${SH}><path d="M-60 -10L-100 150L-60 128L-36 170L0 40zM60 -10L100 150L60 128L36 170L0 40z" fill="${RED}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle r="110" fill="${GLD}" stroke="${INK}" stroke-width="8"/><circle r="84" fill="none" stroke="#7A5B2E" stroke-width="5" stroke-dasharray="8 8"/>${star(52,'#FFF3C4')}</g>`}
function banner(txt){return `<g ${SH}><path d="M-230 -50H230L200 0L230 50H-230L-200 0z" fill="${GOLDC}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="-160" y="-30" width="96" height="60" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="-160" y="-30" width="96" height="10" fill="#E5483A"/><rect x="-160" y="20" width="96" height="10" fill="#E5483A"/><rect x="-160" y="-10" width="96" height="20" fill="#2D3A8C"/><text x="70" y="14" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="${INK}">${txt}</text></g>`}
function phone(){return `<g ${SH}><rect x="-150" y="-290" width="300" height="580" rx="44" fill="#1A1C22" stroke="#9AA0AC" stroke-width="7"/><rect x="-132" y="-270" width="264" height="540" rx="30" fill="#F4EFE6"/><circle cx="0" cy="-252" r="7" fill="#1A1C22"/><text x="0" y="110" text-anchor="middle" font-family="K" font-weight="900" font-size="30" fill="#23283B">ZINC iCAP</text><text x="0" y="140" text-anchor="middle" font-family="K" font-weight="600" font-size="22" fill="#6B7385">ซิงค์ บิสไกลซิเนต</text><rect x="-132" y="150" width="264" height="120" fill="#fff"/><rect x="-118" y="178" width="236" height="74" rx="37" fill="#FFD43B" stroke="${INK}" stroke-width="5"/>
<path d="M-74 200H-30L-36 232H-68z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-62 200C-62 188 -42 188 -42 200" fill="none" stroke="${INK}" stroke-width="5"/><text x="34" y="226" text-anchor="middle" font-family="K" font-weight="900" font-size="30" fill="${INK}">สั่งเลย</text></g>`}
function tapFinger(){return `<path d="M0 0C-4 -30 -2 -60 0 -74C4 -88 24 -88 26 -72V-24C32 -30 48 -28 50 -16C58 -22 72 -18 74 -6C84 -10 96 -2 96 12C96 56 78 84 42 90C14 94 -16 78 -24 50C-30 32 -22 14 0 0z" fill="#F5C6A0" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`}

// ---------- release chart, drawn as a glowing monitor (same curve shapes the user picked) ----------
const CX0=200,CX1=900,CY0=620,CYH=300;
const hx=h=>CX0+(CX1-CX0)*h/8, vy=v=>CY0-CYH*v;
const vBlue=h=>0.9*Math.pow(h/2,2)*Math.exp(2*(1-h/2));
const vGold=h=>0.82*(1-Math.exp(-h*1.1))*(h<6?1:Math.exp(-(h-6)*0.3));
function pathTo(f,h1){let d='';for(let h=0;h<=h1+1e-6;h+=0.05)d+=(d?'L':'M')+hx(h).toFixed(1)+' '+vy(f(h)).toFixed(1);return d}
function monitor(){let s=`<g ${SH}><rect x="${CX0-110}" y="${CY0-CYH-90}" width="${CX1-CX0+190}" height="${CYH+200}" rx="34" fill="#2A2E38" stroke="${INK}" stroke-width="8"/><rect x="${CX0-86}" y="${CY0-CYH-66}" width="${CX1-CX0+142}" height="${CYH+152}" rx="20" fill="#0E1A1C"/>`;
 for(let h=0;h<=8;h++)s+=`<path d="M${hx(h)} ${CY0-CYH-30}V${CY0}" stroke="#2BB3A3" stroke-opacity=".14" stroke-width="2"/>`;
 for(let v=0;v<=4;v++)s+=`<path d="M${CX0} ${vy(v/4)}H${CX1}" stroke="#2BB3A3" stroke-opacity=".14" stroke-width="2"/>`;
 for(let h=0;h<=8;h+=2)s+=`<text x="${hx(h)}" y="${CY0+40}" text-anchor="middle" font-family="K" font-weight="900" font-size="28" fill="#7FD6CB">${h}</text>`;
 s+=`<path d="M${CX0} ${CY0-CYH-30}V${CY0}H${CX1+10}" stroke="#7FD6CB" stroke-width="4" fill="none"/><text x="${CX1+10}" y="${CY0+40}" text-anchor="end" font-family="K" font-weight="900" font-size="22" fill="#7FD6CB" dx="40">ชม.</text><text x="${CX0}" y="${CY0-CYH-36}" font-family="K" font-weight="900" font-size="26" fill="${GOLDC}">ระดับซิงค์ในร่างกาย</text>`;
 return s+`<circle cx="${CX1+60}" cy="${CY0-CYH-44}" r="8" fill="${RED}"/></g>`}

// ===================== S1 0-4.40 "what is this one?" — REAL capsule photo on frame 0 =====================
scene({s:0,e:4.4,cam:[[0,1,540,490],[2.0,1,540,490],[2.6,1.1,470,470],[4.4,1.1,470,470]],
 caps:[{at:-1,out:2.05,html:`ซิงค์ตัวนี้ ${hy('คืออะไร?')}`,cls:'big'},{at:2.1,html:`ซิงค์ฟอร์ม${hy('ดูดซึมดี')}อยู่แล้ว`,size:66}],
 build(sc){
  const ph=A(sc,photoPanel('cap1.jpg',500,500),{x:390,y:440,at:-1});ph.fn=(it,t)=>{it.R=-3+Math.sin(t*1.6)*1.2};
  A(sc,`<circle r="150" fill="rgba(255,226,170,.16)"/>`,{x:810,y:560,at:-1,pulse:3});
  A(sc,jar(190),{x:840,y:780,at:-1,float:.6});
  const q=A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="210" fill="${GLD}" stroke="${INK}" stroke-width="12" paint-order="stroke">?</text>`,{x:850,y:330,at:-1,r:12,out:2.1});q.fn=(it,t)=>{it.R=12+7*Math.sin(t*3.4);it.S=1+0.05*Math.sin(t*6)};
  // zoom into the pellets: ring + label
  { const cx=388,cy=440,rx=220,ry=102,rot=-25*Math.PI/180;let d='';
    for(let k=0;k<=1.0001;k+=0.01){const th=-Math.PI*0.75+k*2*Math.PI;const x=Math.cos(th)*rx,y=Math.sin(th)*ry;d+=(d?'L':'M')+(cx+x*Math.cos(rot)-y*Math.sin(rot)).toFixed(1)+' '+(cy+x*Math.sin(rot)+y*Math.cos(rot)).toFixed(1)}
    const rg=A(sc,`<path class="drw" d="${d}Z" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>`,{x:0,y:0,at:2.2,an:'fade'});rg.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-2.2)/0.45))); }
  A(sc,chip('เม็ดเล็กๆ ข้างใน',GLD,INK,28),{x:350,y:175,at:2.45,an:'pop'});
  A(sc,chip('ดูดซึมดี',TEAL,'#fff',30),{x:560,y:660,at:2.8,an:'stamp'});
 }});

// ===================== S2 4.40-7.74 bisglycinate -> popular worldwide (globe + pins) -> coated layer by layer =====================
function globe(){return `<g style="filter:drop-shadow(0 0 30px rgba(90,169,255,.45))"><radialGradient id="ocg" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#2A6FC0"/><stop offset="1" stop-color="#0E2C55"/></radialGradient><circle r="290" fill="url(#ocg)" stroke="#8CCBFF" stroke-width="5"/><path id="glg" d="" fill="none" stroke="#9FD3FF" stroke-opacity=".22" stroke-width="2"/><path id="gll" d="" fill="#6EC1FF" stroke="#CFEAFF" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-100" cy="-120" r="140" fill="#fff" opacity=".07"/><g id="glp"></g></g>`}
function pin(sc){return `<g transform="scale(${sc})"><path d="M0 0C-8 -18 -30 -34 -30 -56A30 30 0 0 1 30 -56C30 -34 8 -18 0 0z" fill="${RED}" stroke="${INK}" stroke-width="5"/><circle cy="-56" r="11" fill="#fff"/></g>`}
scene({s:4.4,e:7.74,tr:'iris',cam:[[4.4,1,540,490],[6.4,1,540,490],[6.8,1.06,540,470],[7.74,1.1,540,470]],
 caps:[{at:4.44,out:5.9,html:`ซิงค์${hy('บิสไกลซิเนต')}`},{at:5.94,out:6.62,html:`<span class="tl">นิยมในต่างประเทศ</span>`},{at:6.66,html:`เอามา${hy('เคลือบหลายๆ ชั้น')}`}],
 build(sc){
  const gl=A(sc,globe(),{x:540,y:575,s:.9,at:4.42,an:'up'});gl.fn=(it,t)=>{const k=eIO(cl((t-6.42)/0.25));it.O=1-k;it.S=.9-0.3*k};
  const g=A(sc,gem(80,SLV),{x:540,y:205,at:4.42,an:'pop'});g.fn=(it,t)=>{const k=eIO(cl((t-6.42)/0.3));it.X=540;it.Y=205+245*k-(1-k)*8*Math.sin(t*3);it.S=1-0.3*k;it.R=(1-k)*Math.sin(t*2)*5};
  A(sc,chip('บิสไกลซิเนต','#fff',INK,30),{x:780,y:200,at:4.6,an:'pop',out:6.42});
  [[120,'#E58C3A','#7A4A22'],[960,'#6C5CE7','#E8C26A']].forEach(([x,c,h],i)=>A(sc,guy({c,hair:h,mood:'happy',pose:'cheer'}),{x,y:830,s:.5,at:5.3+i*.08,an:'up',out:6.42}));
  const NP=GEO.pins[0].length,PT=[...Array(NP)].map((_,i)=>5.15+((i*7)%NP)*0.026);
  const VIS=GEO.pins[0].map((_,i)=>GEO.pins.every(f=>f[i][2]));
  sc.upd0=t=>{const f=Math.max(0,Math.min(GEO.land.length-1,Math.round((t-4.42)/2.1*(GEO.land.length-1))));$('gll').setAttribute('d',GEO.land[f]);$('glg').setAttribute('d',GEO.grat[f]);
   let p='';GEO.pins[f].forEach(([x,y],i)=>{if(VIS[i])p+=`<g transform="translate(${x} ${y})">${pin(0.62)}</g>`});$('glp').innerHTML=p};
  // coating: each white layer is wrapped around the zinc one at a time
  const R0=56,BW=34;let L='';
  for(let i=0;i<4;i++){const r=R0+BW*i+BW/2,C=2*Math.PI*r;L+=`<circle id="ly${i}" r="${r}" fill="none" stroke="${COAT[(i+1)%4]}" stroke-width="${BW+1}" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90)"/><circle id="lo${i}" r="${R0+BW*(i+1)}" fill="none" stroke="${INK}" stroke-width="5" opacity="0"/>`}
  A(sc,`<g ${SH}>${L}</g>`,{x:540,y:450,at:6.6});
  const br=A(sc,`<circle r="16" fill="#fff" style="filter:drop-shadow(0 0 14px #fff)"/>`,{x:540,y:450,at:6.68,out:7.72});
  A(sc,`<rect x="-92" y="-34" width="184" height="68" rx="34" fill="${GLD}" stroke="${INK}" stroke-width="5"/><text id="lc2" y="13" text-anchor="middle" font-family="K" font-weight="900" font-size="34" fill="${INK}">ชั้นที่ 1</text>`,{x:850,y:220,at:6.7,an:'pop'});
  const T0=6.64,D=0.22;
  sc.upd=t=>{sc.upd0(t);const n=Math.max(1,Math.min(4,1+Math.floor((t-T0)/D)));$('lc2').textContent='ชั้นที่ '+n;
   for(let i=0;i<4;i++){const r=R0+BW*i+BW/2,C=2*Math.PI*r,k=eIO(cl((t-T0-i*D)/(D*0.9)));$('ly'+i).setAttribute('stroke-dashoffset',C*(1-k));$('lo'+i).setAttribute('opacity',k>=1?1:0)}
   const i=Math.min(3,Math.floor(Math.max(0,t-T0)/D)),k=eIO(cl((t-T0-i*D)/(D*0.9))),r=R0+BW*i+BW/2,a=-Math.PI/2+k*2*Math.PI;br.X=540+Math.cos(a)*r;br.Y=450+Math.sin(a)*r};
 }});

// ===================== S3 7.74-10.38 releases slowly — why? =====================
scene({s:7.74,e:10.38,tr:'slide',cam:[[7.74,1,540,490],[9.0,1,540,490],[9.5,1.1,640,470],[10.38,1.1,640,470]],
 caps:[{at:7.78,out:9.1,html:`เพื่อให้${hy('ค่อยๆ ปลดปล่อย')}`},{at:9.14,html:`ทำไมต้อง<span class="rd">ทำแบบนั้น?</span>`}],
 build(sc){
  A(sc,hourglass('hg3'),{x:360,y:460,at:7.76,an:'pop'});
  A(sc,chip('ทีละนิด','#fff',INK,28),{x:360,y:205,at:8.1,an:'pop'});
  const u=A(sc,guy({c:'#3C8DDE',mood:'happy',pose:'idle'}),{x:790,y:790,s:.8,at:7.8,an:'right'});u.fn=(it,t)=>mood(it,t>9.1?'puzzled':'happy');
  const q=A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="200" fill="${GLD}" stroke="${INK}" stroke-width="12" paint-order="stroke">?</text>`,{x:930,y:330,at:9.15,an:'stamp',r:12});q.fn=(it,t)=>{it.R=12+6*Math.sin(t*3.4)};
  sc.upd=t=>{let s='';const top=Math.max(0,4-Math.floor((t-7.9)/0.5));for(let i=0;i<top;i++)s+=`<g transform="translate(${-36+(i%2)*72} ${-120+Math.floor(i/2)*40})">${gem(24)}</g>`;
   for(let i=0;i<5;i++){const t0=8.0+i*0.5,d=t-t0;if(d<0)continue;const y=Math.min(140-Math.floor(i/2)*40,-10+d*420);s+=`<g transform="translate(${d*420<150?0:(-36+(i%2)*72)} ${y})">${gem(24)}</g>`}
   $('hg3').innerHTML=s};
 }});

// ===================== S4 10.38-17.18 absorbs too fast: peak 2 h, then drops till 8 h =====================
scene({s:10.38,e:17.18,tr:'iris',cam:[[10.38,1,540,480],[12.7,1,540,480],[13.3,1.12,470,470],[14.9,1.12,470,470],[15.5,1,540,480],[17.18,1,540,480]],
 caps:[{at:10.42,out:12.82,html:`เพราะดูดซึม<span class="rd">เร็วเกินไป</span>`,size:66},{at:12.86,out:15.0,html:`${hy('2 ชม.แรก')} ขึ้นสูงสุด`},{at:15.04,out:16.2,html:`แล้วค่อยๆ <span class="rd">ลดลง</span>`},{at:16.24,html:`จนครบ ${hy('8 ชม.')}`}],
 build(sc){
  // speedometer jumps to red
  const ga=A(sc,gauge('gn4'),{x:540,y:560,s:1.5,at:10.4,an:'pop',out:12.7});
  A(sc,chip('ความเร็วการดูดซึม','#fff',INK,28),{x:540,y:250,at:10.5,an:'pop',out:12.7});
  // monitor chart
  A(sc,monitor(),{at:12.75,an:'up'});
  A(sc,`<path id="cb4f" d="M0 0" fill="${BLU}" fill-opacity=".14"/><path id="cb4" d="M0 0" stroke="${BLU}" stroke-width="10" fill="none" stroke-linecap="round" style="filter:drop-shadow(0 0 10px rgba(90,169,255,.9))"/>`,{at:12.75});
  const dot=A(sc,`<circle r="14" fill="#fff" stroke="${BLU}" stroke-width="6" style="filter:drop-shadow(0 0 10px rgba(90,169,255,1))"/>`,{at:12.9});
  dot.fn=(it,t)=>{const h=sc.h||0;it.X=hx(h);it.Y=vy(vBlue(h))};
  A(sc,chip('บิสไกลซิเนตทั่วไป',BLU,'#fff',26),{x:760,y:CY0-CYH-46,at:12.9,an:'pop'});
  ring(sc,hx(2),vy(0.9)+2,64,44,14.3);
  A(sc,chip('2 ชม. สูงสุด',RED,'#fff',28),{x:hx(2)+150,y:vy(0.9)-14,at:14.4,an:'pop'});
  A(sc,`<path d="M0 0L150 120" stroke="${RED}" stroke-width="9" stroke-dasharray="14 12" stroke-linecap="round"/><path d="M150 120l-34 -4M150 120l-6 -32" stroke="${RED}" stroke-width="9" stroke-linecap="round"/>`,{x:hx(3.2),y:vy(vBlue(3.2))-30,at:15.1,an:'fade'});
  A(sc,chip('8 ชม.',GLD,INK,30),{x:hx(8)-10,y:vy(0.1)-60,at:16.3,an:'stamp'});
  sc.upd=t=>{const a=t<11.2?-3+0.5*cl((t-10.4)/0.8):-0.3+Math.sin(t*30)*0.04;$('gn4').setAttribute('transform',`rotate(${(Math.PI*(1-(-a/Math.PI+1)))*0}) rotate(${-180+180*(t<10.6?0.1:Math.min(0.97,0.1+0.87*eOB(cl((t-10.6)/0.6))))+Math.sin(t*28)*2*cl(t-11.2)})`);
   const h=t<12.9?0:t<14.3?2*eOC(cl((t-12.9)/1.3)):2+6*eIO(cl((t-14.6)/1.9));sc.h=h;
   $('cb4').setAttribute('d',h>0?pathTo(vBlue,h):'M0 0');$('cb4f').setAttribute('d',h>0?pathTo(vBlue,h)+`L${hx(h)} ${CY0}L${CX0} ${CY0}Z`:'M0 0')};
  sc.shake=t=>(t>11.15&&t<11.45)?Math.sin(t*90)*5:0;
 }});

// ===================== S5 17.18-24.70 this one: many coats -> slow release -> body keeps getting zinc -> stays longer =====================
scene({s:17.18,e:24.7,tr:'slide',cam:[[17.18,1,540,490],[24.7,1.04,540,480]],
 caps:[{at:17.22,out:19.1,html:`แต่ตัวนี้${hy('เคลือบหลายชั้น')}`},{at:19.14,out:20.5,html:`<span class="tl">ค่อยๆ ปลดปล่อย</span>`},{at:20.54,out:22.76,html:`ร่างกาย${hy('ได้รับซิงค์เรื่อยๆ')}`,size:66},{at:22.8,html:`อยู่ในร่างกาย<span class="tl">นานกว่า</span>`}],
 build(sc){
  { const R=140,TT=[18.0,19.2,20.4,21.6];
    let g=`<g ${SH}><circle id="c5o" r="${R}" fill="${COAT[0]}" stroke="${INK}" stroke-width="7"/><ellipse id="c5h" cx="${-R*.35}" cy="${-R*.42}" rx="${R*.28}" ry="${R*.14}" fill="#fff" opacity=".9" transform="rotate(-30)"/>`;
    for(let i=0;i<4;i++){const r=R*(1-i*.2);g+=`<path id="c5${i}" d="M0 0L${r} 0A${r} ${r} 0 0 0 0 ${-r}Z" fill="${COAT[i]}" stroke="${INK}" stroke-width="4"/>`}
    g+=`<g id="c5gg" transform="translate(${R*.16} ${-R*.16})">${gem(R*.22)}</g></g>`;A(sc,g,{x:230,y:300,at:17.2,an:'pop'});
    sc.peel=t=>{let r=R,c=0;TT.forEach((t0,i)=>{const k=eIO(cl((t-t0)/0.9));$('c5'+i).setAttribute('opacity',1-k);r-=R*.2*k;if(k>=0.5)c=Math.min(3,i+1)});
      $('c5o').setAttribute('r',Math.max(0,r));const kl=eIO(cl((t-TT[3])/0.9));$('c5o').setAttribute('opacity',1-kl);$('c5h').setAttribute('opacity',.9*(1-kl));$('c5gg').setAttribute('transform',`translate(${R*.16*(1-kl)} ${-R*.16*(1-kl)})`);$('c5o').setAttribute('fill',COAT[c]);const h=$('c5h');h.setAttribute('cx',-r*.35);h.setAttribute('cy',-r*.42);h.setAttribute('rx',r*.28);h.setAttribute('ry',r*.14)}; }
  A(sc,chip('iCAP',GLD,INK,30),{x:230,y:130,at:17.3,an:'pop'});
  A(sc,beaker('bk5'),{x:560,y:560,at:17.2,an:'up'});
  A(sc,chip('ซิงค์ในร่างกาย','#fff',INK,26),{x:560,y:340,at:17.5,an:'pop'});
  const u=A(sc,guy({c:TEAL,mood:'happy',pose:'thumb'}),{x:850,y:790,s:.72,at:17.3,an:'right'});
  // gems drip one by one from the pellet into the beaker
  for(let i=0;i<10;i++){const t0=18.3+i*0.6;const g=A(sc,gem(18),{x:230,y:300,at:t0,an:'fade'});g.fn=(it,t)=>{const k=cl((t-t0)/0.9);it.X=230+(540-230)*k+(i%3-1)*20*k;it.Y=300-90*Math.sin(k*Math.PI)+(560-300)*k*k;it.O=t<t0||k>=1?0:1;it.R=k*200}}
  const clk=A(sc,`<circle r="54" fill="#fff" stroke="${INK}" stroke-width="6"/><g id="hd5"><path d="M0 0V-36" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g><circle r="7" fill="${INK}"/><text id="hr5" y="92" text-anchor="middle" font-family="K" font-weight="900" font-size="32" fill="#fff">1 ชม.</text>`,{x:790,y:200,at:17.4,an:'pop'});
  sc.upd=t=>{sc.peel(t);
   const lv=0.12+0.62*eOC(cl((t-18.6)/2.0))+0.02*Math.sin(t*3);const H=356*lv;$('bk5').setAttribute('y',176-H);$('bk5').setAttribute('height',H);$('bk5w').setAttribute('y',176-H);
   const hrs=1+Math.min(5,Math.floor(Math.max(0,t-17.4)/1.25));$('hr5').textContent=hrs+' ชม.';$('hd5').setAttribute('transform',`rotate(${(t-17.4)*290})`)};
  A(sc,`<g transform="scale(.75)">${check()}</g>`,{x:680,y:300,at:22.9,an:'stamp'});
 }});

// ===================== S6 24.70-31.02 ordinary drops after 2 h; this one high up to 6 h =====================
scene({s:24.7,e:31.02,tr:'iris',cam:[[24.7,1,540,480],[28.3,1,540,480],[28.9,1.1,520,470],[31.02,1.1,520,470]],
 caps:[{at:24.74,out:26.26,html:`ทั่วไป ${hy('2 ชม.')} แล้วลดลง`},{at:26.3,out:28.86,html:`ตัวนี้สูงได้ถึง <span class="hy">6 ชม.</span>`},{at:28.9,html:`6 ชม.แรก <span class="tl">แทบไม่ลดลง</span>`}],
 build(sc){
  A(sc,monitor(),{at:24.7});
  const bl=A(sc,`<path d="${pathTo(vBlue,8)}" stroke="${BLU}" stroke-width="9" fill="none" stroke-linecap="round"/>`,{at:24.7});bl.fn=(it,t)=>{it.O=1-0.6*cl((t-26.3)/0.4)};
  A(sc,chip('ทั่วไป',BLU,'#fff',26),{x:hx(3.6),y:vy(vBlue(3.6))+46,at:24.75,an:'pop'});
  A(sc,`<path id="cg6f" d="M0 0" fill="${GLD}" fill-opacity=".2"/><path id="cg6" d="M0 0" stroke="${GLD}" stroke-width="13" fill="none" stroke-linecap="round" style="filter:drop-shadow(0 0 12px rgba(246,195,67,.9))"/>`,{at:24.7});
  const dot=A(sc,`<circle r="15" fill="#fff" stroke="${GLD}" stroke-width="6" style="filter:drop-shadow(0 0 10px rgba(246,195,67,1))"/>`,{at:26.3});dot.fn=(it,t)=>{const h=sc.h||0;it.X=hx(h);it.Y=vy(vGold(h))};
  A(sc,chip('iCAP',GLD,INK,28),{x:hx(4.6),y:vy(0.82)+70,at:26.6,an:'pop'});
  A(sc,`<path d="M${hx(6)} ${CY0}V${CY0-CYH-14}" stroke="#F3D9A4" stroke-width="5" stroke-dasharray="12 10"/>`,{at:27.6,an:'fade'});
  A(sc,chip('6 ชม.',GLD,INK,32),{x:hx(6)+70,y:CY0-CYH+6,at:27.6,an:'stamp',pulse:7});
  const bx=A(sc,`<rect class="drw" x="${hx(2.2)}" y="${vy(0.82)-34}" width="${hx(6)-hx(2.2)}" height="68" rx="30" fill="none" stroke="${RED}" stroke-width="8"/>`,{at:29.0,an:'fade'});bx.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-29.0)/0.4)));
  arrowDn(sc,hx(4.1),vy(0.82)-80,29.3);
  sc.upd=t=>{const h=t<26.3?0:6*eIO(cl((t-26.3)/1.6))+2*eIO(cl((t-28.0)/0.8));sc.h=h;$('cg6').setAttribute('d',h>0?pathTo(vGold,h):'M0 0');$('cg6f').setAttribute('d',h>0?pathTo(vGold,h)+`L${hx(h)} ${CY0}L${CX0} ${CY0}Z`:'M0 0')};
 }});

// ===================== S7 31.02-32.48 that's the advantage =====================
scene({s:31.02,e:32.48,tr:'zoom',cam:[[31.02,1.12,540,470],[32.48,1,540,480]],
 caps:[{at:31.06,html:`นี่แหละ ${hy('ข้อดี!')}`,cls:'big'}],
 build(sc){
  A(sc,medal(),{x:330,y:420,at:31.04,an:'stamp',r:-8});
  A(sc,jar(200),{x:600,y:740,at:31.06,an:'pop'});
  A(sc,guy({c:'#E58C3A',hair:'#2B2230',mood:'happy',pose:'thumb'}),{x:880,y:790,s:.72,at:31.1,an:'right'});
  [[180,250],[500,230],[760,300]].forEach(([x,y],i)=>A(sc,star(20,GLD),{x,y,at:31.2+i*.08,an:'pop',spin:120}));
  FLASH.push(31.05);
 }});

// ===================== S8 32.48-37.82 made in Thailand, Thai factory (real photos), iCAP, stays longer =====================
scene({s:32.48,e:37.82,tr:'iris',cam:[[32.48,1,540,480],[37.82,1.04,540,470]],
 caps:[{at:32.52,out:33.7,html:`<span class="hy">ผลิตในไทย</span>`,cls:'big'},{at:33.74,out:34.76,html:`โรงงานไทย`,cls:'big'},{at:34.8,out:36.0,html:`นวัตกรรมใหม่ ${hy('iCAP')}`},{at:36.04,html:`อยู่ในร่างกาย${hy('นานกว่าเดิม')}`,size:66}],
 build(sc){
  A(sc,banner('ผลิตในไทย'),{x:540,y:260,at:32.5,an:'drop'});
  A(sc,jar(220),{x:540,y:760,at:32.55,an:'up',out:33.7});
  const P=[['p1.jpg',33.72],['p2.jpg',34.78],['p3.jpg',36.0]];
  P.forEach(([f,t0],i)=>{const it=A(sc,photoPanel(f,600,400),{x:540,y:520,at:t0,an:'pop',out:i<2?P[i+1][1]:null});it.fn=(it,t)=>{it.R=(i%2?2:-2)}});
  A(sc,chip('โรงงานไทย',RED,'#fff',30),{x:330,y:330,at:33.85,an:'stamp'});
  A(sc,chip('iCAP Pellet Technology',GLD,INK,28),{x:690,y:730,at:34.9,an:'pop'});
 }});

// ===================== S9 37.82-42.94 good -> better: level-up bar =====================
scene({s:37.82,e:42.94,tr:'slide',cam:[[37.82,1,540,480],[42.94,1.03,540,470]],
 caps:[{at:37.86,out:39.84,html:`บิสไกลซิเนต ${hy('ดูดซึมดีอยู่แล้ว')}`,size:62},{at:39.88,out:41.36,html:`<span class="tl">พัฒนาขึ้นไปอีก!</span>`,cls:'big'},{at:41.4,html:`เก็บในร่างกาย${hy('ได้นานขึ้น')}`}],
 build(sc){
  const LV=[[200,'Lv.1','ทั่วไป','#6B7385',37.9],[540,'Lv.2','ดูดซึมดี',BLU,38.3],[880,'Lv.3','อยู่นานขึ้น',GLD,40.0]];
  A(sc,`<rect x="-400" y="-22" width="800" height="44" rx="22" fill="#1C1F27" stroke="${INK}" stroke-width="6"/><rect id="xp9" x="-392" y="-14" width="0" height="28" rx="14" fill="${GLD}"/>`,{x:540,y:560,at:37.85,an:'pop'});
  LV.forEach(([x,lv,txt,c,t0],i)=>{A(sc,`<g ${SH}><circle r="${i==2?92:76}" fill="${c}" stroke="${INK}" stroke-width="7"/><text y="-8" text-anchor="middle" font-family="K" font-weight="900" font-size="${i==2?40:34}" fill="${i==2?INK:'#fff'}">${lv}</text><text y="${i==2?32:28}" text-anchor="middle" font-family="K" font-weight="900" font-size="${i==2?28:24}" fill="${i==2?INK:'#fff'}">${txt}</text></g>`,{x,y:560,at:t0,an:'stamp'})});
  A(sc,chip('iCAP',GLD,INK,32),{x:880,y:420,at:40.1,an:'pop'});
  const u=A(sc,guy({c:TEAL,mood:'happy',pose:'cheer'}),{x:200,y:440,s:.6,at:37.9,an:'pop'});
  u.fn=(it,t)=>{const k1=eIO(cl((t-38.4)/0.6)),k2=eIO(cl((t-40.1)/0.7));it.X=200+340*k1+340*k2;it.Y=450-Math.sin(k1*Math.PI)*80-Math.sin(k2*Math.PI)*90-(t>40.8?Math.abs(Math.sin(t*6))*14:0);mood(it,t>40?'wow':'happy')};
  A(sc,`<path d="M0 60V-50M-36 -14L0 -54L36 -14" stroke="#5EE0C8" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:1010,y:400,at:40.2,an:'pop',bob:1});
  [[760,250],[960,240],[1000,330]].forEach(([x,y],i)=>A(sc,star(18,GLD),{x,y,at:40.4+i*.1,an:'pop',spin:90}));
  sc.upd=t=>{const p=0.45*eOC(cl((t-38.0)/0.8))+0.55*eOC(cl((t-40.0)/0.9));$('xp9').setAttribute('width',784*p)};
 }});

// ===================== S10 42.94-48.51 new innovation — tap the yellow basket — just launched =====================
scene({s:42.94,e:48.51,tr:'iris',cam:[[42.94,1,540,480],[44.7,1,540,480],[45.3,1.08,620,500],[46.6,1.08,620,500],[47.2,1,540,480],[48.51,1.02,540,480]],
 caps:[{at:42.98,out:44.76,html:`นวัตกรรมใหม่ของ${hy('ซิงค์')}`},{at:44.8,out:46.7,html:`กดที่<span class="hy">ตะกร้าสีเหลือง</span>`},{at:46.74,html:`<span class="rd">เพิ่งเปิดตัวใหม่!</span>`,cls:'big'}],
 build(sc){
  A(sc,`<circle r="170" fill="rgba(255,226,170,.16)"/>`,{x:290,y:660,at:42.94,pulse:3});
  A(sc,jar(200),{x:290,y:830,at:42.96,an:'left',float:.2});
  const ph=A(sc,photoPanel('cap1.jpg',300,300),{x:290,y:270,at:43.2,an:'pop'});ph.fn=(it,t)=>{it.R=-5+Math.sin(t*2)*1.5};
  A(sc,phone(),{x:720,y:470,at:44.8,an:'up'});
  A(sc,`<g transform="translate(0 -40) scale(.9)">${'<image href="jar.png" x="-100" y="-187" width="200" height="373"/>'}</g>`,{x:720,y:430,at:44.85,an:'fade'});
  const f=A(sc,tapFinger(),{x:740,y:700,at:45.2,an:'pop'});f.fn=(it,t)=>{const d=t-45.5;it.Y=700-(d>0&&d<0.3?30*Math.sin(d/0.3*Math.PI):0)};
  A(sc,`<circle r="50" fill="none" stroke="#fff" stroke-width="6"/>`,{x:720,y:685,at:45.6,an:'pop',out:46.0});
  // just launched: sparkle burst (no NEW badge)
  [...Array(10)].forEach((_,i)=>{const a=i/10*Math.PI*2;A(sc,star(16+(i%3)*6,i%2?GLD:'#fff'),{x:540+Math.cos(a)*420,y:470+Math.sin(a)*300,at:46.8+i*.03,an:'pop',spin:100})});
  FLASH.push(46.78);
 }});
