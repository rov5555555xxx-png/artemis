// ===== engine: paper-doodle 1:1 (16/12/26) =====
const INK='#23283B',RED='#E5483A',YEL='#F6B83C',TEAL='#2BB3A3',BLUE='#4A7BE0',PINK='#F28DB2',SKIN='#F7C9A3',CREAM='#FBF5EA';
const NS='http://www.w3.org/2000/svg';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const eOC=p=>1-Math.pow(1-p,3);
const eOB=p=>{const c1=2.0,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)};
const eIO=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const eBn=p=>{const n=7.5625,d=2.75;if(p<1/d)return n*p*p;if(p<2/d)return n*(p-=1.5/d)*p+.75;if(p<2.5/d)return n*(p-=2.25/d)*p+.9375;return n*(p-=2.625/d)*p+.984375};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const $=id=>document.getElementById(id);
function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
function G(parent,html,id){const g=el('g',id?{id}:{},parent);g.innerHTML=html||'';return g}

// ---------- drawing ----------
const OL=`stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
function mouth(m){const k=`stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"`;
 if(m==='happy')return `<path d="M-22 26Q0 50 22 26z" fill="${INK}"/><path d="M-11 38q11 8 22 0" fill="#F07C7C"/>`;
 if(m==='sad')return `<path d="M-18 40q18-16 36 0" ${k}/>`;
 if(m==='wow')return `<ellipse cx="0" cy="34" rx="10" ry="13" fill="${INK}"/>`;
 if(m==='tired')return `<path d="M-16 36q8-5 16 0t16 0" ${k}/>`;
 if(m==='grin')return `<path d="M-26 24Q0 56 26 24z" fill="#fff" ${OL}/>`;
 return `<path d="M-15 34q15 7 30 0" ${k}/>`}
function eyes(m){const k=`stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"`;
 let e=m==='happy'||m==='grin'?`<path d="M-34 -2q10-12 20 0M14 -2q10-12 20 0" ${k}/>`:m==='tired'?`<path d="M-34 0h20M14 0h20" ${k}/>`:`<ellipse cx="-24" cy="-2" rx="7" ry="9" fill="${INK}"/><ellipse cx="24" cy="-2" rx="7" ry="9" fill="${INK}"/>`;
 const br=m==='sad'||m==='tired'?`<path d="M-38 -24l20 -8M38 -24l-20 -8" ${k}/>`:m==='angry'?`<path d="M-38 -30l20 8M38 -30l-20 8" ${k}/>`:`<path d="M-38 -24q10-8 20 -4M38 -24q-10-8 -20 -4" ${k}/>`;
 return e+br}
