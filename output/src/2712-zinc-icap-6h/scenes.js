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
function fade(sc){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(11,12,15,.6) 0,rgba(11,12,15,0) 12%,rgba(11,12,15,0) 70%,rgba(11,12,15,.93) 77%,rgba(11,12,15,1) 100%)';sc.el.insertBefore(d,sc.el.querySelector('.cap'))}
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
let VC=0;function vessel(w,h){const id='vs'+(VC++);return `<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h*.3}" fill="#E0685F" ${K6}/><rect x="${-w/2}" y="${-h/2+h*.13}" width="${w}" height="${h*.74}" fill="#8E1F26"/><rect x="${-w/2}" y="${-h/2+h*.2}" width="${w}" height="${h*.1}" fill="#fff" opacity=".12"/></g>`}
const cell=r=>`<ellipse rx="${r}" ry="${r*.72}" fill="#C93A3A" stroke="#6E141B" stroke-width="5"/><ellipse rx="${r*.45}" ry="${r*.28}" fill="#A8282C"/>`;
function flow(sc,y,v,n,h){for(let i=0;i<n;i++){const o=i*1700/n;const c=A(sc,cell(26),{x:0,y:0});c.fn=(it,t)=>{it.X=-310+((o+v*t)%1700);it.Y=y+Math.sin(i*2.4+t*1.4)*h;it.R=Math.sin(i+t)*20}}}
// release chart (blue 2 h peak / gold plateau to 6 h — the curve pair the user picked)
const CX0=205,CX1=885,CY0=650,CYH=330,hx=h=>CX0+(CX1-CX0)*h/8,vy=v=>CY0-CYH*v;
const vBlue=h=>.9*Math.pow(h/2,2)*Math.exp(2*(1-h/2)),vGold=h=>.82*(1-Math.exp(-h*1.1))*(h<6?1:Math.exp(-(h-6)*.3));
function pathTo(f,h1){let d='';for(let h=0;h<=h1+1e-6;h+=.05)d+=(d?'L':'M')+hx(h).toFixed(1)+' '+vy(f(h)).toFixed(1);return d}
function axes(){let s='';for(let h=0;h<=8;h+=2)s+=`<path d="M${hx(h)} ${CY0-CYH-10}V${CY0}" stroke="#fff" opacity=".09" stroke-width="3"/><text x="${hx(h)}" y="${CY0+48}" text-anchor="middle" font-family="K" font-weight="900" font-size="42" fill="#E9EDF3">${h}</text>`;
 return s+`<path d="M${CX0} ${CY0-CYH-20}V${CY0}H${CX1+20}" stroke="#E9EDF3" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="${CX1+30}" y="${CY0+48}" font-family="K" font-weight="900" font-size="36" fill="#E9EDF3">ชม.</text>`}

// ===================== 1 0–3.1 ordinary zinc: absorbed for only 2 hours =====================
scene({s:0,e:3.1,cam:[[0,1,540,540],[1.45,1.03,540,540],[1.95,...Z(1.5,735,470)],[3.6,...Z(1.56,735,470)]],
 caps:[{at:-1,out:1.5,html:`ถ้าคุณกิน${hy('ซิงค์ปกติ')}`,cls:'big'},{at:1.56,html:`ดูดซึมได้แค่ ${rd('2 ชม.')}`,cls:'big'}],
 build(sc){
  glow(sc,540,460,330);A(sc,big('ซิงค์ปกติ',150),{x:540,y:245});
  const c=A(sc,`<g ${SH}>${half(-1,190,150,'#F7F3EA')}${half(1,190,150,'#DDE1E8')}</g>`,{x:320,y:500});c.fn=(it,t)=>{it.R=-24+3*Math.sin(t*2.2);it.Y=500+8*Math.sin(t*2.6)};
  const k=A(sc,clock(165,RED),{x:735,y:490});k.fn=(it,t)=>setClock(it.inner,165,.15+1.85*eIO(cl((t-.5)/1.7)));
  A(sc,pill('2 ชม.',RED,'#fff',62,230),{x:735,y:612,at:2.1,an:'stamp'});
  fade(sc)}});

