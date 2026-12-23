// ===== zinc iCAP 21/12/69 promo (27.9 s) — dark-gold explainer style, all-new drawings =====
const hy=(t)=>`<span class="hy">${t}</span>`;
const GOLDC='#E6C68A',BLU='#5AA9FF',GLD='#F6C343',SLV='#CBD3DE',PRC='#FE2C55';
const SH=`style="filter:drop-shadow(0 14px 16px rgba(0,0,0,.45))"`;
function ring(sc,x,y,rx,ry,t0,rot,out){const r=A(sc,`<ellipse class="drw" rx="${rx}" ry="${ry}" fill="none" stroke="${RED}" stroke-width="9" transform="rotate(${rot||-4})"/>`,{x,y,at:t0,an:'fade',out});r.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-t0)/0.35)));return r}
function arrowTo(sc,x,y,t0,rot,out,len){len=len||110;const a=A(sc,`<g transform="rotate(${rot||0})"><path d="M0 ${-len}V-16M-30 -46L0 -12L30 -46" stroke="${RED}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,{x,y,at:t0,an:'fade',out});
 a.fn=(it,t)=>{const k=eOB(cl((t-t0)/0.4));const r=(rot||0)*Math.PI/180;const d=(1-k)*-90+Math.sin(t*9)*6*cl(t-t0-0.4);it.X=x-Math.sin(r)*d;it.Y=y+Math.cos(r)*d};return a}
let PID=0;
function photo(src,w,h,r){const id='ph'+(PID++);r=r||18;return `<rect x="${-w/2-10}" y="${-h/2-10}" width="${w+20}" height="${h+20}" rx="${r+8}" fill="#fff" style="filter:drop-shadow(0 18px 26px rgba(0,0,0,.6))"/><clipPath id="${id}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="${src}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`}
// card crops are 506x758 (raw px); price "฿xxx" sits at raw (22..205, 648..708)
const CW=380,CH=CW*758/506,CS=CW/506;
const priceOff=[(113-253)*CS,(678-379)*CS];

// ---------- NEW: coupon ticket ----------
function coupon(top,big,c,w){c=c||GLD;w=w||330;const h=w*0.56,n=h*0.16;
 return `<g ${SH}><path d="M${-w/2} ${-h/2}H${w/2}V${-n}A${n} ${n} 0 0 0 ${w/2} ${n}V${h/2}H${-w/2}V${n}A${n} ${n} 0 0 0 ${-w/2} ${-n}Z" fill="${c}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
 <path d="M${-w/2+w*0.28} ${-h/2+12}V${h/2-12}" stroke="${INK}" stroke-width="4" stroke-dasharray="10 9" opacity=".55"/>
 <text x="${-w/2+w*0.14}" y="${h*0.1}" text-anchor="middle" font-family="K" font-weight="900" font-size="${h*0.3}" fill="${INK}" transform="rotate(-90 ${-w/2+w*0.14} 0)">${'คูปอง'}</text>
 <text x="${w*0.14}" y="${-h*0.12}" text-anchor="middle" font-family="K" font-weight="800" font-size="${h*0.2}" fill="${INK}">${top}</text>
 <text x="${w*0.14}" y="${h*0.34}" text-anchor="middle" font-family="K" font-weight="900" font-size="${h*0.46}" fill="${c===GLD?'#B3261E':'#fff'}" stroke="${INK}" stroke-width="${c===GLD?0:6}" paint-order="stroke">${big}</text>
 <path d="M${-w/2+16} ${-h/2+14}H${w/2-30}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/></g>`}
// ---------- NEW character "Pao": oval head, flat-top hair, polo shirt ----------
function pao(o){o=o||{};const c=o.c||'#2BB3A3',sk=o.skin||'#F2C29B',hr=o.hair||'#1F1A1E',p=o.pose||'idle';
 const K=`stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;let s=`<g ${SH}>`;
 s+=`<path d="M-22 -80L-26 -10M22 -80L26 -10" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M-22 -80L-26 -10M22 -80L26 -10" stroke="#3A3F55" stroke-width="20" stroke-linecap="round"/><path d="M-48 0Q-46 -18 -22 -16L-8 -12V0zM48 0Q46 -18 22 -16L8 -12V0z" fill="#E5483A" ${K}/>`;
 const arm=(sd)=>{let d;const sx=sd*52;
  if(p==='cheer')d=`M${sx} -186Q${sx+sd*40} -230 ${sx+sd*30} -278`;
  else if(p==='love'&&true)d=`M${sx} -186Q${sx+sd*26} -150 ${sx+sd*6} -132`;
  else if(p==='shock')d=`M${sx} -186Q${sx+sd*50} -220 ${sx+sd*36} -262`;
  else if(p==='thumb'&&sd>0)d=`M${sx} -186Q${sx+50} -186 ${sx+56} -232`;
  else if(p==='tap'&&sd>0)d=`M${sx} -186Q${sx+60} -170 ${sx+96} -196`;
  else d=`M${sx} -186Q${sx+sd*22} -150 ${sx+sd*20} -108`;
  const e=d.split(' ').slice(-2).map(Number);
  let h=`<path d="${d}" stroke="${INK}" stroke-width="28" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${sk}" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="14" fill="${sk}" ${K}/>`;
  if(p==='thumb'&&sd>0)h+=`<rect x="${e[0]-6}" y="${e[1]-38}" width="12" height="28" rx="6" fill="${sk}" ${K}/>`;
  return h};
 s+=arm(-1)+arm(1);
 // polo shirt with collar + sleeves
 s+=`<path d="M-56 -76L-60 -170Q-58 -200 -30 -206H30Q58 -200 60 -170L56 -76z" fill="${c}" ${K}/><path d="M-60 -176Q-74 -168 -78 -150L-56 -142M60 -176Q74 -168 78 -150L56 -142" fill="${c}" ${K}/>`;
 s+=`<path d="M-24 -206L0 -184L24 -206L14 -216H-14z" fill="#fff" ${K}/><path d="M0 -184V-150" ${K}/><circle cx="0" cy="-170" r="3" fill="${INK}"/><circle cx="0" cy="-156" r="3" fill="${INK}"/>`;
 // oval head
 if(o.style){s+=guyHead(o.style,sk,hr,K)} else if(o.cool){
  s+=`<rect x="-14" y="-226" width="28" height="24" fill="${sk}" ${K}/><ellipse cx="-54" cy="-286" rx="9" ry="14" fill="${sk}" ${K}/><ellipse cx="54" cy="-286" rx="9" ry="14" fill="${sk}" ${K}/>`;
  s+=`<path d="M-54 -300C-54 -350 54 -350 54 -300V-272C54 -240 30 -214 0 -212C-30 -214 -54 -240 -54 -272Z" fill="${sk}" ${K}/>`;
  const hs=o.hs||0;
  if(hs===0)s+=`<path d="M-58 -284C-66 -336 -46 -372 -6 -382C34 -394 76 -380 80 -348C68 -356 58 -352 52 -340C46 -322 22 -328 2 -330C-22 -326 -44 -314 -50 -284Z" fill="${hr}" ${K}/><path d="M-20 -372C0 -384 30 -384 52 -372" stroke="#fff" stroke-width="5" fill="none" opacity=".25" stroke-linecap="round"/>`;
  else if(hs===1)s+=`<path d="M-58 -282C-64 -330 -50 -362 -16 -372C14 -380 52 -372 62 -344C66 -324 60 -300 56 -284C52 -306 46 -318 30 -322C10 -312 -10 -322 -26 -318C-40 -314 -50 -302 -50 -282Z" fill="${hr}" ${K}/><path d="M-30 -362Q-10 -340 6 -360Q22 -338 40 -356" stroke="#fff" stroke-width="5" fill="none" opacity=".22" stroke-linecap="round"/>`;
  else s+=`<path d="M-58 -286C-62 -340 -40 -370 0 -372C40 -370 62 -340 58 -286C56 -304 50 -318 40 -324C20 -330 -20 -330 -40 -324C-50 -318 -56 -304 -58 -286Z" fill="${hr}" ${K}/><path d="M-40 -324Q-10 -348 30 -330" stroke="${hr}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
 } else {
 s+=`<rect x="-14" y="-226" width="28" height="24" fill="${sk}" ${K}/><ellipse cx="0" cy="-290" rx="60" ry="74" fill="${sk}" ${K}/><ellipse cx="-60" cy="-284" rx="10" ry="15" fill="${sk}" ${K}/><ellipse cx="60" cy="-284" rx="10" ry="15" fill="${sk}" ${K}/>`;
 // flat-top hair
 s+=`<path d="M-62 -300C-66 -350 -54 -372 -40 -374H40C54 -372 66 -350 62 -300C58 -326 50 -334 40 -336H-40C-50 -334 -58 -326 -62 -300z" fill="${hr}" ${K}/>`;
 }
 if(o.glasses)s+=`<g fill="none" stroke="${INK}" stroke-width="5"><rect x="-46" y="-302" width="36" height="26" rx="8"/><rect x="10" y="-302" width="36" height="26" rx="8"/><path d="M-10 -292H10"/></g>`;
 if(!o.style)s+=`<g class="fc">${paoFace(o.mood||'happy')}</g><ellipse cx="-36" cy="-258" rx="10" ry="6" fill="#F29A8E" opacity=".6"/><ellipse cx="36" cy="-258" rx="10" ry="6" fill="#F29A8E" opacity=".6"/>`;
 return s+'</g>'}
function guyHead(st,sk,hr,K){
 const IK=INK;let s=`<rect x="-14" y="-226" width="28" height="24" fill="${sk}" ${K}/><ellipse cx="-54" cy="-284" rx="9" ry="14" fill="${sk}" ${K}/><ellipse cx="54" cy="-284" rx="9" ry="14" fill="${sk}" ${K}/>`;
 s+=`<path d="M-54 -300C-54 -352 54 -352 54 -300V-274C54 -240 30 -214 0 -212C-30 -214 -54 -240 -54 -274Z" fill="${sk}" ${K}/>`;
 const shine=(d)=>`<path d="${d}" stroke="#fff" stroke-width="5" fill="none" opacity=".25" stroke-linecap="round"/>`;
 const blush=`<ellipse cx="-34" cy="-262" rx="10" ry="5" fill="#F29A8E" opacity=".45"/><ellipse cx="34" cy="-262" rx="10" ry="5" fill="#F29A8E" opacity=".45"/>`;
 const nose=`<path d="M-1 -282Q5 -270 -3 -267" stroke="${IK}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>`;
 const eyes=(ry,hl)=>`<ellipse cx="-24" cy="-292" rx="7" ry="${ry}" fill="${IK}"/><ellipse cx="24" cy="-292" rx="7" ry="${ry}" fill="${IK}"/><circle cx="-21" cy="-296" r="${hl}" fill="#fff"/><circle cx="27" cy="-296" r="${hl}" fill="#fff"/>`;
 if(st==='A'){ // curtain bangs, gentle toothy smile
  s+=`<path d="M-60 -280C-66 -346 -34 -380 0 -380C34 -380 66 -346 60 -280C56 -302 48 -316 36 -322L0 -332L-36 -322C-48 -316 -56 -302 -60 -280Z" fill="${hr}" ${K}/>`;
  s+=`<path d="M-2 -334C-22 -332 -46 -320 -52 -292C-42 -306 -26 -312 -10 -312C-4 -318 -2 -326 -2 -334Z" fill="${hr}" ${K}/><path d="M2 -334C22 -332 46 -320 52 -292C42 -306 26 -312 10 -312C4 -318 2 -326 2 -334Z" fill="${hr}" ${K}/>`+shine('M-30 -366Q0 -376 30 -366');
  s+=`<path d="M-38 -306Q-26 -312 -12 -308M12 -308Q26 -312 38 -306" stroke="${IK}" stroke-width="5" stroke-linecap="round" fill="none"/>`+eyes(10,3.5)+nose+blush;
  s+=`<path d="M-28 -254Q0 -246 28 -254Q22 -230 0 -228Q-22 -230 -28 -254Z" fill="#fff" stroke="${IK}" stroke-width="5" stroke-linejoin="round"/><path d="M-22 -246Q0 -240 22 -246" stroke="${IK}" stroke-width="2.5" fill="none" opacity=".35"/>`;
 } else if(st==='BD'){ // B hair + D smiling-eye grin
  s+=`<path d="M-56 -290C-60 -334 -40 -356 -26 -360L-22 -376L-8 -364L2 -380L14 -364L28 -374L32 -358C48 -350 60 -330 56 -290C52 -312 44 -322 30 -326H-30C-44 -322 -52 -312 -56 -290Z" fill="${hr}" ${K}/><path d="M-55 -298V-272M55 -298V-272" stroke="${hr}" stroke-width="6" opacity=".45"/>`;
  s+=`<path d="M-40 -312Q-26 -320 -12 -314M12 -314Q26 -320 40 -312" stroke="${IK}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-36 -290Q-24 -304 -12 -290M12 -290Q24 -304 36 -290" stroke="${IK}" stroke-width="7" stroke-linecap="round" fill="none"/>`+nose+blush;
  s+=`<path d="M-30 -256Q0 -250 30 -256Q26 -226 0 -224Q-26 -226 -30 -256Z" fill="#fff" stroke="${IK}" stroke-width="5" stroke-linejoin="round"/><path d="M-27 -244Q0 -238 27 -244" stroke="${IK}" stroke-width="3" fill="none"/>`;
 } else if(st==='B'){ // short textured crop + fade, confident open grin
  s+=`<path d="M-56 -290C-60 -334 -40 -356 -26 -360L-22 -376L-8 -364L2 -380L14 -364L28 -374L32 -358C48 -350 60 -330 56 -290C52 -312 44 -322 30 -326H-30C-44 -322 -52 -312 -56 -290Z" fill="${hr}" ${K}/><path d="M-55 -298V-272M55 -298V-272" stroke="${hr}" stroke-width="6" opacity=".45"/>`;
  s+=`<path d="M-40 -310L-12 -314M12 -314L40 -310" stroke="${IK}" stroke-width="8" stroke-linecap="round"/>`+eyes(9,3)+nose+blush;
  s+=`<path d="M-26 -256Q4 -248 28 -258Q24 -232 2 -228Q-20 -230 -26 -256Z" fill="#5A1E22" stroke="${IK}" stroke-width="5" stroke-linejoin="round"/><path d="M-22 -253Q4 -246 25 -255L23 -247Q4 -240 -21 -246Z" fill="#fff"/>`;
 } else if(st==='C'){ // anime spiky, big sparkle eyes, wide happy shout
  s+=`<path d="M-58 -286L-74 -318L-54 -322L-66 -356L-38 -350L-36 -384L-12 -364L4 -394L18 -364L44 -384L42 -350L70 -356L56 -322L76 -318L58 -286C50 -306 40 -318 24 -322L0 -314L-26 -322C-42 -318 -52 -306 -58 -286Z" fill="${hr}" ${K}/>`;
  s+=`<path d="M-40 -314Q-26 -322 -12 -316M12 -316Q26 -322 40 -314" stroke="${IK}" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="-24" cy="-291" rx="9" ry="12" fill="${IK}"/><ellipse cx="24" cy="-291" rx="9" ry="12" fill="${IK}"/><circle cx="-20" cy="-296" r="4.5" fill="#fff"/><circle cx="28" cy="-296" r="4.5" fill="#fff"/><circle cx="-27" cy="-286" r="2" fill="#fff"/><circle cx="21" cy="-286" r="2" fill="#fff"/>`+nose+blush;
  s+=`<path d="M-30 -258H30Q28 -222 0 -220Q-28 -222 -30 -258Z" fill="#5A1E22" stroke="${IK}" stroke-width="5" stroke-linejoin="round"/><path d="M-26 -255H26L25 -248H-25Z" fill="#fff"/><ellipse cx="0" cy="-230" rx="13" ry="7" fill="#FF6B7A"/>`;
 } else { // D: pompadour, smiling eyes, big white grin
  s+=`<path d="M-58 -282C-66 -342 -40 -388 10 -394C58 -398 86 -364 72 -332C62 -346 48 -348 38 -340C18 -330 -22 -330 -50 -296Z" fill="${hr}" ${K}/><path d="M-52 -296C-56 -300 -58 -290 -58 -280" stroke="${hr}" stroke-width="8"/>`+shine('M-10 -380Q30 -388 60 -366M-20 -366Q20 -374 50 -356');
  s+=`<path d="M-40 -312Q-26 -320 -12 -314M12 -314Q26 -320 40 -312" stroke="${IK}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-36 -290Q-24 -304 -12 -290M12 -290Q24 -304 36 -290" stroke="${IK}" stroke-width="7" stroke-linecap="round" fill="none"/>`+nose+blush;
  s+=`<path d="M-30 -256Q0 -250 30 -256Q26 -226 0 -224Q-26 -226 -30 -256Z" fill="#fff" stroke="${IK}" stroke-width="5" stroke-linejoin="round"/><path d="M-27 -244Q0 -238 27 -244" stroke="${IK}" stroke-width="3" fill="none"/>`;
 }
 return s}
function paoFace(m){const K=`stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"`;
 if(m==='cool')return `<path d="M-42 -314Q-28 -324 -12 -316M12 -316Q28 -324 42 -314" stroke="${INK}" stroke-width="8" stroke-linecap="round" fill="none"/><ellipse cx="-26" cy="-293" rx="7" ry="10" fill="${INK}"/><ellipse cx="26" cy="-293" rx="7" ry="10" fill="${INK}"/><circle cx="-23" cy="-297" r="3" fill="#fff"/><circle cx="29" cy="-297" r="3" fill="#fff"/><path d="M-2 -284Q5 -270 -3 -266" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/><path d="M-28 -254Q0 -248 28 -254Q24 -226 0 -224Q-24 -226 -28 -254Z" fill="#5A1E22" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-24 -251Q0 -246 24 -251L22 -243Q0 -239 -22 -243Z" fill="#fff"/><ellipse cx="0" cy="-232" rx="12" ry="6" fill="#FF6B7A"/>`;
 if(m==='yay')return `<path d="M-40 -284Q-27 -304 -14 -284M14 -284Q27 -304 40 -284" ${K} stroke-width="7"/><path d="M-30 -262H30Q28 -214 0 -212Q-28 -214 -30 -262Z" fill="#5A1E22" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-24 -258H24V-250H-24Z" fill="#fff"/><ellipse cx="0" cy="-224" rx="16" ry="9" fill="#FF6B7A"/>`;
 if(m==='love')return `${heartEye(-26)}${heartEye(26)}<path d="M-18 -252Q0 -230 18 -252Z" fill="#7A2E2E" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
 if(m==='wow')return `<circle cx="-26" cy="-290" r="9" fill="${INK}"/><circle cx="26" cy="-290" r="9" fill="${INK}"/><path d="M-38 -312L-14 -316M14 -316L38 -312" ${K}/><ellipse cx="0" cy="-248" rx="11" ry="14" fill="#7A2E2E" stroke="${INK}" stroke-width="4"/>`;
 if(m==='sad')return `<circle cx="-26" cy="-288" r="7" fill="${INK}"/><circle cx="26" cy="-288" r="7" fill="${INK}"/><path d="M-38 -306L-14 -314M14 -314L38 -306" ${K}/><path d="M-16 -244Q0 -258 16 -244" ${K}/><path d="M46 -300q6 14 0 20q-6 -6 0 -20z" fill="#7FD6FF" stroke="${INK}" stroke-width="3"/>`;
 return `<path d="M-36 -290Q-26 -300 -16 -290M16 -290Q26 -300 36 -290" ${K}/><path d="M-20 -256Q0 -232 20 -256Z" fill="#7A2E2E" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`}
function heartEye(x){return `<path transform="translate(${x} -290) scale(.3)" d="M0 30C-40 4 -56 -12 -56 -32C-56 -50 -42 -60 -28 -60C-14 -60 -4 -52 0 -42C4 -52 14 -60 28 -60C42 -60 56 -50 56 -32C56 -12 40 4 0 30z" fill="${RED}" stroke="${INK}" stroke-width="10"/>`}
function setFace(it,m){const f=it.inner.querySelector('.fc');if(f&&f.dataset.m!==m){f.dataset.m=m;f.innerHTML=paoFace(m)}}
function lheart(r,c){r=r||1;return `<path transform="scale(${r})" d="M0 30C-40 4 -56 -12 -56 -32C-56 -50 -42 -60 -28 -60C-14 -60 -4 -52 0 -42C4 -52 14 -60 28 -60C42 -60 56 -50 56 -32C56 -12 40 4 0 30z" fill="${c||'#FF5A7A'}" stroke="${INK}" stroke-width="6"/>`}
// ---------- NEW benefit tiles (rounded squares, gold rim) ----------
function tile(inner,txt){return `<g ${SH}><rect x="-98" y="-98" width="196" height="196" rx="40" fill="#262A33" stroke="${GOLDC}" stroke-width="6"/><g transform="translate(0 -18)">${inner}</g><text y="78" text-anchor="middle" font-family="K" font-weight="900" font-size="38" fill="#fff">${txt}</text></g>`}
const SKN='#F2C29B',SKI=`stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
function icoAcne(){return `<ellipse rx="46" ry="52" fill="${SKN}" ${SKI}/><path d="M-20 -10q6-6 12 0M8 -10q6-6 12 0" fill="none" ${SKI}/><path d="M-12 18q12 8 24 0" fill="none" ${SKI}/><circle cx="-26" cy="10" r="6" fill="#E5483A"/><circle cx="24" cy="4" r="5" fill="#E5483A"/><circle cx="6" cy="-30" r="5" fill="#E5483A"/><circle cx="-26" cy="10" r="6" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>`}
function icoSkin(){return `<circle r="50" fill="${SKN}" ${SKI}/><ellipse cx="-24" cy="16" rx="9" ry="5" fill="#F29A8E" opacity=".6"/><ellipse cx="24" cy="16" rx="9" ry="5" fill="#F29A8E" opacity=".6"/><path d="M-20 -8q6-6 12 0M8 -8q6-6 12 0" fill="none" ${SKI}/><path d="M-10 22q10 6 20 0" fill="none" ${SKI}/><path transform="translate(34 -34) scale(.9)" d="M0 -18C2 -6 6 -2 18 0C6 2 2 6 0 18C-2 6 -6 2 -18 0C-6 -2 -2 -6 0 -18z" fill="#fff"/><path transform="translate(-36 26) scale(.55)" d="M0 -18C2 -6 6 -2 18 0C6 2 2 6 0 18C-2 6 -6 2 -18 0C-6 -2 -2 -6 0 -18z" fill="#FFF3C4"/>`}
function icoHair(){return `<path d="M-50 60C-60 0 -58 -56 0 -60C58 -56 60 0 50 60L34 60C36 20 30 -10 0 -16C-30 -10 -36 20 -34 60Z" fill="#2A1E1A" ${SKI}/><ellipse cy="-2" rx="30" ry="36" fill="${SKN}" ${SKI}/><path d="M-32 -14C-24 -40 24 -40 32 -14C20 -26 -4 -30 -32 -14Z" fill="#2A1E1A" ${SKI}/><path d="M-30 30C-34 10 -30 -30 -10 -44" stroke="#5A4238" stroke-width="4" fill="none" opacity=".7"/>`}
function icoNail(){return `<path d="M-22 60V-30C-22 -52 22 -52 22 -30V60" fill="${SKN}" ${SKI}/><path d="M-14 -4V-30C-14 -44 14 -44 14 -30V-4Q0 4 -14 -4Z" fill="#F7A8C0" ${SKI}/><path d="M-6 -34q2-6 8-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`}
function hormoneBadge(){return `<g ${SH}><circle r="150" fill="#1E2530" stroke="${GOLDC}" stroke-width="10"/><circle r="122" fill="none" stroke="${BLU}" stroke-width="5" stroke-dasharray="6 12"/>
 <circle cx="-14" cy="14" r="58" fill="none" stroke="${BLU}" stroke-width="20"/><path d="M28 -28L78 -78M38 -80H80V-38" stroke="${BLU}" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}
// ---------- NEW props ----------
function capsulePlain(){return `<g ${SH} transform="rotate(-30)"><rect x="-150" y="-56" width="300" height="112" rx="56" fill="#F3F4F6" stroke="${INK}" stroke-width="7"/><path d="M0 -56V56" stroke="${INK}" stroke-width="5"/><path d="M-120 -30H-40" stroke="#fff" stroke-width="12" stroke-linecap="round"/></g>`}
function bodySil(){return `<g ${SH}><path d="M0 -330C38 -330 58 -300 58 -266C58 -232 38 -204 0 -204C-38 -204 -58 -232 -58 -266C-58 -300 -38 -330 0 -330Z M-104 -184C-60 -200 60 -200 104 -184C128 -174 140 -150 144 -120L160 40C162 58 136 64 130 46L104 -90V300C104 324 64 324 62 300L50 90H-50L-62 300C-64 324 -104 324 -104 300V-90L-130 46C-136 64 -162 58 -160 40L-144 -120C-140 -150 -128 -174 -104 -184Z" fill="#232833" stroke="${GOLDC}" stroke-width="7"/></g>`}
function priceTag(txt,sub){return `<g ${SH}><path d="M-200 -90H150L220 0L150 90H-200Q-220 90 -220 70V-70Q-220 -90 -200 -90Z" fill="#FFF4DD" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><circle cx="160" cy="0" r="16" fill="#1A1C22" stroke="${INK}" stroke-width="5"/>
 <text x="-30" y="-30" text-anchor="middle" font-family="K" font-weight="800" font-size="34" fill="#6B7385">${sub}</text><text x="-30" y="56" text-anchor="middle" font-family="K" font-weight="900" font-size="92" fill="${INK}">${txt}</text></g>`}
function phone2(){return `<g ${SH}><rect x="-140" y="-270" width="280" height="540" rx="38" fill="#14161B" stroke="#8C93A0" stroke-width="6"/><rect x="146" y="-150" width="6" height="70" rx="3" fill="#8C93A0"/><rect x="-124" y="-252" width="248" height="504" rx="26" fill="#F7F3EC"/><circle cx="0" cy="-234" r="7" fill="#14161B"/>
 <image href="jar.png" x="-70" y="-200" width="140" height="261"/><rect x="-124" y="80" width="248" height="172" fill="#fff"/><text x="0" y="122" text-anchor="middle" font-family="K" font-weight="900" font-size="26" fill="${INK}">ZINC iCAP</text>
 <rect x="-106" y="150" width="212" height="70" rx="35" fill="${PRC}" stroke="${INK}" stroke-width="5"/><text x="0" y="196" text-anchor="middle" font-family="K" font-weight="900" font-size="32" fill="#fff">ดูราคา</text></g>`}
function hand(){return `<g><path d="M-6 40C-14 10 -14 -40 -10 -96C-8 -114 16 -114 18 -96L22 -30C26 -40 46 -40 48 -26C54 -36 72 -34 74 -18C82 -26 98 -20 98 -4C100 40 88 74 58 92C26 108 -2 84 -6 40Z" fill="${SKN}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M48 -26V0M74 -18V4" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".5"/><path d="M-4 -96q10-8 18 0" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/></g>`}
function stamp(txt,c){c=c||RED;return `<g transform="rotate(-14)"><rect x="-150" y="-62" width="300" height="124" rx="18" fill="rgba(229,72,58,.12)" stroke="${c}" stroke-width="12"/><rect x="-136" y="-48" width="272" height="96" rx="10" fill="none" stroke="${c}" stroke-width="4"/><text y="30" text-anchor="middle" font-family="K" font-weight="900" font-size="84" fill="${c}">${txt}</text></g>`}
function firework(c){let s='';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;s+=`<path d="M${Math.cos(a)*30} ${Math.sin(a)*30}L${Math.cos(a)*70} ${Math.sin(a)*70}" stroke="${i%2?c:'#fff'}" stroke-width="8" stroke-linecap="round"/>`}return s+`<circle r="12" fill="${c}"/>`}
function yearBanner(){return `<g ${SH}><path d="M-380 -80H380L340 0L380 80H-380L-340 0Z" fill="${PRC}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M-330 -60H330" stroke="#fff" stroke-width="5" opacity=".35"/>
 <text y="34" text-anchor="middle" font-family="K" font-weight="900" font-size="96" fill="#fff" stroke="${INK}" stroke-width="10" paint-order="stroke">ช็อปส่งท้ายปี</text></g>`}
function giftBox(c){return `<g ${SH}><rect x="-70" y="-40" width="140" height="110" rx="10" fill="${c}" stroke="${INK}" stroke-width="6"/><rect x="-84" y="-70" width="168" height="40" rx="8" fill="${c}" stroke="${INK}" stroke-width="6"/><rect x="-14" y="-70" width="28" height="140" fill="${GLD}" stroke="${INK}" stroke-width="5"/><path d="M0 -70C-30 -110 -66 -96 -50 -76C-40 -66 -16 -70 0 -70C16 -70 40 -66 50 -76C66 -96 30 -110 0 -70Z" fill="${GLD}" stroke="${INK}" stroke-width="5"/></g>`}

// ===================== S1 0–5.36 0 s red ring on 229 → 0.9 s straight arrow → 1.45 s ring on 183.20; at 2.6 s down arrow + "ลดลง!", left greys, right gold frame =====================
scene({s:0,e:5.36,cam:[[0,1,540,540],[5.36,1,540,540]],
 caps:[{at:-1,out:3.2,html:`กดวันนี้ ${hy('รับคูปอง!')}`,cls:'big'},{at:3.26,out:4.2,html:`ซิงค์ ${hy('iCAP')}`,cls:'big'},{at:4.24,html:`ตัวใหม่ของ <span class="hy">INZENT</span>`}],
 build(sc){
  const Y=430,LX=330,RX=750,PX=priceOff[0],PY=Y+priceOff[1]+4,T3=2.6;
  A(sc,photo('c229.jpg',CW,CH,14),{x:LX,y:Y,at:-1});
  A(sc,`<g style="filter:grayscale(1) brightness(.8)">${photo('c229.jpg',CW,CH,14)}</g>`,{x:LX,y:Y,at:T3,an:'fade'});
  A(sc,`<rect x="${-CW/2-18}" y="${-CH/2-18}" width="${CW+36}" height="${CH+36}" rx="30" fill="none" stroke="${GLD}" stroke-width="10" style="filter:drop-shadow(0 0 18px rgba(246,195,67,.9))"/>`,{x:RX,y:Y,at:T3,an:'fade',pulse:6});
  A(sc,photo('c183.jpg',CW,CH,14),{x:RX,y:Y,at:-1});
  const rg=A(sc,`<ellipse rx="${104*CW/400}" ry="${42*CW/400}" fill="none" stroke="${RED}" stroke-width="10" transform="rotate(-3)"/>`,{x:RX+PX,y:PY,at:1.45,an:'pop'});rg.fn=(it,t)=>{it.S=1+0.05*Math.sin(t*7)};
  const lr=A(sc,`<ellipse rx="${104*CW/400}" ry="${42*CW/400}" fill="none" stroke="${RED}" stroke-width="10" transform="rotate(-3)"/>`,{x:LX+PX,y:PY,at:-1,out:1.45});lr.fn=(it,t)=>{it.S=1+0.05*Math.sin(t*7)};
  A(sc,`<g style="filter:drop-shadow(0 4px 8px rgba(0,0,0,.5))"><path d="M-100 0H70M40 -34L78 0L40 34" stroke="#fff" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-100 0H70M40 -34L78 0L40 34" stroke="${RED}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,{x:(LX+RX)/2+PX-8,y:PY,at:0.9,an:'pop',out:T3});
  const pc=A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="64" fill="${RED}" stroke="#fff" stroke-width="12" paint-order="stroke" style="filter:drop-shadow(0 4px 8px rgba(0,0,0,.5))">-29%</text>`,{x:RX+PX+20,y:PY-40,at:1.5,an:'fade',out:2.45});
  pc.fn=(it,t)=>{const d=cl((t-1.5)/0.9);it.Y=PY-40-150*eIO(d);it.S=0.8+0.3*eIO(cl((t-1.5)/0.3));it.O=1-cl((t-2.15)/0.3)};
  const dn=A(sc,`<g style="filter:drop-shadow(0 4px 8px rgba(0,0,0,.5))"><path d="M0 -70V20" stroke="#fff" stroke-width="30" stroke-linecap="round"/><path d="M-40 -10L0 34L40 -10" stroke="#fff" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -70V20" stroke="${RED}" stroke-width="18" stroke-linecap="round"/><path d="M-40 -10L0 34L40 -10" stroke="${RED}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,{x:RX+PX,y:PY-90,at:T3,an:'pop'});dn.fn=(it,t)=>{it.Y=PY-90+Math.abs(Math.sin(t*5))*-14};
  const lb=A(sc,chip('ลดลง!',RED,'#fff',36),{x:RX+PX,y:PY-190,at:T3,an:'pop'});lb.fn=(it,t)=>{it.Y=PY-190+Math.abs(Math.sin(t*5))*-14};
  FLASH.push(1.52);
 }});

