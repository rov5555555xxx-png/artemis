// ===== BAAM ISO SOY "bestseller 2026" 28/12/26 (47.1 s) — same dark studio as 2712, plus the user's own footage (27/11/26.mp4) =====
const VF={};for(const k in VI){VF[k]=[];for(let i=0;i<VI[k][0];i++){const m=new Image();m.src=`f/${k}/${String(i).padStart(3,'0')}.jpg`;VF[k].push(m)}}
// real footage as an item; o: x,y,w,h,t0,sp (speed),pp (ping-pong),rx,from
function vid(sc,k,o){const [n,sw,sh]=VI[k],w=o.w,h=o.h||w*sh/sw,q=1440/1080,it=A(sc,`<foreignObject x="${-w/2}" y="${-h/2}" width="${w}" height="${h}"><canvas xmlns="http://www.w3.org/1999/xhtml" width="${Math.round(w*q)}" height="${Math.round(h*q)}" style="width:${w}px;height:${h}px;display:block;border-radius:${o.rx||0}px"></canvas></foreignObject>${o.rx?`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${o.rx}" fill="none" stroke="#fff" stroke-width="9"/>`:''}`,o);
 const c=it.inner.querySelector('canvas'),g=c.getContext('2d');let last=-1;const f0=it.fn;
 it.fn=(i,t)=>{let f=Math.max(0,Math.floor((t-o.t0)*30*(o.sp||1)+(o.from||0)));if(o.pp){const m=2*(n-1);f%=m;if(f>=n)f=m-f}f=Math.min(n-1,f);
  if(f!==last&&VF[k][f].complete){const s=Math.max(w/sw,h/sh),cw=w/s,ch=h/s;g.drawImage(VF[k][f],(sw-cw)*(o.fx??.5),(sh-ch)*(o.fy??.5),cw,ch,0,0,c.width,c.height);last=f}if(f0)f0(i,t)};return it}
const full=(sc,k,o)=>vid(sc,k,{x:540,y:o.y||540,w:o.w||1080,...o});
function shade(sc){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(11,12,15,.55) 0,rgba(11,12,15,0) 26%,rgba(11,12,15,0) 63%,rgba(11,12,15,.9) 76%,rgba(11,12,15,1) 84%)';sc.el.insertBefore(d,sc.el.querySelector('.cap'))}
const pimg=(k,h)=>{const r={max:497/792,clear:498/792,zero:486/792,babe:717/792,casein:511/792,pea:817/792,plant:524/792,hydro:756/792,masssoy:788/792,ultra:738/792}[k];return `<image href="p/${k}.png" x="${-h*r/2}" y="${-h}" width="${h*r}" height="${h}" style="filter:drop-shadow(0 14px 14px rgba(0,0,0,.5))"/>`};
const crown=()=>`<g ${SH}><path d="M-92 44L-112 -48L-48 -4L0 -76L48 -4L112 -48L92 44Z" fill="${GLD}" ${K6}/><rect x="-94" y="36" width="188" height="30" rx="12" fill="${ORG}" ${K6}/><circle cx="-112" cy="-52" r="15" fill="#fff" ${K6}/><circle cy="-82" r="15" fill="#fff" ${K6}/><circle cx="112" cy="-52" r="15" fill="#fff" ${K6}/></g>`;
const coin=(r,t)=>`<g ${SH}><circle r="${r}" fill="${GLD}" ${K6}/><circle r="${r*.78}" fill="none" stroke="#B87512" stroke-width="5"/></g><text y="${r*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*(t.length>2?.8:1.0)}" fill="#7A4A12">${t}</text>`;
const burst=(sc,x,y,t0,r1,r2,c)=>{for(let i=0;i<10;i++){const a=i*.628,p=A(sc,`<path d="M0 0H32" stroke="${c||'#FFE27A'}" stroke-width="10" stroke-linecap="round"/>`,{x,y,r:a*57.3,at:t0,out:t0+.2});p.fn=(it,t)=>{const k=eOC(cl((t-t0)/.35));it.X=x+(r1+r2*k)*Math.cos(a);it.Y=y+(r1+r2*k)*Math.sin(a)}}};
const thump=(it,t,t0,a)=>{const k=t-t0;it.S=1+(k>0?(a||.08)*Math.exp(-k*5)*Math.cos(k*16):0)};

// ---------- glass + side-view scoop, filled with the real powder photo ----------
let GID=0;
function glassSvg(w,h){const id='gl'+(GID++),P=`M${-w/2} ${-h/2}L${-w*.39} ${h/2-22}Q${-w*.38} ${h/2} ${-w*.3} ${h/2}H${w*.3}Q${w*.38} ${h/2} ${w*.39} ${h/2-22}L${w/2} ${-h/2}`;
 return `<g ${SH}><clipPath id="${id}"><path d="${P}Z"/></clipPath><path d="${P}Z" fill="rgba(200,225,255,.13)"/><g clip-path="url(#${id})"><g class="pw"><image href="powder.jpg" x="${-w/2}" y="0" width="${w}" height="${w}" preserveAspectRatio="xMidYMid slice"/><image href="powder.jpg" x="${-w/2}" y="${w-2}" width="${w}" height="${w}"/></g><g class="lq"><rect x="${-w/2}" y="0" width="${w}" height="${h+40}" fill="#A9826C"/><rect x="${-w/2}" y="-6" width="${w}" height="34" rx="17" fill="#D9BFAE"/><circle cx="${-w*.2}" cy="12" r="9" fill="#EFDDD0"/><circle cx="${w*.12}" cy="8" r="12" fill="#EFDDD0"/><circle cx="${w*.27}" cy="15" r="7" fill="#EFDDD0"/></g></g><path d="M${-w*.37} ${-h*.36}L${-w*.3} ${h*.3}" stroke="#fff" stroke-width="${w*.05}" stroke-linecap="round" opacity=".5"/><path d="${P}" fill="none" stroke="${INK}" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/><path d="${P}" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/></g>`}
const setGlass=(it,h,pw,lq)=>{it.inner.querySelector('.pw').setAttribute('transform',`translate(0 ${h/2-h*pw})`);const l=it.inner.querySelector('.lq');l.setAttribute('transform',`translate(0 ${h/2-h*lq})`);l.setAttribute('opacity',lq>0?1:0)};
// handle to the left; dir -1 mirrors it
function scoopSvg(){const id='sp'+(GID++);return `<g ${SH}><path d="M-60 -34L-262 -58" stroke="${INK}" stroke-width="46" stroke-linecap="round"/><path d="M-60 -34L-262 -58" stroke="#FFD21F" stroke-width="32" stroke-linecap="round"/><path d="M-80 -44L-250 -64" stroke="#FFF0A0" stroke-width="7" stroke-linecap="round"/><g class="md"><clipPath id="${id}"><path d="M-82 -44C-70 -92 -34 -112 4 -110C44 -108 74 -86 82 -44Z"/></clipPath><image href="powder.jpg" x="-85" y="-130" width="170" height="170" clip-path="url(#${id})"/><path d="M-82 -44C-70 -92 -34 -112 4 -110C44 -108 74 -86 82 -44" fill="none" stroke="${INK}" stroke-width="6"/></g><path d="M-88 -48H88L74 46Q70 70 46 70H-46Q-70 70 -74 46Z" fill="#FFD21F" ${K6}/><path d="M-62 -30L-54 40" stroke="#FFF0A0" stroke-width="10" stroke-linecap="round"/></g>`}

const shelfRow=(sc,ks,y,h,s)=>ks.map(([k,x])=>A(sc,pimg(k,h),{x,y}));
const plank=(sc,y)=>A(sc,`<g ${SH}><rect x="-560" y="0" width="1120" height="26" rx="8" fill="#5A4024" ${K6}/></g>`,{x:540,y});
const dk=(sc,a)=>{const d=document.createElement('div');d.style.cssText=`position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(11,12,15,${a||.35}) 0,rgba(11,12,15,0) 22%,rgba(11,12,15,0) 62%,rgba(11,12,15,.88) 75%,rgba(11,12,15,1) 88%)`;sc.el.insertBefore(d,sc.el.querySelector('.cap'))};

const N=2.4;
// A shelf → light picks one → it jumps out
scene({s:0,e:N,cam:[[0,1,540,540],[N,1,540,540]],caps:[{at:-1,out:.95,html:`ตัวไหน${hy('ขายดีที่สุด')}?`,cls:'big'},{at:1.0,html:`${hy('ตัวนี้')}ครับ`,cls:'big'}],
 build(sc){glow(sc,540,400,420,'rgba(255,190,70,.42)').fn=(i,t)=>{i.O=cl((t-.9)/.2)};const k=t=>eOB(cl((t-.95)/.45)),dim=it=>it.fn=(i,t)=>{i.O=1-.8*cl((t-.7)/.3)};
  shelfRow(sc,[['max',110],['pea',290],['zero',480],['clear',650],['babe',815],['casein',985]],330,235).forEach(dim);plank(sc,330);
  shelfRow(sc,[['ultra',150],['plant',345]],690,250).forEach(dim);shelfRow(sc,[['masssoy',800]],690,230).forEach(dim);shelfRow(sc,[['hydro',975]],690,200).forEach(dim);plank(sc,690);
  const b=A(sc,tub(700),{x:560,y:565});b.fn=(i,t)=>{const q=k(t);i.S=.36+.64*q;i.X=572-32*q;i.Y=560-165*q;i.R=(1-q)*(t>.6?3*Math.sin(t*40):0)};fade(sc)}});
// C price question: scoop footage, huge number
scene({s:1*N,e:2*N,cam:[[1*N,1,540,540],[2*N,1,540,540]],caps:[{at:1*N-1,html:`โปรตีน ${hy('30 กรัม')}`,cls:'big'}],
 build(sc){const v=vid(sc,'scoop',{x:540,y:500,w:1240,h:1240,t0:1*N,sp:.4,pp:1});v.inner.style.filter='brightness(.78)';dk(sc,.5);
  A(sc,txt('ครั้งละ',104,'#fff',16),{x:540,y:210,out:1*N+1.25});const U=1*N+1.25;const b=A(sc,big('10 กว่าบาท?',150),{x:540,y:400,r:-3,out:U});b.fn=(i,t)=>{i.S=1+.16*Math.exp(-(t-1*N)*6)*Math.cos((t-1*N)*20)};A(sc,tub(700),{x:470,y:400,at:U,an:'stamp'});A(sc,tag('10 กว่าบาท',RED,'#fff',330,60),{x:880,y:250,at:U+.25,an:'pop',r:8})}});
// D podium: silhouettes left/right, ours on 1
scene({s:2*N,e:3*N,cam:[[2*N,1,540,540],[3*N,1.04,540,520]],caps:[{at:2*N-1,html:`ขายดีที่สุดของ${hy('ฟิตเวย์')}`,size:92}],
 build(sc){glow(sc,540,360,430,'rgba(255,190,70,.35)');const P=(x,w,h,n,c)=>A(sc,`<g ${SH}><rect x="${-w/2}" y="0" width="${w}" height="400" rx="16" fill="${c}" ${K6}/></g>${txt(n,130,'#fff',12,132)}`,{x,y:760-h});
  [['plant',190,645],['casein',890,685]].forEach(([k,x,y])=>{const q=A(sc,pimg(k,330),{x,y});q.inner.style.filter='brightness(0) drop-shadow(0 0 3px #aab4c4)'});
  P(190,330,115,'2','#4B5363');P(890,330,75,'3','#4B5363');P(540,400,165,'1',ORG);
  const b=A(sc,tub(530),{x:540,y:318});b.fn=(i,t)=>{const q=cl((t-2*N)/.25),a=t-2*N-.25;i.Y=318-70*(1-q)*(1-q);i.S=1+(a>0?.05*Math.exp(-a*8)*Math.cos(a*24):0)};fade(sc)}});
// E lid opens over powder (macro) then the whole tub
scene({s:3*N,e:4*N,cam:[[3*N,1,540,540],[4*N,1,540,540]],caps:[{at:3*N-1,html:`ขายดีที่สุดของ${hy('ฟิตเวย์')}`,size:92}],
 build(sc){const g=A(sc,`<g></g>`,{x:0,y:0});vid(sc,'lid',{x:540,y:430,w:1080,h:1080,t0:3*N,sp:1.4,from:5});dk(sc,.2);
  const b=A(sc,tub(720),{x:540,y:405,at:3*N+1.15,an:'stamp'})}});
