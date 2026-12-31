// ===== BAAM ISO SOY "promo is over" 27/12/69 (21.6 s) — CoQ10-style captions / dark studio / zooms, new price drawings =====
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
const TR0=890/826;
function tub(w){const h=w*TR0;return `<image href="tub.png" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" style="filter:drop-shadow(0 0 2.5px rgba(255,255,255,.95)) drop-shadow(0 0 1px rgba(255,255,255,.8)) drop-shadow(0 22px 24px rgba(0,0,0,.6))"/>`}
let PID=0;
function strip(src,w,ar){const h=w*ar,id='st'+(PID++);return `<g ${SH}><clipPath id="${id}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16"/></clipPath><image href="${src}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="none" clip-path="url(#${id})"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16" fill="none" stroke="#fff" stroke-width="7"/></g>`}
const s1669=w=>strip('p1669.png',w,174/520);
const glow=(sc,x,y,r,c,o)=>A(sc,`<circle r="${r}" fill="${c||'rgba(246,150,30,.2)'}" style="filter:blur(28px)"/>`,{x,y,...o});
// price tag with a hole and string, pointing up
function tag(t,c,fg,w,fs){w=w||230;const h=w*.62;return `<g ${SH}><path d="M${-w*.32} ${-h*.62}H${w*.32}L${w/2} ${-h*.3}V${h*.5}Q${w/2} ${h*.62} ${w/2-16} ${h*.62}H${-w/2+16}Q${-w/2} ${h*.62} ${-w/2} ${h*.5}V${-h*.3}Z" fill="${c}" ${K6}/><circle cy="${-h*.38}" r="${w*.05}" fill="${INK}"/></g><text y="${h*.32}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs||w*.3}" fill="${fg||'#fff'}">${t}</text>`}
function basket(){return `<path d="M-30 -8L-14 -36M30 -8L14 -36" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-42 -10H42L32 32H-32Z" fill="${GLD}" ${K6}/><path d="M-16 0V22M0 0V22M16 0V22" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`}
function pill(t,bg,fg,fs,w){return `<g ${SH}><rect x="${-w/2}" y="${-fs*.85}" width="${w}" height="${fs*1.7}" rx="${fs*.85}" fill="${bg}" ${K6}/></g><text y="${fs*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${fg}">${t}</text>`}
function sign(t,c,fg){return `<rect x="-265" y="0" width="530" height="190" rx="26" fill="${c}" ${K6}/><rect x="-249" y="16" width="498" height="158" rx="16" fill="none" stroke="${fg}" stroke-width="5" opacity=".7"/><text y="126" text-anchor="middle" font-family="K" font-weight="900" font-size="88" fill="${fg}">${t}</text>`}
function calendar(w,h,title,fs){const c=w/7;let s=`<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="22" fill="${CRM}" ${K6}/><path d="M${-w/2} ${-h/2+98}V${-h/2+22}Q${-w/2} ${-h/2} ${-w/2+22} ${-h/2}H${w/2-22}Q${w/2} ${-h/2} ${w/2} ${-h/2+22}V${-h/2+98}Z" fill="${ORG}" ${K6}/></g>`;
 for(const x of [-w*.3,w*.3])s+=`<rect x="${x-9}" y="${-h/2-26}" width="18" height="50" rx="9" fill="#C9D2DE" stroke="${INK}" stroke-width="5"/>`;
 s+=`<text y="${-h/2+72}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs||60}" fill="${INK}">${title}</text>`;return s}
function fade(sc){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(11,12,15,var(--topk,.6)) 0,rgba(11,12,15,0) 12%,rgba(11,12,15,0) 77%,rgba(11,12,15,.93) 83%,rgba(11,12,15,1) 100%)';sc.el.insertBefore(d,sc.el.querySelector('.cap'))}

const card=(w,h,inner)=>`<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="${RED}" stroke-width="8"/></g>${inner}`;
