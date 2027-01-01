// ===== zinc x water kung fu, 01/01/27, 31.83 s =====
const chk=r=>`<circle r="${r}" fill="${GR2}" ${K6}/><path d="M${-r*.46} ${r*.04}L${-r*.14} ${r*.38}L${r*.5} ${-r*.36}" stroke="#fff" stroke-width="${r*.28}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const JR=810/434,CR=490/1339;
const jarI=w=>`<image href="jar.png" x="${-w/2}" y="${-w*JR/2}" width="${w}" height="${w*JR}" style="filter:drop-shadow(0 0 2.5px rgba(255,255,255,.9)) drop-shadow(0 20px 22px rgba(0,0,0,.6))"/>`;
const capI=w=>`<image href="realcap.png" x="${-w/2}" y="${-w*CR/2}" width="${w}" height="${w*CR}" style="filter:drop-shadow(0 0 2px rgba(255,255,255,.8)) drop-shadow(0 12px 12px rgba(0,0,0,.5))"/>`;
const T3=(x,y,s,h,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${h}</g>`;
const FL=835;
// beats: t, strength, feet x (dust) ; drive camera punch, shake, speed lines, dust
const HITS=[[.41,.7,0],[1.3,1,300],[3.06,.8,330],[4.5,.5],[5.12,.5],[10.24,.7,540],[10.54,.7,300],[10.84,.8,780],[11.45,.8,390],[11.92,.8,390],[12.27,.5],[14.12,.5],[17.88,.9,540],[18.86,.8,540],[20.4,.45],[20.8,.45],[21.2,.45],[22.52,.5],[26.92,.6,250],[27.37,.6,830],[27.62,.6,250],[28.02,.5],[30.1,1.1,285],[30.85,.7]].map(([t,a,x])=>({t,a,x}));
const dustS=(x,d,a)=>{if(d<=0||d>.6)return '';let s='';const k=d/.6,e=1-(1-k)**3;for(let i=0;i<8;i++){const sd=i%2?1:-1,n=i>>1;s+=`<circle cx="${x+sd*(95+n*16+e*(70+n*38)*a)}" cy="${FL-4-n*9-e*(16+n*15)}" r="${(11+n*3)*(1-k*.55)*a+3}" fill="#9C8467" opacity="${.5*(1-k)}"/>`}return s};
const hitK=(t,f)=>{let v=0;for(const h of HITS){const d=t-h.t;if(d>0&&d<.9)v+=f(h,d)}return v};
// camera: slow drift + punch + damped shake, always smooth
function camFx(sc,t){const k=(t-sc.s)/(sc.e-sc.s),dr=(SC.indexOf(sc)%2)?-1:1,on=(h)=>h.t>=sc.s-.01&&h.t<sc.e;
 const z=1.0+.03*(k*k*(3-2*Math.min(1,k)))+hitK(t,(h,d)=>on(h)?h.a*.04*(1-Math.exp(-45*d))*Math.exp(-6.5*d):0),sx=hitK(t,(h,d)=>on(h)?h.a*10*Math.sin(44*d)*Math.exp(-9*d):0),sy=hitK(t,(h,d)=>on(h)?h.a*7*Math.sin(57*d)*Math.exp(-10*d):0);
 return [z,540+dr*7*(k-.5)+sx,540+4*Math.sin(t*1.3)+sy,dr*.5*(k-.5)+hitK(t,(h,d)=>on(h)?h.a*.55*Math.sin(38*d)*Math.exp(-9*d):0)]}
// speed lines around the edge of the frame, never over the captions
function speedL(t){let s='';for(let n=0;n<HITS.length;n++){const h=HITS[n],d=t-h.t;if(d<=0||d>.3)continue;const k=d/.3;for(let i=0;i<30;i++){const r1=Math.abs(Math.sin(i*12.9+n*7.1)*43758.5)%1,a=i/30*6.283+r1*.16,R0=455+r1*120+k*170,R1=R0+240+r1*160,w=(3+r1*7)*h.a*(1-k);s+=`<path d="M${540+Math.cos(a)*R0} ${450+Math.sin(a)*R0}L${540+Math.cos(a-.006*w)*R1} ${450+Math.sin(a-.006*w)*R1}L${540+Math.cos(a+.006*w)*R1} ${450+Math.sin(a+.006*w)*R1}Z" fill="#FFF3D2" opacity="${.5*(1-k)}"/>`}}return s}

// backdrop: gold moon, hills, floor
function dojo(sc,o={}){const mx=o.mx||540,my=o.my||440,r=o.r||330,dr=(SC.indexOf(sc)%2)?-1:1,pk=t=>(t-sc.s)/(sc.e-sc.s)-.5;
 A(sc,`<circle cx="${mx}" cy="${my}" r="${r+40}" fill="rgba(246,195,67,.10)" style="filter:blur(30px)"/><circle cx="${mx}" cy="${my}" r="${r}" fill="${o.c||'#B98A35'}" opacity=".62"/><circle cx="${mx}" cy="${my}" r="${r-18}" fill="none" stroke="#FFE2A0" stroke-width="4" opacity=".35"/>`,{fn:(i,t)=>{i.X=dr*16*pk(t);i.Y=-10*pk(t)}});
 A(sc,`<path d="M-300 ${FL+30}V640Q-60 520 120 610Q300 500 470 620Q640 520 800 610Q1000 500 1380 640V${FL+30}Z" fill="#20232B" opacity=".75"/>`,{fn:(i,t)=>{i.X=-dr*26*pk(t)}});
 A(sc,`<path d="M-300 ${FL}V700Q-120 560 40 660Q150 560 300 690Q440 610 560 700Q700 590 820 680Q960 560 1100 670Q1240 600 1380 700V${FL}Z" fill="#171A20" opacity=".9"/>`,{fn:(i,t)=>{i.X=-dr*52*pk(t)}});
 A(sc,`<rect x="-300" y="${FL-8}" width="1700" height="500" fill="#3A2A20"/><path d="M-300 ${FL-8}H1400" stroke="#8A6234" stroke-width="7"/><path d="M-300 ${FL+40}H1400M-300 ${FL+100}H1400" stroke="#241912" stroke-width="5"/>`,{});
 DYN(sc,t=>HITS.filter(h=>h.x&&h.t>=sc.s&&h.t<sc.e).map(h=>dustS(h.x,t-h.t,h.a)).join(''))}
const big2={cls:'big'};
const vatN={n:0};
// water jar (ong) with a level window; lv 0..1
function vat(lv,t){const id='vt'+vatN.n++,y=150-250*lv;let w='';for(let i=0;i<=12;i++)w+=`L${-160+i*27} ${y+Math.sin(i*1.1+t*6)*6}`;
 return `<g ${SH}><path d="M-112 -170H112L124 -140Q206 -60 190 50Q176 150 112 180H-112Q-176 150 -190 50Q-206 -60 -124 -140Z" fill="#8C4A26" ${K6}/><rect x="-130" y="-196" width="260" height="42" rx="18" fill="#A85C30" ${K6}/></g><clipPath id="${id}"><path d="M-92 -118H92Q150 -50 140 46Q130 126 84 146H-84Q-130 126 -140 46Q-150 -50 -92 -118Z"/></clipPath><path d="M-92 -118H92Q150 -50 140 46Q130 126 84 146H-84Q-130 126 -140 46Q-150 -50 -92 -118Z" fill="#2A1710" stroke="${GD}" stroke-width="8"/><g clip-path="url(#${id})">${lv>0?`<path d="M-160 200${w}L170 200Z" fill="${WAT}"/><path d="M-160 200${w}L170 200Z" fill="none" stroke="${WSH}" stroke-width="8"/>`:''}</g><path d="M-96 -84Q-120 -30 -112 30" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".35"/>`}
const znB=r=>{const id='zg'+BG0++;return `<radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#C4CDD9"/><stop offset="1" stop-color="#7C8797"/></radialGradient><circle r="${r}" fill="url(#${id})" stroke="${INK}" stroke-width="${r*.12}"/><text y="${r*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r}" fill="${INK}">Zn</text>`};let BG0=0;
const bowl=`<path d="M-44 -16H44Q40 30 0 30Q-40 30 -44 -16Z" fill="#C9D2DE" ${K6}/><ellipse cy="-16" rx="44" ry="12" fill="#8D99A9" ${K6}/>`;
// hero in world: x, floor y, scale, flip
const HX=(x,y,s,P,o)=>`<g transform="translate(${x} ${y}) scale(${o&&o.flip?-s:s} ${s})">${hero(P,o)}</g>`;
const hW=(x,y,s,P,w,flip)=>{const h=handAt(P,w);return [x+(flip?-1:1)*h[0]*s,y+h[1]*s]};
// straight-ish jet from p to q with a wave
const strm=(f,w,k,t)=>{k=Math.max(.05,k);const e=f(k),e0=f(k-.04),g=Math.atan2(e[1]-e0[1],e[0]-e0[0])*57.3;const z=cl((k-.8)/.2);return ribbon(f,u=>w(u)*(1-(1-z)*Math.pow(Math.min(1,u/k),2.2))+1,k,t)+(z>0?`<g transform="translate(${e}) rotate(${g}) scale(${z})">${foam(0,0,w(k)*1.25,t)}</g>`:'')};
const jet=(p,q,w0,w1,k,t,amp=22)=>strm(u=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u+(Math.abs(q[0]-p[0])>Math.abs(q[1]-p[1])?Math.sin(u*9-t*13)*amp*u:0)],u=>w0+(w1-w0)*u*.75,k,t);
const arcW=(p,q,h,w0,w1,k,t)=>strm(u=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u-h*4*u*(1-u)],u=>w0+(w1-w0)*u*.6,k,t);
const puff=(x,y,r,o)=>`<g transform="translate(${x} ${y})" opacity="${o}"><path d="M${-r} ${r*.3}Q${-r*1.2} ${-r*.5} ${-r*.3} ${-r*.5}Q0 ${-r*1.1} ${r*.5} ${-r*.5}Q${r*1.3} ${-r*.3} ${r} ${r*.35}Q${r*.4} ${r*.75} 0 ${r*.45}Q${-r*.6} ${r*.8} ${-r} ${r*.3}Z" fill="#8E97A6" stroke="${INK}" stroke-width="6"/></g>`;
const flashR=(x,y,k,c='#FFE9B8')=>k<=0||k>=1?'':`<circle cx="${x}" cy="${y}" r="${60+k*420}" fill="none" stroke="${c}" stroke-width="${26*(1-k)}" opacity="${1-k}"/>`;
const lvPill=(t,c,w)=>pill(t,c,'#fff',46,w);

