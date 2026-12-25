// ===== CoQ10 ubiquinol (Dr.Aum) 26/12/69 (27.1 s) — 6-step story, zoom on what buyers should know, all-new drawings =====
const hy=(t)=>`<span class="hy">${t}</span>`;
const GOLDC='#E6C68A',GLD='#F6C343',GRN='#5EE0C8',ORD='#C9794A',SKN='#F2C29B';
const SH=`style="filter:drop-shadow(0 14px 16px rgba(0,0,0,.45))"`;
const K6=`stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
const Z=(s,x,y)=>[s,x,y+(540-470)/s]; // camera focus: world point lands at screen (540,470)
function ring(sc,x,y,rx,ry,t0,rot,out,w){const r=A(sc,`<ellipse class="drw" rx="${rx}" ry="${ry}" fill="none" stroke="${RED}" stroke-width="${w||9}" transform="rotate(${rot??-3})"/>`,{x,y,at:t0,an:'fade',out});r.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-t0)/0.35)));return r}
function redArrow(sc,x,y,t0,rot,out,len,w){len=len||100;w=w||16;const q=(rot||0)*Math.PI/180;const a=A(sc,`<g transform="rotate(${rot||0})"><path d="M0 ${-len}V-14M${-w*1.7} ${-14-w*1.7}L0 -12L${w*1.7} ${-14-w*1.7}" stroke="${RED}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,{x,y,at:t0,an:'fade',out});
 a.fn=(it,t)=>{const d=(1-eOB(cl((t-t0)/0.4)))*-80+Math.sin(t*9)*6*cl(t-t0-.4);it.X=x-Math.sin(q)*d;it.Y=y+Math.cos(q)*d};return a}
function txt(t,fs,c,o){return `<text text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${c||'#fff'}" stroke="${INK}" stroke-width="${o??8}" paint-order="stroke" stroke-linejoin="round">${t}</text>`}
const BR=978/771;
function box(w){const h=w*BR;return `<image href="box.png" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" style="filter:drop-shadow(0 0 2px rgba(255,255,255,.9)) drop-shadow(0 22px 26px rgba(0,0,0,.6))"/>`}
const lab=(w)=>({x:w*.087,y:-w*BR/2+w*BR*.1205,rx:w*.285,ry:w*.108}); // red UBIQUINOL band on the box
// ---------- CoQ10 bead: round head + zig-zag tail (the real molecule's outline) ----------
let BID=0;
function bead(r,ord,tail){const id='bd'+(BID++),a=ord?'#E9A27A':'#FFE9A8',b=ord?'#A9552C':'#E0A21C';let s=`<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs>`;
 if(tail)s+=`<path d="M${-r*.8} ${r*.2}l${-r*.5} ${-r*.45}l${-r*.5} ${r*.6}l${-r*.5} ${-r*.6}l${-r*.5} ${r*.5}" stroke="${INK}" stroke-width="${r*.42}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${-r*.8} ${r*.2}l${-r*.5} ${-r*.45}l${-r*.5} ${r*.6}l${-r*.5} ${-r*.6}l${-r*.5} ${r*.5}" stroke="${ord?'#C9794A':'#F6C343'}" stroke-width="${r*.2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 return s+`<circle r="${r}" fill="url(#${id})" stroke="${INK}" stroke-width="${Math.max(2.5,r*.11)}"/><ellipse cx="${-r*.35}" cy="${-r*.45}" rx="${r*.28}" ry="${r*.15}" fill="#fff" opacity=".75" transform="rotate(-25 ${-r*.35} ${-r*.45})"/><text y="${r*.27}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*.74}" fill="${ord?'#fff':INK}">Q10</text>`}
// open hand reaching up: palm + 4 fingers + thumb, sleeve
function reach(c,sk,fl){const f=[[-27,-62,-44,-122],[-9,-68,-14,-140],[10,-68,16,-136],[27,-60,42,-114]];const th=[-34,-18,-72,-52];
 const ln=(a,w,col)=>`<path d="M${a[0]} ${a[1]}L${a[2]} ${a[3]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
 return `<g ${SH} transform="scale(${fl?-1:1} 1)"><path d="M-24 0L-34 330H34L24 0Z" fill="${sk}" ${K6}/><path d="M-46 120L-58 340H58L46 120Z" fill="${c}" ${K6}/>`+f.concat([th]).map(a=>ln(a,30,INK)).join('')+`<rect x="-40" y="-76" width="80" height="92" rx="30" fill="${sk}" ${K6}/>`+f.concat([th]).map(a=>ln(a,19,sk)).join('')+`<path d="M-22 -30Q0 -14 24 -34" stroke="${INK}" stroke-width="4" fill="none" opacity=".35" stroke-linecap="round"/></g>`}
// ---------- cell with double-layer membrane ----------
function membrane(R){const k=Math.min(1,R/220),n=Math.round(R/(3.6*k));let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),d=Math.sin(a);const ga=((a*180/Math.PI)+360)%360;if(ga>168&&ga<192)continue;
 s+=`<path d="M${c*(R-8*k)} ${d*(R-8*k)}L${c*(R-34*k)} ${d*(R-34*k)}" stroke="#F3B6C6" stroke-width="${5*k}"/><circle cx="${c*R}" cy="${d*R}" r="${11*k}" fill="#F28DA8" stroke="${INK}" stroke-width="${3.5*k}"/><circle cx="${c*(R-42*k)}" cy="${d*(R-42*k)}" r="${11*k}" fill="#F28DA8" stroke="${INK}" stroke-width="${3.5*k}"/>`}return s}
