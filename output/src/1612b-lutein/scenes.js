// ===== Lutein+ (Dr.Aum) — "glowing line-art journey" style: dark charcoal + gold, cyan for blue light, one-take camera moves =====
const hy=(t,c)=>`<span class="hy"${c?` style="--hc:${c}"`:''}>${t}</span>`;
const GOLD='#F6C343',GOLD2='#D9B98A',CY='#4FC3F7',CYD='#1E88E5',RET='#F08A8A';
const lerp=(a,b,k)=>a+(b-a)*k;
// pearly capsule, w = length
function capsule(w){const h=w*.42,r=h/2;return `<defs><linearGradient id="cpg${w}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#E9E6EE"/><stop offset="1" stop-color="#B9B4C2"/></linearGradient></defs>
<rect x="${-w/2}" y="${-r}" width="${w}" height="${h}" rx="${r}" fill="url(#cpg${w})" ${OL}/><path d="M0 ${-r}V${r}" stroke="${INK}" stroke-width="3" opacity=".25"/><rect x="${-w/2+r*.5}" y="${-r*.62}" width="${w*.6}" height="${r*.28}" rx="${r*.14}" fill="#fff" opacity=".9"/>`}
function gdot(r){r=r||9;return `<circle r="${r*2.2}" fill="${GOLD}" opacity=".18"/><circle r="${r}" fill="${GOLD}" stroke="#8A5A12" stroke-width="2.5"/><circle cx="${-r*.3}" cy="${-r*.3}" r="${r*.3}" fill="#fff" opacity=".8"/>`}
// front-view cartoon eye
function eyeFront(w,mood){const h=w*.55;const lid=mood==='tired'?`<path d="M${-w/2} ${-h*.05}Q0 ${-h*.62} ${w/2} ${-h*.05}L${w/2} ${-h}L${-w/2} ${-h}z" fill="#2A2D34"/>`:'';
 const veins=mood==='tired'?`<path d="M${-w*.42} ${h*.02}l${w*.1} ${-h*.05}l${w*.05} ${h*.06}M${w*.42} ${h*.06}l${-w*.1} ${-h*.04}l${-w*.04} ${h*.07}" stroke="${RED}" stroke-width="3" fill="none"/>`:'';
 return `<defs><clipPath id="ec${w}${mood||''}"><path d="M${-w/2} 0Q0 ${-h} ${w/2} 0Q0 ${h} ${-w/2} 0z"/></clipPath></defs>
<path d="M${-w/2} 0Q0 ${-h} ${w/2} 0Q0 ${h} ${-w/2} 0z" fill="#fff"/><g clip-path="url(#ec${w}${mood||''})"><circle r="${h*.52}" fill="#3FA7A0"/><circle r="${h*.36}" fill="#2E7F7A"/><circle r="${h*.24}" fill="#15171C"/><circle cx="${-h*.14}" cy="${-h*.14}" r="${h*.09}" fill="#fff"/>${veins}${lid}</g>
<path d="M${-w/2} 0Q0 ${-h} ${w/2} 0Q0 ${h} ${-w/2} 0z" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`}
// cross-section of the eye (light enters from the left); retina = back arc on the right
const EYE={x:600,y:440,r:250};
function eyeSection(){const {r}=EYE;let s=`<circle r="${r}" fill="#F4F1EC" ${OL}/><circle r="${r-16}" fill="#2B2F38" opacity=".92"/>`;
 // retina arc (back of the eye)
 s+=`<path d="M${r*Math.cos(-1.05)-0} ${r*Math.sin(-1.05)}A${r-22} ${r-22} 0 0 1 ${(r-22)*Math.cos(1.05)} ${(r-22)*Math.sin(1.05)}" fill="none" stroke="${RET}" stroke-width="26" stroke-linecap="round"/>`;
 // cornea + lens on the left
 s+=`<path d="M${-r*.86} ${-r*.5}Q${-r*1.22} 0 ${-r*.86} ${r*.5}" fill="rgba(160,215,255,.35)" stroke="${INK}" stroke-width="6"/>`;
 s+=`<ellipse cx="${-r*.62}" cy="0" rx="${r*.12}" ry="${r*.3}" fill="rgba(200,235,255,.75)" ${OL}/>`;
 s+=`<path d="M${-r*.74} ${-r*.42}L${-r*.74} ${-r*.2}M${-r*.74} ${r*.42}L${-r*.74} ${r*.2}" stroke="#3FA7A0" stroke-width="16" stroke-linecap="round"/>`;
 // optic nerve
 s+=`<path d="M${r*.95} ${r*.12}Q${r*1.25} ${r*.2} ${r*1.4} ${r*.45}" stroke="#E7B9A0" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M${r*.95} ${r*.12}Q${r*1.25} ${r*.2} ${r*1.4} ${r*.45}" stroke="${INK}" stroke-width="40" fill="none" stroke-linecap="round" opacity="0"/>`;
 return s}