// ===================== S2 5.36–8.46 acne, skin, hair, nails + hormone =====================
scene({s:5.36,e:8.46,tr:'iris',cam:[[5.36,1,540,500],[7.5,1,540,500],[8.0,1.04,540,560],[8.46,1.04,540,560]],
 caps:[{at:5.4,out:7.5,html:`เด่นเรื่อง ${hy('สิว ผิว ผม เล็บ')}`},{at:7.54,html:`และเด่นเรื่อง <span class="tl">ฮอร์โมน</span>`,cls:'big'}],
 build(sc){
  const T=[[icoAcne(),'สิว',6.3],[icoSkin(),'ผิว',6.72],[icoHair(),'ผม',7.06],[icoNail(),'เล็บ',7.28]];
  T.forEach(([ic,tx,t0],i)=>{const x=195+i*230;const it=A(sc,tile(ic,tx),{x,y:330,at:t0-0.1,an:'pop'});
   it.fn=(it,t)=>{const k=eIO(cl((t-7.55)/0.45));it.Y=330-90*k;it.S=1-0.25*k;it.R=Math.sin(t*2+i)*2};
   A(sc,`<g transform="scale(.55)">${check(TEAL)}</g>`,{x:x+74,y:250,at:t0+0.12,an:'stamp',out:7.55})});
  A(sc,jar(170),{x:540,y:780,at:5.38,an:'up',out:7.5});
  const hb=A(sc,hormoneBadge(),{x:540,y:560,at:7.6,an:'stamp'});hb.fn=(it,t)=>{it.S=1+0.04*Math.sin(t*7)*cl(t-8)};
  A(sc,`<path d="M0 60V-50M-36 -14L0 -54L36 -14" stroke="#5EE0C8" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:760,y:520,at:7.9,an:'pop',bob:1});
  [[300,470],[790,660],[320,680]].forEach(([x,y],i)=>A(sc,star(18,GLD),{x,y,at:7.8+i*.08,an:'pop',spin:120}));
  FLASH.push(7.6);
 }});

// ===================== S3 8.46–11.50 crowd of 7 guys jump & shout (yay face, bubbles, confetti) → updated from the previous one =====================
scene({s:8.46,e:11.5,tr:'slide',cam:[[8.46,1,540,500],[11.5,1.03,540,490]],
 caps:[{at:8.5,out:10.06,html:`${hy('ผู้ชาย')}หลายคนชอบมาก`},{at:10.1,html:`<span class="hy">อัปเดต</span>จากตัวก่อน`,cls:'big'}],
 build(sc){
  // energetic cheering crowd: 2 rows, jumping, shouting
  const SK=['#F2C29B','#E6B48A','#D9A273','#F5D0B0','#EDBB90','#F2C29B','#DDA678'];const HR=['#1F1A1E','#3A2A22','#1F1A1E','#2B211C','#1F1A1E','#4A3226','#1F1A1E'];
  const CR=[[200,640,.6,'#2BB3A3',0],[410,630,.6,'#E5483A',1],[670,630,.6,'#F6C343',0],[880,640,.6,'#3CB371',1],
            [300,800,.76,'#3C8DDE',0],[540,812,.84,'#E58C3A',1],[780,800,.76,'#6C5CE7',0]];
  CR.forEach(([x,y,sc0,c,gl],i)=>{const u=A(sc,pao({c,skin:SK[i],hair:HR[i],hs:i%3,style:i%2?'B':'BD',mood:'cool',pose:'cheer'}),{x,y,s:sc0,at:8.48+i*.05,an:'up',out:10.05});
   u.fn=(it,t)=>{const j=Math.abs(Math.sin(t*7+i*1.3));it.Y=y-j*(i<4?26:36);it.R=Math.sin(t*7+i)*4}});
  // speech bubbles
  const bub=(t,w)=>`<g ${SH}><rect x="${-w/2}" y="-46" width="${w}" height="92" rx="46" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M-16 40L-4 74L16 42" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-20 38H18" stroke="#fff" stroke-width="9"/><text y="18" text-anchor="middle" font-family="K" font-weight="900" font-size="54" fill="${RED}">${t}</text></g>`;
  [['เย้!!',200,230,250,8.62,-8],['ชอบมาก!',290,540,180,8.85,3],['ใช่เลย!',260,850,250,9.1,8]].forEach(([t,w,x,y,t0,r],i)=>{const b=A(sc,bub(t,w),{x,y,at:t0,an:'stamp',r,out:10.05});b.fn=(it,t)=>{it.S=1+0.06*Math.abs(Math.sin(t*9+i))}});
  // confetti burst
  const CC=[GLD,RED,'#5EE0C8','#FF5A7A','#6C5CE7','#fff'];
  for(let i=0;i<34;i++){const x0=120+((i*197)%840),t0=8.55+(i%9)*0.05,vy=140+(i*53)%160,sp=(i%2?1:-1)*(200+(i*37)%300);
   const cf=A(sc,`<rect x="-9" y="-5" width="18" height="10" rx="2" fill="${CC[i%6]}"/>`,{x:x0,y:80,at:t0,an:'fade',out:10.05});
   cf.fn=(it,t)=>{const d=t-t0;it.Y=80+d*vy+d*d*60;it.X=x0+Math.sin(t*4+i)*30;it.R=d*sp}}
  // update: old capsule → loading bar → real iCAP capsule photo
  A(sc,capsulePlain(),{x:240,y:460,at:10.08,an:'left'});
  A(sc,chip('ตัวก่อน','#6B7385','#fff',30),{x:240,y:640,at:10.15,an:'pop'});
  A(sc,`<rect x="-120" y="-26" width="240" height="52" rx="26" fill="#1C1F27" stroke="${GOLDC}" stroke-width="5"/><rect id="ub3" x="-112" y="-18" width="0" height="36" rx="18" fill="${GLD}"/><text id="ut3" y="-46" text-anchor="middle" font-family="K" font-weight="900" font-size="30" fill="${GOLDC}">UPDATE 0%</text>`,{x:540,y:470,at:10.2,an:'pop'});
  A(sc,`<path d="M-50 0H40M10 -34L46 0L10 34" stroke="${GOLDC}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:540,y:560,at:10.3,an:'fade'});
  const np=A(sc,photo('cap1.jpg',290,290),{x:830,y:460,at:10.75,an:'stamp'});np.fn=(it,t)=>{it.R=4+Math.sin(t*2)*1.5};
  A(sc,chip('iCAP ใหม่',GLD,INK,32),{x:830,y:660,at:10.85,an:'stamp'});
  [[700,280],[960,300],[980,620]].forEach(([x,y],i)=>A(sc,star(16,GLD),{x,y,at:10.9+i*.06,an:'pop',spin:120}));
  sc.upd=t=>{const k=eIO(cl((t-10.25)/0.5));$('ub3').setAttribute('width',224*k);$('ut3').textContent='UPDATE '+Math.round(k*100)+'%'};
  FLASH.push(10.76);
 }});

// ===================== S4 11.50–14.52 stays in the body longer → body uses more =====================
scene({s:11.5,e:14.52,tr:'iris',cam:[[11.5,1,540,500],[13.2,1,540,500],[13.7,1.05,600,490],[14.52,1.05,600,490]],
 caps:[{at:11.54,out:13.26,html:`อยู่ในร่างกาย${hy('ได้นานกว่า')}`},{at:13.3,html:`ร่างกาย<span class="tl">ใช้ได้เยอะกว่า</span>`,cls:'big'}],
 build(sc){
  const b=A(sc,bodySil(),{x:300,y:450,s:.95,at:11.52,an:'pop'});
  // gold zinc glow inside the body, gems orbit while the clock runs
  const gl=A(sc,`<circle r="90" fill="rgba(246,195,67,.35)" style="filter:blur(6px)"/>`,{x:300,y:430,at:11.6,an:'grow'});gl.fn=(it,t)=>{it.S=1+0.08*Math.sin(t*4)};
  for(let i=0;i<6;i++){const g=A(sc,`<circle r="17" fill="${SLV}" stroke="${INK}" stroke-width="4"/><text y="7" text-anchor="middle" font-family="K" font-weight="900" font-size="17" fill="${INK}">Zn</text>`,{x:300,y:430,at:11.7+i*0.06,an:'pop'});
   g.fn=(it,t)=>{const a=t*1.6+i/6*Math.PI*2;it.X=300+Math.cos(a)*62;it.Y=430+Math.sin(a)*90}}
  const clk=A(sc,`<g ${SH}><circle r="92" fill="#fff" stroke="${INK}" stroke-width="8"/>${[...Array(12)].map((_,i)=>`<path d="M0 -78V-66" stroke="${INK}" stroke-width="5" transform="rotate(${i*30})"/>`).join('')}<g id="hd4"><path d="M0 8V-60" stroke="${RED}" stroke-width="8" stroke-linecap="round"/></g><circle r="10" fill="${INK}"/></g>`,{x:720,y:330,at:11.55,an:'pop'});
  A(sc,chip('นานกว่า',GLD,INK,34),{x:720,y:480,at:12.4,an:'stamp',out:13.25});
  // bars: ordinary vs iCAP
  const BX=[[640,'ทั่วไป',BLU,0.38],[860,'iCAP',GLD,0.95]];
  BX.forEach(([x,tx,c,v],i)=>{A(sc,`<rect x="-70" y="-300" width="140" height="300" rx="16" fill="#1C1F27" stroke="${INK}" stroke-width="6"/><rect id="br4${i}" x="-62" y="-8" width="124" height="0" rx="10" fill="${c}"/><text y="52" text-anchor="middle" font-family="K" font-weight="900" font-size="36" fill="#fff">${tx}</text>`,{x,y:720,at:13.28+i*.05,an:'up'})});
  ring(sc,860,560,110,190,14.0,0);
  sc.upd=t=>{$('hd4').setAttribute('transform',`rotate(${(t-11.5)*220})`);
   BX.forEach(([x,tx,c,v],i)=>{const k=eOC(cl((t-13.45-i*.15)/0.6));const H=284*v*k;const r=$('br4'+i);r.setAttribute('y',-8-H);r.setAttribute('height',H)})};
  clk.fn=(it,t)=>{const k=eIO(cl((t-13.2)/0.35));it.O=1-k};
 }});

// ===================== S5 14.54–17.66 don't want full price → check the price now =====================
scene({s:14.54,e:17.66,tr:'slide',cam:[[14.54,1,540,500],[17.66,1.03,560,490]],
 caps:[{at:14.58,out:16.0,html:`ไม่อยากจ่าย<span class="rd">ราคาเต็ม?</span>`},{at:16.04,html:`กด${hy('ดูราคาตอนนี้')}ได้เลย`}],
 build(sc){
  const tg=A(sc,priceTag('฿229','ราคาเต็ม'),{x:340,y:330,at:14.56,an:'drop',r:-6});tg.fn=(it,t)=>{it.R=-6+Math.sin(t*3)*2};
  const u=A(sc,pao({c:'#3C8DDE',mood:'sad',pose:'shock'}),{x:330,y:800,s:.85,at:14.6,an:'up'});u.fn=(it,t)=>setFace(it,t>16.1?'happy':'sad');
  A(sc,`<path d="M-200 -70L200 70M-200 70L200 -70" stroke="${RED}" stroke-width="16" stroke-linecap="round"/>`,{x:340,y:330,at:15.75,an:'stamp'});
  A(sc,phone2(),{x:760,y:420,at:15.95,an:'up'});
  const f=A(sc,hand(),{x:790,y:705,at:16.3,an:'pop'});f.fn=(it,t)=>{const d=(t-16.6)%0.9;it.Y=705-(d>0&&d<0.3&&t>16.6?26*Math.sin(d/0.3*Math.PI):0)};
  A(sc,`<circle r="46" fill="none" stroke="#fff" stroke-width="6"/>`,{x:760,y:616,at:16.65,an:'pop',out:17.0});
 }});

// ===================== S6 17.66–22.58 year-end promo, TikTok coupons, prices differ: 229 → 183.20 =====================
scene({s:17.66,e:22.58,tr:'iris',cam:[[17.66,1,540,500],[20.2,1,540,500],[20.5,1,540,540],[22.58,1,540,540]],
 caps:[{at:17.7,out:19.24,html:`โปรโมชั่น${hy('ช็อปส่งท้ายปี')}`},{at:19.28,out:20.9,html:`TikTok <span class="hy">แจกคูปอง</span>ให้`},{at:20.94,html:`ราคาแต่ละคน<span class="rd">ไม่เท่ากัน</span>`}],
 build(sc){
  const ban=A(sc,yearBanner(),{x:540,y:300,at:17.7,an:'drop'});ban.fn=(it,t)=>{const k=eIO(cl((t-20.2)/0.3));it.O=1-k;it.S=1-0.2*k};
  [[200,170,GLD,17.9],[880,160,PRC,18.1],[150,520,'#5EE0C8',18.3],[930,520,GLD,18.5]].forEach(([x,y,c,t0])=>{const fw=A(sc,firework(c),{x,y,at:t0,an:'pop',out:19.3});fw.fn=(it,t)=>{it.S=0.6+0.8*eOC(cl((t-t0)/0.5))}});
  [[330,'#E5483A'],[540,'#6C5CE7'],[750,'#2BB3A3']].forEach(([x,c],i)=>A(sc,giftBox(c),{x,y:600,at:17.85+i*.1,an:'up',out:19.3}));
  // coupons rain
  for(let i=0;i<8;i++){const t0=19.3+i*0.11,x=150+((i*113)%780);const cpn=A(sc,coupon('คูปอง',['฿','%'][i%2],i%2?GLD:PRC,170),{x,y:-100,at:t0,an:'fade',out:20.3});cpn.fn=(it,t)=>{const d=t-t0;it.Y=-100+Math.min(560+((i*71)%160),d*900);it.R=(i%2?1:-1)*(10+d*40)}}
  // the user's real screenshots: 229 card, then 183.20 card with an arrow
  const L=A(sc,photo('c229.jpg',CW,CH,14),{x:330,y:430,at:20.25,an:'left'});L.fn=(it,t)=>{it.O=1-0.25*cl((t-21.0)/0.4)};
  ring(sc,330+priceOff[0],430+priceOff[1]+4,96,38,20.5,-3);
  const R=A(sc,photo('c183.jpg',CW,CH,14),{x:750,y:430,at:20.85,an:'right'});
  A(sc,`<path d="M-90 30Q0 -60 90 30" stroke="${GLD}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M90 30l-44 -4M90 30l-10 -42" stroke="${GLD}" stroke-width="14" stroke-linecap="round"/>`,{x:540,y:200,at:21.0,an:'pop'});
  arrowTo(sc,750+priceOff[0]+10,430+priceOff[1]-36,21.3,0,null,110);
  A(sc,chip('ถูกกว่า!',RED,'#fff',34),{x:750+priceOff[0]+10,y:430+priceOff[1]-190,at:21.55,an:'stamp',pulse:8});
  A(sc,`<g style="filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))"><rect x="-92" y="-40" width="184" height="80" rx="20" fill="${GLD}" stroke="${INK}" stroke-width="6"/><text y="20" text-anchor="middle" font-family="K" font-weight="900" font-size="56" fill="${INK}">฿ ???</text></g>`,{x:750+priceOff[0]+22,y:430+priceOff[1]+4,at:20.85,r:-4});
  A(sc,chip('กดดูราคาของคุณในตะกร้า',RED,'#fff',28),{x:540,y:768,at:21.3,an:'pop'});
 }});

// ===================== S7 22.58–25.14 coupon runs out → price can bounce up to 209 =====================
scene({s:22.58,e:25.14,tr:'slide',cam:[[22.58,1,540,500],[23.9,1,540,500],[24.2,1,540,540],[25.14,1,540,540]],
 caps:[{at:22.62,out:23.98,html:`บางช่วง<span class="rd">คูปองหมด</span>`},{at:24.02,html:`ราคาอาจเด้งไปถึง <span class="rd">200</span>`}],
 build(sc){
  const cp=A(sc,coupon('ลดสูงสุด','29%',GLD,360),{x:540,y:420,at:22.6,an:'pop'});cp.fn=(it,t)=>{const k=eIO(cl((t-23.95)/0.35));it.X=540-290*k;it.Y=420-150*k;it.S=1-0.45*k;it.O=1-0.35*k;it.R=-4*k};
  A(sc,stamp('หมด'),{x:540,y:430,at:23.55,an:'stamp',out:23.95});
  const s2=A(sc,`<g transform="scale(.5)">${stamp('หมด')}</g>`,{x:250,y:275,at:23.98,an:'fade'});
  const u=A(sc,pao({c:'#E58C3A',mood:'wow',pose:'shock'}),{x:850,y:800,s:.78,at:22.7,an:'right'});
  // real 209 card bounces up
  const C=A(sc,photo('c209.jpg',CW,CH,14),{x:560,y:430,at:23.98,an:'drop'});
  A(sc,`<path d="M0 70V-60M-40 -18L0 -64L40 -18" stroke="${RED}" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:560+priceOff[0]-130,y:430+priceOff[1]-20,at:24.4,an:'pop',bob:2});
  ring(sc,560+priceOff[0],430+priceOff[1]+4,100,40,24.4,-3);
  u.fn=(it,t)=>{it.Y=800-(t>24.1?Math.abs(Math.sin(t*8))*12:0)};
 }});

// ===================== S8 25.14–27.90 try tapping → don't pay full price =====================
scene({s:25.14,e:27.9,tr:'iris',cam:[[25.14,1,540,500],[27.9,1.04,540,490]],
 caps:[{at:25.18,out:26.14,html:`ลอง${hy('กดดู')}ครับ`,cls:'big'},{at:26.18,html:`ไม่ต้องจ่าย<span class="rd">ราคาเต็ม</span>นะ`}],
 build(sc){
  A(sc,`<circle r="200" fill="rgba(255,226,170,.15)"/>`,{x:330,y:520,at:25.14,pulse:3});
  A(sc,jar(220),{x:330,y:740,at:25.16,an:'up'});
  A(sc,phone2(),{x:760,y:420,at:25.2,an:'right'});
  const f=A(sc,hand(),{x:790,y:705,at:25.4,an:'pop'});f.fn=(it,t)=>{const d=(t-25.6)%0.8;it.Y=705-(t>25.6&&d<0.3?26*Math.sin(d/0.3*Math.PI):0)};
  A(sc,`<circle r="46" fill="none" stroke="#fff" stroke-width="6"/>`,{x:760,y:616,at:25.65,an:'pop',out:26.0});
  const tg=A(sc,`<g transform="scale(.62)">${priceTag('฿229','ราคาเต็ม')}</g>`,{x:330,y:230,at:26.2,an:'pop',r:-6});
  A(sc,`<path d="M-130 -46L130 46M-130 46L130 -46" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>`,{x:330,y:230,at:26.5,an:'stamp'});
  A(sc,`<g transform="scale(.8)">${check(TEAL)}</g>`,{x:520,y:400,at:26.75,an:'stamp'});
  [[140,420],[560,170],[980,200],[940,780]].forEach(([x,y],i)=>A(sc,star(18,GLD),{x,y,at:26.3+i*.07,an:'pop',spin:120}));
  FLASH.push(26.2);
 }});