// 7 openings (t 0..1.06) for "โปรโมชั่นสำหรับคนชอบเล่นน้ำ"; all leave x>760 free for the jar. window.OPENV = 1..7
Object.assign(POSE,{aim:{L:6,H:2,la:[62,88],ra:[84,90],ll:[-26,-20],rl:[30,-4],dy:0},tip:{L:12,H:4,la:[96,92],ra:[112,98],ll:[-30,-30],rl:[36,-6],dy:0},
 hit:{L:-14,H:-10,la:[-118,-150],ra:[112,150],ll:[-22,-4],rl:[26,8],dy:0},sit:{L:0,H:0,la:[-112,-150],ra:[112,150],ll:[-82,64],rl:[82,-64],dy:0},
 ride:{L:-16,H:8,la:[-128,-160],ra:[120,155],ll:[76,84],rl:[86,92],dy:0},surf:{L:8,H:-4,la:[-100,-112],ra:[98,86],ll:[-44,6],rl:[52,-10],dy:0},
 tuck:{L:0,H:0,la:[-34,58],ra:[34,-58],ll:[-96,34],rl:[96,-34],dy:0},hose:{L:-8,H:4,la:[58,74],ra:[66,84],ll:[-34,-26],rl:[44,4],dy:0}});
const YS='#F3A93B',TS='#2BB3A3';
const gunS=`<g ${SH}><path d="M-34 -2H-2L-10 48H-38Z" fill="#F6961E" ${K6}/><path d="M-62 -34H96Q106 -34 106 -24V-8Q106 2 96 2H-50Q-66 2 -66 -14Z" fill="#35C46A" ${K6}/><rect x="104" y="-27" width="30" height="20" rx="6" fill="#F6961E" ${K6}/><rect x="-44" y="-84" width="96" height="50" rx="20" fill="#DDF3FF" ${K6}/><path d="M-38 -60H46V-54Q46 -38 30 -38H-24Q-38 -38 -38 -54Z" fill="${WAT}"/><path d="M28 2V26H58V2" fill="#F6961E" ${K6}/></g>`;
const buckS=`<g ${SH}><path d="M-74 -62H74L54 78H-54Z" fill="#4A7BE0" ${K6}/><path d="M-66 -24H66" stroke="#8FB2F5" stroke-width="10"/><ellipse cy="-62" rx="74" ry="20" fill="${WAT}" ${K6}/></g>`;
const dropsR=(x,y,r,t,n=8,v=1)=>Array.from({length:n},(_,i)=>{const q=(t*2.2*v+i*.37)%1,a=(-165+i*150/(n-1))*Math.PI/180;return `<g opacity="${cl((1-q)*3)}">${T3(x+Math.cos(a)*(r+q*130),y+Math.sin(a)*(r+q*120)+q*q*100,1,wdrop(10+i%3*4),a*57.3+90)}</g>`}).join('');
const hitS=(x,y,r,t)=>T3(x,y,1,splash(r,t))+dropsR(x,y,r*.7,t);
const pud=(x,w,y=FL)=>`<path d="M${x-w} ${y+10}Q${x-w*.5} ${y-16} ${x} ${y-6}Q${x+w*.6} ${y-18} ${x+w} ${y+10}Q${x+w*.3} ${y+34} ${x-w} ${y+10}Z" fill="${WAT}" ${K6}/>`;
const wave=(x,y,w,h,t)=>`<path d="M${x} ${y}Q${x+w*.2} ${y-h*1.1} ${x+w*.62} ${y-h}Q${x+w*.95} ${y-h*.92} ${x+w} ${y-h*.35}Q${x+w*1.04} ${y-h*.1} ${x+w*.9} ${y-h*.16+8*Math.sin(t*12)}Q${x+w*.97} ${y+h*.2} ${x+w*.83} ${y+h*.12}Q${x+w*.84} ${y+h*.45+8*Math.cos(t*11)} ${x+w*.7} ${y+h*.2}Q${x+w*.5} ${y-h*.2} ${x} ${y+h*.34}Z" fill="${WAT}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M${x+w*.16} ${y-h*.3}Q${x+w*.4} ${y-h*.86} ${x+w*.74} ${y-h*.66}M${x+w*.2} ${y-h*.04}Q${x+w*.42} ${y-h*.5} ${x+w*.76} ${y-h*.34}" stroke="${WSH}" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="90 30" stroke-dashoffset="${-t*420}"/>`;
// splash: pointed tongues of water curling outwards from a surface, loose drops above
const crown=(x,y,w,h,t)=>{const C=[-1,-.68,-.36,0,.36,.68,1],H=[.55,.9,.72,.62,.8,1,.5];let d=`M${x-w*.66} ${y+16}`;
 C.forEach((c,i)=>{const hh=h*H[i]*(1+.05*Math.sin(t*13+i*2)),b=x+c*w*.58,l=b-w*.1,rr=b+w*.1,tx=x+c*w*1.02+(c===0?w*.05:0),ty=y-hh;d+=`Q${l+c*w*.02} ${y-hh*.5} ${tx} ${ty}Q${rr+c*w*.14} ${y-hh*.52} ${rr} ${y-h*.16}`});
 return `<path d="${d}Q${x+w*.7} ${y} ${x+w*.66} ${y+16}Z" fill="${WAT}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`+[-.5,-.17,.2,.5].map(c=>`<path d="M${x+c*w*.9} ${y-h*.06}Q${x+c*w*.95} ${y-h*.24} ${x+c*w*1.1} ${y-h*.38}" stroke="${WSH}" stroke-width="${Math.min(11,h*.06)}" fill="none" stroke-linecap="round"/>`).join('')+C.map((c,i)=>i%2?T3(x+c*w*1.1,y-h*H[i]-18-8*Math.sin(t*9+i),1,wdrop(Math.min(13,h*.07)),c*35):'').join('')};
const poolB=(x,w)=>`<ellipse cx="${x}" cy="${FL-96}" rx="${w}" ry="${w*.19}" fill="${WAT}" ${K6}/>`;
const poolF=(x,w,c='#2BB3A3')=>`<g ${SH}><path d="M${x-w-10} ${FL-104}Q${x} ${FL-10} ${x+w+10} ${FL-104}L${x+w-10} ${FL-14}Q${x} ${FL+48} ${x-w+10} ${FL-14}Z" fill="${c}" ${K6}/><path d="M${x-w-8} ${FL-74}Q${x} ${FL+18} ${x+w+8} ${FL-74}" stroke="#FFD04A" stroke-width="20" fill="none"/></g>`;
const duck=`<path d="M-44 10Q-46 44 0 44Q48 44 50 2Q30 14 16 6Q24 -14 12 -28Q-4 -44 -24 -32Q-38 -20 -32 -2Q-44 0 -44 10Z" fill="#FFD04A" ${K6}/><path d="M-32 -16L-56 -10L-32 -4Z" fill="#F6961E" ${K6}/><circle cx="-14" cy="-18" r="5" fill="${INK}"/>`;
const onHead=(P,h)=>J=>`<g transform="translate(${J.hd}) rotate(${P.L*.55+P.H})">${h}</g>`;
const gog=`<path d="M-62 -26H62" stroke="${INK}" stroke-width="18"/><rect x="-44" y="-48" width="40" height="34" rx="14" fill="#9FE3FF" ${K6}/><rect x="4" y="-48" width="40" height="34" rx="14" fill="#9FE3FF" ${K6}/><path d="M-34 -38h12M14 -38h12" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
const helm=`<path d="M-74 -18Q-70 -96 0 -98Q70 -96 74 -18Q0 -46 -74 -18Z" fill="#E5483A" ${K6}/><path d="M-90 -14Q0 -52 90 -14Q0 -28 -90 -14Z" fill="#B9302A" ${K6}/><path d="M0 -92L20 -78V-58Q20 -44 0 -38Q-20 -44 -20 -58V-78Z" fill="#FFD04A" ${K6}/>`;
const OPN={
1:t=>{const s=1,P=POSE.aim,x=160,p=hW(x,FL,s,P,'hr'),fx=650;return pud(fx,105)+HX(fx+Math.sin(t*38)*3,FL,s,POSE.hit,{t,m:'yell',shirt:TS,flip:1})+ribbon(u=>[p[0]+122+(fx-50-p[0]-122)*u,p[1]-16-40*u*(1-u)+Math.sin(u*9-t*16)*5],u=>10+13*u,1,t)+hitS(fx-46,p[1]-12,60,t)+HX(x,FL,s,P,{t,m:'happy',shirt:YS})+T3(p[0]+12,p[1]-2,.8,gunS)},
2:t=>{const x=410,b=Math.sin(t*9)*6,P=POSE.sit;return poolB(x,300)+cres(x,FL-150,285,-172,-104,38,1,t)+cres(x,FL-150,285,-8,-76,38,1,t)+HX(x,FL-34+b,1.16,P,{t,m:'yell',shirt:YS,front:onHead(P,gog)})+poolF(x,300)+T3(x+210,FL-122+b,1,duck)},
3:t=>{const x=245+Math.sin(t*40)*4,s=1.12,P=mixP(POSE.hose,POSE.tip,.5+.5*Math.sin(t*6)),p=hW(x,FL,s,P,'hr'),g=-28-12*Math.sin(t*6);
  return `<g ${SH}><rect x="68" y="${FL-150}" width="76" height="150" rx="14" fill="#E5483A" ${K6}/><path d="M62 ${FL-150}Q106 ${FL-214} 150 ${FL-150}Z" fill="#E5483A" ${K6}/><circle cx="106" cy="${FL-92}" r="22" fill="#FFD04A" ${K6}/></g>`
  +(()=>{const a=g*Math.PI/180,nx=p[0]+44+Math.cos(a)*58,ny=p[1]-16+Math.sin(a)*58;return `<g transform="rotate(${(g+34)*.6} ${nx} ${ny})">${wave(nx-6,ny-4,385,300,t)}</g>`+dropsR(700,330,60,t,9)})()
  +`<path d="M128 ${FL-92}C190 ${FL+30} 330 ${FL+20} 300 ${FL-90}S${p[0]-130} ${p[1]+90} ${p[0]} ${p[1]}" stroke="${INK}" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M128 ${FL-92}C190 ${FL+30} 330 ${FL+20} 300 ${FL-90}S${p[0]-130} ${p[1]+90} ${p[0]} ${p[1]}" stroke="#F6C343" stroke-width="29" fill="none" stroke-linecap="round"/>`
  +HX(x,FL,s,P,{t,m:'yell',shirt:'#E5483A',front:onHead(P,helm)})+T3(p[0]+44,p[1]-16,1,`<path d="M-50 -20H24L62 -32V32L24 20H-50Z" fill="#C9D2DE" ${K6}/><path d="M24 -20V20" stroke="${INK}" stroke-width="6"/>`,g)},
4:t=>{const f=u=>{const a=[130,330],b=[300,350],c=[250,690],d=[560,700],q=1-u;return [0,1].map(i=>q*q*q*a[i]+3*q*q*u*b[i]+3*q*u*u*c[i]+u*u*u*d[i])},pth='M130 330C300 350 250 690 560 700',u=cl(.3+t*.75,0,.97),p=f(u),p2=f(u+.02),g=Math.atan2(p2[1]-p[1],p2[0]-p[0])*57.3,P=POSE.ride,sp=cl((t-.62)/.2);
  return `<path d="M120 340V${FL}M210 380V${FL}M300 560V${FL}" stroke="${INK}" stroke-width="28"/><path d="M120 340V${FL}M210 380V${FL}M300 560V${FL}M120 480L210 480M120 620L300 620" stroke="#C9D2DE" stroke-width="15"/>`
  +`<path d="${pth}" stroke="${INK}" stroke-width="92" fill="none" stroke-linecap="round"/><path d="${pth}" stroke="#4A7BE0" stroke-width="78" fill="none" stroke-linecap="round"/><path d="${pth}" stroke="${WAT}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="${pth}" stroke="${WSH}" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="50 40" stroke-dashoffset="${-t*500}"/>`
  +poolB(560,190)+crown(590,FL-90,190*(.7+.3*sp),170+170*sp,t)+T3(p[0],p[1]+16,1,`<g transform="rotate(${g*.5-6})"><g transform="translate(-26 6) scale(.98)">${hero(P,{t,m:'yell',shirt:YS,front:onHead(P,gog)})}</g></g>`)+dropsR(p[0]+60,p[1]-10,40,t,6)+poolF(560,190)},