const retPt=(a,d)=>[EYE.x+(EYE.r-22-(d||0))*Math.cos(a),EYE.y+(EYE.r-22-(d||0))*Math.sin(a)];
// little protein "catcher" (Y-shaped hands) pointing inward
function catcher(){return `<path d="M0 0L-22 0M-22 0L-38 -14M-22 0L-38 14" stroke="#7FE0C8" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M0 0L-22 0M-22 0L-38 -14M-22 0L-38 14" stroke="${INK}" stroke-width="15" stroke-linecap="round" fill="none" opacity=".0"/>`}
function phone(w){const h=w*1.9;return `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${w*.16}" fill="#1B1D22" ${OL}/><rect x="${-w/2+9}" y="${-h/2+14}" width="${w-18}" height="${h-28}" rx="${w*.1}" fill="${CY}"/><rect x="${-w/2+22}" y="${-h/2+40}" width="${w-44}" height="${h*.18}" rx="8" fill="#fff" opacity=".55"/><rect x="${-w/2+22}" y="${-h/2+50+h*.2}" width="${w-44}" height="${h*.12}" rx="8" fill="#fff" opacity=".35"/><rect x="${-w/2+22}" y="${-h/2+60+h*.34}" width="${(w-44)*.7}" height="${h*.12}" rx="8" fill="#fff" opacity=".35"/>`}
// blue light ray (wavy) with a mischievous face, travelling right
function ray(len){let d=`M${-len} 0`;for(let i=0;i<8;i++){const x0=-len+i*len/8;d+=`Q${x0+len/32} ${i%2?14:-14} ${x0+len/16} 0T${x0+len/8} 0`}
 return `<path d="${d}" stroke="${CY}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".9"/><circle r="22" fill="${CY}" ${OL}/><path d="M-11 -6l7 3M11 -6l-7 3" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="-6" cy="1" r="3.5" fill="${INK}"/><circle cx="6" cy="1" r="3.5" fill="${INK}"/><path d="M-7 10Q0 6 7 10" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
function sparkle(r){r=r||22;return `<path d="M0 ${-r}L${r*.22} ${-r*.22}L${r} 0L${r*.22} ${r*.22}L0 ${r}L${-r*.22} ${r*.22}L${-r} 0L${-r*.22} ${-r*.22}z" fill="#FFF3C4" stroke="${GOLD}" stroke-width="3"/>`}
function pouch(w){const h=w*1816/1151;return `<image href="pouch3.png" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" style="filter:drop-shadow(0 22px 26px rgba(0,0,0,.55))"/>`}
function marigold(r){let s='';for(let k=0;k<3;k++){const rr=r*(1-k*.25);for(let i=0;i<14;i++){const a=i/14*6.283+k*.2;s+=`<ellipse cx="${Math.cos(a)*rr*.6}" cy="${Math.sin(a)*rr*.6}" rx="${rr*.32}" ry="${rr*.2}" transform="rotate(${a*57.3} ${Math.cos(a)*rr*.6} ${Math.sin(a)*rr*.6})" fill="${['#F39A1E','#F7B22C','#FBCB45'][k]}" stroke="#B5650C" stroke-width="2"/>`}}return s+`<circle r="${r*.16}" fill="#C46A10"/>`}
function bodyLine(){// glowing gold line-art body, front view
 return `<g fill="none" stroke="${GOLD2}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" style="filter:drop-shadow(0 0 8px rgba(246,195,67,.55))">
<circle cx="0" cy="-300" r="62"/><path d="M-26 -240V-212M26 -240V-212"/><path d="M-26 -212C-90 -206 -130 -190 -138 -140L-160 40M26 -212C90 -206 130 -190 138 -140L160 40"/>
<path d="M-112 -120L-100 60C-96 100 -84 120 -70 130L-62 330M112 -120L100 60C96 100 84 120 70 130L62 330M-8 140L-14 330M8 140L14 330"/></g>
<g fill="none" stroke="${RED}" stroke-width="4" opacity=".75"><path id="v0" d="M0 40V-120L0 -250L-20 -300"/><path id="v1" d="M0 -120L-120 -140L-150 30"/><path id="v2" d="M0 -120L120 -140L150 30"/><path id="v3" d="M0 40L-40 160L-40 320"/><path id="v4" d="M0 40L40 160L40 320"/><path id="v5" d="M0 -250L18 -300"/></g>
<path d="M-14 -98C-34 -120 -60 -96 -14 -60C32 -96 6 -120 -14 -98z" fill="${RED}" ${OL} transform="translate(14 10)"/>`}
function searchBar(){return `<rect x="-380" y="-48" width="760" height="96" rx="48" fill="#fff" ${OL}/><circle cx="-320" cy="-6" r="18" fill="none" stroke="${INK}" stroke-width="7"/><path d="M-307 7L-292 22" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`}
function resultCard(title,sub,w,hi){w=w||700;return `<rect x="${-w/2}" y="-50" width="${w}" height="100" rx="20" fill="${hi?'#FFF7E0':'#F3F3F6'}" stroke="${hi?GOLD:INK}" stroke-width="${hi?7:4}"/><text x="${-w/2+30}" y="-6" font-family="K" font-weight="900" font-size="36" fill="${hi?'#B5650C':'#2E4FB5'}">${title}</text><rect x="${-w/2+30}" y="14" width="${w*.6}" height="12" rx="6" fill="#C9CCD6"/><rect x="${-w/2+30}" y="32" width="${w*.4}" height="10" rx="5" fill="#DADCE3"/>${sub?`<text x="${w/2-30}" y="-4" text-anchor="end" font-family="K" font-weight="900" font-size="26" fill="#8A8F9E">${sub}</text>`:''}`}
function globe(r){let s=`<circle r="${r}" fill="#1F3A5A" ${OL}/>`;
 s+=`<g fill="#2E7F5E" stroke="${INK}" stroke-width="4"><path d="M${-r*.6} ${-r*.4}C${-r*.3} ${-r*.7} ${r*.05} ${-r*.5} ${-r*.05} ${-r*.2}C${-r*.2} 0 ${-r*.5} ${r*.1} ${-r*.6} ${-r*.4}z"/><path d="M${r*.1} ${r*.05}C${r*.4} ${-r*.1} ${r*.7} ${r*.15} ${r*.5} ${r*.45}C${r*.3} ${r*.7} ${r*.05} ${r*.45} ${r*.1} ${r*.05}z"/><path d="M${r*.3} ${-r*.65}C${r*.6} ${-r*.6} ${r*.75} ${-r*.35} ${r*.55} ${-r*.25}C${r*.35} ${-r*.2} ${r*.2} ${-r*.45} ${r*.3} ${-r*.65}z"/></g>`;
 s+=`<g fill="none" stroke="#8FB7E0" stroke-width="2.5" opacity=".6"><ellipse rx="${r}" ry="${r*.35}"/><ellipse rx="${r*.5}" ry="${r}"/><path d="M0 ${-r}V${r}"/></g>`;return s}
function pin(c){return `<path d="M0 0C-6 -14 -22 -24 -22 -40A22 22 0 1 1 22 -40C22 -24 6 -14 0 0z" fill="${c||GOLD}" ${OL}/><circle cy="-40" r="8" fill="#fff"/>`}
function droplet(r,t){return `<path d="M0 ${-r*1.5}C${r*.6} ${-r*.6} ${r} ${-r*.1} ${r} ${r*.25}A${r} ${r} 0 1 1 ${-r} ${r*.25}C${-r} ${-r*.1} ${-r*.6} ${-r*.6} 0 ${-r*1.5}z" fill="${GOLD}" ${OL}/><ellipse cx="${-r*.35}" cy="0" rx="${r*.16}" ry="${r*.3}" fill="#fff" opacity=".7"/>${t?`<text y="${r*.5}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*.55}" fill="${INK}">${t}</text>`:''}`}
function bust(o){// head-and-shoulders character lit by a screen
 const sk=o.skin||SKIN;return `<path d="M-150 210C-150 120 -100 90 0 90C100 90 150 120 150 210Z" fill="${o.shirt||BLUE}" ${OL}/><rect x="-24" y="40" width="48" height="56" fill="${sk}" ${OL}/>
<g transform="translate(0 -30)"><ellipse cx="-80" cy="6" rx="15" ry="21" fill="${sk}" ${OL}/><ellipse cx="80" cy="6" rx="15" ry="21" fill="${sk}" ${OL}/><ellipse rx="80" ry="92" fill="${sk}" ${OL}/>
${o.g==='f'?`<path d="M-84 30C-96 -96 96 -96 84 30C78 -30 40 -60 4 -56C-30 -40 -60 -30 -84 30z" fill="#5A3A26" ${OL}/>`:`<path d="M-82 -8C-92 -92 -38 -112 0 -110C44 -112 96 -92 82 -8C74 -62 64 -74 50 -78L38 -64L22 -82L2 -66L-16 -84L-34 -66L-52 -80C-68 -70 -78 -52 -82 -8z" fill="#2E2620" ${OL}/>`}
<ellipse rx="80" ry="92" fill="${CY}" opacity=".22"/>
<path d="M-50 -8Q-32 -2 -14 -8M14 -8Q32 -2 50 -8" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-50 -18h36M14 -18h36" stroke="${INK}" stroke-width="5" opacity=".5"/>
<path d="M-48 8q6 6 14 0M48 8q-6 6 -14 0" stroke="#7A8BB0" stroke-width="4" fill="none" opacity=".7"/>
<path d="M-16 44Q0 38 16 44" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`}

// ---------- S1 0-4.36: "how does this vitamin know to go to the eye?" ----------
scene({s:0,e:4.36,cam:[[0,1,540,470],[4.36,1.08,560,450]],
 caps:[{at:-1,out:1.95,html:`วิตามินตัวนี้ ${hy('รู้ได้ไง?')}`,cls:'big'},{at:2.0,html:`ต้องวิ่งไปที่ ${hy('ดวงตา','#9EE6FF')}`}],
 build(sc){
  A(sc,`<circle r="200" fill="rgba(79,195,247,.10)"/><circle r="140" fill="rgba(79,195,247,.14)"/>`,{x:790,y:450,at:-1,pulse:3});
  A(sc,eyeFront(300),{x:790,y:450,at:-1,float:1});
  const path=`M300 520C380 300 600 260 700 400`;
  const pth=A(sc,`<path class="drw" d="${path}" stroke="${GOLD2}" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round" fill="none"/><path d="M700 400l-30 -6M700 400l-4 -30" stroke="${GOLD2}" stroke-width="7" stroke-linecap="round" fill="none"/>`,{at:-1});
  const cp=A(sc,capsule(170),{x:300,y:520,r:-20,at:-1});
  const P=document.createElementNS(NS,'path');P.setAttribute('d',path);const PL=P.getTotalLength();
  cp.fn=(it,t)=>{const k=0.42*eIO(cl((t-0.4)/1.2))+0.58*eIO(cl((t-2.3)/1.4));const p=P.getPointAtLength(PL*k);it.X=p.x;it.Y=p.y+Math.sin(t*3)*6;it.R=-20+40*k};
  const q=A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="190" fill="${YEL}" stroke="${INK}" stroke-width="12" paint-order="stroke">?</text>`,{x:520,y:250,at:0.9,an:'stamp',r:8});
  q.fn=(it,t)=>{it.R=8+7*Math.sin(t*3.4)};
  for(let i=0;i<5;i++){const s=A(sc,sparkle(10+i*2),{x:560+i*40,y:300+((i*37)%60),at:2.6+i*0.12,an:'pop',out:3.6+i*0.1})}
 }});

// ---------- S2 4.36-5.84: "it actually goes everywhere" ----------
scene({s:4.36,e:5.84,tr:'zoom',cam:[[4.36,1.1,540,470],[5.84,1,540,470]],
 caps:[{at:4.4,html:`มันวิ่งไป ${hy('ทุกที่!')}`,cls:'big'}],
 build(sc){
  A(sc,bodyLine(),{x:540,y:430,s:1.02,at:4.36});
  const V=[];for(let i=0;i<6;i++)V.push(()=>sc.svg.querySelector('#v'+i));
  for(let i=0;i<18;i++){const d=A(sc,gdot(9),{x:540,y:470,at:4.4+i*0.04,an:'pop'});const vi=i%6,ph=(i*0.13)%1;
   d.fn=(it,t)=>{const p=V[vi]();if(!p)return;const L=p.getTotalLength();const k=cl((t-4.45-ph*.5)/0.9);const pt=p.getPointAtLength(L*eOC(k)*(0.55+0.45*((i*7)%10)/10));it.X=540+pt.x*1.02;it.Y=430+pt.y*1.02}}
 }});

// ---------- S3 5.84-17.42: retina proteins catch the pigment -> golden barrier absorbs blue light ----------
const CAT=[-0.85,-0.55,-0.25,0.05,0.35,0.65,0.92];
scene({s:5.84,e:17.42,tr:'iris',irisX:55,irisY:42,
 cam:[[5.84,1,560,460],[6.4,1,560,460],[7.6,1.55,EYE.x+150,EYE.y],[11.2,1.55,EYE.x+150,EYE.y],[12.4,1,520,460],[17.42,1.02,520,460]],
 caps:[{at:5.9,out:8.15,html:`จอประสาทตา มี ${hy('โปรตีน','#9EF0D8')}`},{at:8.2,out:10.0,html:`คอย ${hy('จับสารนี้')} ไว้!`},{at:10.06,out:12.5,html:`${hy('สะสม')} ไว้ในจอประสาทตา`,size:68},
  {at:12.6,out:14.0,html:`ทำหน้าที่เหมือน ${hy('บาเรีย')}`},{at:14.08,out:15.45,html:`${hy('ดูดซับ')} <span class="tl">แสงสีฟ้า</span>`},{at:15.5,html:`ไม่ให้<span class="rd">ทำลาย</span> จอประสาทตา`,size:68}],
 build(sc){
  A(sc,eyeSection(),{x:EYE.x,y:EYE.y,at:5.84});
  A(sc,chip('จอประสาทตา',RET,'#fff',30),{x:EYE.x+150,y:EYE.y-290,at:6.1,an:'pop',out:12.3});
  A(sc,`<path d="M0 0L40 60" stroke="${RET}" stroke-width="6" stroke-linecap="round"/>`,{x:EYE.x+150,y:EYE.y-262,at:6.1,an:'fade',out:12.3});
  // protein catchers on the retina
  CAT.forEach((a,i)=>{const [x,y]=retPt(a,14);A(sc,catcher(),{x,y,r:a*57.3,at:6.6+i*0.1,an:'pop'})});
  A(sc,chip('โปรตีน',TEAL,'#fff',30),{x:EYE.x+70,y:EYE.y-200,at:7.2,an:'pop',out:12.3});
  // gold pigment stream: dots enter from the optic nerve side / blood vessel and get caught
  for(let i=0;i<CAT.length*2;i++){const a=CAT[i%CAT.length];const [cx,cy]=retPt(a,48+(i>=CAT.length?16:0));
   const t0=8.2+i*0.12;const sx=EYE.x-120+((i*53)%200),sy=EYE.y+260;
   const d=A(sc,gdot(10),{x:sx,y:sy,at:t0-0.3,an:'pop'});
   d.fn=(it,t)=>{const k=eIO(cl((t-t0)/0.7));const mx=(sx+cx)/2-60,my=(sy+cy)/2;it.X=lerp(lerp(sx,mx,k),lerp(mx,cx,k),k);it.Y=lerp(lerp(sy,my,k),lerp(my,cy,k),k);it.S=t>t0+0.7?1+0.25*Math.max(0,1-(t-t0-0.7)*4):1}}
  // stock-up: retina gets a growing golden layer
  const r=EYE.r-56;const lay=A(sc,`<path d="M${r*Math.cos(-1.05)} ${r*Math.sin(-1.05)}A${r} ${r} 0 0 1 ${r*Math.cos(1.05)} ${r*Math.sin(1.05)}" fill="none" stroke="${GOLD}" stroke-width="30" stroke-linecap="round" style="filter:drop-shadow(0 0 14px rgba(246,195,67,.8))"/>`,{x:EYE.x,y:EYE.y,at:10.1,an:'fade'});
  lay.fn=(it,t)=>{it.O=cl((t-10.1)/1.2)};
  // barrier chip + shield glow
  A(sc,chip('บาเรีย',GOLD,INK,36),{x:EYE.x+300,y:EYE.y-170,at:12.7,an:'stamp',pulse:7});
  // phone (source of blue light) on the left
  A(sc,`<circle r="120" fill="rgba(79,195,247,.18)"/>`+phone(110),{x:150,y:470,at:13.0,an:'right',r:-8,float:2});
  // blue rays travel to the retina and get absorbed by the golden barrier
  for(let i=0;i<6;i++){const t0=14.1+i*0.55,ty=EYE.y-120+((i*67)%240);
   const rr=A(sc,ray(160),{x:200,y:470,at:t0,an:'fade',s:1.3});
   rr.fn=(it,t)=>{const k=cl((t-t0)/0.75);it.X=lerp(220,EYE.x+150,eIO(k));it.Y=lerp(470,ty,eIO(k));it.O=t>t0+0.75?1-cl((t-t0-0.75)/0.12):1;it.S=1.3*(1-0.4*cl((t-t0-0.7)/0.15))};
   A(sc,sparkle(26),{x:EYE.x+150,y:ty,at:t0+0.78,an:'pop',out:t0+1.15})}
  A(sc,`<circle r="46" fill="${TEAL}" ${OL}/><path d="M-20 0L-6 14L22 -14" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:EYE.x+260,y:EYE.y+140,at:16.2,an:'stamp'});
 }});

