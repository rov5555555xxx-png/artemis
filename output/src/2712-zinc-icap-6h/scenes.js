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
let VC=0;
const bloodG=id=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C2454C"/><stop offset=".45" stop-color="#DB6063"/><stop offset="1" stop-color="#B93E47"/></linearGradient>`;
function vessel(w,h){const id='vs'+(VC++);return `<defs>${bloodG(id)}</defs><g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h*.3}" fill="#F7B7AC" ${K6}/><rect x="${-w/2}" y="${-h/2+h*.11}" width="${w}" height="${h*.78}" fill="url(#${id})"/><rect x="${-w/2}" y="${-h/2+h*.17}" width="${w}" height="${h*.07}" rx="${h*.035}" fill="#fff" opacity=".22"/></g>`}
const cell=r=>`<ellipse rx="${r}" ry="${r*.76}" fill="#F08A84"/><ellipse rx="${r*.56}" ry="${r*.38}" cy="${r*.04}" fill="#D9615F"/><path d="M${-r*.6} ${-r*.36}Q0 ${-r*.74} ${r*.5} ${-r*.42}" stroke="#FFD2CB" stroke-width="${r*.13}" fill="none" stroke-linecap="round" opacity=".9"/>`;
function flow(sc,y,v,n,h){for(let i=0;i<n;i++){const o=i*1700/n;const c=A(sc,cell(26),{x:0,y:0});c.fn=(it,t)=>{it.X=-310+((o+v*t)%1700);it.Y=y+Math.sin(i*2.4+t*1.4)*h;it.R=Math.sin(i+t)*20}}}
// release chart (blue 2 h peak / gold plateau to 6 h — the curve pair the user picked)
const CX0=205,CX1=885,CY0=650,CYH=330,hx=h=>CX0+(CX1-CX0)*h/8,vy=v=>CY0-CYH*v;
const vBlue=h=>.9*Math.pow(h/2*Math.exp(1-h/2),2.4),vLow=h=>vBlue(h)*.5,vGold=h=>.82*(1-Math.exp(-h*1.1))*(h<6?1:Math.exp(-(h-6)*.3));
function pathTo(f,h1){let d='';for(let h=0;h<=h1+1e-6;h+=.05)d+=(d?'L':'M')+hx(h).toFixed(1)+' '+vy(f(h)).toFixed(1);return d}
function axes(){let s='';for(let h=0;h<=8;h+=2)s+=`<path d="M${hx(h)} ${CY0-CYH-10}V${CY0}" stroke="#fff" opacity=".09" stroke-width="3"/><text x="${hx(h)}" y="${CY0+48}" text-anchor="middle" font-family="K" font-weight="900" font-size="42" fill="#E9EDF3">${h}</text>`;
 return s+`<path d="M${CX0} ${CY0-CYH-20}V${CY0}H${CX1+20}" stroke="#E9EDF3" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="${CX1+30}" y="${CY0+48}" font-family="K" font-weight="900" font-size="36" fill="#E9EDF3">ชม.</text>`}

// ===================== 1 0–3.1 (v2) swallow → x-ray → stomach absorbs for only 2 h =====================
const BX=370;
const bodyS=`<path d="M${BX-52} 385V440C${BX-60} 462 ${BX-215} 452 ${BX-250} 530C${BX-280} 610 ${BX-290} 800 ${BX-295} 1120H${BX+295}C${BX+290} 800 ${BX+280} 610 ${BX+250} 530C${BX+215} 452 ${BX+60} 462 ${BX+52} 440V385Z" fill="${SKIN}" ${K6}/>
 <path d="M${BX-62} 452C${BX-110} 462 ${BX-218} 458 ${BX-250} 530C${BX-280} 610 ${BX-290} 800 ${BX-295} 1120H${BX+295}C${BX+290} 800 ${BX+280} 610 ${BX+250} 530C${BX+218} 458 ${BX+110} 462 ${BX+62} 452Q${BX} 505 ${BX-62} 452Z" fill="#31476F" ${K6}/>
 <path d="M${BX-185} 640V1120M${BX+185} 640V1120" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
 <ellipse cx="${BX-114}" cy="282" rx="20" ry="28" fill="${SKIN}" ${K6}/><ellipse cx="${BX+114}" cy="282" rx="20" ry="28" fill="${SKIN}" ${K6}/><ellipse cx="${BX}" cy="272" rx="112" ry="126" fill="${SKIN}" ${K6}/>
 <path d="M${BX-114} 258C${BX-128} 150 ${BX-60} 118 ${BX+5} 122C${BX+75} 116 ${BX+128} 160 ${BX+114} 258C${BX+104} 222 ${BX+86} 204 ${BX+62} 198C${BX+20} 214 ${BX-40} 206 ${BX-74} 200C${BX-94} 212 ${BX-106} 230 ${BX-114} 258Z" fill="#2E2620" ${K6}/>
 <path d="M${BX-66} 236q22-14 40-2M${BX+26} 234q20-12 40 2" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>
 <ellipse cx="${BX-68}" cy="314" rx="17" ry="10" fill="#F08C8C" opacity=".55"/><ellipse cx="${BX+68}" cy="314" rx="17" ry="10" fill="#F08C8C" opacity=".55"/>`;