// person: origin at feet centre, ~460 tall. o:{g,shirt,pants,hair,mood,armL,armR,belly,tank,age,skin,id}
function person(o){return `<g style="filter:drop-shadow(0 0 2.5px rgba(255,240,210,.55)) drop-shadow(0 18px 18px rgba(0,0,0,.45))">${person0(o)}</g>`}
function person0(o){const g=o.g||'m',sk=o.skin||SKIN,sh=o.shirt||TEAL,pa=o.pants||'#3B4A6B',hr=o.age==2?'#D9D9DE':(o.hair||'#2E2620');
 const W=g==='m'?84:70,bel=o.belly||0;let s='';
 // legs
 s+=`<path d="M-40 -175L-44 -12M40 -175L44 -12" stroke="${INK}" stroke-width="52" stroke-linecap="round"/><path d="M-40 -175L-44 -12M40 -175L44 -12" stroke="${pa}" stroke-width="40" stroke-linecap="round"/>`;
 s+=`<ellipse cx="-50" cy="-6" rx="34" ry="16" fill="${INK}"/><ellipse cx="50" cy="-6" rx="34" ry="16" fill="${INK}"/>`;
 // long hair back (f)
 if(g==='f')s+=`<path d="M-66 -430C-80 -350 -78 -300 -60 -268L60 -268C78 -300 80 -350 66 -430z" fill="${hr}" ${OL}/>`;
 // arms (behind torso for 'down', drawn twice: sleeve + skin)
 const SH=[[-W+10,-318],[W-10,-318]];
 const pose={down:[[-W-14,-235],[-W-18,-150]],up:[[-W-30,-395],[-W-10,-475]],flex:[[-W-70,-300],[-W-58,-392]],hip:[[-W-50,-248],[-W+6,-205]],hold:[[-W-30,-235],[-W+30,-250]],thumb:[[-W-40,-250],[-W-34,-330]],wave:[[-W-60,-360],[-W-50,-450]],point:[[-W-70,-320],[-W-150,-345]]};
 const arm=(sd,k)=>{const P=pose[k||'down'];const [sx,sy]=sd<0?SH[0]:SH[1];const ex=sd<0?P[0][0]:-P[0][0],ey=P[0][1],hx=sd<0?P[1][0]:-P[1][0],hy=P[1][1];
  let h=`<path d="M${sx} ${sy}L${ex} ${ey}L${hx} ${hy}" stroke="${INK}" stroke-width="40" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  h+=`<path d="M${sx} ${sy}L${ex} ${ey}L${hx} ${hy}" stroke="${sk}" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(!o.tank)h+=`<path d="M${sx} ${sy}L${sx+(ex-sx)*.45} ${sy+(ey-sy)*.45}" stroke="${sh}" stroke-width="30" stroke-linecap="round"/>`;
  if(k==='flex')h+=`<ellipse cx="${(sx+ex)/2}" cy="${(sy+ey)/2-14}" rx="26" ry="18" fill="${sk}" stroke="${INK}" stroke-width="5"/>`;
  h+=`<circle cx="${hx}" cy="${hy}" r="21" fill="${sk}" stroke="${INK}" stroke-width="6"/>`;
  if(k==='thumb')h+=`<rect x="${hx-9}" y="${hy-50}" width="18" height="38" rx="9" fill="${sk}" stroke="${INK}" stroke-width="5"/>`;
  return h};
 s+=arm(-1,o.armL)+arm(1,o.armR);
 // torso
 const bw=W+bel*34;
 if(o.tank){s+=`<path d="M${-W} -320Q${-W-4} -330 ${-W+16} -338L${W-16} -338Q${W+4} -330 ${W} -320L${bw} -230Q${bw+6} -170 ${W-6} -160L${-W+6} -160Q${-bw-6} -170 ${-bw} -230z" fill="${sk}" ${OL}/>`;
  s+=`<path d="M${-W+18} -336L${-W+30} -250Q0 ${-236+bel*20} ${W-30} -250L${W-18} -336" fill="none" stroke="${INK}" stroke-width="4" opacity=".0"/>`;
  s+=`<path d="M-30 -300q30 14 60 0M-14 -252q14 8 28 0" stroke="${INK}" stroke-width="4" fill="none" opacity=".35"/>`;
  s+=`<circle cx="0" cy="${-205+bel*6}" r="5" fill="${INK}" opacity=".6"/>`;
  s+=`<path d="M${-W-6} -190Q0 -170 ${W+6} -190L${W+2} -160L${-W-2} -160z" fill="${pa}" ${OL}/>`}
 else if(g==='f'&&o.bust)s+=`<path d="M-70 -318Q-70 -340 -48 -340L48 -340Q70 -340 70 -318C98 -300 106 -258 82 -238C66 -226 62 -210 66 -190Q70 -168 66 -160L-66 -160Q-70 -168 -66 -190C-62 -210 -66 -226 -82 -238C-106 -258 -98 -300 -70 -318z" fill="${sh}" ${OL}/><path d="M-26 -340q26 26 52 0" fill="${sk}" ${OL}/>`;
 else s+=`<path d="M${-W} -318Q${-W} -340 ${-W+22} -340L${W-22} -340Q${W} -340 ${W} -318L${bw} -230Q${bw+6} -168 ${W-4} -160L${-W+4} -160Q${-bw-6} -168 ${-bw} -230z" fill="${sh}" ${OL}/><path d="M-26 -340q26 26 52 0" fill="${sk}" ${OL}/>`;
 // neck + head
 s+=`<rect x="-18" y="-372" width="36" height="40" fill="${sk}" ${OL}/>`;
 s+=`<g transform="translate(0 -430)"><ellipse cx="-62" cy="4" rx="13" ry="18" fill="${sk}" ${OL}/><ellipse cx="62" cy="4" rx="13" ry="18" fill="${sk}" ${OL}/><ellipse rx="62" ry="70" fill="${sk}" ${OL}/>`;
 if(g==='m')s+=`<path d="M-64 -6C-72 -70 -30 -86 0 -84C34 -86 74 -70 64 -6C58 -34 50 -42 40 -46L30 -34L18 -48L2 -36L-12 -50L-26 -36L-40 -48C-52 -40 -60 -30 -64 -6z" fill="${hr}" ${OL}/>`;
 else s+=`<path d="M-64 0C-74 -78 74 -78 64 0C58 -30 30 -50 4 -44C-14 -30 -40 -24 -64 0z" fill="${hr}" ${OL}/>`;
 if(o.age==1)s+=`<path d="M-62 -8q4-14 10-20M62 -8q-4-14 -10-20" stroke="#D9D9DE" stroke-width="8" stroke-linecap="round"/>`;
 if(o.age==2)s+=`<path d="M-30 -34q30-8 60 0" stroke="${INK}" stroke-width="3" fill="none" opacity=".4"/><g fill="none" stroke="${INK}" stroke-width="5"><circle cx="-24" cy="-2" r="18"/><circle cx="24" cy="-2" r="18"/><path d="M-6 -2h12"/></g>`;
 s+=`<g class="face">${eyes(o.mood)}<ellipse cx="-40" cy="22" rx="12" ry="7" fill="#F08C8C" opacity=".55"/><ellipse cx="40" cy="22" rx="12" ry="7" fill="#F08C8C" opacity=".55"/>${mouth(o.mood)}</g>`;
 if(o.age==2)s+=`<path d="M-50 30q6 6 4 14M50 30q-6 6 -4 14" stroke="${INK}" stroke-width="3" fill="none" opacity=".4"/>`;
 s+='</g>';return s}