// ---------- S4 17.42-21.98: Lutein + Zeaxanthin = blue-light absorbers around the eye ----------
scene({s:17.42,e:21.98,tr:'slide',cam:[[17.42,1,540,450],[18.9,1,540,450],[19.5,1.05,540,480],[21.98,1.05,540,480]],
 caps:[{at:17.45,out:18.9,html:`${hy('ลูทีน')} + ${hy('ซีแซนทีน')}`,cls:'big'},{at:18.95,out:20.3,html:`ตัวช่วย ${hy('ดูดซับ')} <span class="tl">แสงสีฟ้า</span>`},{at:20.35,html:`ที่<span class="tl">จ้อง</span>จะเข้าดวงตา!`}],
 build(sc){
  A(sc,`<circle r="90" fill="rgba(246,195,67,.2)"/>`+marigold(80),{x:540,y:330,at:17.42,an:'pop',spin:6});
  const L=A(sc,`<circle r="105" fill="${GOLD}" ${OL}/><text y="-8" text-anchor="middle" font-family="K" font-weight="900" font-size="44" fill="${INK}">ลูทีน</text><text y="34" text-anchor="middle" font-family="K" font-weight="800" font-size="26" fill="#6A4A10">Lutein</text>`,{x:250,y:400,at:17.5,an:'stamp',float:0});
  const Z=A(sc,`<circle r="105" fill="#F39A1E" ${OL}/><text y="-8" text-anchor="middle" font-family="K" font-weight="900" font-size="38" fill="${INK}">ซีแซนทีน</text><text y="34" text-anchor="middle" font-family="K" font-weight="800" font-size="24" fill="#6A3A10">Zeaxanthin</text>`,{x:830,y:400,at:17.75,an:'stamp',float:2});
  // they fly down to guard the eye (become a golden shield)
  const mvG=(it,x0,x1)=>it.fn=(it,t)=>{const k=eIO(cl((t-18.95)/0.6));it.X=lerp(x0,x1,k);it.Y=lerp(400,560,k);it.S=lerp(1,0.8,k)};
  mvG(L,250,330);mvG(Z,830,750);
  A(sc,eyeFront(260),{x:540,y:640,at:18.95,an:'pop'});
  const sh=A(sc,`<path d="M-230 40A240 240 0 0 1 230 40" fill="none" stroke="${GOLD}" stroke-width="18" stroke-linecap="round" style="filter:drop-shadow(0 0 16px rgba(246,195,67,.9))"/>`,{x:540,y:660,at:19.4,an:'grow'});
  // sneaky blue rays dive at the eye and get absorbed on the shield
  [[150,140,19.6],[930,160,19.95],[200,250,20.4],[880,260,20.8],[540,120,21.2]].forEach(([x,y,t0],i)=>{const tx=540+(x-540)*0.42,ty=490+Math.abs(x-540)*0.12;
   const r=A(sc,ray(120),{x,y,at:t0,an:'fade',s:1.1});const ang=Math.atan2(ty-y,tx-x)*57.3;
   r.fn=(it,t)=>{const k=cl((t-t0)/0.6);it.X=lerp(x,tx,eIO(k));it.Y=lerp(y,ty,eIO(k));it.R=ang;it.O=t>t0+0.6?1-cl((t-t0-0.6)/0.12):1};
   A(sc,sparkle(24),{x:tx,y:ty,at:t0+0.62,an:'pop',out:t0+1.0})});
 }});