const stomS=`<path d="M356 372V590C356 625 340 640 312 648C285 656 285 690 312 692C330 720 370 745 415 735C470 722 490 665 478 615C468 572 425 565 404 595C396 605 388 600 388 585V372Z" fill="#F4A3A0" ${K6}/><path d="M430 600C452 596 462 622 462 650" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/>`;
scene({s:0,e:3.1,cam:[[0,1,540,540],[.45,1,540,540],[1.45,...Z(1.28,515,615)],[3.6,...Z(1.33,515,615)]],
 caps:[{at:-1,out:1.38,html:`ถ้าคุณกิน${hy('ซิงค์ปกติ')}`,cls:'big'},{at:1.56,html:`ดูดซึมได้แค่ ${rd('2 ชม.')}`,cls:'big'}],
 build(sc){
  glow(sc,540,460,360);
  const HI=bodyS.indexOf('<ellipse');
  A(sc,`<g ${SH}>${bodyS.slice(0,HI)}</g>`,{x:0,y:0});
  const VP=['M330 668C262 650 262 545 205 545C150 545 138 640 132 760L126 1000','M455 655C500 640 484 545 535 545C590 545 602 640 608 760L614 1000','M404 602C410 560 398 520 396 480L394 380','M345 640C330 590 344 520 346 480L348 380','M394 735C396 790 392 830 394 1000'],
   TW=['M262 612C240 650 236 700 250 760','M487 612C508 650 512 700 496 760','M143 640C166 672 172 710 166 770','M597 640C574 672 568 710 574 770','M205 545C186 566 186 610 200 650','M535 545C554 566 554 610 540 650'];
  const vs=A(sc,TW.map(p=>`<path d="${p}" stroke="#FF9C92" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`).join('')+VP.map(p=>`<path d="${p}" stroke="#23365A" stroke-width="20" fill="none" stroke-linecap="round" opacity=".55"/>`).join('')+VP.map(p=>`<path class="vp" d="${p}" stroke="#FF9C92" stroke-width="12" fill="none" stroke-linecap="round"/>`).join(''),{x:0,y:0});vs.fn=(it,t)=>{it.O=.45+.55*cl((t-1.25)/.35)};
  A(sc,`<g ${SH}>${bodyS.slice(HI)}</g>`,{x:0,y:0});
  const ey=A(sc,`<ellipse cx="${BX-46}" cy="272" rx="13" ry="17" fill="${INK}"/><ellipse cx="${BX+46}" cy="272" rx="13" ry="17" fill="${INK}"/><circle cx="${BX-41}" cy="265" r="5" fill="#fff"/><circle cx="${BX+51}" cy="265" r="5" fill="#fff"/>`,{x:0,y:0});ey.fn=(it,t)=>{it.X=9*(1-cl((t-.7)/.25))};
  A(sc,`<ellipse cx="${BX}" cy="346" rx="36" ry="33" fill="#7A1F2B" ${K6}/><path d="M${BX-24} 361Q${BX} 340 ${BX+24} 361Q${BX} 388 ${BX-24} 361Z" fill="#F07C7C"/>`,{x:0,y:0}).fn=(it,t)=>{it.O=t<.86?1:0};
  A(sc,`<path d="M${BX-26} 340Q${BX} 364 ${BX+26} 340" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`,{x:0,y:0}).fn=(it,t)=>{it.O=t<.86?0:1};
  const VE=[...vs.inner.querySelectorAll('.vp')],VL=VE.map(p=>p.getTotalLength());
  const ride=(html,n,t0,d,fr)=>{A(sc,html,{x:0,y:0}).fn=(it,t)=>{const u=(t-t0)/d;if(u<=0||u>=1){it.O=0;return}const p=VE[n].getPointAtLength(VL[n]*u);it.O=Math.min(1,u*9,(1-u)*7);it.X=p.x;it.Y=p.y;it.R=fr*Math.sin(u*9+n)}};
  A(sc,`<g clip-path="inset(0)">${stomS.replace('M356 372V590','M356 474V590').replace('V372Z','V474Z')}</g>`,{x:0,y:0});
  const cp=t=>t<.35?[770,430,1]:t<.86?(k=>[770-400*k,430-84*k-30*Math.sin(Math.PI*k),1-.72*k])(eIO((t-.35)/.51)):(k=>[372+22*cl((k-.72)/.28),346+(655-346)*k,.28])(eIO(cl((t-.86)/.62)));
  A(sc,`<g ${SH}>${half(-1,150,122,'#F7F3EA')}${half(1,150,122,'#DDE1E8')}</g>`,{x:770,y:430}).fn=(it,t)=>{const [x,y,q]=cp(t);it.X=x;it.Y=y;it.S=q*(t<.35?1+.03*Math.sin(t*16):1);it.R=t<.35?-20+4*Math.sin(t*9):-20-70*cl((t-.35)/.5);it.O=(t>.86&&y<470)?0:1-cl((t-1.5)/.2)};
  A(sc,txt('ซิงค์ปกติ',96,'#FFC93C',18),{x:770,y:270,out:.95});
  // zinc leaves the stomach and is carried away by the blood, small clock runs to 2 h
  for(let i=0;i<7;i++){const a=i*2.399+.4;A(sc,gem(21),{x:0,y:0}).fn=(it,t)=>{const u=cl((t-1.42-i*.05)/.6);it.O=u<=0||u>=1?0:Math.min(1,u*6,(1-u)*4);it.X=395+Math.cos(a)*(8+48*u);it.Y=668+Math.sin(a)*(6+36*u)}}
  for(let n=0;n<5;n++)for(let i=0;i<6;i++)ride(`<circle r="24" fill="#fff" opacity=".22"/>${gem(17)}`,n,1.48+i*.15+n*.02,n<2?1.15:.85,14);
  const ck=t=>2*eIO(cl((t-1.5)/.8));
  A(sc,`<g transform="scale(.6)">${clock(165,RED)}</g>`,{x:745,y:460,at:1.3,an:'pop'}).fn=(it,t)=>setClock(it.inner,165,ck(t));
  A(sc,`<text y="28" text-anchor="middle" font-family="K" font-weight="900" font-size="76" fill="#fff" stroke="${INK}" stroke-width="13" paint-order="stroke" class="hh"></text>`,{x:755,y:618,at:1.36,an:'fade',out:2.28}).fn=(it,t)=>{it.inner.querySelector('.hh').textContent=ck(t).toFixed(1)+' ชม.'};
  A(sc,pill('หมดเวลา',RED,'#fff',46,220),{x:745,y:618,at:2.36,an:'stamp'});
  fade(sc)}});

