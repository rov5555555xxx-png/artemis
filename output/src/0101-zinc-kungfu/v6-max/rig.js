// ===== new jointed hero (01/01/27): poses are data, every limb interpolates. angles in degrees: 0 = down, 90 = right, 180 = up =====
const WAT='#F3EFE6',WSH='#D6D0C4',RD='#C92A2F',RD2='#8E1A20',GD='#F2BE4A',SKN='#F4BE94',SKD='#DE9C70';
const P0={L:0,H:0,la:[-22,-8],ra:[22,8],ll:[-9,-4],rl:[9,4],dy:0};
const POSE={
 stand:P0,
 throwA:{L:-16,H:-8,la:[-70,-120],ra:[-40,-95],ll:[-24,-6],rl:[20,10],dy:0},
 throwB:{L:16,H:6,la:[62,80],ra:[95,100],ll:[-30,-34],rl:[36,-6],dy:0},
 horse:{L:0,H:0,la:[-58,40],ra:[58,-40],ll:[-62,2],rl:[62,-2],dy:0},
 charge:{L:-6,H:-3,la:[-62,-150],ra:[-30,-120],ll:[-58,4],rl:[56,-4],dy:0},
 palm:{L:14,H:4,la:[78,92],ra:[98,92],ll:[-52,-40],rl:[64,-6],dy:0},
 palmUp:{L:-4,H:-8,la:[-150,-170],ra:[150,170],ll:[-46,2],rl:[46,-2],dy:0},
 crane:{L:0,H:0,la:[-118,-150],ra:[118,150],ll:[-4,0],rl:[74,-14],dy:0},
 kick:{L:-30,H:10,la:[-100,-70],ra:[40,110],ll:[-10,2],rl:[104,100],dy:0},
 split:{L:0,H:0,la:[-92,-96],ra:[92,96],ll:[-78,-74],rl:[78,74],dy:0},
 low:{L:34,H:-16,la:[-120,-140],ra:[74,84],ll:[-76,-70],rl:[70,-16],dy:0},
 bow:{L:20,H:16,la:[38,118],ra:[-4,62],ll:[-8,-3],rl:[9,3],dy:0},
 lotus:{L:0,H:0,la:[-30,46],ra:[30,-46],ll:[-82,64],rl:[82,-64],dy:0},
 tired:{L:12,H:22,la:[6,12],ra:[16,18],ll:[-16,8],rl:[20,-8],dy:0},
 look:{L:2,H:12,la:[-34,62],ra:[34,-62],ll:[-10,-3],rl:[10,3],dy:0},
 cheer:{L:0,H:-4,la:[-140,-165],ra:[140,165],ll:[-16,-6],rl:[16,6],dy:0},
 hold:{L:0,H:0,la:[-24,-10],ra:[52,128],ll:[-10,-4],rl:[10,4],dy:0},
};
const mixP=(a,b,k)=>{const m=(x,y)=>x+(y-x)*k,q=(x,y)=>[m(x[0],y[0]),m(x[1],y[1])];return {L:m(a.L,b.L),H:m(a.H,b.H),la:q(a.la,b.la),ra:q(a.ra,b.ra),ll:q(a.ll,b.ll),rl:q(a.rl,b.rl),dy:m(a.dy,b.dy)}};
// keys: [[t,'pose'],...] each change takes d seconds with a small overshoot