5:t=>{const b=Math.sin(t*6)*12,P=POSE.surf,x=505+t*40,y=705+b;
  return `<path d="M40 ${FL+6}C50 560 70 250 330 210C500 190 620 270 610 380Q590 350 560 372Q556 330 520 352Q500 312 462 342Q430 320 412 366C350 420 360 560 470 660Q600 760 750 ${FL+6}Z" fill="${WAT}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><g stroke="${WSH}" stroke-width="15" fill="none" stroke-linecap="round" stroke-dasharray="120 46" stroke-dashoffset="${t*420}"><path d="M110 800C120 560 150 320 340 270Q420 250 500 280"/><path d="M190 810C190 620 210 420 330 340"/><path d="M280 815C270 700 280 560 320 480"/><path d="M390 815C370 760 350 700 356 640"/></g>`+dropsR(560,340,50,t,8)+dropsR(300,205,20,t+.3,7)
  +T3(x,y,1,`<g transform="rotate(${14+Math.sin(t*6)*5})"><path d="M-190 6Q-120 -24 60 -20Q170 -16 215 -30Q190 18 60 26Q-110 32 -190 6Z" fill="#E5483A" ${K6}/><path d="M-130 2Q20 -8 170 -10" stroke="#FFD04A" stroke-width="10" fill="none" stroke-linecap="round"/>${T3(0,-8,.92,hero(P,{t,m:'happy',shirt:YS}))}</g>`)+dropsR(x-165,y+30,26,t,8)},
6:t=>{const b=Math.sin(t*26)*3,P=mixP(POSE.tip,POSE.throwA,cl(Math.sin(t*6)*-.12)),p=hW(345,640+b,.92,P,'hr');
  return HX(160,640+b,.92,POSE.hit,{t,m:'happy',shirt:TS,front:onHead(POSE.hit,gog)})+wave(p[0]+52,p[1]-20,300,170,t)+HX(345,640+b,.92,P,{t,m:'yell',shirt:YS})+T3(p[0]+18,p[1]-18,.8,buckS,72)+dropsR(690,380,40,t,8)
  +T3(255,600+b,1,`<path d="M-62 -60H62L54 70H-54Z" fill="#4A7BE0" ${K6}/><ellipse cy="-60" rx="62" ry="17" fill="${WAT}" ${K6}/>`)
  +`<g transform="translate(0 ${b})" ${SH}><path d="M470 620V520Q472 496 498 496H590Q612 496 624 516L664 600Q738 606 744 650V752H470Z" fill="#E5483A" ${K6}/><path d="M506 600V528H584Q594 528 600 538L630 600Z" fill="#CFEFFF" ${K6}/><path d="M52 612H478V752H52Z" fill="#E5483A" ${K6}/><path d="M52 640H478" stroke="#B9302A" stroke-width="10"/><rect x="40" y="598" width="446" height="26" rx="10" fill="#FF7A6B" ${K6}/><circle cx="728" cy="668" r="16" fill="#FFE27A" ${K6}/></g>`
  +[170,620].map(x=>`<g transform="translate(${x} ${FL-62}) rotate(${t*500})"><circle r="62" fill="#22252B" ${K6}/><circle r="28" fill="#C9D2DE" ${K6}/><path d="M-22 0H22M0 -22V22" stroke="${INK}" stroke-width="6"/></g>`).join('')+pud(170,120)+pud(620,120)+dropsR(95,FL-10,20,t,6)+dropsR(545,FL-10,20,t+.3,6)},