// ===================== 2 3.1–7.44 (v4) bar graph: zinc in blood at 2/4/6/8 h =====================
scene({s:3.1,e:7.44,tr:'zoom',cam:[[3.1,1,540,540],[6.3,1.02,540,535],[6.85,...Z(1.45,760,560)],[8,...Z(1.5,760,560)]],
 caps:[{at:3.18,out:4.22,html:`จากนั้นก็${rd('ค่อยๆ ลดลง')}`,size:78},{at:4.4,out:5.38,html:`${hy('เร็วมาก')}ใช่ไหม ?`,cls:'big'},{at:5.56,out:6.5,html:`ผ่านไป ${hy('8 ชั่วโมง')}`,cls:'big'},{at:6.68,html:`ในเลือด${rd('แทบไม่เหลือ')}`,size:80}],
 build(sc){
  glow(sc,540,470,330);
  const B0=650,BM=330,XS=[235,430,625,820],HR=[2,4,6,8],VV=HR.map(h=>vBlue(h)/.9),CL=[GR2,GLD,ORG,RED],T0=[2.6,3.55,4.5,5.4];
  A(sc,txt('ปริมาณซิงค์ในเลือด',58,'#fff',12),{x:540,y:205}).fn=(it,t)=>{it.O=1-cl((t-6.3)/.3)};
  A(sc,`<path d="M140 ${B0}H925" stroke="#E9EDF3" stroke-width="8" stroke-linecap="round"/>`,{x:0,y:0});
  XS.forEach((x,i)=>{
   A(sc,`<rect x="-68" y="${-BM}" width="136" height="${BM}" rx="18" fill="#fff" opacity=".06"/><rect class="b" x="-68" width="136" rx="${i==3?6:18}" fill="${CL[i]}" ${K6}/>`,{x,y:B0-4}).fn=(it,t)=>{const h=Math.max(.1,Math.max(18,BM*VV[i])*eOC(cl((t-T0[i])/.8))),b=it.inner.querySelector('.b');b.setAttribute('y',-h);b.setAttribute('height',h);b.setAttribute('opacity',t<T0[i]?0:1)};
   A(sc,txt(HR[i]+' ชม.',52,'#fff',10),{x,y:B0+62}).fn=(it,t)=>{it.O=.4+.6*cl((t-T0[i])/.25)}});
  // one continuous line falling over the bar tops
  const pt=XS.map((x,i)=>[x,B0-BM*VV[i]-54]);
  A(sc,`<path class="ln" d="M${pt[0]}${[0,1,2].map(i=>`C${pt[i][0]+110} ${pt[i][1]} ${pt[i+1][0]-100} ${pt[i+1][1]} ${pt[i+1]}`).join('')}" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="1 9999"/><g class="hd"><circle r="40" fill="#fff" opacity=".2"/>${gem(31)}</g>`,{x:0,y:0}).fn=(it,t)=>{const p=it.inner.querySelector('.ln'),L=p.getTotalLength(),u=cl((t-3.3)/2.85),k=u-.3*Math.sin(2*Math.PI*u)/(2*Math.PI),q=p.getPointAtLength(L*k);p.setAttribute('stroke-dasharray',`${Math.max(1,L*k)} 9999`);it.inner.querySelector('.hd').setAttribute('transform',`translate(${q.x} ${q.y})`)};
  ring(sc,XS[3],B0-8,104,36,6.8,-2);
  fade(sc)}});