function mito(w){const h=w*.5;return `<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="#E8604C" stroke="${INK}" stroke-width="6"/><path d="M${-w*.38} 0C${-w*.34} ${-h*.5} ${-w*.26} ${-h*.5} ${-w*.22} 0S${-w*.1} ${h*.5} ${-w*.05} 0S${w*.07} ${-h*.5} ${w*.12} 0S${w*.24} ${h*.5} ${w*.29} 0S${w*.36} ${-h*.3} ${w*.39} ${-h*.05}" stroke="#FFD2B8" stroke-width="${w*.045}" fill="none" stroke-linecap="round"/></g>`}
function cell(R){const k=Math.min(1,R/220);return `<g ${SH}><circle r="${R-20*k}" fill="#3A2733"/><circle r="${R-52*k}" fill="#5B3445"/></g>${membrane(R)}`}
function brain(){return `<g ${SH}><path d="M-6 70C-40 86 -78 72 -82 40C-112 30 -116 -8 -92 -22C-96 -56 -62 -78 -36 -68C-22 -92 22 -92 36 -70C66 -80 98 -54 92 -22C116 -6 112 32 82 40C78 72 34 86 -6 70Z" fill="#F39AB1" ${K6}/><path d="M0 -76V66M-60 -36Q-34 -44 -30 -18M-82 8Q-52 -4 -40 20M-52 48Q-44 28 -22 34M60 -36Q34 -44 30 -18M82 8Q52 -4 40 20M52 48Q44 28 22 34" stroke="#B4476A" stroke-width="6" fill="none" stroke-linecap="round"/></g>`}
function realHeart(){return `<g ${SH}><path d="M-12 -52C-14 -92 -4 -108 10 -110M22 -54C26 -92 40 -100 56 -96" stroke="${INK}" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M-12 -52C-14 -92 -4 -108 10 -110" stroke="#5AA9FF" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M22 -54C26 -92 40 -100 56 -96" stroke="#FF7B70" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-4 -46C-34 -74 -86 -54 -82 -2C-78 46 -30 78 10 104C44 74 86 34 80 -14C76 -56 30 -72 -4 -46Z" fill="#E5483A" ${K6}/><path d="M-58 -14C-58 -34 -44 -42 -30 -38" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/><path d="M18 -34C8 0 20 30 6 70" stroke="#A82A20" stroke-width="6" fill="none" stroke-linecap="round"/></g>`}
// bust seen from the front, translucent
function bust(){return `<g ${SH}><path d="M0 -330C74 -330 104 -280 100 -214C98 -166 74 -132 48 -112V-70C60 -44 180 -36 226 6C262 40 270 130 274 330H-274C-270 130 -262 40 -226 6C-180 -36 -60 -44 -48 -70V-112C-74 -132 -98 -166 -100 -214C-104 -280 -74 -330 0 -330Z" fill="#262C38" stroke="${GOLDC}" stroke-width="7"/><path d="M-190 120V330M190 120V330" stroke="${GOLDC}" stroke-width="5" opacity=".5"/></g>`}
// free radical: jagged red ball, one electron missing
function radical(r){let p='';for(let i=0;i<22;i++){const a=i/22*Math.PI*2,q=i%2?r:r*1.32;p+=(i?'L':'M')+Math.cos(a)*q+' '+Math.sin(a)*q}
 return `<g ${SH}><path d="${p}Z" fill="#E5483A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g><path d="M${-r*.55} ${-r*.42}L${-r*.14} ${-r*.2}M${r*.55} ${-r*.42}L${r*.14} ${-r*.2}" stroke="${INK}" stroke-width="${r*.13}" stroke-linecap="round"/><circle cx="${-r*.32}" cy="${-r*.05}" r="${r*.12}" fill="${INK}"/><circle cx="${r*.32}" cy="${-r*.05}" r="${r*.12}" fill="${INK}"/><path d="M${-r*.36} ${r*.5}Q0 ${r*.18} ${r*.36} ${r*.5}" stroke="${INK}" stroke-width="${r*.13}" fill="none" stroke-linecap="round"/>`}