// springs: every channel follows its keys with its own delay, a small wind-up before and a settle after
const LAG={L:.0,H:.035,la0:.012,la1:.045,ra0:.0,ra1:.032,ll0:0,ll1:.01,rl0:0,rl1:.01};
const spr=(x,d)=>{if(x<=0)return 0;const z=.7,w=3/d,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*x)*(Math.cos(wd*x)+z*w/wd*Math.sin(wd*x))};
const windup=x=>{const u=(x+.17)/.22;return u<=0||u>=1?0:-.085*Math.sin(Math.PI*u)**2};
const poseRaw=(K,t,d)=>{const g=(f,lag,an,id)=>{let v=f(POSE[K[0][1]]),pv=v;for(let i=1;i<K.length;i++){const n=f(POSE[K[i][1]]),x=t-K[i][0]-lag;v+=(n-pv)*(spr(x,K[i][2]||d)+(an?windup(x):0));pv=n}return v+(id||0)};
 const b=Math.sin(t*3.3),c=Math.sin(t*2.6+1);
 return {L:g(p=>p.L,LAG.L,1,b*1.1),H:g(p=>p.H,LAG.H,1,c*1.8),la:[g(p=>p.la[0],LAG.la0,1,b*2),g(p=>p.la[1],LAG.la1,1,c*3)],ra:[g(p=>p.ra[0],LAG.ra0,1,-b*2),g(p=>p.ra[1],LAG.ra1,1,-c*3)],
  ll:[g(p=>p.ll[0],0),g(p=>p.ll[1],.01)],rl:[g(p=>p.rl[0],0),g(p=>p.rl[1],.01)],dy:0}};
const poseAt=(K,t,d=.26)=>{const P=poseRaw(K,t,d);P.pf=q=>poseRaw(K,q,d);P.t=t;return P};
// squash and stretch from how fast the body rises or drops
const sqz=P=>{if(!P.pf)return 1;if(P.sq)return P.sq;const a=joints(P.pf(P.t+.012)),b=joints(P.pf(P.t-.02));const v=((b.oy+b.hd[1])-(a.oy+a.hd[1]))/.032;return P.sq=1+Math.max(-.07,Math.min(.09,v/9000))};

const V=(p,a,l)=>{const r=a*Math.PI/180;return [p[0]+Math.sin(r)*l,p[1]+Math.cos(r)*l]};
const SZ={tor:118,ua:62,fa:60,th:84,sh:82};
function joints(P){const hip=[0,0],tl=-P.L,ch=[Math.sin(P.L*Math.PI/180)*SZ.tor,-Math.cos(P.L*Math.PI/180)*SZ.tor],c=Math.cos(P.L*Math.PI/180),s=Math.sin(P.L*Math.PI/180);
 const off=(p,x,y)=>[p[0]+x*c-y*s,p[1]+x*s+y*c],J={hip,ch};
 J.sl=off(ch,-50,10);J.sr=off(ch,50,10);J.el=V(J.sl,P.la[0],SZ.ua);J.hl=V(J.el,P.la[1],SZ.fa);J.er=V(J.sr,P.ra[0],SZ.ua);J.hr=V(J.er,P.ra[1],SZ.fa);
 J.pl=off(hip,-26,2);J.pr=off(hip,26,2);J.kl=V(J.pl,P.ll[0],SZ.th);J.fl=V(J.kl,P.ll[1],SZ.sh);J.kr=V(J.pr,P.rl[0],SZ.th);J.fr=V(J.kr,P.rl[1],SZ.sh);
 J.hd=off(ch,0,-74);const g=Math.max(J.fl[1],J.fr[1],J.kl[1],J.kr[1],20)+14-P.dy;J.oy=-g;return J}