// ===================== 3+4 7.44–11.46 one shot: capsule bursts, ALL the zinc pours into the blood at once, then is swept away =====================
scene({s:7.44,e:11.46,tr:'slide',cam:[[7.44,...Z(1.35,540,390)],[8.0,...Z(1.35,540,390)],[8.35,...Z(1,540,430)],[8.66,...Z(1,540,445)],[9.2,...Z(1.08,640,1010)],[9.7,...Z(1.08,790,1010)],[11.4,...Z(1.08,1290,1010)],[12,...Z(1.08,1420,1010)]],
 caps:[{at:7.5,out:8.08,html:`เพราะ${hy('ซิงค์ปกติ')}`,cls:'big'},{at:8.24,out:9.1,html:rd('ปลดปล่อยเร็วมาก'),size:88},{at:9.24,out:10.0,html:`${hy('ดูดซึมเร็ว')}`,cls:'big'},{at:10.16,html:`ออกจากเลือด${rd('เร็วเกินไป')}`,size:80}],
 build(sc){
  glow(sc,540,420,330);const T=8.05,V=1010,q=t=>eOC(cl((t-T)/.45));
  const BR=[[960,1],[1160,-1],[1380,1],[1590,-1]],P1=([x,d])=>[x+40,V+d*195],P2=([x,d],f)=>[x+(f?150:20),V+d*300];
  const bp=BR.map(b=>[0,1].map(f=>{const [x,d]=b,p=P1(b),e=P2(b,f);return `M${x-70} ${V+d*70}C${x} ${V+d*100} ${p[0]} ${V+d*140} ${p}S${e[0]} ${V+d*250} ${e}`}).join('')),
   st=(w,c)=>bp.map((d,n)=>`<path d="${d}" stroke="${typeof c=='string'?c:c[BR[n][1]>0?1:0]}" stroke-width="${w}" fill="none"/>`).join('');
  A(sc,`<defs>${bloodG('lum34')}<linearGradient id="brF" gradientUnits="userSpaceOnUse" x1="0" y1="${V-300}" x2="0" y2="${V+300}"><stop offset="0" stop-color="#000"/><stop offset=".15" stop-color="#fff"/><stop offset=".85" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="brM" maskUnits="userSpaceOnUse" x="-900" y="${V-320}" width="3800" height="640"><rect x="-900" y="${V-320}" width="3800" height="640" fill="url(#brF)"/></mask></defs><g mask="url(#brM)">${st(76,INK)}<path d="M-900 859H2900V1161H-900Z" fill="${INK}"/>${st(64,'#F7B7AC')}<path d="M-900 865H2900V1155H-900Z" fill="#F7B7AC"/>${st(42,['#C2454C','#B93E47'])}<rect x="-900" y="897" width="3800" height="226" fill="url(#lum34)"/></g><path d="M-900 922H2900" stroke="#fff" stroke-width="16" opacity=".2"/>`,{x:0,y:0});
  for(let k=0;k<13;k++)A(sc,cell(26),{x:0,y:0}).fn=(it,t)=>{const o=k*2300/13;it.X=-300+((o+190*(t-7)+0)%2300);it.Y=V+Math.sin(k*2.4+t*1.4)*72;it.R=Math.sin(k+t)*20};
  const bz=(p,u)=>{const m=1-u;return [0,1].map(a=>m*m*m*p[0][a]+3*m*m*u*p[1][a]+3*m*u*u*p[2][a]+u*u*u*p[3][a])},SPD=410;
  for(let i=0;i<28;i++){const a=i*2.399,r=Math.sqrt((i+.5)/28)*330,bx=Math.cos(a)*r*1.12,by=Math.sin(a)*r*.62,ts=8.5+((i*13)%28)*.013,D=.62,j=(i*11)%28,x2=240+j*29,lane=[-66,14,68,-28,40][j%5],ta=ts+D;
   const ok=BR.map((b,n)=>n).filter(n=>BR[n][0]-170-x2>210&&BR[n][0]-170-x2<700),n=i%4===3||!ok.length?-1:ok[i%ok.length],f=(i>>1)%2;
   // glow where it soaks through the wall
   A(sc,`<ellipse rx="30" ry="12" fill="#fff"/>`,{x:x2,y:881}).fn=(it,t)=>{const g=(t-ta+.16)/.42;it.O=g>0&&g<1?.75*Math.sin(Math.PI*g):0;it.S=.6+.7*cl(g)};
   A(sc,gem(33+(i%3)*4),{x:540,y:390,at:T}).fn=(it,t)=>{const k=eOC(cl((t-T-(i%5)*.02)/.5)),x0=540+bx*k,y0=395+by*k;it.S=.3+.7*k;it.O=t<T?0:1;it.R=((i*47)%60-30)*k;
    const u=cl((t-ts)/D),w=u*u*(1.7-.7*u);
    if(u<=0){it.X=x0;it.Y=y0;return}
    const e=t-ta;
    if(e<0){it.X=x0+(x2-x0)*eIO(cl(u*1.15));it.Y=y0+(V+lane-y0)*w}
    else{it.X=x2+SPD*(e+.16*(Math.exp(-e/.16)-1));it.Y=V+lane+8*Math.sin(t*6+i)*cl(e*3)}
    it.O=1-.55*Math.exp(-Math.pow((it.Y-881)/26,2));
    if(n>=0&&e>0){const b=BR[n],xs=b[0]-170,d=b[1];if(it.X>xs){const v=it.X-xs,p=P1(b),q=P2(b,f),sy=V+lane,L1=330,L2=130;
      if(v<L1){[it.X,it.Y]=bz([[xs,sy],[xs+120,sy],[p[0],V+d*70],p],v/L1);it.S=1-.52*cl((v-90)/170)}
      else{const g=cl((v-L1)/L2);[it.X,it.Y]=bz([p,[p[0],V+d*225],[q[0],V+d*255],q],g);it.S=.48;it.O=1-cl((g-.35)/.6)}}}}}
  const w=t=>t<T?Math.sin(t*70)*5*cl((t-7.65)/.3):0;
  A(sc,`<g ${SH}>${half(-1,190,150,'#F7F3EA')}</g>`,{x:0,y:0}).fn=(it,t)=>{it.X=540-265*q(t)+w(t);it.Y=390+20*q(t);it.R=-14-40*q(t)};
  A(sc,`<g ${SH}>${half(1,190,150,'#DDE1E8')}</g>`,{x:0,y:0}).fn=(it,t)=>{it.X=540+265*q(t)+w(t);it.Y=390-20*q(t);it.R=-14+44*q(t)};
  A(sc,pill('กระแสเลือด',CRM,INK,50,340),{x:560,y:785,at:9.3,an:'stamp',out:10.2});
  fade(sc)}});