7:t=>{const x=450,k=t<.34?0:1,P=t<.34?POSE.tuck:POSE.sit,y=520+760*t*t*1.6,q=eOC(cl((t-.3)/.3));
  return `<g ${SH}><path d="M92 430V${FL}M150 430V${FL}M92 520H150M92 610H150M92 700H150" stroke="${INK}" stroke-width="26"/><path d="M92 430V${FL}M150 430V${FL}M92 520H150M92 610H150M92 700H150" stroke="#C9D2DE" stroke-width="14"/><rect x="60" y="404" width="250" height="30" rx="12" fill="#4A7BE0" ${K6} transform="rotate(${Math.sin(t*30)*3*(1-t)} 90 420)"/></g>`
  +poolB(x,300)+(k?crown(x,FL-86,300*q,480*q,t)+HX(x,FL-34,1.16,P,{t,m:'happy',shirt:YS,front:onHead(P,gog)})+dropsR(x,FL-420,110,t,10):crown(x,FL-86,150,90,t)+`<g stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8">${[-120,-60,60,120].map(d=>`<path d="M${x+d} ${y-330}V${y-400}"/>`).join('')}</g>`+HX(x,y,1.1,P,{t,m:'yell',shirt:YS,front:onHead(P,gog)}))+poolF(x,300)}
};
// openings 8..14: the joke is in the situation and the words, never in a body or an act
Object.assign(POSE,{sneak:{L:16,H:6,la:[-46,-118],ra:[50,118],ll:[-40,-62],rl:[58,-22],dy:0},sneak2:{L:14,H:4,la:[-50,-124],ra:[46,112],ll:[-16,-44],rl:[40,10],dy:0},talk:{L:4,H:-3,la:[-22,-8],ra:[58,128],ll:[-12,-4],rl:[12,4],dy:0},proud:{L:-5,H:-8,la:[-58,48],ra:[58,-48],ll:[-18,-6],rl:[18,6],dy:0}});
const Tx=(x,y,fs,c,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="K" font-weight="900" font-size="${fs}" fill="${c}">${t}</text>`;
const bub=(x,y,w,lines,o={})=>{const fs=o.fs||50,h=lines.length*fs*1.25+34,c=o.c||'#fff',d=o.d||1,tx=x+(o.tx||0);return `<g ${SH}><path d="M${tx-22} ${y+h/2-10}L${tx+d*34} ${y+h/2+46}L${tx+26} ${y+h/2-10}Z" fill="${c}" ${K6}/><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="34" fill="${c}" ${K6}/><path d="M${tx-18} ${y+h/2-7}H${tx+22}" stroke="${c}" stroke-width="12"/></g>`+lines.map((l,i)=>Tx(x,y-h/2+17+fs*(1+i*1.25),fs,o.f||INK,l)).join('')};
const soap=(x,y,w,t,n=9)=>Array.from({length:n},(_,i)=>{const q=(t*.5+i*.271)%1,r=12+i%4*7;return `<g opacity="${cl((1-q)*3)*cl(q*8)}" transform="translate(${x+((i*67)%w)-w/2+Math.sin(t*4+i)*10} ${y-q*330})"><circle r="${r}" fill="rgba(200,235,255,.35)" stroke="#DDF3FF" stroke-width="4"/><path d="M${-r*.5} ${-r*.2}Q${-r*.4} ${-r*.6} 0 ${-r*.6}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>`}).join('');
const popIn=(t,t0,x,y,h)=>{const k=t0<=0?1:eOB(cl((t-t0)/.25));return k<=0?'':`<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${h}</g>`};
Object.assign(OPN,{
8:t=>{const sh=Math.sin(t*34)*3*(Math.sin(t*6)>0?1:.2),P=POSE.look;return `<g transform="translate(${sh} 0)" ${SH}><rect x="330" y="205" width="380" height="${FL-205}" rx="10" fill="#6B3F22" ${K6}/><rect x="358" y="234" width="324" height="${FL-234}" fill="#A8683A" ${K6}/><rect x="392" y="610" width="256" height="180" rx="10" fill="#8F5630" ${K6}/><circle cx="650" cy="570" r="17" fill="${GD}" ${K6}/></g>`
  +T3(520+sh,400,1,`<path d="M-90 -92L0 -150L90 -92" stroke="#fff" stroke-width="6" fill="none"/><circle cy="-150" r="9" fill="${GD}" ${K6}/><g ${SH}><rect x="-178" y="-92" width="356" height="200" rx="22" fill="#E02A30" stroke="#fff" stroke-width="9"/></g>${Tx(0,-10,64,'#fff','ห้ามรบกวน')}${Tx(0,68,56,'#FFE27A','กำลังเล่นน้ำ')}`,-3+Math.sin(t*9)*2)
  +soap(520,330,400,t,10)+HX(170,FL,.98,P,{t,m:'shock',shirt:TS})+T3(655,FL-38,.95,duck)},
9:t=>{const s=Math.sin(t*9),P=mixP(POSE.sneak,POSE.sneak2,.5+.5*s),x=430+t*70,p=hW(x,FL,1.12,P,'hr');return `<g ${SH}><rect x="60" y="215" width="270" height="130" rx="24" fill="#14161C" stroke="#fff" stroke-width="8"/></g>${Tx(195,309,90,'#FF6B6E','02:00')}`
  +`<g ${SH}><path d="M52 ${FL}V610H82V${FL}M330 ${FL}V720" stroke="#6B3F22" stroke-width="24" fill="none"/><rect x="66" y="720" width="276" height="74" rx="18" fill="#fff" ${K6}/><path d="M92 722Q110 660 180 672Q300 650 340 722V760H92Z" fill="#4A7BE0" ${K6}/></g>`
  +T3(560,262,1,`<g ${SH}><path d="M-192 -52H192V52H-192Z" fill="${GD}" ${K6}/></g>${Tx(0,20,56,INK,'แอบไปเล่นน้ำ')}`,-2)
  +HX(x,FL,1.12,P,{t,m:'happy',shirt:YS,front:onHead(P,gog)})+T3(p[0]+16,p[1]-30,.9,duck)},
10:t=>{const n=Math.min(20,12+Math.floor(t*10)),P=POSE.proud;let g='';for(let i=0;i<20;i++){const c=i%5,r=Math.floor(i/5),X=-170+c*85,Y=-62+r*80;g+=`<rect x="${X-37}" y="${Y-35}" width="74" height="70" rx="10" fill="#fff" stroke="#D9CDB4" stroke-width="4"/>`+(i<n?T3(X,Y+6,i===n-1?1.15:1,wdrop(20),0):'')}
  return T3(500,505,1,calendar(480,490,'เล่นน้ำทุกวัน!',58)+`<g transform="translate(0 15)">${g}</g>`,2)+HX(168,FL,1.02,P,{t,m:'happy',shirt:YS,front:onHead(P,gog)})},
11:t=>{const P=POSE.look,w=Math.sin(t*30)*3;return T3(545,545,1,`<g ${SH}><path d="M-205 -310H205V255L170 225L136 255L102 225L68 255L34 225L0 255L-34 225L-68 255L-102 225L-136 255L-170 225L-205 255Z" fill="#fff" ${K6}/></g><path d="M-205 -310H205V-215H-205Z" fill="#4A7BE0" ${K6}/>${Tx(0,-242,60,'#fff','บิลค่าน้ำ')}${Tx(-180,-140,44,INK,'เล่นน้ำ','start')}${Tx(180,-140,44,INK,'วันละ 3 รอบ','end')}${Tx(-180,-70,44,INK,'เดือนนี้','start')}${Tx(180,-70,44,INK,'ครบทุกวัน','end')}<path d="M-180 -38H180" stroke="#B9C0CC" stroke-width="5" stroke-dasharray="14 10"/><g transform="rotate(${-7+w*.5} 0 80)"><rect x="-172" y="10" width="344" height="130" rx="18" fill="none" stroke="#E02A30" stroke-width="10"/>${Tx(0,104,82,'#E02A30','เกินต้าน!')}</g>`,2)+HX(165+w,FL,1.06,P,{t,m:'shock',shirt:YS,front:onHead(P,gog)})+dropsR(165,330,40,t,6)},
12:t=>{const A1=mixP(POSE.stand,POSE.talk,.7+.3*Math.sin(t*9)),B1=POSE.proud;return HX(205,FL,1,A1,{t,m:t<.5?'happy':'shock',shirt:TS})+HX(600,FL,1,B1,{t,m:'happy',shirt:YS,flip:1,front:onHead(B1,gog)})+bub(250,238,390,['เล่นน้ำ','วันละกี่รอบ?'],{fs:56,tx:-50,d:-.2})+popIn(t,0,610,290,bub(620,290,262,['3 รอบ!'],{fs:72,c:'#FFD04A',tx:-10,d:.1}))},
13:t=>{const P=POSE.hit;const msg=(y,w,r,c,tx,f)=>`<rect x="${r?178-w:-178}" y="${y}" width="${w}" height="82" rx="30" fill="${c}" ${K6}/>${Tx(r?178-w/2:-178+w/2,y+57,44,f||INK,tx)}`;
  return T3(530,520,1,`<g ${SH}><rect x="-212" y="-318" width="424" height="630" rx="54" fill="#14161C" stroke="#C9D2DE" stroke-width="10"/></g><rect x="-194" y="-298" width="388" height="590" rx="40" fill="#2A3347"/><rect x="-194" y="-298" width="388" height="96" rx="40" fill="#3B4763"/><circle cx="-140" cy="-250" r="30" fill="#F28DB2" ${K6}/>${Tx(-94,-234,44,'#fff','ที่รัก','start')}<circle cx="150" cy="-250" r="10" fill="#35C46A"/>`
  +msg(-172,286,0,'#fff','คืนนี้ว่างไหม')+msg(-66,312,1,'#8BE08F','ว่าง ทำไมหรอ')+popIn(t,0,-20,80,msg(40,322,0,'#fff','มาเล่นน้ำกัน'))+popIn(t,.5,60,190,msg(146,250,1,'#8BE08F','3 รอบนะ!')),3)+HX(182,FL-Math.abs(Math.sin(t*9))*26,.9,P,{t,m:'happy',shirt:YS,front:onHead(P,gog)})},
14:t=>{const P=mixP(POSE.cheer,POSE.palmUp,.3+.3*Math.sin(t*10)),y=650;let cf='';for(let i=0;i<22;i++){const q=(t*.5+i*.137)%1;cf+=`<rect x="${70+(i*97)%660}" y="${180+q*600}" width="16" height="24" rx="4" fill="${['#FFD04A','#E5483A','#2BB3A3','#fff'][i%4]}" transform="rotate(${t*200+i*40} ${78+(i*97)%660} ${192+q*600})" opacity="${cl((1-q)*3)}"/>`}
  return cf+`<g ${SH}><rect x="90" y="742" width="200" height="${FL-742}" fill="#C9D2DE" ${K6}/><rect x="510" y="762" width="200" height="${FL-762}" fill="#C98B52" ${K6}/><rect x="285" y="${y}" width="230" height="${FL-y}" fill="${GD}" ${K6}/></g>${Tx(400,785,130,INK,'1')}${Tx(190,812,66,INK,'2')}${Tx(610,822,62,INK,'3')}`
  +HX(400,y+4,.88,P,{t,m:'yell',shirt:YS,front:J=>onHead(P,gog)(J)+`<path d="M${J.ch[0]-34} ${J.ch[1]-14}L${J.ch[0]} ${J.ch[1]+50}L${J.ch[0]+34} ${J.ch[1]-14}" stroke="#E5483A" stroke-width="13" fill="none"/><circle cx="${J.ch[0]}" cy="${J.ch[1]+66}" r="25" fill="#FFD04A" ${K6}/>`})+T3(190,690,1,duck)+T3(610,692,.9,buckS)
  +T3(400,190,1,`<g ${SH}><path d="M-330 -52H330L300 0L330 52H-330L-300 0Z" fill="#E02A30" ${K6}/></g>${Tx(0,22,62,'#fff','แชมป์เล่นน้ำ 3 ปีซ้อน')}`)}
});
// openings 15..18: one man, the state he is in after playing water all day; no words in the picture, no liquid on him but sweat
Object.assign(POSE,{lean:{L:-13,H:12,la:[-34,-18],ra:[24,10],ll:[-20,14],rl:[22,-14],dy:0},old:{L:36,H:-14,la:[-62,58],ra:[22,46],ll:[-16,16],rl:[26,-10],dy:0},flat:{L:0,H:0,la:[-9,-4],ra:[24,40],ll:[-7,-3],rl:[8,5],dy:0},wrap:{L:0,H:9,la:[-26,52],ra:[26,-52],ll:[-82,64],rl:[82,-64],dy:0}});
const sweat=(x,y,t,n=3)=>Array.from({length:n},(_,i)=>{const q=(t*1.3+i/n)%1,sd=i%2?1:-1;return `<g transform="translate(${x+sd*(74+q*34)} ${y-20+i*16+q*46})" opacity="${cl((1-q)*3)}"><path d="M0 -15Q12 2 0 10Q-12 2 0 -15Z" fill="#9FDCFF" stroke="${INK}" stroke-width="4"/></g>`}).join('');
const buckE=`<g ${SH}><path d="M-74 -62H74L54 78H-54Z" fill="#4A7BE0" ${K6}/><path d="M-66 -24H66" stroke="#8FB2F5" stroke-width="10"/><ellipse cy="-62" rx="74" ry="20" fill="#20345F" ${K6}/></g>`;
const steam=(x,y,w,t,n=6)=>Array.from({length:n},(_,i)=>{const q=(t*.55+i*.37)%1;return `<circle cx="${x+((i*83)%w)-w/2+Math.sin(t*3+i)*14}" cy="${y-q*300}" r="${26+q*44}" fill="#DCE3EC" opacity="${.42*Math.sin(Math.PI*q)}"/>`}).join('');
const headOf=(P,x,y,s)=>{const J=joints(P);return [x+J.hd[0]*s,y+(J.hd[1]+J.oy)*s]};
Object.assign(OPN,{
15:t=>{const k=Math.sin(t*46)*3,P=mixP(POSE.lean,{...POSE.lean,ll:[-30,26],rl:[32,-26]},.5+.5*Math.sin(t*40)),x=430,hd=headOf(P,x,FL,1.12),p=hW(x,FL,1.12,P,'hr');
  return `<g ${SH}><rect x="215" y="205" width="400" height="${FL-205}" rx="10" fill="#6B3F22" ${K6}/><rect x="245" y="235" width="340" height="${FL-235}" fill="#F7D58A" ${K6}/></g><path d="M215 235L96 285V${FL+10}L215 ${FL}Z" fill="#A8683A" ${K6}/><path d="M192 330L122 355V540L192 530ZM192 590L122 602V770L192 768Z" fill="#8F5630" ${K6}/><circle cx="116" cy="566" r="13" fill="${GD}" ${K6}/>`
  +HX(x+k*.4,FL,1.12,P,{t,m:'tired',shirt:YS,front:onHead(P,gog)})+sweat(hd[0],hd[1],t,4)+T3(690,FL-38,.95,duck)},
16:t=>{const br=1+.02*Math.sin(t*7),q=.5+.5*Math.sin(t*3),gy=330-t*50,G=mixP(POSE.cheer,POSE.palmUp,.5);return T3(640,FL-44,.95,buckE,104)
  +T3(105,FL-50,1,`<g transform="rotate(90) scale(${br} 1)">${hero(POSE.flat,{t:0,m:'tired',shirt:YS,front:onHead(POSE.flat,gog)})}</g>`)
  +T3(300,FL-112+Math.sin(t*7)*3,.9,duck)
  +`<g opacity=".72" transform="translate(${420+Math.sin(t*5)*10} ${gy+230}) scale(.72)">${hero({...POSE.hit,L:0,H:0,ll:[-6,-3],rl:[6,3]},{t,m:'calm',shirt:'#EAF6FF',front:onHead({L:0,H:0},gog)})}</g><ellipse cx="${420+Math.sin(t*5)*10}" cy="${gy-118}" rx="58" ry="14" fill="none" stroke="#FFD04A" stroke-width="11"/>`},
17:t=>{const w=.5+.5*Math.sin(t*9),P=mixP(POSE.old,{...POSE.old,ll:[-24,8],rl:[14,-4],L:39},w),x=330+t*26,hd=headOf(P,x,FL,1.14),p=hW(x,FL,1.14,P,'hr'),sh=Math.sin(t*44)*3;
  return HX(x,FL,1.14,P,{t,m:'tired',shirt:YS,front:onHead(P,gog)})+`<path d="M${p[0]-22} ${p[1]-10}Q${p[0]+4} ${p[1]-42} ${p[0]+26} ${p[1]-10}L${p[0]+34+sh} ${FL+2}" stroke="${INK}" stroke-width="27" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${p[0]-22} ${p[1]-10}Q${p[0]+4} ${p[1]-42} ${p[0]+26} ${p[1]-10}L${p[0]+34+sh} ${FL+2}" stroke="#A8683A" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`+sweat(hd[0],hd[1],t,4)
  +T3(140,FL-76,.95,buckE,-4)+T3(140,FL-165,.9,duck)},
18:t=>{const x=400,y=FL-4,sh=Math.sin(t*50)*2.5,P=POSE.wrap,s=1.3,hd=headOf(P,x,y,s);return [[120,FL-76,0],[690,FL-70,0],[130,FL-196,4],[250,FL-62,98],[655,FL-196,-5],[120,FL-318,-3]].map(([a,b,r])=>T3(a,b,.86,buckE,r)).join('')
  +`<g transform="translate(${sh} 0)">`+HX(x,y,s,P,{t:0,m:'tired',shirt:YS,front:onHead(P,gog)})+`<path d="M${x-62} ${hd[1]+92}Q${x-190} ${hd[1]+130} ${x-206} ${FL-6}Q${x} ${FL+34} ${x+206} ${FL-6}Q${x+190} ${hd[1]+130} ${x+62} ${hd[1]+92}Q${x} ${hd[1]+142} ${x-62} ${hd[1]+92}Z" fill="#E5483A" ${K6}/><path d="M${x-20} ${hd[1]+124}Q${x-34} ${hd[1]+230} ${x-10} ${FL+6}M${x-120} ${hd[1]+170}Q${x-140} ${FL-90} ${x-130} ${FL-4}M${x+120} ${hd[1]+170}Q${x+140} ${FL-90} ${x+130} ${FL-4}" stroke="#B9302A" stroke-width="8" fill="none" stroke-linecap="round"/></g>`+sweat(hd[0],hd[1]-10,t,3)+T3(x+150,FL-22,.9,duck)}
});
// 19: the v1 opening (bowl of water)
OPN[19]=t=>{const x=300,s=1.3,P=poseAt([[0,'throwB'],[.42,'throwA'],[.68,'throwB']],t),p=hW(x,FL,s,P,'hr'),t0=t<.55?-.3:.8,k=cl((t-t0)/.16);let h='';
 if(t<.42||t>.8)h+=arcW([p[0]+40,p[1]-10],[850,430],130,24,74,k,t)+sprayS(t,t0+.1,850,420,16,420,-60,170,900,.9);
 return h+HX(x,FL,s,P,{t,m:'yell',shirt:YS})+T3(p[0]+26,p[1],1,bowl,t<.42||t>.68?70:-10)};
// openings 20..26: one clean milky drop falls -> touches -> ordinary man becomes the master (costume, aura, water whirl) before the palm shot
Object.assign(POSE,{bow2:{L:4,H:10,la:[-34,20],ra:[120,166],ll:[-46,2],rl:[46,-2],dy:0},up1:{L:-4,H:-16,la:[-30,20],ra:[152,168],ll:[-14,-4],rl:[16,4],dy:0},cup:{L:-3,H:-4,la:[46,112],ra:[62,104],ll:[-12,-4],rl:[14,4],dy:0},arms:{L:0,H:0,la:[-88,-96],ra:[88,96],ll:[-50,2],rl:[50,-2],dy:0},umb:{L:0,H:-4,la:[-28,-8],ra:[62,150],ll:[-10,-4],rl:[12,4],dy:0}});
const HIT=.46,inW=t=>Math.pow(cl(t/HIT),1.7);
const fallD=(x,y0,y1,r,t)=>{const k=inW(t),y=y0+(y1-y0)*k;return t>HIT?'':`<g stroke="#F6F0E4" stroke-linecap="round" opacity=".55"><path d="M${x} ${y-r*1.9}V${y-r*2.6-k*90}" stroke-width="10"/><path d="M${x-r*.6} ${y-r*1.3}V${y-r*1.7-k*70}" stroke-width="7"/><path d="M${x+r*.6} ${y-r*1.3}V${y-r*1.7-k*70}" stroke-width="7"/></g><g transform="translate(${x} ${y}) scale(${1-.1*k} ${1+.12*k})">${wdrop(r)}</g>`};
const rays=(x,y,t,d=.5)=>{const k=(t-HIT)/d;if(k<=0||k>=1)return '';let s='';for(let i=0;i<16;i++){const a=i/16*6.283+.1,r0=120+k*230,r1=r0+150*(1-k)+30;s+=`<path d="M${x+Math.cos(a)*r0} ${y+Math.sin(a)*r0}L${x+Math.cos(a)*r1} ${y+Math.sin(a)*r1}" stroke="${i%2?'#FFD04A':'#FFF6DE'}" stroke-width="${18*(1-k)+4}" stroke-linecap="round"/>`}return s+`<circle cx="${x}" cy="${y}" r="${230+k*260}" fill="none" stroke="#FFF6DE" stroke-width="${20*(1-k)}" opacity="${1-k}"/>`};
const whirl=(x,t)=>{const k=cl((t-HIT)/.3),f=0;return k<=0?['','']:[cres(x,FL-60,230,180,350,22*k,k,t,.3),cres(x,FL-60,230,10,170,24*k,k,t,.3)]};
// after the hit: white pop, then the master, gliding to the exact spot of the next shot
const MST=(t,x0,s0,o={})=>{const k=eIO(cl((t-HIT-.06)/.5)),x=x0+(300-x0)*k,s=s0+(1.3-s0)*k,P=mixP(POSE[o.from||'arms'],POSE.charge,eIO(cl((t-HIT-.14)/.42))),[b,f]=whirl(x,t),w=cl(1-(t-HIT)/.16),cy=FL-250*s;
 return rays(x,cy,t)+[1,.88,.76,.64,.52].map(q=>`<ellipse cx="${x}" cy="${cy+20}" rx="${230*s*q}" ry="${290*s*q}" fill="#FFE7A0" opacity="${.13*cl((1.02-t)/.3)}"/>`).join('')+'\u0001'+HX(x,FL,s,P,{kf:1,t,m:'yell',hands:'palm'})+'\u0002'+f+(w>0?`<ellipse cx="${x}" cy="${cy}" rx="${210*s}" ry="${260*s}" fill="#FFFDF6" opacity="${w*.95}"/>`:'')};
const leafB=`<path d="M-250 -30Q-150 -120 10 -92Q130 -74 190 6Q60 44 -70 34Q-190 24 -250 -30Z" fill="#35A55B" ${K6}/><path d="M-226 -32Q-40 -54 176 4M-120 -46L-90 20M-20 -42L10 28M70 -24L96 18M-90 -46L-40 -92M10 -40L60 -78" stroke="#1F7A40" stroke-width="7" fill="none" stroke-linecap="round"/>`;
const tapB=`<path d="M-330 -34H-30Q46 -34 46 40V62H-14V44Q-14 26 -34 26H-330Z" fill="#C9D2DE" ${K6}/><path d="M-26 62H58V86H-26Z" fill="#AEB9C8" ${K6}/><path d="M-120 -34V-76M-178 -84H-62" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M-120 -34V-76" stroke="#AEB9C8" stroke-width="20"/><path d="M-178 -84H-62" stroke="#E5483A" stroke-width="22" stroke-linecap="round"/>`;
const cloudB=`<path d="M-250 40Q-310 30 -296 -24Q-286 -70 -226 -66Q-206 -130 -130 -118Q-80 -172 0 -138Q70 -164 112 -108Q190 -122 212 -60Q280 -56 276 -4Q272 40 220 40Z" fill="#DDE3EC" ${K6}/><path d="M-210 10H190" stroke="#B4BECD" stroke-width="12" stroke-linecap="round"/>`;
const umbB=`<path d="M0 -130V150" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M0 -130V150" stroke="#C98B52" stroke-width="10" stroke-linecap="round"/><path d="M-210 0Q-190 -150 0 -158Q190 -150 210 0Q175 -34 140 0Q105 -34 70 0Q35 -34 0 0Q-35 -34 -70 0Q-105 -34 -140 0Q-175 -34 -210 0Z" fill="#E5483A" ${K6}/><path d="M-70 0Q-60 -110 0 -158Q60 -110 70 0" stroke="${INK}" stroke-width="5" fill="none"/>`;
Object.assign(OPN,{
20:t=>{const x=330,s=1,P=POSE.up1,p=hW(x,FL,s,P,'hr');return t>HIT?sprayS(t,HIT,p[0],p[1]-20,14,420,-90,170,900,.6)+MST(t,x,s,{from:'palmUp'}):HX(x,FL,s,P,{t,m:'shock',shirt:YS,hands:'palm'})+fallD(p[0]+4,p[1]-205,p[1]-52,56,t)},
21:t=>{const x=250,s=1.15,dx=570;if(t<HIT)return pud(dx,110)+HX(x,FL,s,mixP(POSE.look,POSE.arms,.38*eIO(cl((t-.2)/.26))),{t,m:'shock',shirt:YS})+fallD(dx,390,FL-70,84,t);const k=(t-HIT)/.5;let g='';for(let i=0;i<3;i++){const q=cl(k-i*.18);if(q>0&&q<1)g+=`<ellipse cx="${dx-170*q}" cy="${FL+6}" rx="${70+q*330}" ry="${14+q*34}" fill="none" stroke="#F6F0E4" stroke-width="${16*(1-q)+3}" opacity="${1-q}"/>`}return g+pud(dx,110+50*cl(k*2))+sprayS(t,HIT,dx,FL-20,18,620,-90,110,1100,.6)+MST(t,x,s)},
22:t=>{const x=205,s=1.12,bx=560,tp=T3(530,250,1,tapB);if(t<HIT)return tp+HX(x,FL,s,mixP(POSE.look,POSE.arms,.38*eIO(cl((t-.2)/.26))),{t,m:'shock',shirt:YS})+fallD(bx-14,425,FL-190,46,t)+pud(bx,105)+T3(bx,FL-78,1.15,buckS);return tp+pud(bx,150)+T3(bx,FL-78,1.15+.08*Math.sin((t-HIT)*20)*cl(1-(t-HIT)*3),buckS)+foam(bx,FL-165,46+10*Math.sin(t*12),t)+sprayS(t,HIT,bx,FL-170,18,560,-90,120,1000,.6)+MST(t,x,s)},
23:t=>{const x=390,s=.98,P=POSE.arms,J=joints(P),hx=x+J.hd[0]*s,hy=FL+(J.hd[1]+J.oy)*s-78*s,lf=T3(360,185+(t>HIT?-14*Math.sin(t*20)*cl(1-(t-HIT)*3):0),.95,leafB,6);if(t<HIT)return HX(x,FL,s,P,{t,m:'calm',shirt:YS})+T3(hx,hy-10,1.35,bowl)+lf+fallD(hx,230,hy-50,44,t);return lf+sprayS(t,HIT,hx,hy-30,16,520,-90,150,1000,.6)+MST(t,x,s)+T3(hx+(t-HIT)*420,hy-10-500*(t-HIT)+1300*(t-HIT)**2,1.35,bowl,(t-HIT)*500)},
24:t=>{const x=370,s=.92,P=POSE.umb,p=hW(x,FL,s,P,'hr'),c=T3(380,215,1.05,cloudB);let r='';for(let i=0;i<20;i++){const X=130+i*27.5+(i%2)*6,q=(t*1.9+i*.381)%1,Y=270+q*520;const um=t<HIT&&Math.abs(X-p[0])<205&&Y>p[1]-235;if(!um&&Math.abs(X-x)>(t<HIT?0:190))r+=T3(X,Y,1,wdrop(13+i%3*4))}
  if(t<HIT)return r+c+HX(x,FL,s,P,{t,m:'shock',shirt:YS})+T3(p[0],p[1]-95,1,umbB)+fallD(p[0],275,p[1]-300,40,t)+pud(190,90)+pud(620,100);const d=t-HIT;return r+c+pud(190,110)+pud(620,120)+MST(t,x,s)+T3(p[0]+d*620,p[1]-95-420*d+700*d*d,1,umbB,d*260)},
25:t=>{const x=190,s=1.1,vx=550,lv=t<HIT?.62+.1*Math.sin(t*9):1,q=(t/HIT*1)%1;if(t<HIT)return HX(x,FL,s,mixP(POSE.look,POSE.arms,.38*eIO(cl((t-.2)/.26))),{t,m:'shock',shirt:YS})+T3(vx,FL-172,.95,vat(.72,t))+fallD(vx,215,FL-400,62,t);return T3(vx,FL-172,.95+.06*Math.sin((t-HIT)*22)*cl(1-(t-HIT)*3),vat(1,t))+foam(vx,FL-350,64,t)+sprayS(t,HIT,vx,FL-360,22,620,-90,130,1000,.6)+MST(t,x,s)},
26:t=>{const x=390,y=395+235*inW(t);if(t<HIT)return `<g stroke="#F6F0E4" stroke-width="12" stroke-linecap="round" opacity=".6"><path d="M${x-150} ${y-180}V${y-260}M${x+150} ${y-180}V${y-260}M${x-90} ${y-250}V${y-310}M${x+90} ${y-250}V${y-310}"/></g>`+T3(x,y,1,`<g ${SH}>${wdrop(182).replace(/stroke-width="29[^"]*"/,'stroke-width="12"')}</g><g transform="translate(0 178) scale(.66)">${hero(mixP(POSE.stand,POSE.arms,.35+.15*Math.sin(t*16)),{t,m:'shock',shirt:YS})}</g>`);
  return pud(x,240)+sprayS(t,HIT,x-190,FL-60,16,760,-120,70,1100,.6)+sprayS(t,HIT,x+190,FL-60,16,760,-60,70,1100,.6)+MST(t,x,1.1)+foam(x-250,FL-50,52*cl(1.4-(t-HIT)*2),t)+foam(x+240,FL-50,52*cl(1.4-(t-HIT)*2),t)}
});
// props melt away before the cut; only the man carries over
const runO=t=>{const v=window.OPENV||1,h=OPN[v](t);if(v<20||h.indexOf('\u0001')<0)return h;const a=h.split('\u0001'),b=a[1].split('\u0002'),o=eIO(cl((1.05-t)/.24));return `<g opacity="${o}">${a[0]}</g>${b[0]}<g opacity="${o}">${b[1]}</g>`};
// 1 opening: OPN[n], then the master exactly as in v1
scene({s:0,e:2.28,cam:[[0,1,540,540]],caps:[{at:-1,out:1.04,html:`โปรฯ คน${hy('ชอบเล่นน้ำ')}`,cls:'big'},{at:1.1,html:`ชอบ${hy('ปล่อยน้ำ!')}`,cls:'big'}],
 build(sc){dojo(sc);DYN(sc,t=>{const H0=.41,K=[[-1,'up1'],[H0-.02,'bow2',.1],[H0+.1,'palmUp',.2],[.8,'charge',.2],[1.1,'palm',.17]],P=poseAt(K,t),g=eIO(cl((t-.46)/.56)),x=330-30*g,s=1+.3*g,p=hW(x,FL,s,P,'hr');let h='',b='';
  if(t<H0){const q=Math.pow(cl(t/H0),1.8),r=58,y=p[1]-235+(p[1]-50-p[1]+235)*q,st=1+.24*q;b+=`<g stroke="#F6F0E4" stroke-linecap="round" opacity="${.25+.4*q}">`+[-34,0,34].map((d,i)=>`<path d="M${p[0]+4+d} ${y-r*(i==1?1.9:1.3)*st}v${-30-q*(i==1?150:100)}" stroke-width="${i==1?10:7}"/>`).join('')+'</g>';
   return b+HX(x,FL,s,P,{t,m:'shock',shirt:YS,hands:'palm'})+`<g transform="translate(${p[0]+4} ${y}) scale(${2-st} ${st})">${wdrop(r)}</g>`}
  const d=t-H0,top=FL-500*s,ed=eIO(cl((t-.45)/.36)),ey=FL+20+(top-FL-60)*ed,cy=FL-250*s,fo=cl((1.12-t)/.2);
  // light behind
  if(d<.75){const k=d/.75,e=1-(1-k)**3;let r='';for(let i=0;i<20;i++){const a=i/20*6.283+.1+d*.5,l=i%3*26,r0=200*s+e*190,r1=r0+(130+l)*(1-k)+14;r+=`<path d="M${x+Math.cos(a)*r0} ${cy+Math.sin(a)*r0}L${x+Math.cos(a)*r1} ${cy+Math.sin(a)*r1}" stroke="${i%2?'#FFD04A':'#FFF6DE'}" stroke-width="${17*(1-k)+2}" stroke-linecap="round" opacity="${cl((1-k)*2)}"/>`}
   b+=[1,.88,.76,.64,.52].map(q=>`<ellipse cx="${x}" cy="${cy+20}" rx="${235*s*q}" ry="${290*s*q}" fill="#FFE7A0" opacity="${.13*cl((1-k)*1.6)*cl(d*14)}"/>`).join('')+r+`<circle cx="${x}" cy="${cy}" r="${150+e*420}" fill="none" stroke="#FFF6DE" stroke-width="${22*(1-k)}" opacity="${1-k}"/>`}
  // water climbs round him in a helix; costume changes where the water has passed
  const coil=fr=>{let w='';if(fo<=0)return w;for(let n=0;n<4;n++){const kk=cl(ed*4.6-n),off=cl((t-.82-n*.05)/.22);if(kk<=0||off>=1)continue;const y0=FL-34-(n===3?398:n*104)*s;w+=ribbon(u=>{const a=(fr?0:Math.PI)+u*Math.PI;return [x+Math.cos(a)*(205-n*16)*s*(1+.35*off),y0-(fr?0:54*s)-u*54*s+Math.sin(a)*40*s-60*off]},u=>(19-n*1.5)*(1-off)+.5,kk,fr?-t:t)}return `<g opacity="${fo}">${w}</g>`};
  const o1={t,m:'yell',shirt:YS,hands:'palm'};let body;
  if(ed<1&&t<.86)body=`<clipPath id="tfA"><rect x="-400" y="-400" width="1900" height="${ey+400}"/></clipPath><clipPath id="tfB"><rect x="-400" y="${ey}" width="1900" height="2000"/></clipPath><g clip-path="url(#tfA)">${HX(x,FL,s,P,o1)}</g><g clip-path="url(#tfB)">${HX(x,FL,s,P,{...o1,kf:1})}</g>`+(ed>.01&&ey>FL-430*s?`<ellipse cx="${x}" cy="${ey}" rx="${165*s}" ry="${24*s}" fill="#FFF9E6" opacity="${.5*(1-ed)+.25}"/>`:'');
  else body=HX(x,FL,s,P,{...o1,kf:1});
  h=b+sprayS(t,H0,p[0],p[1]-10,18,520,-90,190,1000,.6)+coil(0);
  if(t>1.27){const k=eIO(cl((t-1.27)/.2));h+=jet([p[0]+20,p[1]],[880,470],26,90,k,t,14)}
  h+=body+coil(1);
  if(t>1.45)h+=sprayS(t,1.45,960,470,24,560,180,160,900,.9);
  if(t>1.27)h+=T3(p[0]+34,p[1],eOB(cl((t-1.27)/.2))*(.62+.05*Math.sin(t*30)),splash(70,t))+flashR(p[0],p[1],(t-1.27)/.45);
  return h});
  A(sc,jarI(150),{x:850,y:FL-132,s:1,fn:(i,t)=>{const d=t-1.5;i.R=d>0?7*Math.sin(d*26)*Math.exp(-d*4.5):0;i.Y=FL-132-(d>0?16*Math.abs(Math.sin(d*13))*Math.exp(-d*5):0)}});fade(sc)}});

// 2 only wind
scene({s:2.28,e:3.84,tr:'zoom',cam:[[0,1,540,540]],caps:[{at:2.34,out:3.02,html:`เล่นทุกวันจน…`,cls:'big'},{at:3.08,html:`${rd('ออกแต่ลม!')}`,cls:'big'}],
 build(sc){dojo(sc);DYN(sc,t=>{const P=poseAt([[2.28,'low'],[2.62,'charge',.2],[2.91,'palm',.16]],t),x=330,s=1.32,p=hW(x,FL,s,P,'hr');let h='';
  if(t>3.05){const k=(t-3.05);for(let i=0;i<3;i++){const q=cl(k*1.5-i*.16);if(q>0)h+=puff(p[0]+90+q*250+i*20,p[1]-20+(i-1)*66,34+q*36,1-q*.75)}
   h+=`<g stroke="#AEB6C4" stroke-width="9" fill="none" stroke-linecap="round" opacity="${cl(1.5-k)}">`+[-52,8,62].map((d,i)=>`<path d="M${p[0]+110+k*130} ${p[1]+d}q60 -22 120 0t110 -4q34 -28 8 -44q-24 -6 -24 16"/>`).join('')+'</g>';
   const dy=Math.min(FL-20,p[1]+20+900*k*k/2);h+=T3(p[0]+52,dy,1,wdrop(15))}
  h+=HX(x,FL,s,P,{kf:1,t,m:t>3.3?'shock':t>3?'yell':'fight',hands:'palm'});return h});fade(sc)}});

// 3 jar is empty: cannot produce in time
scene({s:3.84,e:5.06,tr:'slide',cam:[[0,1,540,540]],caps:[{at:3.9,html:`ปล่อยจน${rd('ผลิตไม่ทัน')}`,cls:'big'}],
 build(sc){dojo(sc);DYN(sc,t=>{const lv=.62*(1-eIO(cl((t-3.9)/.75))),sh=t>4.5?Math.sin((t-4.5)*38)*16*Math.exp(-(t-4.5)*6):0;
  return T3(690+sh,FL-215,1.18,vat(lv,t))+(t>4.5?T3(690,300,eOB(cl((t-4.5)/.3)),`<path d="M0 -92L96 76H-96Z" fill="${RED}" ${K6}/><rect x="-9" y="-36" width="18" height="62" rx="8" fill="#fff"/><circle cy="48" r="11" fill="#fff"/>`):'')+HX(270,FL,1.25,poseAt([[3.8,'stand'],[4.2,'look']],t),{kf:1,t,m:'shock'})});fade(sc)}});

// 4 zinc is a must
scene({s:5.06,e:6.1,tr:'zoom',cam:[[0,1,540,540]],caps:[{at:5.1,html:`${hy('ซิงค์')} จำเป็นเลย!`,cls:'big'}],
 build(sc){dojo(sc,{c:'#C9983C'});DYN(sc,t=>{const k=cl((t-5.06)/.32);let r='';for(let i=0;i<12;i++){const a=i*.5236+t*.3;r+=`<path d="M${540+Math.cos(a)*300} ${440+Math.sin(a)*300}L${540+Math.cos(a)*(350+14*Math.sin(t*9+i))} ${440+Math.sin(a)*(350+14*Math.sin(t*9+i))}" stroke="#FFE27A" stroke-width="12" stroke-linecap="round"/>`}
  return r+HX(205,FL,1.02,poseAt([[5,'stand'],[5.4,'bow']],t),{kf:1,t,m:'calm'})+T3(560,455,1.12-.12*eOC(k),jarI(345))+[[815,330,62],[870,480,50],[800,610,56]].map(([x,y,q],i)=>T3(x,y+Math.sin(t*4+i)*8,eOB(cl((t-5.16-i*.08)/.3)),znB(q))).join('')});fade(sc)}});

// 5 alchemist cauldron: Zn in, water out
const caul=t=>`<g ${SH}><path d="M-170 -60H170Q176 110 84 140H-84Q-176 110 -170 -60Z" fill="#4A5160" ${K6}/><path d="M-70 138L-92 188M70 138L92 188" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M-70 138L-92 188M70 138L92 188" stroke="${GD}" stroke-width="18" stroke-linecap="round"/><rect x="-190" y="-92" width="380" height="44" rx="20" fill="${GD}" ${K6}/></g><text y="74" text-anchor="middle" font-family="K" font-weight="900" font-size="92" fill="#FFE2A0">Zn</text>`+[0,1,2,3,4].map(i=>`<path d="M${-72+i*36} 196q-20 -${30+12*Math.sin(t*14+i*2)} 0 -${52+14*Math.sin(t*12+i)}q22 ${26} 0 ${52}z" fill="${i%2?'#FFC93C':'#F6961E'}"/>`).join('');
scene({s:6.1,e:8.38,tr:'slide',cam:[[0,1,540,540]],caps:[{at:6.16,out:7.25,html:`ร่างกายใช้เป็น${hy('วัตถุดิบ')}`},{at:7.32,html:`เอาไป${hy('สร้างน้ำ')}`,cls:'big'}],
 build(sc){dojo(sc);DYN(sc,t=>{let h='';for(let i=0;i<9;i++){const k=(t-6.2-i*.22)/.5;if(k>0&&k<1)h+=T3(330+40*Math.sin(i*2.1),150+k*k*380,1,znB(38))}
  const lv=.75*eIO(cl((t-7.1)/1.1));h+=T3(330,FL-196,1.02,caul(t));if(t>6.95)h+=arcW([478,530],[735,470],120,18,26,cl((t-6.95)/.3),t);
  h+=T3(735,FL-190,1.02,vat(lv,t));return h});
  fade(sc)}});

// 6 once a day: fine
scene({s:8.38,e:9.96,tr:'zoom',cam:[[0,1,540,540]],caps:[{at:8.44,html:`วันละครั้ง ${tl('ชิลๆ')}`,cls:'big'}],
 build(sc){dojo(sc);DYN(sc,t=>{const P=poseAt([[8.3,'stand'],[8.7,'crane',.35]],t),x=430,s=1.3;const u=t*2.2;let h='';
  h+=HX(x,FL,s,P,{kf:1,t,m:'calm',hands:'palm'});const a=hW(x,FL,s,P,'hr');if(t>8.95)h+=T3(a[0]+10,a[1]-62,eOB(cl((t-8.95)/.35)),`<g transform="rotate(${Math.sin(u)*10})">${wdrop(38)}</g>`);
  h+=T3(815,400,eOB(cl((t-8.6)/.35)),`<g ${SH}><circle r="112" fill="${CRM}" ${K6}/></g><text y="36" text-anchor="middle" font-family="K" font-weight="900" font-size="120" fill="${INK}">×1</text>`)+T3(895,490,eOB(cl((t-9.1)/.3)),chk(46));return h});fade(sc)}});

// 7 two-three times: shadow clones, three strikes
scene({s:9.96,e:11.2,tr:'slide',cam:[[0,1,540,540]],caps:[{at:10.0,html:`แต่ถ้าวันละ ${rd('2–3 ครั้ง')}`}],
 build(sc){dojo(sc);DYN(sc,t=>{const L=[[540,1.06,'palmUp','charge',0,10.0],[300,.94,'kick','horse',1,10.3],[780,.94,'palm','crane',0,10.6]];let w='',h='';
  L.forEach(([x,s,p1,p0,fl,t0],i)=>{const k0=cl((t-t0)/.16);if(k0<=0)return;const P=poseAt([[t0,p0],[t0+.09,p1,.16]],t),k=cl((t-t0-.2)/.2);
   if(k>0)w+=i===0?cres(540,470,235,-165,-15,38,k,t):i===1?cres(x-10,FL-180,172,110,250,30,k,t):cres(x-10,FL-180,172,70,-70,30,k,t);
   h+=`<g opacity="${k0}">${HX(x,FL,s,P,{kf:1,t,m:'yell',hands:'palm',flip:fl})}</g>`});return w+h});fade(sc)}});

// 8 splash, splash, wet all over, jar running low
scene({s:11.2,e:13.0,tr:'zoom',cam:[[0,1,540,540]],caps:[{at:11.24,out:12.1,html:`${hy('สาดเอา! สาดเอา!')}`,cls:'big'},{at:12.16,html:`จน${hy('เปียกแฉะ')}`,cls:'big'}],
 build(sc){dojo(sc);DYN(sc,t=>{const K=[[11.1,'throwA'],[11.3,'throwB',.14],[11.6,'throwA',.16],[11.79,'throwB',.15],[12.2,'look',.25]],P=poseAt(K,t),x=390,s=1.32,p=hW(x,FL,s,P,'hr');let h='';
  for(const t0 of[11.44,11.91]){const d=t-t0;if(d>0&&d<.23)h+=`<g opacity="${cl((.23-d)*12)}">${arcW([p[0]+40,p[1]],[860,420],120,26,84,cl(d/.13),t)}</g>`;h+=sprayS(t,t0+.12,880,400,16,480,-90,260,1000,.9)}
  h+=HX(x,FL,s,P,{t,m:t>12.2?'shock':'yell',shirt:'#F3A93B'});if(t<12.2)h+=T3(p[0]+26,p[1],1,bowl,70);
  if(t>12.2){const o=cl((t-12.2)*5);h+=`<g opacity="${o}"><path d="M${x-210} ${FL+8}Q${x-120} ${FL-22} ${x} ${FL-8}Q${x+150} ${FL-26} ${x+240} ${FL+8}Q${x+80} ${FL+40} ${x-210} ${FL+8}Z" fill="${WAT}" ${K6}/>`;for(let i=0;i<8;i++){const q=((t*1.5+i*.37)%1),X=x+[-120,-84,110,86,-60,64,-150,140][i],Y=[330,520,350,540,250,260,600,610][i];h+=T3(X,Y+q*q*190,1-q*.3,wdrop(13))}h+='</g>';
   h+=T3(800,500,eOB(cl((t-12.25)/.3)),`<g ${SH}><path d="M-92 -66H92L70 96H-70Z" fill="#4A7BE0" ${K6}/></g><ellipse cy="-66" rx="92" ry="22" fill="#26437F" ${K6}/><path d="M-92 -66Q0 -210 92 -66" fill="none" stroke="#C9D2DE" stroke-width="9"/>`,12)}
  return h});fade(sc)}});

scene({s:13.0,e:14.06,tr:'slide',cam:[[0,1,540,540]],caps:[{at:13.04,html:`กลัว${rd('ผลิตไม่ทัน')}ไหม?`}],
 build(sc){dojo(sc);DYN(sc,t=>{const lv=.5-.38*eIO(cl((t-13.05)/.7));return T3(360,FL-212,1.16,vat(lv,t))+HX(760,FL,1.25,poseAt([[12.9,'stand'],[13.2,'tired']],t),{kf:1,t,m:'tired',flip:1})+T3(600,250,eOB(cl((t-13.3)/.3)),txt('?',190,'#FF6B6E',16),8)});fade(sc)}});

// 9 this one
const ringW=(x,y,rx,ry,t,k,front)=>ribbon(u=>{const a=(front?0:Math.PI)+u*Math.PI;return [x+Math.cos(a)*rx,y+Math.sin(a)*ry+Math.sin(a*3+t*4)*6]},u=>17+4*Math.sin(u*Math.PI),Math.max(.03,k),front?-t:t);
scene({s:14.06,e:16.98,tr:'zoom',cam:[[0,1,540,540]],caps:[{at:14.12,out:15.45,html:`ตัวนี้${hy('ตอบโจทย์!')}`,cls:'big'},{at:15.52,html:`ผู้ชาย${hy('ชอบเล่นน้ำ')}`,cls:'big'}],
 build(sc){dojo(sc,{c:'#C9983C',r:360});DYN(sc,t=>{const k=cl((t-14.3)/.5),y=452+Math.sin(t*2.2)*8;
  const P=poseAt([[14,'stand'],[14.5,'bow'],[15.5,'palmUp']],t),Q=poseAt([[14,'stand'],[14.6,'bow'],[15.6,'cheer']],t);
  return ringW(540,790,400,46,t,k,0)+T3(540,y,1.08-.08*eOC(cl((t-14.06)/.3)),jarI(365))+ringW(540,790,400,46,t,k,1)+HX(195,FL,.9,P,{kf:1,t,m:t>15.5?'happy':'calm'})+HX(885,FL,.9,Q,{t,m:t>15.6?'happy':'calm',shirt:'#F3A93B',flip:1})});fade(sc)}});

// 10 spinning water ribbon
scene({s:16.98,e:18.5,tr:'slide',cam:[[0,1,540,540]],caps:[{at:17.02,out:17.72,html:`เล่นบ่อย`,cls:'big'},{at:17.78,html:`${hy('ปล่อยบ่อย')}`,cls:'big'}],
 build(sc){dojo(sc);DYN(sc,t=>{const P=poseAt([[16.9,'horse'],[17.25,'low',.3],[17.67,'split',.22]],t),x=540,s=1.3,k=cl((t-17.15)/.7);
  const f=(fr)=>{let h='';for(let n=0;n<3;n++){const kk=cl(k*3-n);if(kk<=0)continue;h+=ribbon(u=>{const a=(fr?0:Math.PI)+u*Math.PI+0;const r=(330-n*55),y=FL-70-n*150-(fr?0:75)-u*75;return [x+Math.cos(a)*r,y+Math.sin(a)*52]},u=>20-n*3,kk,fr?-t:t)}return h};
  return f(0)+HX(x,FL,s,P,{kf:1,t,m:'yell',hands:'palm'})+f(1)+sprayS(t,17.8,300,400,9,420,-120,120)+sprayS(t,17.8,780,400,9,420,-60,120)});fade(sc)}});

// 11 giant ball of water
scene({s:18.5,e:19.96,tr:'zoom',cam:[[0,1,540,540]],caps:[{at:18.56,html:`ต้อง${hy('ใช้น้ำเยอะ!')}`,cls:'big'}],
 build(sc){dojo(sc,{my:400});DYN(sc,t=>{const P=poseAt([[18.4,'horse'],[18.65,'palmUp',.25]],t),k=eIO(cl((t-18.7)/1)),r=40+145*k,cy=322;let h='';
  for(let i=0;i<14;i++){const q=(t*1.3+i*.271)%1,a=i*2.4,R=r+230*(1-q);if(t>18.7)h+=T3(540+Math.cos(a)*R,cy+Math.sin(a)*R*.8,1,wdrop(11))}
  h+=T3(540,cy,1,splash(r*1.12,t)+`<path d="M${-r*.5} ${r*.1}Q${-r*.45} ${-r*.45} ${r*.05} ${-r*.52}" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M${r*.45} ${-r*.1}Q${r*.45} ${r*.4} ${-r*.05} ${r*.5}" stroke="${WSH}" stroke-width="14" fill="none" stroke-linecap="round"/>`);
  return h+HX(540,FL,.92,P,{kf:1,t,m:'yell',hands:'palm'})});fade(sc)}});

// 12 morning, noon, night
scene({s:19.96,e:21.9,tr:'slide',cam:[[0,1,540,540]],caps:[{at:20.02,html:`วันละ ${hy('2–3 รอบ')}`,cls:'big'}],
 build(sc){g0z(sc);const L=[['เช้า','#F2B36B','throwB',0,20.3],['เย็น','#C8643C','kick',1,20.7],['ดึก','#33497F','palm',1,21.1]];
  L.forEach(([n,c,p,kf,t0],i)=>{const x=235+i*305;DYN(sc,t=>{const k=eOB(cl((t-t0+.3)/.35)),P=poseAt([[t0-.3,'horse'],[t0-.08,p,.18]],t),s=.8,hx=-46;const id='pn'+i,a=hW(hx,290,s,P,'hr'),q=cl((t-t0-.1)/.2);let w='';
    if(t>t0+.1)w=cres(hx+20,120,150,75,-95,26,q,t);
    return T3(x,455,k,`<g ${SH}><rect x="-142" y="-310" width="284" height="640" rx="30" fill="${c}" stroke="#fff" stroke-width="9"/></g><clipPath id="${id}"><rect x="-138" y="-306" width="276" height="632" rx="27"/></clipPath><g clip-path="url(#${id})">${i==2?`<circle cx="70" cy="-225" r="42" fill="#FFF1C9"/><circle cx="90" cy="-238" r="36" fill="${c}"/>`:`<circle cx="70" cy="${i?-60:-225}" r="48" fill="${i?'#FFB04A':'#FFE27A'}"/>`}<rect x="-150" y="284" width="300" height="60" fill="rgba(0,0,0,.35)"/>${w}${HX(hx,290,s,P,{kf,t,m:'yell',hands:kf?'palm':0,shirt:'#F3A93B'})}</g><g transform="translate(0 -310)">${pill(n,INK,'#fff',44,150)}</g>`)},{})});fade(sc)}});

// 13 take it: one capsule a day
scene({s:21.9,e:23.4,tr:'zoom',cam:[[0,1,540,540]],caps:[{at:21.96,out:22.72,html:`เอาตัวนี้ไปกิน`,cls:'big'},{at:22.78,html:`${hy('วันละเม็ด')}`,cls:'big'}],
 build(sc){dojo(sc,{c:'#C9983C'});DYN(sc,t=>{const P=poseAt([[21.8,'stand'],[22.1,'hold']],t),x=300,s=1.28,a=hW(x,FL,s,P,'hr'),k=eOB(cl((t-22.5)/.4));return T3(790,500,1,jarI(300))+HX(x,FL,s,P,{kf:1,t,m:'happy',hands:'palm'})+T3(a[0]+10,a[1]-66,.01+k,capI(190),-14+Math.sin(t*3)*4)+(t>22.5?flashR(a[0],a[1]-66,(t-22.5)/.5):'')});fade(sc)}});

// 14 raw material while meditating, jar fills
scene({s:23.4,e:26.6,tr:'slide',cam:[[0,1,540,540]],caps:[{at:23.46,out:24.95,html:`แร่ธาตุ = ${hy('วัตถุดิบ')}`},{at:25.02,html:`เติมให้${hy('พร้อมเล่นน้ำ')}`}],
 build(sc){dojo(sc);DYN(sc,t=>{const x=340,y=FL-60-Math.sin(t*2)*10-60*eIO(cl((t-23.6)/.8)),s=1.25,lv=.08+.78*eIO(cl((t-24.3)/2));let h='';
  for(let i=0;i<4;i++){const k=(t*.7+i/4)%1;h+=`<ellipse cx="${x}" cy="${y-170}" rx="${130+k*170}" ry="${150+k*170}" fill="none" stroke="#FFE27A" stroke-width="7" opacity="${(1-k)*.7}"/>`}
  h+=HX(x,y,s,poseAt([[0,'lotus']],t),{kf:1,t,m:'calm',hands:'palm'});
  for(let i=0;i<7;i++){const a=t*1.9+i*.9,q=cl((t-23.5-i*.1)/.3);h+=T3(x+Math.cos(a)*250,y-285+Math.sin(a)*80,q*(.86+.2*Math.sin(a)),znB(36))}
  h+=T3(800,FL-196,1.0,vat(lv,t));for(let i=0;i<5;i++){const q=(t*1.4+i*.2)%1;if(t>24.3&&t<26.3)h+=T3(800+Math.sin(i*3)*46,250+q*q*230,1,wdrop(17))}return h});fade(sc)}});

// 15 friends water fight
scene({s:26.6,e:27.84,tr:'zoom',cam:[[0,1,540,540]],caps:[{at:26.66,html:`ที่ผู้ชาย${hy('ชอบเล่นกัน')}`}],
 build(sc){dojo(sc);DYN(sc,t=>{const A1=poseAt([[26.5,'throwA'],[26.75,'throwB',.16],[27.2,'throwA',.16],[27.45,'throwB',.16]],t),B1=poseAt([[26.5,'throwB'],[26.95,'throwA',.16],[27.2,'throwB',.16]],t),s=1.15;const a=hW(250,FL,s,A1,'hr'),b=hW(830,FL,s,B1,'hr',1);let h='';
  const d=(t0,p,q)=>{const k=t-t0;return k>0&&k<.29?`<g opacity="${cl((.29-k)*10)}">${arcW(p,q,190,20,62,cl(k/.14),t)}</g>`:''};h+=d(26.9,a,[760,430])+d(27.35,b,[330,430])+d(27.6,a,[760,430])+sprayS(t,26.95,740,420,14,420,-90,200)+sprayS(t,27.4,350,420,14,420,-90,200);
  return h+HX(250,FL,s,A1,{t,m:'happy',shirt:'#F3A93B'})+T3(a[0]+22,a[1],.9,bowl,70)+HX(830,FL,s,B1,{t,m:'yell',shirt:'#2BB3A3',flip:1})+T3(b[0]-22,b[1],.9,bowl,-70)});fade(sc)}});

// 16 one capsule after a meal
const plate=`<g ${SH}><ellipse rx="230" ry="104" fill="#fff" ${K6}/><ellipse rx="168" ry="70" fill="#EDEFF3" stroke="#C9D2DE" stroke-width="4"/></g><path d="M-96 2Q-92 -76 -10 -80Q66 -78 74 2Q-10 34 -96 2Z" fill="#FFFDF6" ${K6}/><path d="M-50 -38q10 -10 20 0M0 -52q10 -10 20 0M-14 -18q10 -10 20 0M32 -24q8 -9 16 0" stroke="#D9D2C2" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="96" cy="2" rx="60" ry="34" fill="#fff" ${K6}/><circle cx="98" cy="-2" r="19" fill="#FFB52E" ${K6}/>`;
scene({s:27.84,e:29.74,tr:'slide',cam:[[0,1,540,540]],caps:[{at:27.9,out:28.72,html:`แค่${hy('วันละเม็ด')}`,cls:'big'},{at:28.8,html:`${hy('หลังอาหาร')}ก็พอ`,cls:'big'}],
 build(sc){dojo(sc,{c:'#C9983C'});DYN(sc,t=>{const k=eOB(cl((t-27.95)/.4)),m=eOB(cl((t-28.6)/.4));return T3(330,655,.01+m*.85,plate)+(m>0?`<path d="M545 ${640}h60m-26 -28l28 28l-28 28" stroke="${GD}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${cl(m)}"/>`:'')+T3(540+255*eIO(cl((t-28.5)/.4)),420+225*eIO(cl((t-28.5)/.4)),k*(1-.38*eIO(cl((t-28.5)/.4))),capI(480),-8+Math.sin(t*2.5)*3)+T3(540,300,.01+m,jarI(190))});fade(sc)}});

// 17 finale: the water dragon
const dHead=t=>`<g ${K6}><path d="M-60 -36Q-120 -96 -150 -84Q-120 -60 -92 -14M-40 -46Q-80 -126 -116 -132Q-78 -84 -62 -32" fill="${GD}"/><path d="M-96 -20Q-70 -72 0 -66Q40 -66 62 -42Q120 -44 132 -14Q128 10 76 12L40 18Q92 28 108 44Q84 66 30 54Q-40 66 -84 34Q-112 10 -96 -20Z" fill="${WAT}"/><path d="M52 14L58 32L68 14M82 12L88 28L98 10" fill="#fff" style="stroke-width:4"/></g><path d="M8 -52L46 -38" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><circle cx="26" cy="-24" r="11" fill="${RD}" stroke="${INK}" stroke-width="5"/><circle cx="112" cy="-22" r="5" fill="${INK}"/><path d="M110 4Q150 ${20+14*Math.sin(t*7)} 176 ${-10+16*Math.sin(t*7+1)}M96 8Q120 ${46+10*Math.sin(t*6)} 160 ${46+12*Math.sin(t*6+1)}" stroke="${GD}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
scene({s:29.74,e:31.9,tr:'zoom',cam:[[0,1,540,540]],caps:[{at:29.8,html:`เติมซิงค์ ${hy('ลุยต่อ!')}`,cls:'big'}],
 build(sc){dojo(sc,{c:'#C9983C',r:360});DYN(sc,t=>{const P=poseAt([[29.6,'charge'],[29.93,'palm',.2]],t),x=285,s=1.12,p=hW(x,FL,s,P,'hr'),k=eIO(cl((t-30.1)/.75));
  const pts=[[p[0]+10,p[1]],[650,505],[800,478],[915,410],[880,305],[690,300],[470,325],[335,235],[520,150],[725,190]];
  const f=u=>{const n=pts.length-1,z=cl(u,0,.9999)*n,i=Math.floor(z),q=z-i,g=j=>pts[Math.max(0,Math.min(n,j))],[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];const o=[0,1].map(e=>.5*(2*b[e]+(c[e]-a[e])*q+(2*a[e]-5*b[e]+4*c[e]-d[e])*q*q+(3*b[e]-a[e]-3*c[e]+d[e])*q*q*q));return [o[0]+Math.sin(u*14-t*5)*7,o[1]+Math.cos(u*12-t*5)*9]};
  let h='';if(k>0){h+=ribbon(f,u=>20+22*Math.sin(Math.min(1,u*1.3)*2.2),k,t,70);for(let u=.08;u<k-.04;u+=.07){const a=f(u),b=f(u+.01),g=Math.atan2(b[1]-a[1],b[0]-a[0])*57.3;h+=T3(a[0],a[1],1,`<path d="M-16 -36L4 -66L18 -36Z" fill="${GD}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,g)}const e=f(k),e0=f(k-.02),g=Math.atan2(e[1]-e0[1],e[0]-e0[0])*57.3;h+=`<g transform="translate(${e}) rotate(${g}) scale(1.05 ${Math.abs(g)>90?-1.05:1.05})">${dHead(t)}</g>`}
  return T3(800,676,1,jarI(166))+h+HX(x,FL,s,P,{kf:1,t,m:'yell',hands:'palm'})});fade(sc)}});
function g0z(sc){glow(sc,540,470,420,'rgba(246,195,67,.16)')}