const ln=(a,b,c,w,col)=>`<path d="M${a}L${b}L${c}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const seg2=(a,b,w,col)=>`<path d="M${a}L${b}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
const mid=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
function face(m,t=0){const k=`stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`,bl=(t*.9%3.1)<.1;
 const ey=(rx,ry)=>bl?`<path d="M-30 2h16M14 2h16" ${k}/>`:`<ellipse cx="-22" cy="2" rx="${rx}" ry="${ry}" fill="${INK}"/><ellipse cx="22" cy="2" rx="${rx}" ry="${ry}" fill="${INK}"/><circle cx="-20" cy="-2" r="2.6" fill="#fff"/><circle cx="24" cy="-2" r="2.6" fill="#fff"/>`;
 if(m==='fight')return ey(7,8)+`<path d="M-38 -20L-12 -10M38 -20L12 -10" ${k} style="stroke-width:8"/><path d="M-20 24Q0 20 20 24L15 40Q0 46 -15 40Z" fill="#fff" ${K6}/><path d="M-17 32H17" stroke="${INK}" stroke-width="4"/>`;
 if(m==='yell')return `<path d="M-36 -2L-16 6L-36 12M36 -2L16 6L36 12" ${k}/><path d="M-38 -22L-12 -12M38 -22L12 -12" ${k} style="stroke-width:8"/><path d="M-22 22Q0 14 22 22Q22 52 0 52Q-22 52 -22 22Z" fill="#7A1420" ${K6}/><path d="M-12 44Q0 34 12 44Q6 50 0 50Q-6 50 -12 44Z" fill="#F07C7C"/>`;
 if(m==='shock')return `<circle cx="-22" cy="0" r="14" fill="#fff" ${K6}/><circle cx="22" cy="0" r="14" fill="#fff" ${K6}/><circle cx="-22" cy="1" r="4.5" fill="${INK}"/><circle cx="22" cy="1" r="4.5" fill="${INK}"/><path d="M-36 -26q12-8 22-2M36 -26q-12-8 -22-2" ${k}/><ellipse cy="35" rx="10" ry="13" fill="#7A1420" ${K6}/>`;
 if(m==='tired')return `<path d="M-32 2q9 8 18 0M14 2q9 8 18 0" ${k}/><path d="M-36 -18l18 -7M36 -18l-18 -7" ${k}/><path d="M-16 34q8-9 16 0t16 0" ${k}/><path d="M42 -24q11 15 0 20q-11 -5 0 -20z" fill="#BFE4FF" stroke="${INK}" stroke-width="4"/>`;
 if(m==='calm')return `<path d="M-32 2q9 7 18 0M14 2q9 7 18 0" ${k}/><path d="M-34 -16q10-5 18 0M34 -16q-10-5 -18 0" ${k}/><path d="M-12 30q12 9 24 0" ${k}/>`;
 return ey(7,9)+`<path d="M-34 -18q10-7 18-3M34 -18q-10-7 -18-3" ${k}/><path d="M-21 22Q0 48 21 22Z" fill="#7A1420" ${K6}/>`}