// ===================== 5 11.46–14.6 this is why iCAP exists =====================
scene({s:11.46,e:14.6,tr:'iris',cam:[[11.46,1,540,540],[12.7,1.04,540,535],[13.3,1,540,540],[13.75,...Z(1.75,640,505)],[15,...Z(1.85,640,505)]],
 caps:[{at:11.52,out:12.58,html:`จึงเป็นที่มาของ${hy('ตัวนี้')}`,size:80},{at:12.76,out:13.38,html:hy('ซิงค์ iCAP'),cls:'big'},{at:13.56,html:tl('เทคโนโลยีใหม่'),cls:'big'}],
 build(sc){
  glow(sc,540,450,350);
  const j=A(sc,jarI(300),{x:540,y:440,at:11.5,an:'up'});j.fn=(it,t)=>{const k=eIO(cl((t-12.7)/.4));it.X=540-265*k;it.S=1-.1*k};
  const p=A(sc,photo('cap1.jpg',470,470),{x:700,y:450,at:12.85,an:'pop'});p.fn=(it,t)=>{it.R=3+Math.sin(t*2)};
  fade(sc)}});

// ===================== 6 14.6–18.3 coats go on one by one → comes out one at a time =====================
scene({s:14.6,e:18.3,tr:'zoom',cam:[[14.6,...Z(1.25,540,480)],[16.1,...Z(1.02,540,480)],[16.5,1,540,540],[19,1.04,540,540]],
 caps:[{at:14.66,out:16.18,html:`เอาซิงค์ไป${hy('เคลือบหลายชั้น')}`,size:78},{at:16.36,html:`ไม่ให้${rd('ปล่อยรวดเดียว')}`,cls:'big'}],
 build(sc){
  glow(sc,540,470,350);
  // the coated pellet shrinks into a crowd of pellets, each letting zinc out one at a time
  const C=[[540,610],[215,400],[432,355],[648,355],[865,400],[315,625],[765,625]],SM=.28,k0=t=>eIO(cl((t-16.2)/.45));
  C.forEach(([x,y],n)=>{for(let i=0;i<3;i++)A(sc,gem(31),{x:0,y:0}).fn=(it,t)=>{const t0=16.62+((n*3)%7)*.08+i*.5,u=(t-t0)/1.05,a=[[-1.57,-2.6,-.5],[1.4,-2.3,.2],[1.3,2.1,-2.4],[1.8,1.0,-.7],[1.7,-.8,2.9],[-1.2,-.2,-2.4],[-1.9,-2.9,-.7]][n][i];it.O=u<=0||u>=1?0:Math.min(1,u*6,(1-u)*4);it.X=x+Math.cos(a)*(48+92*u);it.Y=y+Math.sin(a)*(48+92*u);it.R=20*Math.sin(u*5+n)}});
  const ball=(r,c)=>`<circle r="${r}" fill="${c}" ${K6}/><path d="M${-r*.62} ${-r*.58}A${r*.86} ${r*.86} 0 0 1 ${-r*.1} ${-r*.84}" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity=".75"/>`,LAY=[[250,'#F6C343',15.75],[192,'#F7F3EA',15.35],[134,'#5EE0C8',14.95]];
  C.slice(1).forEach(([x,y],n)=>{A(sc,`<g ${SH}>${LAY.map(l=>ball(l[0],l[1])).join('')}${gem(80)}</g>`,{x,y}).fn=(it,t)=>{const k=eOB(cl((t-16.34-n*.05)/.36));it.O=t<16.34+n*.05?0:1;it.S=SM*(.3+.7*k)*(1+.02*Math.sin(t*5+n));it.R=5*Math.sin(t*2+n)}});
  const px=t=>540+(C[0][0]-540)*k0(t),py=t=>470+(C[0][1]-470)*k0(t),ps=t=>1-(1-SM)*k0(t);
  LAY.forEach(([r,c,t0])=>{A(sc,`<g ${SH}>${ball(r,c)}</g>`,{x:540,y:470}).fn=(it,t)=>{const k=eOB(cl((t-t0)/.34));it.O=t<t0?0:1;it.X=px(t);it.Y=py(t);it.S=ps(t)*(.45+.55*k)}});
  A(sc,gem(80),{x:540,y:470}).fn=(it,t)=>{it.X=px(t);it.Y=py(t);it.S=ps(t)};
  A(sc,pill('ทีละนิด',GR2,'#fff',60,300),{x:540,y:178,at:16.95,an:'stamp'});
  fade(sc)}});