// ===================== 2 3.1–7.44 zinc-in-blood battery runs down =====================
scene({s:3.1,e:7.44,tr:'zoom',cam:[[3.1,1,540,540],[5.5,1.04,540,535],[6.4,1.04,540,535],[6.9,...Z(1.5,350,470)],[8,...Z(1.55,350,470)]],
 caps:[{at:3.18,out:4.34,html:`จากนั้นก็${rd('ค่อยๆ ลดลง')}`,size:78},{at:4.4,out:5.5,html:`${hy('เร็วมาก')}ใช่ไหม ?`,cls:'big'},{at:5.56,out:6.62,html:`ผ่านไป ${hy('8 ชั่วโมง')}`,cls:'big'},{at:6.68,html:`ในเลือด${rd('แทบไม่เหลือ')}`,size:80}],
 build(sc){
  glow(sc,540,470,330);
  const H=t=>2+4*eIO(cl((t-3.3)/2.1))+2*eIO(cl((t-5.5)/1.0)),V=t=>1-.62*eIO(cl((t-3.3)/2.1))-.3*eIO(cl((t-5.5)/1.1));
  A(sc,battery(),{x:530,y:510}).fn=(it,t)=>setBat(it.inner,V(t),t);
  A(sc,pill('ซิงค์ในเลือด',CRM,INK,54,400),{x:400,y:270});
  const p=A(sc,`<g transform="scale(.44)">${clock(165,RED)}</g><text x="96" y="22" font-family="K" font-weight="900" font-size="62" fill="#fff" stroke="${INK}" stroke-width="10" paint-order="stroke" class="hh"></text>`,{x:705,y:270});
  p.fn=(it,t)=>{setClock(it.inner,165,H(t));it.inner.querySelector('.hh').textContent=Math.floor(H(t)+.02)+' ชม.'};
  ring(sc,282,510,92,150,6.8,-3);
  fade(sc)}});

// ===================== 3 7.44–9.18 it all comes out at once =====================
scene({s:7.44,e:9.18,tr:'slide',cam:[[7.44,...Z(1.35,540,480)],[8.0,...Z(1.35,540,480)],[8.35,1,540,540],[9.8,1.04,540,540]],
 caps:[{at:7.5,out:8.2,html:`เพราะ${hy('ซิงค์ปกติ')}`,cls:'big'},{at:8.24,html:rd('ปลดปล่อยเร็วมาก'),size:88}],
 build(sc){
  glow(sc,540,470,330);const T=8.05,q=t=>eOC(cl((t-T)/.45));
  for(let i=0;i<26;i++){const a=i*2.399,r=Math.sqrt((i+.5)/26)*350,x=Math.cos(a)*r*1.18,y=Math.sin(a)*r*.72;const g=A(sc,gem(34+(i%3)*5),{x:540,y:440,at:T});g.fn=(it,t)=>{const k=eOC(cl((t-T-(i%5)*.02)/.55));it.X=540+x*k;it.Y=450+y*k+26*cl(t-T-.4);it.R=((i*47)%60-30)*k;it.S=.3+.7*k}}
  const w=t=>t<T?Math.sin(t*70)*5*cl((t-7.65)/.3):0;
  A(sc,`<g ${SH}>${half(-1,190,150,'#F7F3EA')}</g>`,{x:0,y:0}).fn=(it,t)=>{it.X=540-250*q(t)+w(t);it.Y=460+20*q(t);it.R=-14-40*q(t)};
  A(sc,`<g ${SH}>${half(1,190,150,'#DDE1E8')}</g>`,{x:0,y:0}).fn=(it,t)=>{it.X=540+250*q(t)+w(t);it.Y=460-20*q(t);it.R=-14+44*q(t)};
  fade(sc)}});