function faceSwap(g,mood){const f=g.querySelector('.face');if(f&&f.dataset.m!==mood){f.dataset.m=mood;const ch=[...f.children];f.innerHTML=eyes(mood)+ch.filter(c=>c.tagName==='ellipse'&&c.getAttribute('fill')==='#F08C8C').map(c=>c.outerHTML).join('')+mouth(mood)}}
function jar(w){const h=w*1.866;return `<image href="jar.png" x="${-w/2}" y="${-h}" width="${w}" height="${h}" style="filter:drop-shadow(10px 14px 0 rgba(35,40,59,.22))"/>`}
let AID=0;
function arm(c){c=c||'#FBE4D4';const id='ab'+(AID++);c=c==='#F1D4BC'?'#EBD3C4':c;
 const S='M0.0 226.0C0.0 226.0 0.0 210.0 0.0 210.0C0.0 210.0 13.3 191.3 22.0 184.0C30.7 176.7 41.0 170.0 52.0 166.0C63.0 162.0 76.3 159.7 88.0 160.0C99.7 160.3 112.3 163.7 122.0 168.0C131.7 172.3 140.0 179.0 146.0 186.0C152.0 193.0 158.0 210.0 158.0 210.0C158.0 210.0 162.7 190.7 168.0 182.0C173.3 173.3 181.3 164.0 190.0 158.0C198.7 152.0 210.0 147.7 220.0 146.0C230.0 144.3 241.7 145.0 250.0 148.0C258.3 151.0 265.0 157.0 270.0 164.0C275.0 171.0 278.2 181.3 280.0 190.0C281.8 198.7 281.3 207.7 281.0 216.0C280.7 224.3 278.0 240.0 278.0 240.0C278.0 240.0 283.0 221.3 284.0 212.0C285.0 202.7 284.3 193.3 284.0 184.0C283.7 174.7 283.7 164.7 282.0 156.0C280.3 147.3 277.3 138.7 274.0 132.0C270.7 125.3 262.0 116.0 262.0 116.0C262.0 116.0 244.7 115.2 236.3 116.0C228.0 116.8 220.9 120.1 211.9 120.9C203.0 121.7 191.6 121.7 182.6 120.9C173.7 120.1 165.6 119.3 158.2 116.0C150.9 112.7 143.2 107.5 138.7 101.4C134.2 95.3 132.6 87.9 131.4 79.4C130.2 70.9 130.2 59.1 131.4 50.1C132.6 41.2 134.7 32.6 138.7 25.7C142.8 18.8 148.9 13.1 155.8 8.6C162.7 4.2 171.3 0.1 180.2 -1.1C189.1 -2.3 199.3 -1.5 209.5 1.3C219.6 4.2 231.0 10.7 241.2 16.0C251.4 21.2 262.3 27.3 270.5 33.0C278.6 38.7 284.7 43.2 290.0 50.1C295.3 57.0 299.4 66.0 302.2 74.5C305.0 83.1 303.1 91.8 307.1 101.4C311.0 110.9 319.5 121.9 326.0 132.0C332.5 142.1 339.7 151.0 346.0 162.0C352.3 173.0 359.3 185.0 364.0 198.0C368.7 211.0 372.0 226.0 374.0 240.0C376.0 254.0 377.0 270.0 376.0 282.0C375.0 294.0 372.7 303.3 368.0 312.0C363.3 320.7 356.3 328.0 348.0 334.0C339.7 340.0 330.0 343.3 318.0 348.0C306.0 352.7 291.3 358.0 276.0 362.0C260.7 366.0 242.7 370.3 226.0 372.0C209.3 373.7 191.7 373.7 176.0 372.0C160.3 370.3 145.3 365.0 132.0 362.0C118.7 359.0 108.7 355.7 96.0 354.0C83.3 352.3 68.7 352.0 56.0 352.0C43.3 352.0 29.3 353.3 20.0 354.0C10.7 354.7 0.0 356.0 0.0 356.0C0.0 356.0 0.0 338.0 0.0 338.0C0.0 338.0 0.0 226.0 0.0 226.0Z';
 const sh='#D9A187',hl='#FFFFFF';
 return `<g transform="scale(.54)"><g transform="translate(-188 -198)"><defs>
<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="#EDBFA6"/></linearGradient>
<radialGradient id="${id}h"><stop offset="0" stop-color="${hl}" stop-opacity=".95"/><stop offset="1" stop-color="${hl}" stop-opacity="0"/></radialGradient>
<radialGradient id="${id}s"><stop offset="0" stop-color="${sh}" stop-opacity=".65"/><stop offset="1" stop-color="${sh}" stop-opacity="0"/></radialGradient>
<clipPath id="${id}c"><path d="${S}"/></clipPath></defs>
<path d="${S}" fill="url(#${id}g)"/>
<g clip-path="url(#${id}c)">
 <ellipse cx="200" cy="364" rx="140" ry="26" fill="url(#${id}s)"/>
 <ellipse cx="118" cy="300" rx="22" ry="64" fill="url(#${id}s)" transform="rotate(28 118 300)"/>
 <ellipse cx="236" cy="300" rx="70" ry="20" fill="url(#${id}s)" transform="rotate(-14 236 300)"/>
 <ellipse cx="362" cy="282" rx="26" ry="74" fill="url(#${id}s)"/>
 <ellipse cx="286" cy="250" rx="14" ry="30" fill="url(#${id}s)"/>
 <ellipse cx="228" cy="196" rx="54" ry="30" fill="url(#${id}h)"/>
 <ellipse cx="82" cy="190" rx="50" ry="20" fill="url(#${id}h)"/>
 <ellipse cx="330" cy="190" rx="14" ry="54" fill="url(#${id}h)" transform="rotate(-18 330 190)"/>
 <ellipse cx="250" cy="332" rx="50" ry="10" fill="url(#${id}h)" opacity=".5"/>
</g>
<g fill="none" stroke="${sh}" stroke-linecap="round" stroke-width="4.5">
 <path d="M158 216C146 250 128 296 104 332"/>
 <path d="M278 248C252 286 208 302 168 296"/>
 <path d="M330 142C340 192 330 240 304 274"/>
 <path d="M226 340C256 328 296 326 326 334" opacity=".7"/>
</g>
<path d="${S}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
<g transform="translate(290 116) scale(1.22) translate(-290 -116)">
<path d="M204 30C188 46 182 74 190 100" fill="none" stroke="${sh}" stroke-width="4.5" stroke-linecap="round"/>
<path d="M176 110C192 102 214 102 232 110M170 100C176 96 182 98 186 102" fill="none" stroke="${sh}" stroke-width="4" stroke-linecap="round"/>
<path d="M252 112C238 92 212 76 192 72C174 70 170 92 186 96C204 100 224 106 240 118Z" fill="${c}"/>
<path d="M252 110C238 92 212 76 192 72C174 70 170 92 186 96C204 100 222 106 238 116" fill="none" stroke="#C98B6E" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M181 78C186 75 192 76 194 82C192 87 186 88 182 86Z" fill="#fff" stroke="#C98B6E" stroke-width="2.5"/>
<path d="M168 52C176 48 184 50 188 56" fill="none" stroke="${sh}" stroke-width="4" stroke-linecap="round"/>
<path d="M212 36C234 40 258 50 276 64" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
</g></g></g>`}
function fat(r){return `<path d="M0 ${-r}C${r*.7} ${-r} ${r} ${-r*.4} ${r} 0C${r} ${r*.7} ${r*.55} ${r} 0 ${r}C${-r*.6} ${r} ${-r} ${r*.6} ${-r} 0C${-r} ${-r*.5} ${-r*.6} ${-r} 0 ${-r}z" fill="#FFD866" stroke="${INK}" stroke-width="${Math.max(3,r/7)}"/><ellipse cx="${-r*.35}" cy="${-r*.35}" rx="${r*.25}" ry="${r*.15}" fill="#fff" opacity=".8"/>`}
function tmol(c,sz){c=c||BLUE;sz=sz||1;return `<g transform="scale(${sz})"><path d="M0 -30L26 -15V15L0 30L-26 15V-15z" fill="${c}" stroke="${INK}" stroke-width="5"/><text x="0" y="13" text-anchor="middle" font-family="K" font-weight="900" font-size="34" fill="#fff">T</text></g>`}
function male(c){c=c||BLUE;return `<circle cx="-8" cy="8" r="30" fill="none" stroke="${c}" stroke-width="12"/><path d="M14 -14L40 -40M18 -40H40V-18" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
function heart(c,r){c=c||RED;r=r||1;return `<path transform="scale(${r})" d="M0 34C-40 6 -60 -12 -60 -34C-60 -54 -44 -66 -28 -66C-14 -66 -4 -58 0 -48C4 -58 14 -66 28 -66C44 -66 60 -54 60 -34C60 -12 40 6 0 34z" fill="${c}" ${OL}/><path transform="scale(${r})" d="M-40 -40q6-12 18-12" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`}
function battery(id){return `<rect x="-80" y="-40" width="150" height="80" rx="16" fill="#fff" ${OL}/><rect x="72" y="-16" width="16" height="32" rx="5" fill="${INK}"/><rect id="${id}" x="-68" y="-28" width="126" height="56" rx="8" fill="${TEAL}"/>`}
function check(c){return `<circle r="40" fill="${c||TEAL}" ${OL}/><path d="M-18 0l12 13l24 -26" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
function cross(){return `<circle r="40" fill="${RED}" ${OL}/><path d="M-15 -15l30 30M15 -15l-30 30" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`}
function chip(t,bg,fg,fs){fs=fs||34;const w=t.length*fs*0.55+50;return `<rect x="${-w/2}" y="${-fs*0.8}" width="${w}" height="${fs*1.6}" rx="${fs*0.8}" fill="${bg||YEL}" ${OL}/><text x="0" y="${fs*0.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${fg||INK}">${t}</text>`}
function label(t,fs,fill,stroke){return `<text text-anchor="middle" font-family="K" font-weight="900" font-size="${fs||40}" fill="${fill||INK}" ${stroke?`stroke="${stroke}" stroke-width="10" paint-order="stroke fill"`:''}>${t}</text>`}
function star(r,c){r=r||16;return `<path d="M0 ${-r}C${r*.12} ${-r*.3} ${r*.3} ${-r*.12} ${r} 0C${r*.3} ${r*.12} ${r*.12} ${r*.3} 0 ${r}C${-r*.12} ${r*.3} ${-r*.3} ${r*.12} ${-r} 0C${-r*.3} ${-r*.12} ${-r*.12} ${-r*.3} 0 ${-r}z" fill="${c||YEL}" stroke="${INK}" stroke-width="3"/>`}
function iconFace(kind){// round badge icons for benefit cards
 const b=`<circle r="62" fill="#FFF3E3" ${OL}/>`;
 if(kind==='acne')return b+`<circle r="40" fill="${SKIN}" ${OL}/><circle cx="-14" cy="-6" r="5" fill="${INK}"/><circle cx="14" cy="-6" r="5" fill="${INK}"/><path d="M-10 16q10 -6 20 0" stroke="${INK}" stroke-width="4" fill="none"/><circle cx="-22" cy="10" r="5" fill="${RED}"/><circle cx="24" cy="6" r="4" fill="${RED}"/><circle cx="4" cy="-22" r="4" fill="${RED}"/>`;
 if(kind==='skin')return b+`<circle r="40" fill="${SKIN}" ${OL}/><path d="M-18 -4q6-8 12 0M6 -4q6-8 12 0" stroke="${INK}" stroke-width="4" fill="none"/><path d="M-12 14q12 10 24 0" stroke="${INK}" stroke-width="4" fill="none"/>${star(10,'#fff').replace('<path','<path transform="translate(26 -26)"')}`;
 if(kind==='hair')return b+`<path d="M-40 40C-50 -10 -36 -44 0 -46C36 -44 50 -10 40 40L28 40C30 0 20 -18 0 -20C-20 -18 -30 0 -28 40z" fill="#3A2A20" ${OL}/><ellipse cx="0" cy="4" rx="26" ry="32" fill="${SKIN}" ${OL}/>`;
 if(kind==='nail')return b+`<rect x="-22" y="-40" width="44" height="84" rx="22" fill="${SKIN}" ${OL}/><rect x="-14" y="-32" width="28" height="34" rx="12" fill="#FFB6C8" ${OL}/>`;
 if(kind==='shield')return b+`<path d="M0 -44L36 -30V0C36 22 20 36 0 44C-20 36 -36 22 -36 0V-30z" fill="${TEAL}" ${OL}/><path d="M-14 0l10 10l18 -20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 if(kind==='mood')return b+`<circle r="40" fill="#FFD866" ${OL}/><path d="M-18 -8q6-8 12 0M6 -8q6-8 12 0" stroke="${INK}" stroke-width="5" fill="none"/><path d="M-20 10Q0 32 20 10z" fill="${INK}"/>`;
 if(kind==='bed')return b+heart(RED,.62);
 if(kind==='muscle')return b+`<g transform="scale(.5)">${arm()}</g>`;
 if(kind==='balance')return b+`<g transform="scale(.5)">${scaleSvg()}</g>`;
 return b}
function scaleSvg(id){return `<path d="M0 -70V70M-50 74H50" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><g ${id?`id="${id}"`:''}><path d="M-110 -60H110" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-110 -60L-140 0H-80zM110 -60L80 0H140z" fill="none" stroke="${INK}" stroke-width="5"/><path d="M-148 0Q-110 40 -72 0z" fill="${BLUE}" ${OL}/><path d="M72 0Q110 40 148 0z" fill="${PINK}" ${OL}/></g><circle cy="-70" r="14" fill="${YEL}" ${OL}/>`}

// ---------- scene framework ----------
const SC=[];
function scene(o){SC.push(o);return o}
var buildAll=function(){const st=$('stage');
 SC.forEach((sc,i)=>{const d=document.createElement('div');d.className='scene';st.appendChild(d);sc.el=d;
  const cam=document.createElement('div');cam.className='cam';d.appendChild(cam);sc.camEl=cam;
  const svg=el('svg',{viewBox:'0 0 1080 1080'},cam);sc.svg=svg;
  const defs=el('defs',{},svg);sc.defs=defs;
  // paper with grid that zooms with the camera
  const pid='grid'+i;defs.innerHTML=`<pattern id="${pid}" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M54 0H0V54" fill="none" stroke="rgba(255,255,255,.035)" stroke-width="2"/></pattern>
   <radialGradient id="vig${i}" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#5A4630" stop-opacity=".16"/></radialGradient>`;
  sc.world=el('g',{id:'w'+i},svg);
  defs.insertAdjacentHTML('beforeend',`<radialGradient id="stu${i}" gradientUnits="userSpaceOnUse" cx="540" cy="450" r="900"><stop offset="0" stop-color="#4A4E57"/><stop offset=".42" stop-color="#22252B"/><stop offset="1" stop-color="#0B0C0F"/></radialGradient>`);
  el('rect',{x:-1200,y:-1200,width:3480,height:3480,fill:`url(#stu${i})`},sc.world);
  el('rect',{x:-1200,y:-1200,width:3480,height:3480,fill:`url(#${pid})`},sc.world);
  sc.dust=[];for(let k=0;k<30;k++){const c=el('circle',{r:1.5+rnd()*3.5,fill:k%3?'#F3D9A4':'#fff'},sc.world);sc.dust.push({c,x:-100+rnd()*1280,y:rnd()*1080,v:8+rnd()*20,ph:rnd()*6.28})}
  sc.items=[];sc.lenses=[];sc.top=el('g',{},svg);
  const v=document.createElement('div');v.style.cssText=`position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 45%,rgba(0,0,0,0) 60%,rgba(0,0,0,.45) 100%)`;d.appendChild(v);
  sc.caps=(sc.caps||[]).map(c=>mkCap(d,c));
  sc.build(sc);
 })}
// animated item in world coords. o:{at,an,out,x,y,s,r,float,bob,spin,pulse,layer}
function A(sc,html,o){const outer=el('g',{},o.layer||sc.world);const inner=G(outer,html);const it={g:outer,inner,...o};it.x=o.x||0;it.y=o.y||0;it.s=o.s||1;it.r=o.r||0;sc.items.push(it);return it}
const DUR={fade:.35,pop:.42,stamp:.36,up:.45,down:.45,left:.5,right:.5,drop:.7,grow:.5,none:0.01};
function animT(an,p){switch(an){case'fade':return[eOC(p),0,0,1,0];case'pop':return[cl(p*4),0,0,p<=0?0:eOB(p),0];
 case'stamp':{const e=eOB(p);return[cl(p*5),0,0,1.8-0.8*e,-10*(1-e)]}case'up':{const e=eOB(p);return[cl(p*3),0,140*(1-e),1,0]}case'down':{const e=eOB(p);return[cl(p*3),0,-140*(1-e),1,0]}
 case'left':{const e=eOB(p);return[cl(p*3),-360*(1-e),0,1,0]}case'right':{const e=eOB(p);return[cl(p*3),360*(1-e),0,1,0]}case'drop':return[cl(p*5),0,-700*(1-eBn(p)),1,0];
 case'grow':return[cl(p*3),0,0,eOC(p),0]}return[1,0,0,1,0]}
function itemRender(it,t){const at=it.at??-9;const an=it.an||'none';const p=cl((t-at)/(DUR[an]||.4));let[o,dx,dy,s,r]=t<at?[0,0,0,1,0]:animT(an,p);
 if(it.out!=null){const k=cl((t-it.out)/0.28);if(k>0){o*=1-k;s*=1-.25*k;dy-=30*eIO(k)}}
 if(it.float!=null){dy+=Math.sin(t*2.2+it.float)*9;r+=Math.sin(t*1.7+it.float)*2.5}
 if(it.bob!=null){dy+=-Math.abs(Math.sin(t*3.6+it.bob))*12}
 if(it.spin)r+=t*it.spin;
 if(it.pulse&&t>at+0.4)s*=1+0.05*Math.sin((t-at)*it.pulse);
 if(it.fn)it.fn(it,t);
 const X=(it.X??it.x)+dx,Y=(it.Y??it.y)+dy,S=s*(it.S??it.s),R=r+(it.R??it.r);
 it.g.setAttribute('transform',`translate(${X} ${Y}) rotate(${R}) scale(${S})`);it.g.setAttribute('opacity',o*(it.O??1))}
// magnifier lens: shows world zoomed + a hidden detail layer. o:{at,out,k,r,path:[[t,x,y]],detail}
let LID=0;
function lens(sc,o){const id='L'+(LID++);const r=o.r||120,k=o.k||2.2;
 const outer=el('g',{},sc.top);const cp=el('clipPath',{id:id+'c'},sc.defs);const cc=el('circle',{r},cp);
 const glass=el('g',{'clip-path':`url(#${id}c)`},outer);
 el('rect',{x:-3000,y:-3000,width:6000,height:6000,fill:'#2A2D34'},glass);
 const zoom=el('g',{},glass);el('use',{href:'#w'+SC.indexOf(sc)},zoom);const det=G(zoom,o.detail||'');
 el('circle',{r,fill:'rgba(160,210,255,.12)'},glass);
 const rim=G(outer,`<path d="M${r*.72} ${r*.72}L${r*1.45} ${r*1.45}" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M${r*.78} ${r*.78}L${r*1.42} ${r*1.42}" stroke="#8B5A2B" stroke-width="26" stroke-linecap="round"/><circle r="${r}" fill="none" stroke="${INK}" stroke-width="16"/><circle r="${r}" fill="none" stroke="#C9D2DE" stroke-width="7"/><path d="M${-r*.62} ${-r*.3}A${r*.7} ${r*.7} 0 0 1 ${-r*.25} ${-r*.66}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>`);
 const L={outer,cc,zoom,det,rim,k,r,...o};sc.lenses.push(L);return L}
function lensRender(L,t){const at=L.at??-9;let o=cl((t-at)/0.3);if(L.out!=null)o*=1-cl((t-L.out)/0.3);
 if(o<=0){L.outer.setAttribute('opacity',0);return}
 const P=L.path;let x=P[0][1],y=P[0][2];for(let i=0;i<P.length;i++){if(t>=P[i][0]){x=P[i][1];y=P[i][2];if(i+1<P.length){const q=eIO(cl((t-P[i][0])/Math.max(.01,(P[i+1][0]-P[i][0])*.6)));x+= (P[i+1][1]-x)*0*q;}}}
 // smooth path: ease between keyframes
 for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if(t>=a[0]&&t<b[0]){const q=eIO(cl((t-a[0])/(b[0]-a[0])));x=a[1]+(b[1]-a[1])*q;y=a[2]+(b[2]-a[2])*q}}
 if(t>=P[P.length-1][0]){x=P[P.length-1][1];y=P[P.length-1][2]}
 const s=eOB(cl((t-at)/0.4))*(1-.2*(L.out!=null?cl((t-L.out)/0.3):0));
 L.outer.setAttribute('opacity',o);L.outer.setAttribute('transform',`translate(${x} ${y}) scale(${s})`);
 L.zoom.setAttribute('transform',`scale(${L.k}) translate(${-x} ${-y})`);L.x=x;L.y=y;if(L.fn)L.fn(L,t)}
// captions: {at,out,html,cls,y,rot,size}
const seg=new Intl.Segmenter('th',{granularity:'grapheme'});
function mkCap(parent,c){const d=document.createElement('div');d.className='cap '+(c.cls||'');d.innerHTML=c.html;if(c.y)d.style.top=c.y+'px';if(c.size)d.style.fontSize=c.size+'px';
 const gs=[];const walk=n=>{[...n.childNodes].forEach(ch=>{if(ch.nodeType===3){const f=document.createDocumentFragment();for(const {segment} of seg.segment(ch.textContent)){const s=document.createElement('span');s.className='g';s.textContent=segment===' '?'\u00A0':segment;f.appendChild(s);gs.push(s)}ch.replaceWith(f)}else walk(ch)})};walk(d);
 parent.appendChild(d);return{d,gs,hy:[...d.querySelectorAll('.hy')],...c}}
function capRender(c,t){const vis=t>=c.at;const ok=c.out!=null?cl((t-c.out)/0.22):0;if(!vis||ok>=1){c.d.style.opacity=0;return}
 const p=cl((t-c.at)/0.32);const sc=(p<=0?0:eOB(p))*(1-.15*ok);const rot=(c.rot??-1.5)+Math.sin(t*2)*0.4;
 c.d.style.opacity=1-ok;c.d.style.transform=`translate(-50%,${-30*ok}px) rotate(${rot}deg) scale(${sc})`;
 const st=Math.min(0.035,0.5/Math.max(1,c.gs.length));c.gs.forEach((g,i)=>{const q=cl((t-c.at-0.05-i*st)/0.18);g.style.opacity=q;g.style.transform=`translateY(${(1-eOB(q))*24}px)`});
 c.hy.forEach((h,i)=>{const q=eIO(cl((t-c.at-0.3-i*0.15)/0.35));h.style.backgroundSize=`${q*100}% 100%`})}
function camAt(keys,t){if(!keys||!keys.length)return[1,540,540];if(t<=keys[0][0])return keys[0].slice(1);for(let i=0;i<keys.length-1;i++){const a=keys[i],b=keys[i+1];if(t<=b[0]){const p=eIO(cl((t-a[0])/(b[0]-a[0])));return[1,2,3].map(j=>a[j]+(b[j]-a[j])*p)}}return keys[keys.length-1].slice(1)}
// water wipe: a wave crosses right to left, the next scene is behind it
const wE=(q,t,y)=>1080+230-(1080+500)*eIO(q)+46*Math.sin(y/118+t*9)+20*Math.sin(y/47-t*13);
const wipeClip=(q,t)=>{let p='M1700 -20';for(let y=-20;y<=1100;y+=28)p+=`L${wE(q,t,y).toFixed(1)} ${y}`;return `path("${p}L1700 1100Z")`};
const wipeArt=(q,t)=>{let a='',b='',c='',d='';for(let y=-40;y<=1120;y+=20){const e=wE(q,t,y);a+=(a?'L':'M')+`${e-135-34*Math.sin(y/73+t*7)} ${y}`;b=`L${e+78+22*Math.sin(y/61-t*8)} ${y}`+b;c+=(c?'L':'M')+`${e-60-18*Math.sin(y/80+t*6)} ${y}`;d+=(d?'L':'M')+`${e+14-14*Math.sin(y/66-t*7)} ${y}`}
 let s=`<path d="${a}${b}Z" fill="${WAT}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="${c}" stroke="#fff" stroke-width="15" fill="none" stroke-dasharray="150 90" stroke-linecap="round"/><path d="${d}" stroke="${WSH}" stroke-width="13" fill="none" stroke-dasharray="110 130" stroke-linecap="round"/>`;
 for(let i=0;i<13;i++){const y=(i*167+40)%1060,r=Math.abs(Math.sin(i*7.7))%1;s+=`<g transform="translate(${wE(q,t,y)-190-r*120-60*Math.sin(q*3.14)} ${y-30*Math.sin(q*3.14+i)}) rotate(90)">${wdrop(12+r*16)}</g>`}return s};
const TR=0.45;
window.render=window.render0=function(t){
 SC.forEach((sc,i)=>{const nx=SC[i+1];const tail=nx&&nx.tr?TR:0;const on=t>=sc.s-0.001&&t<sc.e+tail;sc.el.style.display=on?'block':'none';if(!on)return;
  const q=cl((t-sc.s)/TR);let tf='',clip='none';
  if(sc.tr==='slide')clip=q<1?wipeClip(q,t):'none';
  else if(sc.tr==='iris')clip=`circle(${eIO(q)*75}% at ${sc.irisX||50}% ${sc.irisY||45}%)`;
  else if(sc.tr==='zoom')tf=`scale(${1.42-0.42*eOC(q)})`;
  else if(sc.tr==='up')tf=`translateY(${(1-eOC(q))*1080}px)`;
  sc.el.style.transform=tf;sc.el.style.clipPath=q<1?clip:'none';sc.el.style.opacity=sc.tr==='zoom'?eIO(cl(q*3)):1;if(nx&&t>nx.s-.1&&nx.tr==='zoom'){const z=cl((t-nx.s+.1)/(TR*.8));sc.el.style.transform=`scale(${1+.3*z*z})`}sc.el.style.zIndex=i;
  
  const[s,fx,fy,rt]=camFx(sc,t);
  sc.camEl.style.transform=`translate(540px,540px) rotate(${rt}deg) scale(${s}) translate(${-fx}px,${-fy}px)`;
  if(sc.upd)sc.upd(t,sc);
  for(const p of sc.dust){const y=((p.y-p.v*t)%1180+1180)%1180-50;p.c.setAttribute('cx',p.x+Math.sin(t*.7+p.ph)*20);p.c.setAttribute('cy',y);p.c.setAttribute('opacity',(.2+.45*Math.abs(Math.sin(t*1.3+p.ph))))}
  sc.items.forEach(it=>itemRender(it,t));sc.lenses.forEach(L=>lensRender(L,t));sc.caps.forEach(c=>capRender(c,t))});
 {let g='';for(const sc of SC)if(sc.tr==='slide'){const q=(t-sc.s)/TR;if(q>0&&q<1)g+=wipeArt(q,t)}$('fxTop').innerHTML=g;$('fxSp').innerHTML=speedL(t)}
 let f=0;for(const x of FLASH){const d=t-x;if(d>=0&&d<0.25)f=Math.max(f,.45*(1-d/0.25))}$('flash').style.opacity=f};
const FLASH=[];
// helper: draw-on stroke for paths with class 'drw' inside an item, k 0..1
function drawOn(g,k){g.querySelectorAll('.drw').forEach(p=>{const L=p.getTotalLength?p.getTotalLength():500;p.setAttribute('stroke-dasharray',L);p.setAttribute('stroke-dashoffset',L*(1-k))})}
function wob(t,f){return Math.sin(t*(f||9))}

// thinker bust (🤔 pose): one brow up, one down, eyes up-side, pursed sideways mouth,
// thumb under chin + index finger along the jaw, other arm across the chest holding the elbow
function thinkerBody(){return `<path d="M-150 200C-150 108 -96 80 0 80C96 80 150 108 150 200Z" fill="${TEAL}" ${OL}/>
<rect x="-24" y="30" width="54" height="56" fill="${SKIN}" ${OL}/>
<g transform="translate(0 -44) rotate(-6)"><ellipse cx="-80" cy="6" rx="15" ry="21" fill="${SKIN}" ${OL}/><ellipse cx="80" cy="6" rx="15" ry="21" fill="${SKIN}" ${OL}/><ellipse rx="80" ry="92" fill="${SKIN}" ${OL}/>
<path d="M-82 -8C-92 -92 -38 -112 0 -110C44 -112 96 -92 82 -8C74 -62 64 -74 50 -78L38 -64L22 -82L2 -66L-16 -84L-34 -66L-52 -80C-68 -70 -78 -52 -82 -8z" fill="#2E2620" ${OL}/>
<path d="M-58 -40Q-38 -62 -12 -50" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M12 -30Q32 -38 54 -28" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>
<ellipse cx="-32" cy="-4" rx="13" ry="15" fill="#fff" stroke="${INK}" stroke-width="4"/><ellipse cx="32" cy="0" rx="13" ry="12" fill="#fff" stroke="${INK}" stroke-width="4"/>
<circle class="pu" cx="-26" cy="-11" r="7" fill="${INK}"/><circle class="pu" cx="38" cy="-5" r="7" fill="${INK}"/>
<path d="M-22 36Q2 28 30 44" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
<ellipse cx="-54" cy="26" rx="12" ry="7" fill="#F2A7A0" opacity=".6"/></g>
<path d="M118 172L-60 178" stroke="${INK}" stroke-width="62" stroke-linecap="round"/><path d="M118 172L-60 178" stroke="${TEAL}" stroke-width="50" stroke-linecap="round"/>`}
function thinkerHand(){// 🤔 pose (own drawing after the emoji): thumb up the cheek, long index angled up-right just under the mouth, 3 small curled-finger bumps, round fist. 5 fingers, no crease lines.
 const S=SKIN;return `<path d="M-78 192L-40 96" stroke="${INK}" stroke-width="58" stroke-linecap="round"/><path d="M-78 192L-40 96" stroke="${TEAL}" stroke-width="46" stroke-linecap="round"/>
<path transform="translate(-14 26)" d="M-36.0 -40.3 C-27.3 -40.3 -19.8 -29.1 -20.5 -16.7 C-21.1 -6.8 -23.6 0.6 -17.4 5.0 L54.9 -12.4 C67.3 -14.8 71.0 2.0 59.3 5.0 L5.6 19.9 C12.4 21.1 14.3 34.1 5.0 36.0 C12.4 37.8 13.6 50.9 3.7 52.1 C10.5 54.6 9.9 67.0 -1.2 67.6 L-24.8 70.1 C-47.1 71.3 -60.8 54.0 -58.3 32.9 C-56.4 18.0 -47.1 9.3 -39.7 0.6 C-41.7 -6.8 -44.3 -16.7 -47.9 -25.4 C-51.9 -35.5 -44.4 -41.3 -36.0 -40.3Z" fill="${S}" ${OL}/>`}