// o:{kf:bool outfit,m:mood,t,hands:'palm'|'fist'}
function hero(P,o={}){const J=joints(P),kf=o.kf,t=o.t||0,top=kf?RD:(o.shirt||'#F3A93B'),pan=kf?'#5B6C94':'#4B6FA8',W=40,O=12;
 const c=Math.cos(P.L*Math.PI/180),s=Math.sin(P.L*Math.PI/180),q=(x,y)=>`${(x*c-y*s).toFixed(1)} ${(x*s+y*c).toFixed(1)}`;
 const leg=(p,k,f,sd)=>{const ft=`<g transform="translate(${f})"><path d="M${-16} 10Q${-18} -10 0 -12Q16 -10 ${sd*6+18} 2Q${sd*6+26} 14 ${sd*6+14} 14H-10Q-16 14 -16 10Z" fill="${kf?'#15171D':'#fff'}" ${K6}/></g>`;
  let h=ln(p,k,f,W+O+4,INK);if(kf)h+=ln(p,k,mid(k,f,.78),W+6,pan)+seg2(mid(k,f,.8),f,W-8,'#F2EEE4');else h+=ln(p,k,f,W-8,SKN)+seg2(p,mid(p,k,.9),W+6,pan);return h+ft};
 const arm=(a,e,h0,sd)=>{let h=ln(a,e,h0,W,INK)+ln(a,e,h0,W-O,SKN);if(kf)h+=ln(a,e,mid(e,h0,.55),W+6,INK)+ln(a,e,mid(e,h0,.5),W-5,top)+seg2(mid(e,h0,.52),mid(e,h0,.6),W-5,GD);else h+=seg2(a,mid(a,e,.72),W+4,INK)+seg2(a,mid(a,e,.68),W-7,top);
  return h};
 const hand=(e,h0)=>{const an=Math.atan2(h0[1]-e[1],h0[0]-e[0])*57.3;if(o.hands==='palm')return `<g transform="translate(${h0}) rotate(${an})"><path d="M-10 -16Q6 -24 10 -18L34 -15Q40 -12 34 -8L36 -5Q43 0 36 5L34 8Q40 12 34 15L8 18Q-10 18 -12 8Z" fill="${SKN}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M14 -7H34M14 5H35" stroke="${INK}" stroke-width="3.5"/><path d="M-4 -14Q4 -32 14 -28Q18 -22 8 -13" fill="${SKN}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
  return `<g transform="translate(${h0}) rotate(${an})"><rect x="-17" y="-19" width="36" height="38" rx="14" fill="${SKN}" stroke="${INK}" stroke-width="6"/><path d="M8 -8H18M8 1H19M8 10H18" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/></g>`};
 let b='';
 // headband / sash tails behind, waving
 const w1=Math.sin(t*9)*10,w2=Math.cos(t*8)*12;
 const hg=`translate(${J.hd}) rotate(${P.L*.55+P.H})`;
 const cloth=(at,n,step,dir,w0,lagK,ph)=>{const A=[];for(let i=0;i<=n;i++){const q=P.pf?P.pf(P.t-i*lagK):P,Jq=joints(q),a=at(Jq,q),wv=Math.sin(t*8.5-i*.55+ph)*(1+i*2),r=dir*Math.PI/180;A.push([a[0]+Math.cos(r)*step*i-Math.sin(r)*wv,a[1]+Jq.oy-J.oy+Math.sin(r)*step*i+Math.cos(r)*wv])}const U=[],D=[];for(let i=0;i<=n;i++){const p=A[Math.max(0,i-1)],z=A[Math.min(n,i+1)],g=Math.atan2(z[1]-p[1],z[0]-p[0]),w=w0*(1-.25*i/n);U.push([A[i][0]-Math.sin(g)*w,A[i][1]+Math.cos(g)*w]);D.unshift([A[i][0]+Math.sin(g)*w,A[i][1]-Math.cos(g)*w])}const cv=(Z,c)=>{let o=c+Z[0];for(let i=1;i<Z.length-1;i++)o+=`Q${Z[i]} ${(Z[i][0]+Z[i+1][0])/2} ${(Z[i][1]+Z[i+1][1])/2}`;return o+'L'+Z[Z.length-1]};return `<path stroke-linejoin="round" d="${cv(U,'M')}${cv(D,'L')}Z" fill="${GD}" ${K6}/>`};
 const hAt=(x,y)=>(Jq,q)=>{const r=(q.L*.55+q.H)*Math.PI/180;return [Jq.hd[0]+x*Math.cos(r)-y*Math.sin(r),Jq.hd[1]+x*Math.sin(r)+y*Math.cos(r)]};
 if(kf)b+=cloth(hAt(-50,-18),7,13,172,9,.019,0)+cloth(hAt(-50,-14),6,12,148,8,.024,1.7);
 const back=o.back||'';
 b+=leg(J.pl,J.kl,J.fl,-1)+leg(J.pr,J.kr,J.fr,1);
 if(o.armsBack)b+=arm(J.sl,J.el,J.hl,-1)+hand(J.el,J.hl)+arm(J.sr,J.er,J.hr,1)+hand(J.er,J.hr);
 // torso (hip origin)
 const T=SZ.tor;
 b+=`<path d="M${q(-64,-T+6)}Q${q(-62,-T-14)} ${q(-36,-T-16)}L${q(36,-T-16)}Q${q(62,-T-14)} ${q(64,-T+6)}L${q(50,-8)}Q${q(54,24)} ${q(44,26)}L${q(-44,26)}Q${q(-54,24)} ${q(-50,-8)}Z" fill="${top}" ${K6}/>`;
 if(kf){b+=`<path d="M${q(-24,-T-16)}L${q(4,-66)}L${q(28,-T-16)}Z" fill="${SKN}" ${K6}/><path d="M${q(-26,-T-16)}L${q(16,-34)}M${q(30,-T-16)}L${q(-2,-58)}" stroke="${GD}" stroke-width="9" stroke-linecap="round"/>`;
  b+=`<path d="M${q(-53,-22)}L${q(53,-22)}L${q(51,4)}L${q(-51,4)}Z" fill="${GD}" ${K6}/>`+cloth((Jq,z)=>{const r=z.L*Math.PI/180;return [26*Math.cos(r),26*Math.sin(r)]},6,11.5,86,10,.02,.6)}
 else b+=`<path d="M${q(-26,-T-16)}Q${q(0,-T+12)} ${q(26,-T-16)}" fill="${SKN}" ${K6}/>`;
 // head
 b+=seg2(J.ch,mid(J.ch,J.hd,.5),40,INK)+seg2(J.ch,mid(J.ch,J.hd,.5),28,SKD);
 b+=`<g transform="${hg}"><circle cx="-58" cy="6" r="14" fill="${SKN}" ${K6}/><circle cx="58" cy="6" r="14" fill="${SKN}" ${K6}/><path d="M-58 -8Q-58 -62 0 -62Q58 -62 58 -8Q60 34 34 50Q0 68 -34 50Q-60 34 -58 -8Z" fill="${SKN}" ${K6}/>`;
 b+=`<path d="M-62 0Q-74 -44 -46 -62Q-38 -84 -14 -78Q8 -94 24 -78Q50 -80 54 -56Q72 -40 62 0Q54 -12 52 -30Q34 -22 20 -36Q4 -22 -16 -36Q-32 -22 -50 -30Q-54 -12 -62 0Z" fill="#33261F" ${K6}/>`;
 if(kf)b+=`<path d="M-60 -30Q0 -48 60 -30L60 -12Q0 -30 -60 -12Z" fill="${GD}" ${K6}/><path d="M0 -38C8 -28 10 -24 10 -20A10 10 0 0 1 -10 -20C-10 -24 -8 -28 0 -38Z" fill="${WAT}" stroke="${INK}" stroke-width="4"/>`;
 b+=`<g transform="translate(0 8)"><ellipse cx="-38" cy="20" rx="9" ry="6" fill="#F08D72" opacity=".55"/><ellipse cx="38" cy="20" rx="9" ry="6" fill="#F08D72" opacity=".55"/>${face(o.m,t)}</g></g>`;
 if(!o.armsBack)b+=arm(J.sl,J.el,J.hl,-1)+hand(J.el,J.hl)+arm(J.sr,J.er,J.hr,1)+hand(J.er,J.hr);
 // swoosh left behind by a fast hand
 let sm='';if(P.pf)for(const w of['hl','hr']){const N=9,dt=.0085,Q=[];for(let i=0;i<=N;i++){const z=joints(P.pf(P.t-i*dt));Q.push([z[w][0],z[w][1]+z.oy-J.oy])}const v=Math.hypot(Q[0][0]-Q[3][0],Q[0][1]-Q[3][1])/(3*dt),o1=Math.max(0,Math.min(1,(v-700)/900));if(o1<=0)continue;let u='',d='';for(let i=0;i<=N;i++){const a=Q[Math.max(0,i-1)],c1=Q[Math.min(N,i+1)],g=Math.atan2(c1[1]-a[1],c1[0]-a[0]),r=21*(1-i/N);u+=(i?'L':'M')+(Q[i][0]-Math.sin(g)*r)+' '+(Q[i][1]+Math.cos(g)*r);d=`L${Q[i][0]+Math.sin(g)*r} ${Q[i][1]-Math.cos(g)*r}`+d}sm+=`<path d="${u}${d}Z" fill="#FFC53D" opacity="${.4*o1}"/>`}
 const sy=sqz(P);
 return `<g style="filter:drop-shadow(0 0 2.5px rgba(255,240,210,.6)) drop-shadow(0 16px 14px rgba(0,0,0,.45))"><g transform="scale(${2-sy} ${sy}) translate(0 ${J.oy})">${sm}${b}${o.front?o.front(J):''}</g></g>`}
const handAt=(P,w)=>{const J=joints(P),h=J[w];const s=sqz(P);return [h[0]*(2-s),(h[1]+J.oy)*s]};
// ---- milky water ----
const wdrop=r=>`<path d="M0 ${-r*1.5}C${r*.45} ${-r*.75} ${r} ${-r*.3} ${r} ${r*.25}A${r} ${r} 0 0 1 ${-r} ${r*.25}C${-r} ${-r*.3} ${-r*.45} ${-r*.75} 0 ${-r*1.5}Z" fill="${WAT}" stroke="${INK}" stroke-width="${Math.max(3,r*.16)}"/><path d="M${-r*.5} ${r*.2}Q${-r*.5} ${-r*.25} ${-r*.2} ${-r*.55}" stroke="#fff" stroke-width="${r*.22}" fill="none" stroke-linecap="round"/>`;
// ribbon of water along f(u)->[x,y], width w(u), u 0..k
function ribbon(f,w,k,t,n=34){const A1=[],B1=[],C=[];for(let i=0;i<=n;i++){const u=k*i/n,p=f(u),p2=f(u+.004),a=Math.atan2(p2[1]-p[1],p2[0]-p[0]),h=w(u)*(1+.14*Math.sin(u*26-t*16));const nx=-Math.sin(a),ny=Math.cos(a);A1.push([p[0]+nx*h,p[1]+ny*h]);B1.unshift([p[0]-nx*h,p[1]-ny*h]);C.push([p,nx,ny,h])}
 const S=q=>{let d=`${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;for(let i=1;i<q.length-1;i++){const m=mid(q[i],q[i+1],.5);d+=`Q${q[i][0].toFixed(1)} ${q[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`}return d+`L${q[q.length-1][0].toFixed(1)} ${q[q.length-1][1].toFixed(1)}`};
 const d='M'+S(A1)+'L'+S(B1)+'Z';const ln1=o=>'M'+S(C.map(([p,nx,ny,h])=>[p[0]+nx*h*o,p[1]+ny*h*o]));
 const cap=i=>{const[p,,,h]=C[i];return h<6?'':`<circle cx="${p[0]}" cy="${p[1]}" r="${h}" fill="${WAT}" stroke="${INK}" stroke-width="7"/>`};return cap(0)+cap(n)+`<path d="${d}" fill="${WAT}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="${C[0][0][0]}" cy="${C[0][0][1]}" r="${Math.max(0,C[0][3]-3)}" fill="${WAT}"/><circle cx="${C[n][0][0]}" cy="${C[n][0][1]}" r="${Math.max(0,C[n][3]-3)}" fill="${WAT}"/><path d="${ln1(.45)}" stroke="${WSH}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="70 34" stroke-dashoffset="${-t*420}"/><path d="${ln1(-.42)}" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="46 60" stroke-dashoffset="${-t*420}"/>`}
// burst of droplets from (x,y) at t0: ballistic
function sprayS(t,t0,x,y,n,v,a0,sp,gr=900,life=1){let s='';for(let i=0;i<n;i++){const r1=Math.abs(Math.sin(i*12.9898+x)*43758.5453)%1,r2=Math.abs(Math.sin(i*78.233+y)*12543.123)%1,d=t-t0-r2*.12;if(d<=.05||d>life)continue;const a=(a0+(r1-.5)*sp)*Math.PI/180,vv=v*(.55+.7*r2),X=x+Math.cos(a)*vv*d,Y=y+Math.sin(a)*vv*d+gr*d*d/2,ang=Math.atan2(Math.sin(a)*vv+gr*d,Math.cos(a)*vv)*57.3-90;s+=`<g transform="translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${(ang+180).toFixed(0)})" opacity="${cl((life-d)*4)}">${wdrop(7+r2*12)}</g>`}return s}
const splash=(r,t)=>{let d='';const n=11;for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+.5)/n*6.283,R=r*(.86+.16*Math.sin(i*2.4+t*14)),q=r*.66;d+=(i?'L':'M')+`${Math.cos(a-.2)*q} ${Math.sin(a-.2)*q}Q${Math.cos(a)*R*1.25} ${Math.sin(a)*R*1.25} ${Math.cos(a+.2)*q} ${Math.sin(a+.2)*q}Q${Math.cos(b)*q*.86} ${Math.sin(b)*q*.86} ${Math.cos(b+.09)*q} ${Math.sin(b+.09)*q}`}return `<path d="${d}Z" fill="${WAT}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M${-r*.34} ${-r*.1}Q${-r*.2} ${-r*.42} ${r*.1} ${-r*.36}" stroke="#fff" stroke-width="${r*.12}" fill="none" stroke-linecap="round"/><path d="M${r*.34} ${r*.05}Q${r*.25} ${r*.36} ${-r*.08} ${r*.36}" stroke="${WSH}" stroke-width="${r*.12}" fill="none" stroke-linecap="round"/>`};
// redraw-every-frame item
const DYN=(sc,f,o={})=>{const it=A(sc,'',o);it.fn=(i,t)=>{i.inner.innerHTML=f(t,i)};return it};
// foamy head for a stream: lobes merged into one outline
const foam=(x,y,r,t)=>{const L=[[0,0,.8],[.62,-.5,.55],[.72,.42,.5],[-.1,-.78,.5],[-.05,.8,.48],[1.12,-.02,.42],[.3,-1.15,.26],[1.3,.62,.2]].map(([a,b,q],i)=>[x+r*a*(1+.08*Math.sin(t*13+i)),y+r*b*(1+.08*Math.cos(t*11+i*2)),r*q]);return L.map(([a,b,q])=>`<circle cx="${a}" cy="${b}" r="${q}" fill="${WAT}" stroke="${INK}" stroke-width="13"/>`).join('')+L.map(([a,b,q])=>`<circle cx="${a}" cy="${b}" r="${q}" fill="${WAT}"/>`).join('')+`<path d="M${x-r*.1} ${y-r*.5}Q${x+r*.35} ${y-r*.75} ${x+r*.6} ${y-r*.45}M${x+r*.1} ${y+r*.2}Q${x+r*.4} ${y+r*.45} ${x+r*.75} ${y+r*.25}" stroke="${WSH}" stroke-width="${Math.max(5,r*.12)}" fill="none" stroke-linecap="round"/>`};
// sweeping crescent of water that follows a strike (angles in degrees, 0 = right, -90 = up)
const cres=(cx,cy,r,a0,a1,w,k,t,sy=1)=>k<=0?'':ribbon(u=>{const a=(a0+(a1-a0)*u)*Math.PI/180;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r*sy]},u=>2+w*Math.sin(Math.PI*Math.min(1,u/Math.max(.05,k)))**.8,Math.max(.05,k),t)+[0,1,2,3,4].map(i=>{const a=(a0+(a1-a0)*Math.min(k,.2+i*.2))*Math.PI/180,R=r+w*1.7+10*Math.sin(t*8+i*2);return `<g transform="translate(${cx+Math.cos(a)*R} ${cy+Math.sin(a)*R*sy}) rotate(${a*57.3+90})">${wdrop(7+i%3*4)}</g>`}).join('');