// ===================== 4 9.18–11.46 rushes into the blood and straight out =====================
scene({s:9.18,e:11.46,tr:'slide',cam:[[9.18,...Z(1.25,400,480)],[10.0,...Z(1.25,430,480)],[10.7,...Z(1.25,680,480)],[12,...Z(1.28,690,480)]],
 caps:[{at:9.24,out:10.1,html:`${hy('ดูดซึมเร็ว')}`,cls:'big'},{at:10.16,html:`ออกจากเลือด${rd('เร็วเกินไป')}`,size:80}],
 build(sc){
  A(sc,vessel(1700,290),{x:540,y:500});flow(sc,500,170,9,70);
  for(let i=0;i<14;i++){const g=A(sc,gem(36),{x:0,y:0});g.fn=(it,t)=>{const u=t-9.05-i*.05;it.X=-60+u*(700+((i*37)%5)*30);it.Y=500+Math.sin(i*2.1)*78+8*Math.sin(t*9+i);it.R=22*Math.sin(t*6+i)}}
  A(sc,pill('กระแสเลือด',CRM,INK,54,380),{x:400,y:300,out:10.2});
  const a=A(sc,`<path d="M-120 0H90M40 -48L98 0L40 48" stroke="${RED}" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:760,y:300,at:10.35,an:'left'});a.fn=(it,t)=>{it.X=760+14*Math.sin(t*10)};
  fade(sc)}});

// ===================== 5 11.46–14.6 this is why iCAP exists =====================
scene({s:11.46,e:14.6,tr:'iris',cam:[[11.46,1,540,540],[12.7,1.04,540,535],[13.3,1,540,540],[13.75,...Z(1.75,640,505)],[15,...Z(1.85,640,505)]],
 caps:[{at:11.52,out:12.7,html:`จึงเป็นที่มาของ${hy('ตัวนี้')}`,size:80},{at:12.76,out:13.5,html:hy('ซิงค์ iCAP'),cls:'big'},{at:13.56,html:tl('เทคโนโลยีใหม่'),cls:'big'}],
 build(sc){
  glow(sc,540,450,350);
  const j=A(sc,jarI(300),{x:540,y:440,at:11.5,an:'up'});j.fn=(it,t)=>{const k=eIO(cl((t-12.7)/.4));it.X=540-265*k;it.S=1-.1*k};
  const p=A(sc,photo('cap1.jpg',470,470),{x:700,y:450,at:12.85,an:'pop'});p.fn=(it,t)=>{it.R=3+Math.sin(t*2)};
  fade(sc)}});

// ===================== 6 14.6–18.3 coats go on one by one → comes out one at a time =====================
scene({s:14.6,e:18.3,tr:'zoom',cam:[[14.6,...Z(1.25,540,480)],[16.1,...Z(1.02,540,480)],[16.5,1,540,540],[19,1.04,540,540]],
 caps:[{at:14.66,out:16.3,html:`เอาซิงค์ไป${hy('เคลือบหลายชั้น')}`,size:78},{at:16.36,html:`ไม่ให้${rd('ปล่อยรวดเดียว')}`,cls:'big'}],
 build(sc){
  glow(sc,540,470,330);const px=t=>540-255*eIO(cl((t-16.2)/.45)),ps=t=>1-.22*eIO(cl((t-16.2)/.45));
  [[250,'#F6C343',15.75],[192,'#F7F3EA',15.35],[134,'#5EE0C8',14.95]].forEach(([r,c,t0])=>{const q=A(sc,`<g ${SH}><circle r="${r}" fill="${c}" ${K6}/></g><path d="M${-r*.62} ${-r*.58}A${r*.86} ${r*.86} 0 0 1 ${-r*.1} ${-r*.84}" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity=".75"/>`,{x:540,y:470});
   q.fn=(it,t)=>{const k=eOB(cl((t-t0)/.34));it.O=t<t0?0:1;it.X=px(t);it.S=ps(t)*(.45+.55*k)}});
  A(sc,gem(80),{x:540,y:470}).fn=(it,t)=>{it.X=px(t);it.S=ps(t)};
  for(let i=0;i<5;i++){const g=A(sc,gem(38),{x:0,y:0});g.fn=(it,t)=>{const u=t-16.65-i*.36;it.O=u<0?0:cl(u*8);it.X=490+u*285;it.Y=470+10*Math.sin(t*4+i);it.R=16*Math.sin(u*5)}}
  A(sc,pill('ทีละนิด',GR2,'#fff',60,300),{x:750,y:330,at:16.95,an:'stamp'});
  fade(sc)}});

// ===================== 7 18.3–21.94 2 h → 6 h =====================
scene({s:18.3,e:21.94,tr:'slide',cam:[[18.3,1,540,540],[18.9,...Z(1.08,520,480)],[20.1,...Z(1.08,520,480)],[20.5,1,540,540],[21.2,...Z(1.14,600,460)],[22.6,...Z(1.18,600,460)]],
 caps:[{at:18.36,out:20.1,html:`แต่ก่อนสูงได้แค่ ${rd('2 ชม.')}`,size:80},{at:20.16,html:`ตอนนี้เพิ่มเป็น ${hy('6 ชม.')}`,size:80}],
 build(sc){
  A(sc,axes(),{x:0,y:0});
  A(sc,`<path class="f" fill="${GLD}" opacity=".2"/><path class="l" stroke="${BLU}" stroke-width="13" fill="none" stroke-linecap="round"/>`,{x:0,y:0}).fn=(it,t)=>{it.inner.querySelector('.l').setAttribute('d',pathTo(vBlue,8*eIO(cl((t-18.4)/1.3))));it.O=1-.45*cl((t-20.2)/.3)};
  A(sc,pill('ปกติ 2 ชม.',BLU,'#fff',50,320),{x:hx(2)+95,y:vy(.9)-62,at:19.0,an:'stamp',out:20.15});
  const G=t=>8*eIO(cl((t-20.15)/1.15));
  A(sc,`<path class="f" fill="${GLD}" opacity=".22"/><path class="l" stroke="${GLD}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:0,y:0,at:20.15}).fn=(it,t)=>{const h=G(t),d=pathTo(vGold,h);it.inner.querySelector('.l').setAttribute('d',d);it.inner.querySelector('.f').setAttribute('d',d+`L${hx(h)} ${CY0}L${CX0} ${CY0}Z`)};
  A(sc,`<path d="M${hx(6)} ${CY0}V${vy(.98)}" stroke="#fff" stroke-width="6" stroke-dasharray="14 12"/>`,{x:0,y:0,at:20.95,an:'fade'});
  A(sc,pill('iCAP 6 ชม.',GLD,INK,58,370),{x:hx(6)-20,y:vy(.98)-40,at:21.0,an:'stamp'});
  fade(sc)}});

// ===================== 8 21.94–25.3 stays in the blood longer =====================
scene({s:21.94,e:25.3,tr:'zoom',cam:[[21.94,1,540,540],[23.6,1.03,540,540],[24.3,...Z(1.22,560,560)],[26,...Z(1.26,560,560)]],
 caps:[{at:22.0,out:22.8,html:hy('นวัตกรรมใหม่'),cls:'big'},{at:22.86,out:24.36,html:`ช่วยให้ซิงค์อยู่${hy('ในเลือด')}`,size:80},{at:24.42,html:tl('ได้นานกว่าเดิม'),cls:'big'}],
 build(sc){
  const top=A(sc,vessel(1700,170),{x:540,y:300});flow(sc,300,120,8,30);
  [0,1].forEach(i=>{A(sc,gem(32),{x:0,y:0}).fn=(it,t)=>{it.X=560+i*230+(t-21.94)*230;it.Y=300+(i?22:-20)}});
  A(sc,vessel(1700,220),{x:540,y:580});flow(sc,580,60,7,46);
  for(let i=0;i<13;i++)A(sc,gem(38),{x:0,y:0}).fn=(it,t)=>{it.X=110+i*76+14*Math.sin(t*1.7+i);it.Y=580+[-46,40,-6][i%3]+9*Math.sin(t*2.3+i*1.7);it.R=12*Math.sin(t*1.5+i)};
  A(sc,pill('ซิงค์ปกติ',BLU,'#fff',50,290),{x:290,y:205});A(sc,pill('ซิงค์ iCAP',GLD,INK,54,330),{x:310,y:460});
  A(sc,`<rect x="-900" y="-150" width="1800" height="300" fill="#0B0C0F"/>`,{x:540,y:255}).fn=(it,t)=>{it.O=.5*cl((t-23.7)/.4)};
  fade(sc)}});

// ===================== 9 25.3–27.36 hero =====================
scene({s:25.3,e:27.36,tr:'iris',cam:[[25.3,1,540,540],[26.2,1.03,540,535],[26.7,...Z(1.45,545,480)],[28,...Z(1.52,545,480)]],
 caps:[{at:25.36,out:26.42,html:`ใครสนใจ${hy('ซิงค์ iCAP')}`,size:88},{at:26.48,html:tl('นวัตกรรมใหม่'),cls:'big'}],
 build(sc){
  glow(sc,540,450,360);
  const orb=(b)=>{for(let i=0;i<8;i++)A(sc,gem(34),{x:0,y:0}).fn=(it,t)=>{const a=i*.785+(t-25)*1.5,z=Math.sin(a);it.X=540+345*Math.cos(a);it.Y=470+92*z;it.S=.85+.3*z;it.O=1}};
  orb(false);A(sc,jarI(312),{x:540,y:440,at:25.3,an:'pop'});
  fade(sc)}});

// ===================== 10 27.36–30.3 Thai-owned, Thai factory, FDA number =====================
const flag=(w)=>{const h=w*.62;return `<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16" fill="#fff" ${K6}/><rect x="${-w/2+3}" y="${-h/2+h*.02}" width="${w-6}" height="${h*.155}" rx="10" fill="#D8303A"/><rect x="${-w/2+3}" y="${h/2-h*.175}" width="${w-6}" height="${h*.155}" rx="10" fill="#D8303A"/><rect x="${-w/2+3}" y="${-h/6}" width="${w-6}" height="${h/3}" fill="#27357F"/></g>`};
scene({s:27.36,e:30.3,tr:'slide',cam:[[27.36,1,540,540],[28.1,1.02,540,540],[28.9,1.04,540,540],[29.4,1,540,540],[31,1.05,540,535]],
 caps:[{at:27.42,out:28.1,html:`ของ${hy('คนไทย')}`,cls:'big'},{at:28.16,out:28.92,html:`โรงงาน${hy('ไทย')}`,cls:'big'},{at:28.98,html:`มี อย. ${tl('ครบถ้วน')}`,cls:'big'}],
 build(sc){
  glow(sc,540,460,340);
  A(sc,flag(520),{x:540,y:440,at:27.36,an:'none'}).fn=(it,t)=>{const k=eIO(cl((t-28.05)/.35));it.S=1-.62*k;it.X=540-300*k;it.Y=440-240*k;it.R=2*Math.sin(t*3)};
  A(sc,photo('p1.jpg',700,430),{x:540,y:500,at:28.12,an:'pop',r:-2,out:28.95});
  A(sc,`<g ${SH}><rect x="-365" y="-170" width="730" height="340" rx="34" fill="#fff" ${K6}/><rect x="-365" y="-170" width="730" height="92" rx="34" fill="#1F7A4D"/><rect x="-362" y="-120" width="724" height="42" fill="#1F7A4D"/></g><text y="-104" text-anchor="middle" font-family="K" font-weight="900" font-size="56" fill="#fff">เลขสารบบอาหาร</text><text y="28" text-anchor="middle" font-family="K" font-weight="900" font-size="74" fill="${INK}">71-1-02462-5-0582</text><text y="112" text-anchor="middle" font-family="K" font-weight="900" font-size="44" fill="#4A5163">INZENT ซิงค์ iCAP</text>`,{x:540,y:500,at:29.0,an:'up'});
  A(sc,`<circle r="62" fill="${GR2}" ${K6}/><path d="M-28 2L-8 24L30 -22" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:890,y:330,at:29.35,an:'stamp'});
  fade(sc)}});

// ===================== 11 30.3–32.33 basket bottom-left =====================
scene({s:30.3,e:32.34,tr:'zoom',cam:[[30.3,1,540,540],[31.0,1,540,540],[31.5,...Z(1.1,500,490)],[33,...Z(1.13,500,490)]],
 caps:[{at:30.36,html:`กด${hy('ตะกร้าซ้ายล่าง')}ได้เลย`,size:80}],
 build(sc){
  glow(sc,640,440,340);
  A(sc,jarI(262),{x:680,y:455});
  A(sc,`<g ${SH}><path d="M-58 -16L-26 -74M58 -16L26 -74" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M-58 -16L-26 -74M58 -16L26 -74" stroke="${GLD}" stroke-width="10" stroke-linecap="round"/><path d="M-86 -20H86L66 66H-66Z" fill="${GLD}" ${K6}/><path d="M-32 2V44M0 2V44M32 2V44" stroke="${INK}" stroke-width="10" stroke-linecap="round"/></g>`,{x:265,y:620,at:30.4,an:'pop',pulse:9});
  ring(sc,265,608,128,108,31.0,-4);redArrow(sc,265,480,31.15,0,null,120,22);
  fade(sc)}});