// ---------- S5 21.98-26.22: heavy phone users / screen starers ----------
scene({s:21.98,e:26.22,tr:'slide',cam:[[21.98,1.18,300,500],[22.95,1.18,300,500],[23.25,1.18,780,500],[23.75,1.18,780,500],[24.2,1,540,480],[26.22,1.04,540,470]],
 caps:[{at:22.0,out:22.96,html:`ใคร${hy('เล่นมือถือ')}หนัก`},{at:23.0,out:23.78,html:`ใคร${hy('จ้องจอ')}บ่อย`},{at:23.82,html:`กลัว<span class="tl">แสงสีฟ้า</span> <span class="rd">ทำร้ายดวงตา?</span>`,size:66}],
 build(sc){
  A(sc,bust({shirt:'#7A5BC7'}),{x:300,y:470,s:.95,at:21.98});
  A(sc,`<circle r="90" fill="rgba(79,195,247,.25)"/>`+phone(80),{x:335,y:560,r:-14,at:21.98,float:1});
  A(sc,bust({g:'f',shirt:TEAL}),{x:780,y:470,s:.95,at:21.98});
  A(sc,`<rect x="-150" y="-95" width="300" height="190" rx="16" fill="#1B1D22" ${OL}/><rect x="-136" y="-81" width="272" height="162" rx="10" fill="${CY}"/><rect x="-120" y="-66" width="150" height="16" rx="8" fill="#fff" opacity=".6"/><rect x="-120" y="-40" width="220" height="12" rx="6" fill="#fff" opacity=".4"/><rect x="-120" y="-18" width="190" height="12" rx="6" fill="#fff" opacity=".4"/><path d="M-30 95h60l14 40h-88z" fill="#3A3D44" ${OL}/>`,{x:780,y:640,s:.9,at:21.98});
  // blue rays from both screens into the faces
  for(let i=0;i<8;i++){const L=i%2===0;const t0=22.2+i*0.45;const x0=L?335:780,y0=L?520:600,x1=L?300:780,y1=420;
   const r=A(sc,`<path d="M0 0L0 -60" stroke="${CY}" stroke-width="10" stroke-linecap="round" opacity=".85"/>`,{x:x0,y:y0,at:t0,an:'fade'});
   r.fn=(it,t)=>{const k=cl((t-t0)/0.4);it.X=lerp(x0,x1,k);it.Y=lerp(y0,y1,k);it.O=1-k}}
  A(sc,eyeFront(150,'tired'),{x:540,y:230,at:23.85,an:'stamp',float:3});
  A(sc,`<path d="M-70 -20l-30 -20M70 -20l30 -20M0 -50v-30" stroke="${RED}" stroke-width="9" stroke-linecap="round"/>`,{x:540,y:220,at:24.1,an:'pop',pulse:9});
 }});