function calm(r){return `<circle r="${r}" fill="#5EE0C8" stroke="${INK}" stroke-width="5"/><path d="M${-r*.5} ${-r*.08}q${r*.18} ${-r*.22} ${r*.36} 0M${r*.14} ${-r*.08}q${r*.18} ${-r*.22} ${r*.36} 0M${-r*.32} ${r*.28}q${r*.32} ${r*.34} ${r*.64} 0" stroke="${INK}" stroke-width="${r*.13}" fill="none" stroke-linecap="round"/>`}
function plainBox(w,c){const h=w*BR;return `<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="6" fill="${c}" ${K6}/><rect x="${-w*.32}" y="${-h*.34}" width="${w*.64}" height="${h*.2}" rx="6" fill="rgba(255,255,255,.28)"/><path d="M${-w*.3} ${h*.02}H${w*.3}M${-w*.3} ${h*.12}H${w*.18}" stroke="rgba(255,255,255,.22)" stroke-width="8" stroke-linecap="round"/></g>`}
function timer(){return `<g ${SH}><rect x="-16" y="-104" width="32" height="26" rx="6" fill="${GOLDC}" ${K6}/><circle r="78" fill="#F7F3EC" stroke="${GOLDC}" stroke-width="12"/><circle r="85" fill="none" stroke="${INK}" stroke-width="4"/>${[...Array(12)].map((_,i)=>`<path transform="rotate(${i*30})" d="M0 -64V-54" stroke="${INK}" stroke-width="5"/>`).join('')}</g><g class="hd"><path d="M0 12V-52" stroke="${RED}" stroke-width="8" stroke-linecap="round"/></g><circle r="8" fill="${INK}"/>`}
function keyS(c,blank){return `<g ${SH}><path d="M-60 0a44 44 0 1 1 -88 0a44 44 0 1 1 88 0ZM-84 0a20 20 0 1 0 -40 0a20 20 0 1 0 40 0Z" fill="${c}" fill-rule="evenodd" ${K6}/><path d="${blank?'M-62 -15H112V15H-62Z':'M-62 -15H112V15H96V42H76V15H56V34H36V15H-62Z'}" fill="${c}" ${K6}/></g>`}
function lockDoor(id){return `<g ${SH}><rect x="-86" y="-104" width="172" height="208" rx="14" fill="#1A1D24" stroke="${GOLDC}" stroke-width="6"/><g id="${id}l"></g><g id="${id}"><rect x="-80" y="-98" width="160" height="196" rx="10" fill="#6B7385" ${K6}/><circle cx="-34" cy="-8" r="15" fill="${INK}"/><path d="M-41 0L-46 34H-22L-27 0Z" fill="${INK}"/></g></g>`}
function basket(){return `<path d="M-30 -8L-14 -36M30 -8L14 -36" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-42 -10H42L32 32H-32Z" fill="${GLD}" ${K6}/><path d="M-16 0V22M0 0V22M16 0V22" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`}
// ---------- clean cartoon hands (points +x, box edge at x=0): one smooth silhouette, no nails, no black slits ----------
// style A bare hand, B white glove, C mitten (fingers merged), D bare hand half hidden in an oversized sleeve
const HS=window.HSTYLE||'A';
function shade(h,k){return '#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('')}
const FNG=[[-34,30],[-12,40],[11,38],[33,26]];
function nearHand(c){const ln=(col,w)=>FNG.map(([y,x])=>`<path d="M-14 ${y*.92}L${x} ${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
 const palm='M-74 -25C-56 -28 -46 -46 -20 -47L-4 -46V45L-20 46C-46 45 -56 28 -74 25Z';
 const ink=`<path d="${palm}" fill="${INK}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>${ln(INK,38)}${HS==='C'?`<path d="M20 -34V32" stroke="${INK}" stroke-width="38" stroke-linecap="round"/>`:''}`;
 let top=`<path d="${palm}" fill="${c}"/>${ln(c,26)}`;
 if(HS==='C')top+=`<path d="M24 -32Q36 0 20 30L-10 30V-32Z" fill="${c}" stroke="${c}" stroke-width="26" stroke-linejoin="round"/>`;
 else top+=[-23,0,22].map((y,i)=>`<path d="M${[14,16,14][i]} ${y}H${[34,42,30][i]}" stroke="${shade(c,HS==='B'?.78:.76)}" stroke-width="4.5" stroke-linecap="round"/>`).join('');
 return[ink,top]}
function farPalm(c){const f=FNG.map(([y])=>`M10 ${y}H62`).join('');const palm='M-74 -25C-56 -28 -46 -44 -20 -45L14 -46V45L-20 44C-46 43 -56 28 -74 25Z';
 return[`<path d="${palm}" fill="${INK}" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/><path d="${f}" stroke="${INK}" stroke-width="38" stroke-linecap="round"/>`,`<path d="${palm}" fill="${c}"/><path d="${f}" stroke="${c}" stroke-width="26" stroke-linecap="round"/>`]}
function farThumb(c){return `<path d="M-14 -22Q8 -24 26 -18" stroke="${INK}" stroke-width="42" fill="none"/><circle cx="26" cy="-18" r="21" fill="${INK}"/><path d="M${HS==='D'?-10:-36} -20Q4 -25 26 -18" stroke="${c}" stroke-width="30" stroke-linecap="round" fill="none"/>`}
// ---------- unbranded supplement containers, origin = bottom centre ----------
function capIcon(y,c){return `<g transform="translate(0 ${y}) rotate(-28)"><rect x="-24" y="-11" width="48" height="22" rx="11" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M0 -11H13A11 11 0 0 1 13 11H0Z" fill="${c}" stroke="${INK}" stroke-width="4"/></g>`}
function ribs(w,y,h){let q='';for(let x=-w/2+12;x<w/2-4;x+=13)q+=`M${x} ${y+7}V${y+h-7}`;return `<path d="${q}" stroke="${INK}" stroke-width="3" opacity=".3"/>`}
function jar(w,h,c,lid,acc){const cw=w*.84;return `<g ${SH}><rect x="${-cw/2}" y="${-h}" width="${cw}" height="40" rx="8" fill="${lid}" ${K6}/>${ribs(cw,-h,40)}<rect x="${-w/2}" y="${-h+38}" width="${w}" height="${h-38}" rx="24" fill="${c}" ${K6}/><rect x="${-w/2+3}" y="${-h+74}" width="${w-6}" height="${h-108}" fill="#F7F3EC" stroke="${INK}" stroke-width="4"/>${capIcon(-h+102,acc)}<path d="M${-w*.3} ${-h+136}H${w*.3}M${-w*.3} ${-h+152}H${w*.12}" stroke="#A9AFBC" stroke-width="7" stroke-linecap="round"/><path d="M${-w/2+16} ${-h+58}H${w/2-36}" stroke="#fff" stroke-width="6" opacity=".45" stroke-linecap="round"/></g>`}
function bottle(w,h,c,lid,acc){const n=w*.5;return `<g ${SH}><rect x="${-n/2}" y="${-h}" width="${n}" height="42" rx="8" fill="${lid}" ${K6}/>${ribs(n,-h,42)}<path d="M${-n/2+5} ${-h+42}H${n/2-5}V${-h+54}C${n/2} ${-h+72} ${w/2} ${-h+70} ${w/2} ${-h+100}V-18Q${w/2} 0 ${w/2-18} 0H${-w/2+18}Q${-w/2} 0 ${-w/2} -18V${-h+100}C${-w/2} ${-h+70} ${-n/2} ${-h+72} ${-n/2+5} ${-h+54}Z" fill="${c}" ${K6}/><rect x="${-w/2+3}" y="${-h+106}" width="${w-6}" height="${h-134}" fill="#F7F3EC" stroke="${INK}" stroke-width="4"/>${capIcon(-h+132,acc)}<path d="M${-w*.28} ${-h+162}H${w*.28}M${-w*.28} ${-h+177}H${w*.1}" stroke="#A9AFBC" stroke-width="7" stroke-linecap="round"/><path d="M${-w/2+14} ${-h+98}V-26" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/></g>`}
function fade(sc){ // dark fades so the step bar and captions stay readable when the camera is in close
 const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(11,12,15,.75) 0,rgba(11,12,15,0) 13%,rgba(11,12,15,0) 70%,rgba(11,12,15,.93) 77%,rgba(11,12,15,1) 100%)';sc.el.insertBefore(d,sc.el.querySelector('.cap'))}

// ===================== 1a 0–3.04 many want it → which form? read the label =====================
scene({s:0,e:3.04,cam:[[0,1,540,540],[1.75,1.04,540,540],[2.25,...Z(2.05,570,300)],[3.5,...Z(2.12,570,300)]],
 caps:[{at:-1,out:1.86,size:70,html:`${hy('CoQ10')} ที่หลายคนต้องการ`},{at:1.95,html:`ฟอร์ม${hy('ยูบิควินอล')}`,cls:'big'}],
 build(sc){
  const g=A(sc,`<circle r="330" fill="rgba(246,195,67,.13)" style="filter:blur(30px)"/>`,{x:540,y:450});g.fn=(it,t)=>{it.S=1+.05*Math.sin(t*4)};
  const k=t=>Math.sin(Math.PI*2*(t+.2)/1.25)*(1-eIO(cl((t-1.55)/.25))); // slow, even tug (user-approved pace, keep)
  const free=t=>eOB(cl((t-1.68)/.4)),gone=t=>eIO(cl((t-1.68)/.3));
  const bx=t=>{const f=free(t);return{x:540+34*k(t),y:515-90*f,r:6*k(t),s:.9+.1*f}};
  const pt=(o,lx,ly)=>{const a=o.r*Math.PI/180,c=Math.cos(a),n=Math.sin(a);return[o.x+o.s*(lx*c-ly*n),o.y+o.s*(lx*n+ly*c)]};
  // two people, both hands each, held the way a person really holds a box: elbows low, forearms rising from one body,
  // near hand = fingers on the front, far hand = behind the box with the thumb on the front
  const ppl=HS==='B'?[[-1,'#3C8DDE','#2F72B6','#FFFFFF','#DFE4EC'],[1,'#E58C3A','#BF722C','#FFFFFF','#DFE4EC']]:[[-1,'#3C8DDE','#2F72B6','#F0BC94','#E2AB82'],[1,'#E58C3A','#BF722C','#FAD3B4','#ECC09E']];
  const pose=(d,far,t)=>{const o=bx(Math.min(t,1.7)),out=gone(t)*d*620,W=k(t)*d,lose=cl(-W),win=cl(W),p=pt(o,d*(158+10*lose),far?-62:66),X=p[0]+out,Y=p[1];
   const ex=540+d*(far?655:640)+out+26*k(t),ey=(far?728:806)+30*win-26*lose;          // elbow: drops back when pulling, lifts when dragged
   const arm=Math.atan2(Y-ey,(X-ex)*-d)*57.2958,ha=arm*.42+o.r*-d*.5,q=ha*Math.PI/180,wx=X+d*46*Math.cos(q),wy=Y-46*Math.sin(q);   // hand flatter than the forearm: bent wrist
   return{X,Y,ex,ey,ha,wx,wy,lose,win,on:t<2.05?1:0}};
  const armG=(d,far,c,sk,hand)=>{const g=A(sc,`<path class="a" stroke="${INK}" stroke-width="66" stroke-linecap="round" fill="none"/><g class="h">${hand[0]}</g><path class="a" stroke="${sk}" stroke-width="54" stroke-linecap="round" fill="none"/><g class="h">${hand[1]}</g>${HS==='B'?`<path class="g" stroke="${INK}" stroke-width="86" fill="none"/><path class="g" stroke="${sk}" stroke-width="74" fill="none"/>`:''}<path class="s" stroke="${INK}" stroke-width="116" fill="none"/><path class="s" stroke="${c}" stroke-width="104" fill="none"/><path class="u" stroke="#fff" stroke-width="104" opacity=".28" fill="none"/>`,{x:0,y:0});
   const q=x=>[...g.inner.querySelectorAll(x)],a=q('.a'),sl=q('.s'),u=q('.u')[0],h=q('.h'),gl=q('.g');
   g.fn=(it,t)=>{const v=pose(d,far,t),L=Math.hypot(v.wx-v.ex,v.wy-v.ey),ux=(v.wx-v.ex)/L,uy=(v.wy-v.ey)/L,at=m=>`${v.wx-ux*m} ${v.wy-uy*m}`,cf={A:96,B:38,C:96,D:-14}[HS]+(HS==='D'?14:HS==='B'?0:34)*v.lose-(HS==='D'||HS==='B'?0:14)*v.win;gl.forEach((e,i)=>e.setAttribute('d',`M${at(i?40:46)}L${at(i?14:8)}`));
    a.forEach(e=>e.setAttribute('d',`M${v.ex} ${v.ey}L${at(0)}`));sl.forEach((e,i)=>e.setAttribute('d',`M${v.ex} ${v.ey}L${at(cf+(i?6:0))}`));u.setAttribute('d',`M${at(cf+26)}L${at(cf+6)}`);
    h.forEach(e=>e.setAttribute('transform',`translate(${v.X} ${v.Y}) scale(${-d} 1) rotate(${v.ha})`));it.O=v.on}};
  ppl.forEach(([d,c,c2,sk,sk2])=>armG(d,1,c2,sk2,farPalm(sk2)));
  const b=A(sc,box(320),{x:540,y:425});b.fn=(it,t)=>{const o=bx(t);it.X=o.x;it.Y=o.y;it.R=o.r;it.S=o.s};
  ppl.forEach(([d,c,c2,sk,sk2])=>{const g=A(sc,`<g class="h">${farThumb(sk2)}</g>`,{x:0,y:0}),h=g.inner.querySelector('.h');g.fn=(it,t)=>{const v=pose(d,1,t);h.setAttribute('transform',`translate(${v.X} ${v.Y}) scale(${-d} 1) rotate(${v.ha})`);it.O=v.on}});
  ppl.forEach(([d,c,c2,sk])=>armG(d,0,c,sk,nearHand(sk)));
  // force lines at the pulling side, sweat at the losing side (no text)
  [-1,1].forEach(d=>{const f=A(sc,`<path d="M0 -66L${d*20} -98M${d*34} -58L${d*66} -82M${d*-32} -62L${d*-32} -98" stroke="#FFE27A" stroke-width="9" stroke-linecap="round"/>`,{x:0,y:0});f.fn=(it,t)=>{const p=pt(bx(t),d*182,-62),h=k(t)*d;it.X=p[0];it.Y=p[1];it.O=t>1.6?0:cl((h-.55)/.3);it.S=.85+.25*cl(h)};
   for(let i=0;i<3;i++){const w=A(sc,`<path d="M0 -13Q10 3 0 9Q-10 3 0 -13Z" fill="#8FD3FF" stroke="${INK}" stroke-width="4"/>`,{x:0,y:0});w.fn=(it,t)=>{const L=cl(-k(t)*d*2-.4),u=(t*2+i*.33)%1,p=pt(bx(t),d*200,96);it.X=p[0]+d*(10+60*u)+i*8*d;it.Y=p[1]+70+70*u*u-46*u+i*6;it.O=t<1.6?L*(1-u):0;it.R=d*-30;it.S=1.6}}});
  // topic word: on screen from frame 0, pops, then vanishes before the label zoom
  const w=A(sc,`<text y="0" text-anchor="middle" font-family="K" font-weight="900" font-size="176" fill="#7A5B2E" stroke="${INK}" stroke-width="22" paint-order="stroke" stroke-linejoin="round" transform="translate(0 10)">โคคิวเท็น</text><text y="0" text-anchor="middle" font-family="K" font-weight="900" font-size="176" fill="#FFD766" stroke="${INK}" stroke-width="14" paint-order="stroke" stroke-linejoin="round">โคคิวเท็น</text>`,{x:540,y:285});
  w.fn=(it,t)=>{const o=cl((t-1.55)/.18);it.S=(1+.14*Math.exp(-t*9)*Math.cos(t*20)+.02*Math.sin(t*5))*(1+.25*o);it.O=1-o};
  const L=lab(320);ring(sc,540+L.x,425+L.y,L.rx+8,L.ry-2,2.2,-1,null,6);redArrow(sc,540+L.x+118,425+L.y+18,2.45,100,null,44,8);
  fade(sc)}});

// ===================== 2a 3.04–4.48 into the cell better =====================
scene({s:3.04,e:4.48,tr:'zoom',cam:[[3.04,1,540,540],[3.45,1,540,540],[3.95,...Z(1.16,530,480)],[5,...Z(1.2,530,480)]],
 caps:[{at:3.12,html:`เข้าสู่${hy('เซลล์')}ได้ดีกว่า`,cls:'big'}],
 build(sc){
  const cx=690,cy=465;A(sc,cell(255),{x:cx,y:cy});A(sc,`<circle r="62" fill="#8A5BD0" ${K6}/><circle r="26" cx="8" cy="6" fill="#5E3A9C"/>`,{x:770,y:400});A(sc,mito(120),{x:745,y:580,r:-14});
  A(sc,txt('เซลล์',38,'#F9C9D6'),{x:770,y:500});
  // gold ones stream through the gate, ordinary ones bump the wall and lag behind
  for(let i=0;i<7;i++){const t0=3.0+i*.17,ty=[430,500,465,390,545,430,500][i],tx=[600,625,650,640,610,560,570][i];const q=A(sc,bead(27,0,1),{x:0,y:0,at:2.9});q.fn=(it,t)=>{const k=cl((t-t0)/.85);const e=k<.5?k:.5+(k-.5);it.X=190+(tx-190)*e;it.Y=(400+i*20-465)*(1-Math.min(1,k*1.9))+465+(ty-465)*cl((k-.55)/.45);it.R=Math.sin(t*8+i)*8}}
  for(let i=0;i<3;i++){const yy=[265,655,700][i],xx=[450,420,480][i];const q=A(sc,bead(25,1,1),{x:0,y:0,at:2.9});q.fn=(it,t)=>{const k=eOC(cl((t-3.1-i*.1)/.7));it.X=190+(xx-200)*k-10*Math.abs(Math.sin(t*9+i));it.Y=yy;it.R=Math.sin(t*6+i)*6}}
  A(sc,chip('ยูบิควินอล',GLD,INK,30),{x:285,y:360,at:3.3,an:'pop'});A(sc,chip('ฟอร์มทั่วไป','#8D5A3E','#fff',26),{x:292,y:715,at:3.4,an:'pop'});
  ring(sc,440,465,66,62,3.95,0);fade(sc)}});

// ===================== 2b 4.48–6.36 camera tour: brain → heart =====================
scene({s:4.48,e:6.36,tr:'iris',cam:[[4.48,1,540,540],[4.62,1,540,540],[4.95,...Z(1.75,540,300)],[5.25,...Z(1.8,540,300)],[5.62,...Z(1.7,572,592)],[6.9,...Z(1.78,572,592)]],
 caps:[{at:4.54,out:5.2,html:`ดีต่อ${hy('สมอง')}`,cls:'big'},{at:5.26,html:`ดีต่อ<span class="rd">หัวใจ</span>มากกว่า`,cls:'big'}],
 build(sc){
  A(sc,bust(),{x:540,y:530});
  const b=A(sc,`<circle r="96" fill="rgba(246,195,67,.35)" style="filter:blur(14px)"/><g transform="scale(.74)">${brain()}</g>`,{x:540,y:288});b.fn=(it,t)=>{it.S=1+.06*Math.abs(Math.sin(t*7))*cl((5.4-t)*4)};
  const h=A(sc,`<circle r="110" fill="rgba(246,195,67,.3)" style="filter:blur(14px)"/><g transform="scale(.86)">${realHeart()}</g>`,{x:572,y:592});h.fn=(it,t)=>{const p=(t*1.7)%1;it.S=1+.1*Math.exp(-p*7)+.06*Math.exp(-Math.abs(p-.28)*14)};
  for(let i=0;i<5;i++){const q=A(sc,bead(17,0),{x:0,y:0,at:4.6});q.fn=(it,t)=>{const a=t*2.2+i*1.2566;it.X=540+118*Math.cos(a);it.Y=290+88*Math.sin(a)}}
  for(let i=0;i<5;i++){const q=A(sc,bead(17,0),{x:0,y:0,at:5.0});q.fn=(it,t)=>{const a=-t*2.2+i*1.2566;it.X=572+126*Math.cos(a);it.Y=595+118*Math.sin(a)}}
  fade(sc)}});

// ===================== 3a 6.36–8.0 what a free radical is =====================
scene({s:6.36,e:8.0,tr:'slide',cam:[[6.36,1,540,540],[6.85,1,540,540],[7.3,...Z(1.55,330,430)],[8.6,...Z(1.62,350,430)]],
 caps:[{at:6.44,html:`ช่วยเรื่อง<span class="rd">อนุมูลอิสระ</span>`}],
 build(sc){
  A(sc,cell(165),{x:760,y:470});A(sc,`<path d="M-54 -6q14 -14 28 0M26 -6q14 -14 28 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" transform="translate(0 -6)"/><path d="M-22 40Q0 22 22 40" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`,{x:760,y:470});
  const o=A(sc,`<circle r="132" fill="none" stroke="#FF9C90" stroke-width="4" stroke-dasharray="8 10"/>`,{x:330,y:430});
  const m=A(sc,radical(78),{x:330,y:430});m.fn=(it,t)=>{it.R=5*Math.sin(t*16);it.S=1+.04*Math.sin(t*12)};
  const e1=A(sc,`<circle r="19" fill="#5AA9FF" stroke="${INK}" stroke-width="5"/>`,{x:330-93,y:430+93});
  const hole=A(sc,`<circle r="22" fill="#15171c" stroke="${RED}" stroke-width="6" stroke-dasharray="9 7"/>${txt('?',30,'#FF9C90',0).replace('<text','<text y="11"')}`,{x:330+93,y:430-93});hole.fn=(it,t)=>{it.S=1+.12*Math.sin(t*9)};
  [[560,250],[930,250]].forEach(([x,y],i)=>{const r=A(sc,radical(34),{x,y});const a=Math.atan2(470-y,760-x);r.fn=(it,t)=>{const d=18*Math.abs(Math.sin(t*6+i));it.X=x+Math.cos(a)*d;it.Y=y+Math.sin(a)*d;it.R=8*Math.sin(t*14+i)}});
  ring(sc,423,337,38,36,7.25,0,null,7);
  fade(sc)}});

// ===================== 3b 8.0–10.56 handles them better than the ordinary form =====================
scene({s:8.0,e:10.56,tr:'zoom',cam:[[8,1,540,540],[9.3,1,540,540],[9.8,...Z(1.24,745,462)],[11.2,...Z(1.27,745,462)]],
 caps:[{at:8.06,out:9.36,html:`จัดการได้${hy('ดีกว่า')}`,cls:'big'},{at:9.42,html:`กว่าฟอร์ม<span class="rd">ทั่วไป</span>`,cls:'big'}],
 build(sc){
  const P=(x,c,o)=>A(sc,`<g ${SH}><rect x="-190" y="-225" width="380" height="450" rx="34" fill="#1B1E25" stroke="${c}" stroke-width="6"/></g>`,{x,y:450,...o});
  P(305,'#8D5A3E');P(775,GLD);
  A(sc,chip('ฟอร์มทั่วไป','#8D5A3E','#fff',32),{x:305,y:675});A(sc,chip('ยูบิควินอล',GLD,INK,34),{x:775,y:675});
  const spots=[[-115,-105],[0,-130],[115,-105],[-125,35],[125,35],[-85,150],[85,150]];
  [[305,1,[1,6]],[775,0,[0,1,2,3,4,5,6]]].forEach(([cx,ord,fix])=>{
   A(sc,bead(56,ord),{x:cx,y:435,pulse:6,at:7.5});
   spots.forEach(([dx,dy],i)=>{const n=fix.indexOf(i),x=cx+dx,y=435+dy,t0=n<0?99:(ord?8.6+n*.55:8.3+n*.16);
    const r=A(sc,radical(29),{x,y});r.fn=(it,t)=>{it.R=8*Math.sin(t*14+i);it.O=1-cl((t-t0-.18)/.1)};
    if(n>=0){const c=A(sc,calm(31),{x,y,at:t0+.2,an:'pop'});
     const e=A(sc,`<circle r="11" fill="#5AA9FF" stroke="${INK}" stroke-width="4"/>`,{x:0,y:0});e.fn=(it,t)=>{const k=cl((t-t0)/.22);it.X=cx+dx*k;it.Y=435+dy*k;it.O=k>0&&k<1?1:0}}})});
  ring(sc,775,675,132,42,9.75,-2);fade(sc)}});

// ===================== 4a 10.56–13.34 want this form? → pick this box on the shelf =====================
scene({s:10.56,e:13.34,tr:'slide',cam:[[10.56,1,540,540],[12.1,1.03,540,540],[12.55,...Z(1.5,540,415)],[14,...Z(1.57,540,415)]],
 caps:[{at:10.64,out:12.2,html:`อยากกิน${hy('ฟอร์มนี้')} ?`,cls:'big'},{at:12.28,html:`${hy('Dr.Aum')} จัดให้แล้ว`,cls:'big'}],
 build(sc){
  A(sc,`<g ${SH}><rect x="-440" y="0" width="880" height="26" rx="6" fill="#7A5B2E" ${K6}/></g>`,{x:540,y:603});
  [[185,jar(136,196,'#5B7FB8','#E9EDF3','#5B7FB8')],[350,bottle(118,236,'#B4692E','#F7F3EC','#C9794A')],[730,bottle(122,222,'#4E8A68','#23283B','#4E8A68')],[895,jar(138,184,'#8E6BA8','#F3D9A0','#8E6BA8')]].forEach(([x,q])=>{const b=A(sc,q,{x,y:603});b.fn=(it,t)=>{it.O=1-.6*cl((t-12.2)/.3)}});
  const g=A(sc,`<circle r="230" fill="rgba(246,195,67,.3)" style="filter:blur(26px)"/>`,{x:540,y:420,at:12.15,an:'grow'});
  const b=A(sc,box(200),{x:540,y:475});b.fn=(it,t)=>{const k=eOB(cl((t-12.2)/.4));it.Y=475-60*k;it.S=1+.3*k};
  // search spotlight hops along the shelf and lands on the box
  const m=A(sc,`<path d="M70 70L150 150" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M78 78L146 146" stroke="${GOLDC}" stroke-width="24" stroke-linecap="round"/><circle r="98" fill="rgba(255,240,190,.16)" stroke="${INK}" stroke-width="22"/><circle r="98" fill="none" stroke="${GOLDC}" stroke-width="12"/>`,{x:190,y:500,out:12.35});
  m.fn=(it,t)=>{const ks=[[10.4,190],[11.0,365],[11.35,890],[11.7,715],[12.05,540]];let x=190;for(let i=1;i<ks.length;i++){x+=(ks[i][1]-x)*eIO(cl((t-ks[i-1][0]-.12)/(ks[i][0]-ks[i-1][0]-.1)))}it.X=x;it.Y=495+12*Math.sin(t*5)};
  fade(sc)}});

// ===================== 4b 13.34–16.5 pure ubiquinol, no ubiquinone mixed in =====================
scene({s:13.34,e:16.5,tr:'zoom',cam:[[13.34,1,540,540],[13.9,1,540,540],[14.35,...Z(1.4,540,440)],[15.1,...Z(1.44,540,440)],[15.45,1,540,540],[17,1.03,540,530]],
 caps:[{at:13.42,out:15.2,html:`${hy('ยูบิควินอล')}ล้วน`,cls:'big'},{at:15.28,html:`ไม่มี<span class="rd">ยูบิควิโนน</span>ผสม`}],
 build(sc){
  const W=560,H=250;A(sc,`<g ${SH}><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="${H/2}" fill="#14161B" stroke="#F7F3EC" stroke-width="12"/></g>`,{x:540,y:470});
  const pos=[];for(let r=0;r<4;r++){const n=[7,8,8,7][r];for(let c=0;c<n;c++)pos.push([(c-(n-1)/2)*58,(r-1.5)*52])}
  pos.forEach(([x,y],i)=>{const q=A(sc,bead(26,0),{x:540+x,y:470+y,at:13.2+((i*7)%30)*.022,an:'down'});q.fn=(it,t)=>{it.R=5*Math.sin(t*3+i)}});
  A(sc,`<rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="${H/2}" fill="none" stroke="#F7F3EC" stroke-width="12"/><path d="M${-W/2+90} ${-H/2+26}H${W/2-170}" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".45"/>`,{x:540,y:470});
  // ordinary form tries to get in and is knocked away
  const o=A(sc,bead(48,1),{x:0,y:0,at:15.2});o.fn=(it,t)=>{const k=cl((t-15.2)/.4),b=eOC(cl((t-15.6)/.5));it.X=1010-190*k*k+45*b;it.Y=230+110*k*k-65*b;it.R=t<15.6?t*200:30*b};
  A(sc,chip('ยูบิควิโนน','#8D5A3E','#fff',26),{x:690,y:258,at:15.95,an:'pop'});
  A(sc,`<path d="M-34 -34L34 34M34 -34L-34 34" stroke="#fff" stroke-width="28" stroke-linecap="round"/><path d="M-34 -34L34 34M34 -34L-34 34" stroke="${RED}" stroke-width="17" stroke-linecap="round"/>`,{x:865,y:275,at:15.9,an:'stamp'});
  fade(sc)}});

// ===================== 5a 16.5–18.54 swallow → travels → into the cell (one dive) =====================
scene({s:16.5,e:18.54,tr:'slide',cam:[[16.5,1,540,540],[17.2,1,540,540],[17.75,...Z(1.7,470,560)],[18.0,...Z(1.7,470,560)],[18.6,...Z(4.2,470,560)]],
 caps:[{at:16.56,out:17.2,html:`กินแป๊บเดียว`,cls:'big'},{at:17.26,html:`เข้าสู่${hy('เซลล์')}ได้เลย`,cls:'big'}],
 build(sc){
  A(sc,bust(),{x:470,y:530});A(sc,`<path d="M-26 0Q0 24 26 0" stroke="${GOLDC}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-34" cy="-62" r="8" fill="${GOLDC}"/><circle cx="34" cy="-62" r="8" fill="${GOLDC}"/>`,{x:470,y:362});
  A(sc,`<path d="M0 -165V20C0 60 0 80 0 110" stroke="#4A5266" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M0 -165V110" stroke="#1B1E25" stroke-width="26" stroke-linecap="round"/>`,{x:470,y:560});
  const c=A(sc,`<g ${SH}><rect x="-46" y="-21" width="92" height="42" rx="21" fill="${GLD}" ${K6}/><path d="M0 -21V21" stroke="${INK}" stroke-width="4"/><path d="M-26 -9H8" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></g>`,{x:0,y:0,out:17.6});
  c.fn=(it,t)=>{const k=eIO(cl((t-16.55)/.32)),d=cl((t-16.9)/.65);it.X=780-310*k;it.Y=360+10*k+190*d*d+0;it.R=90*cl((t-16.8)/.15);it.S=1-.35*k};
  const cl0=A(sc,cell(80)+`<g transform="translate(0 16)">${mito(74)}</g>`,{x:470,y:560,at:17.45,an:'pop'});
  for(let i=0;i<8;i++){const a=i*.785;const q=A(sc,bead(11,0),{x:0,y:0,at:17.55});q.fn=(it,t)=>{const k=eIO(cl((t-17.65-i*.05)/.5));const R=135-88*k;it.X=470+R*Math.cos(a+k);it.Y=560+R*Math.sin(a+k)}}
  const w=A(sc,timer(),{x:838,y:540,at:16.62,an:'pop',s:1,out:17.5});w.fn=(it,t)=>{it.inner.querySelector('.hd').setAttribute('transform',`rotate(${cl((t-16.6)/.8)*360})`)};
  fade(sc)}});

// ===================== 5b 18.54–20.3 repair → energy =====================
scene({s:18.54,e:20.3,tr:'iris',cam:[[18.54,1.25,540,560],[19.0,1,540,540],[19.35,1,540,540],[19.75,...Z(1.6,540,520)],[20.8,...Z(1.68,540,520)]],
 caps:[{at:18.6,out:19.3,html:`เข้าไป${hy('ฟื้นฟู')}`,cls:'big'},{at:19.38,html:`เข้าไปให้${hy('พลังงาน')}`,cls:'big'}],
 build(sc){
  const g=A(sc,`<circle r="330" fill="rgba(246,195,67,.35)" style="filter:blur(26px)"/>`,{x:540,y:465,at:19.3,an:'grow'});
  A(sc,cell(270),{x:540,y:465});
  // cracks close up
  const cr=A(sc,`<path class="drw" d="M-150 -170L-112 -128L-134 -96L-86 -62" stroke="#15171c" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path class="drw" d="M168 -120L124 -100L132 -62L88 -44" stroke="#15171c" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path class="drw" d="M-120 168L-92 128L-52 140" stroke="#15171c" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,{x:540,y:465});cr.fn=(it,t)=>drawOn(it.inner,1-eIO(cl((t-18.7)/.5)));
  [[430,360],[650,385],[460,610]].forEach(([x,y],i)=>A(sc,star(26,'#fff'),{x,y,at:19.0+i*.08,an:'pop',spin:60}));
  const m=A(sc,mito(250),{x:540,y:520});m.fn=(it,t)=>{it.S=1+.05*Math.sin(t*14)*cl((t-19.4)*3)};
  for(let i=0;i<6;i++){const q=A(sc,bead(21,0),{x:0,y:0});q.fn=(it,t)=>{const k=eIO(cl((t-18.75-i*.1)/.7)),a=i*1.047+.5;it.X=540+(210*(1-k)+0)*Math.cos(a);it.Y=465+55*k+(190*(1-k))*Math.sin(a);it.O=1-cl((k-.85)/.15)}}
  const b=A(sc,`<g ${SH}><path d="M14 -74L-40 12H-4L-16 74L42 -16H6Z" fill="${GLD}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></g>`,{x:540,y:395,at:19.5,an:'stamp',pulse:12});
  for(let i=0;i<8;i++){const a=i*.785+.39;const z=A(sc,`<path d="M0 0L16 -8L10 8L28 0" stroke="${GLD}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:0,y:0,r:a*57.3,at:19.5});z.fn=(it,t)=>{const k=((t-19.5)*1.6+i*.13)%1;it.X=540+(130+90*k)*Math.cos(a);it.Y=505+(100+70*k)*Math.sin(a);it.O=1-k}}
  fade(sc)}});

// ===================== 6 20.3–23.94 active form = key already cut, opens straight away =====================
scene({s:20.3,e:23.94,tr:'zoom',cam:[[20.3,1,540,540],[21.0,1,540,540],[21.4,...Z(1.6,725,345)],[22.1,...Z(1.6,725,345)],[22.5,1,540,540],[24.4,1.03,540,540]],
 caps:[{at:20.62,out:21.8,html:`เป็นฟอร์ม${hy('แอคทีฟ')}`,cls:'big'},{at:21.88,html:`ร่างกาย<span class="tl">ใช้ง่ายกว่า</span>`,cls:'big'}],
 build(sc){
  [[345,GLD],[625,'#8D5A3E']].forEach(([y,c])=>A(sc,`<g ${SH}><rect x="-410" y="-128" width="820" height="256" rx="34" fill="#1B1E25" stroke="${c}" stroke-width="5"/></g>`,{x:540,y}));
  A(sc,chip('ยูบิควินอล',GLD,INK,28),{x:260,y:252});A(sc,chip('ฟอร์มทั่วไป','#8D5A3E','#fff',28),{x:260,y:532});
  const D=[A(sc,lockDoor('dA'),{x:835,y:345}),A(sc,lockDoor('dB'),{x:835,y:625})];
  D.forEach((d,i)=>{const l=d.inner.querySelector('#d'+'AB'[i]+'l');l.innerHTML=`<rect x="-80" y="-98" width="160" height="196" rx="10" fill="#FFE9A8"/><path d="M12 -60L-36 14H-4L-14 62L38 -14H6Z" fill="${GLD}" ${K6}/>`});
  const kA=A(sc,`<g transform="scale(.82)">${keyS(GLD)}</g>`,{x:0,y:0});kA.fn=(it,t)=>{const k=eIO(cl((t-20.85)/.55));it.X=330+375*k;it.Y=345;it.S=1;const w=cl((t-21.45)/.2);it.R=0;it.O=1-cl((t-21.65)/.2)};
  A(sc,`<circle r="34" fill="none" stroke="${GOLDC}" stroke-width="0"/>`,{x:0,y:0});
  // ordinary: uncut key must pass a grinder first
  const gr=A(sc,`<path d="${[...Array(24)].map((_,i)=>{const a=i/24*6.283,r=i%2?58:72;return(i?'L':'M')+Math.cos(a)*r+' '+Math.sin(a)*r}).join('')}Z" fill="#8C93A0" ${K6}/><circle r="20" fill="${INK}"/>`,{x:560,y:668,spin:260});
  const kb0=A(sc,`<g transform="scale(.82)">${keyS('#C9794A',1)}</g>`,{x:0,y:0}),kb1=A(sc,`<g transform="scale(.82)">${keyS('#C9794A',0)}</g>`,{x:0,y:0});
  const kx=t=>330+130*eIO(cl((t-20.85)/.5))+175*cl((t-22.9)/1.4);kb0.fn=(it,t)=>{it.X=kx(t)+3*Math.sin(t*60)*(t>21.3&&t<22.9?1:0);it.Y=605;it.O=t<22.9?1:0};kb1.fn=(it,t)=>{it.X=kx(t);it.Y=605;it.O=t<22.9?0:1};
  for(let i=0;i<9;i++){const s=A(sc,`<path d="M0 0L18 0" stroke="${GLD}" stroke-width="6" stroke-linecap="round"/>`,{x:0,y:0,at:21.35,out:22.9});s.fn=(it,t)=>{const k=(t*3+i*.111)%1,a=-2.6+i*.27;it.X=556+80*k*Math.cos(a);it.Y=612+70*k*Math.sin(a);it.R=a*57.3;it.O=1-k}}
  A(sc,chip('ต้องแปลงก่อน','#fff',INK,26),{x:480,y:722,at:21.9,an:'pop'});
  A(sc,chip('ใช้ได้ทันที',GRN,INK,30),{x:480,y:430,at:21.75,an:'stamp'});
  ring(sc,835,345,112,126,22.5,-3);
  sc.upd=t=>{const k=eIO(cl((t-21.65)/.35));const d=document.getElementById('dA');if(d)d.setAttribute('transform',`translate(${-80*k} 0) scale(${1-.86*k} 1)`)};
  FLASH.push(21.75);fade(sc)}});

// ===================== end 23.94–27.1 price: basket at the lower left =====================
scene({s:23.94,e:27.3,tr:'slide',cam:[[23.94,1,540,540],[25.2,1.02,540,540],[25.75,...Z(1.75,640,640)],[27.3,...Z(1.85,640,640)]],
 caps:[{at:24.0,out:25.2,html:`อยากดู${hy('ราคา')} ?`,cls:'big'},{at:25.3,html:`กดที่${hy('ซ้ายล่าง')}เลย`,cls:'big'}],
 build(sc){
  const g=A(sc,`<circle r="260" fill="rgba(246,195,67,.2)" style="filter:blur(28px)"/>`,{x:320,y:450});
  const b=A(sc,box(300),{x:320,y:450,float:1});
  A(sc,`<g ${SH}><rect x="-155" y="-280" width="310" height="560" rx="42" fill="#0B0C0F" stroke="#8C93A0" stroke-width="7"/><clipPath id="scr"><rect x="-138" y="-262" width="276" height="524" rx="28"/></clipPath><g clip-path="url(#scr)"><rect x="-138" y="-262" width="276" height="524" fill="#2B303B"/><rect x="-138" y="-262" width="276" height="210" fill="#3A404D"/><path d="M-22 -190L26 -160L-22 -130Z" fill="rgba(255,255,255,.6)"/></g>${[-60,0,60].map((y,i)=>`<circle cx="106" cy="${y+30}" r="17" fill="rgba(255,255,255,.4)"/>`).join('')}<path d="M-118 232H40" stroke="rgba(255,255,255,.35)" stroke-width="9" stroke-linecap="round"/></g>`,{x:730,y:480,at:23.5});
  const k=A(sc,`<rect x="-88" y="-36" width="176" height="72" rx="16" fill="#fff" ${K6}/><g transform="translate(-50 2) scale(.72)">${basket()}</g><text x="30" y="12" text-anchor="middle" font-family="K" font-weight="900" font-size="30" fill="${INK}">ดูราคา</text>`,{x:690,y:660,pulse:9,at:23.5});
  ring(sc,690,660,112,58,25.7,-2,null,8);redArrow(sc,722,606,25.85,28,null,84,15);
  fade(sc)}});