// ===================== 7 18.3–21.94 2 h → 6 h =====================
scene({s:18.3,e:21.94,tr:'slide',cam:[[18.3,1,540,540],[18.9,...Z(1.04,560,500)],[20.1,...Z(1.04,560,500)],[20.5,1,540,540],[21.2,...Z(1.14,600,460)],[22.6,...Z(1.18,600,460)]],
 caps:[{at:18.36,out:19.98,html:`แต่ก่อนสูงได้แค่ ${rd('2 ชม.')}`,size:80},{at:20.16,html:`ตอนนี้เพิ่มเป็น ${hy('6 ชม.')}`,size:80}],
 build(sc){
  A(sc,axes(),{x:0,y:0});
  A(sc,`<path class="f" fill="${GLD}" opacity=".2"/><path class="l" stroke="${BLU}" stroke-width="13" fill="none" stroke-linecap="round"/>`,{x:0,y:0}).fn=(it,t)=>{it.inner.querySelector('.l').setAttribute('d',pathTo(vLow,8*eIO(cl((t-18.4)/1.3))));it.O=1-.15*cl((t-20.2)/.3)};
  const span=(h,v,c,t0,d)=>{A(sc,'<path fill="none" stroke-linecap="round" stroke-width="12" stroke="'+c+'"/>',{x:0,y:0}).fn=(it,t)=>{const x=hx(h*eIO(cl((t-t0)/d))),y=vy(v);it.O=t<t0?0:1;it.inner.querySelector('path').setAttribute('d',`M${CX0+10} ${y-18}V${y+18}M${CX0+10} ${y}H${Math.max(CX0+11,x)}M${Math.max(CX0+11,x)} ${y-18}V${y+18}`)}};
  span(2,.55,BLU,18.95,.35);
  const G=t=>8*eIO(cl((t-20.15)/1.15));
  A(sc,`<path class="f" fill="${GLD}" opacity=".22"/><path class="l" stroke="${GLD}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:0,y:0,at:20.15}).fn=(it,t)=>{const h=G(t),d=pathTo(vGold,h);it.inner.querySelector('.l').setAttribute('d',d);it.inner.querySelector('.f').setAttribute('d',d+`L${hx(h)} ${CY0}L${CX0} ${CY0}Z`)};
  span(6,.93,GLD,20.55,.6);
  A(sc,pill('ปกติ 2 ชม.',BLU,'#fff',50,320),{x:hx(2)+190,y:vy(.55),at:19.2,an:'stamp'});
  A(sc,pill('iCAP 6 ชม.',GLD,INK,58,370),{x:hx(3)+20,y:vy(.93)-62,at:21.0,an:'stamp'});
  fade(sc)}});

// ===================== 8 21.94–25.3 stays in the blood longer =====================
scene({s:21.94,e:25.3,tr:'zoom',cam:[[21.94,1,540,540],[23.6,1.03,540,540],[24.3,...Z(1.22,560,560)],[26,...Z(1.26,560,560)]],
 caps:[{at:22.0,out:22.68,html:hy('นวัตกรรมใหม่'),cls:'big'},{at:22.86,out:24.24,html:`ช่วยให้ซิงค์อยู่${hy('ในเลือด')}`,size:80},{at:24.42,html:tl('ได้นานกว่าเดิม'),cls:'big'}],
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
 caps:[{at:25.36,out:26.30,html:`ใครสนใจ${hy('ซิงค์ iCAP')}`,size:88},{at:26.48,html:tl('นวัตกรรมใหม่'),cls:'big'}],
 build(sc){
  glow(sc,540,450,360);
  const orb=(b)=>{for(let i=0;i<8;i++)A(sc,gem(34),{x:0,y:0}).fn=(it,t)=>{const a=i*.785+(t-25)*1.5,z=Math.sin(a);it.X=540+345*Math.cos(a);it.Y=470+92*z;it.S=.85+.3*z;it.O=1}};
  orb(false);A(sc,jarI(312),{x:540,y:440,at:25.3,an:'pop'});
  fade(sc)}});

// ===================== 10 27.36–30.3 Thai-owned, Thai factory, FDA number =====================
const flag=(w)=>{const h=w*.62;return `<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16" fill="#fff" ${K6}/><rect x="${-w/2+3}" y="${-h/2+h*.02}" width="${w-6}" height="${h*.155}" rx="10" fill="#D8303A"/><rect x="${-w/2+3}" y="${h/2-h*.175}" width="${w-6}" height="${h*.155}" rx="10" fill="#D8303A"/><rect x="${-w/2+3}" y="${-h/6}" width="${w-6}" height="${h/3}" fill="#27357F"/></g>`};
scene({s:27.36,e:30.3,tr:'slide',cam:[[27.36,1,540,540],[28.05,1.05,555,535],[28.2,1,540,540],[28.92,1.03,540,540],[29.05,1,540,540],[31,1.03,540,535]],
 caps:[{at:27.42,out:27.98,html:`ของ${hy('คนไทย')}`,cls:'big'},{at:28.16,out:28.80,html:`โรงงาน${hy('ไทย')}`,cls:'big'},{at:28.98,html:`มี อย. ${tl('ครบถ้วน')}`,cls:'big'}],
 build(sc){
  glow(sc,540,460,340);
  A(sc,photo('own.jpg',748,560),{x:540,y:448,at:27.3,an:'none',r:1,out:28.16});
  A(sc,photo('p1.jpg',760,470),{x:540,y:460,at:28.12,an:'pop',r:-2,out:28.98});
  A(sc,flag(180),{x:226,y:192,at:27.36,an:'none',out:28.98}).fn=(it,t)=>{it.R=-5+3*Math.sin(t*4)};
  A(sc,photo('fda.jpg',388,631),{x:306,y:440,at:28.96,an:'up'});
  // number line on the page: source px (35..181, 228) of the 414x673 crop, scale .937
  ring(sc,213,338,84,20,29.3,-1,null,6);
  A(sc,`<path d="M300 338C400 338 420 290 512 286" stroke="${RED}" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="2 14"/>`,{x:0,y:0,at:29.4,an:'fade'});
  A(sc,`<g ${SH}><rect x="-222" y="-88" width="444" height="184" rx="26" fill="#fff" stroke="${RED}" stroke-width="8"/></g><text y="-28" text-anchor="middle" font-family="K" font-weight="800" font-size="42" fill="#4A5163">เลขสารบบ</text><text y="46" text-anchor="middle" font-family="K" font-weight="900" font-size="43" fill="${INK}">71-1-02462-5-0582</text>`,{x:742,y:270,at:29.42,an:'pop'});
  A(sc,jarI(176),{x:742,y:560,at:29.0,an:'up'});
  A(sc,`<circle r="46" fill="${GR2}" ${K6}/><path d="M-21 2L-6 18L23 -16" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:862,y:650,at:29.75,an:'stamp'});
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