// ---------- S6 26.22-31.08: take this, 1 capsule a day -> eyes carry less load ----------
scene({s:26.22,e:31.08,tr:'zoom',cam:[[26.22,1,540,470],[28.7,1.02,540,470],[29.1,1,540,470],[31.08,1.04,560,470]],
 caps:[{at:26.25,out:27.55,html:`กิน${hy('ตัวนี้')}เลย`,cls:'big'},{at:27.6,out:28.78,html:`วันละ ${hy('1 เม็ด')}`,cls:'big'},{at:28.85,html:`ดวงตา<span class="tl">ไม่ต้องแบก</span>ภาระหนัก`,size:68}],
 build(sc){
  A(sc,`<circle r="260" fill="rgba(255,226,170,.10)"/><circle r="190" fill="rgba(255,226,170,.14)"/>`,{x:320,y:450,at:26.22,pulse:3});
  const p=A(sc,pouch(330),{x:320,y:460,at:26.22,an:'stamp',float:0});
  A(sc,capsule(150),{x:770,y:300,at:27.6,an:'drop',r:-15,float:1});
  A(sc,chip('วันละ 1 เม็ด',GOLD,INK,40),{x:770,y:420,at:27.75,an:'pop',pulse:6});
  // eye character holding a heavy load that gets lighter
  const ew=A(sc,eyeFront(190),{x:770,y:690,at:28.85,an:'pop'});
  const load=A(sc,`<rect x="-120" y="-60" width="240" height="70" rx="14" fill="${CYD}" ${OL}/><text y="-12" text-anchor="middle" font-family="K" font-weight="900" font-size="34" fill="#fff">แสงสีฟ้า</text><path d="M-80 10v40M80 10v40" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`,{x:770,y:560,at:28.85,an:'drop'});
  load.fn=(it,t)=>{const k=eIO(cl((t-29.9)/0.6));it.S=lerp(1,0.45,k);it.Y=lerp(560,600,k)+(t<29.9?Math.sin(t*25)*3:0);it.O=1-0.5*k};
  ew.fn=(it,t)=>{it.Y=690+(t<29.9?Math.sin(t*25)*4:0)};
  A(sc,`<path d="M-120 0A120 120 0 0 1 120 0" fill="none" stroke="${GOLD}" stroke-width="12" stroke-linecap="round" style="filter:drop-shadow(0 0 12px rgba(246,195,67,.9))"/>`,{x:770,y:650,at:29.9,an:'grow'});
  A(sc,sparkle(20),{x:900,y:560,at:30.2,an:'pop'});A(sc,sparkle(14),{x:640,y:600,at:30.35,an:'pop'});
 }});

// ---------- S7 31.08-36.90: real search (user's screen recording): typing -> AI overview shows Lutein & Zeaxanthin ----------
const SW=700; // panel width on screen
function screenCard(href,w,h){return `<rect x="${-w/2-14}" y="${-h/2-14}" width="${w+28}" height="${h+28}" rx="30" fill="#1B1D22" ${OL}/><clipPath id="scc${href.replace(/\W/g,'')}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="18"/></clipPath><image class="scr" href="${href}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" clip-path="url(#scc${href.replace(/\W/g,'')})" preserveAspectRatio="none"/>`}
const TYH=SW*600/1080,RSH=SW*1010/1080;
scene({s:31.08,e:36.9,tr:'up',cam:[[31.08,1,540,470],[35.4,1,540,470],[36.0,1.3,540,690],[36.9,1.32,540,690]],
 caps:[{at:31.1,out:32.7,html:`ยังไม่รู้ว่า ${hy('คืออะไร?')}`},{at:32.8,out:34.95,html:`ลองค้นว่า ${hy('วิตามินดูแลดวงตา')}`,size:64},{at:35.0,html:`เจอ ${hy('2 สารนี้')} หน้าแรก!`}],
 build(sc){
  A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="170" fill="${YEL}" stroke="${INK}" stroke-width="11" paint-order="stroke">?</text>`,{x:540,y:330,at:31.1,an:'stamp',out:32.6,float:1});
  // typing (real frames from the recording)
  const ty=A(sc,screenCard('srch/ty01.jpg',SW,TYH),{x:540,y:380,at:32.7,an:'down',out:34.62});
  ty.fn=(it,t)=>{const n=1+Math.max(0,Math.min(15,Math.floor((t-33.2)/1.2*15)));const im=it.inner.querySelector('.scr');const h=`srch/ty${String(n).padStart(2,'0')}.jpg`;if(im.getAttribute('href')!==h)im.setAttribute('href',h)};
  // results page (Watsons source chip removed)
  A(sc,screenCard('srch/res.jpg',SW,RSH),{x:540,y:410,at:34.7,an:'up'});
  // gold marker around the Lutein / Zeaxanthin bullet
  const k=SW/1080,x0=540-SW/2+20*k,y0=410-RSH/2+780*k,w=1040*k,h=220*k;
  const hl=A(sc,`<rect class="drw" x="${x0}" y="${y0}" width="${w}" height="${h}" rx="18" fill="rgba(246,195,67,.12)" stroke="${GOLD}" stroke-width="7"/>`,{at:35.35,an:'fade'});
  hl.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-35.35)/0.5)));
  A(sc,chip('ลูทีน + ซีแซนทีน',GOLD,INK,30),{x:540+SW/2-150,y:y0-26,at:35.8,an:'stamp'});
 }});

// ---------- S8 36.90-40.22: widely used abroad ----------
scene({s:36.9,e:40.22,tr:'slide',cam:[[36.9,1,540,460],[40.22,1.08,540,450]],
 caps:[{at:36.95,out:38.55,html:`วิตามิน ${hy('ช่วยเรื่องดวงตา')}`},{at:38.6,html:`${hy('ต่างประเทศ')} ใช้กันแพร่หลาย`}],
 build(sc){
  A(sc,`<circle r="270" fill="rgba(143,183,224,.10)"/>`,{x:540,y:450,at:36.9});
  const g=A(sc,globe(230),{x:540,y:450,at:36.9,an:'pop'});
  A(sc,eyeFront(170),{x:540,y:450,at:37.1,an:'pop',out:38.5,float:0});
  [[-120,-110],[60,-150],[150,-40],[-60,40],[110,120],[-160,60],[10,-40]].forEach(([x,y],i)=>A(sc,pin(i%2?GOLD:'#F39A1E'),{x:540+x,y:450+y,at:38.65+i*0.12,an:'drop'}));
  for(let i=0;i<10;i++){const a=i/10*6.283;const d=A(sc,gdot(8),{x:540,y:450,at:37.0});d.fn=(it,t)=>{const b=a+t*0.9;it.X=540+Math.cos(b)*300;it.Y=450+Math.sin(b)*110-Math.cos(b)*40}}
 }});

// ---------- S9 40.22-45.90: Dr.Aum, with MCT oil for absorption ----------
scene({s:40.22,e:45.9,tr:'zoom',cam:[[40.22,1,540,470],[41.9,1.0,540,470],[45.9,1.06,540,460]],
 caps:[{at:40.25,out:41.9,html:`ตัวนี้ของ ${hy('Dr.Aum')}`},{at:41.95,out:43.6,html:`ใส่ ${hy('MCT Oil')} ช่วยดูดซึม`},{at:43.65,html:`${hy('ดูดซึมดี')} แน่นอน!`,cls:'big'}],
 build(sc){
  A(sc,`<circle r="300" fill="rgba(255,226,170,.10)"/><circle r="220" fill="rgba(255,226,170,.15)"/>`,{x:540,y:450,at:40.22,pulse:3});
  const p=A(sc,pouch(360),{x:540,y:470,at:40.22,an:'stamp',float:0});
  p.fn=(it,t)=>{const k=eIO(cl((t-41.9)/0.5));it.X=lerp(540,380,k);it.S=lerp(1,0.9,k)};
  A(sc,droplet(62,'MCT'),{x:780,y:420,at:42.0,an:'drop',float:1});
  A(sc,chip('MCT Oil',GOLD,INK,36),{x:780,y:540,at:42.2,an:'pop'});
  // absorption meter fills up
  const m=A(sc,`<rect x="-150" y="-26" width="300" height="52" rx="26" fill="#2A2D34" ${OL}/><rect class="bar" x="-144" y="-20" width="0" height="40" rx="20" fill="${GOLD}"/><text y="-44" text-anchor="middle" font-family="K" font-weight="900" font-size="32" fill="#fff">ดูดซึม</text>`,{x:780,y:680,at:42.6,an:'pop'});
  m.fn=(it,t)=>{it.inner.querySelector('.bar').setAttribute('width',288*eOC(cl((t-42.9)/1.6)))};
  for(let i=0;i<8;i++){const t0=42.5+i*0.18;const d=A(sc,gdot(8),{x:780,y:440,at:t0,an:'pop',out:t0+0.6});d.fn=(it,t)=>{const k=eIO(cl((t-t0)/0.55));it.Y=lerp(450,680,k);it.X=780+Math.sin(i)*60*(1-k)}}
  A(sc,sparkle(26),{x:940,y:620,at:44.0,an:'pop'});A(sc,sparkle(18),{x:630,y:300,at:44.2,an:'pop'});
 }});
