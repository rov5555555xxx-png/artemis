# builds mx/{rig,main,lib}.js = "full animation" version from the v5 sources
def sub(s,pairs):
    for a,b in pairs:
        assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
    return s
rig=open('rig.js').read()
i=rig.index("const poseAt=");j=rig.index("\n",i)
rig=rig[:i]+r'''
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
'''+rig[j:]
rig=sub(rig,[
("const hg=`translate(${J.hd}) rotate(${P.L*.55+P.H})`;","const hg=`translate(${J.hd}) rotate(${P.L*.55+P.H})`;\n const cloth=(at,n,step,dir,w0,lagK,ph)=>{const A=[];for(let i=0;i<=n;i++){const q=P.pf?P.pf(P.t-i*lagK):P,Jq=joints(q),a=at(Jq,q),wv=Math.sin(t*8.5-i*.55+ph)*(1+i*2),r=dir*Math.PI/180;A.push([a[0]+Math.cos(r)*step*i-Math.sin(r)*wv,a[1]+Jq.oy-J.oy+Math.sin(r)*step*i+Math.cos(r)*wv])}const U=[],D=[];for(let i=0;i<=n;i++){const p=A[Math.max(0,i-1)],z=A[Math.min(n,i+1)],g=Math.atan2(z[1]-p[1],z[0]-p[0]),w=w0*(1-.25*i/n);U.push([A[i][0]-Math.sin(g)*w,A[i][1]+Math.cos(g)*w]);D.unshift([A[i][0]+Math.sin(g)*w,A[i][1]-Math.cos(g)*w])}const cv=(Z,c)=>{let o=c+Z[0];for(let i=1;i<Z.length-1;i++)o+=`Q${Z[i]} ${(Z[i][0]+Z[i+1][0])/2} ${(Z[i][1]+Z[i+1][1])/2}`;return o+'L'+Z[Z.length-1]};return `<path stroke-linejoin=\"round\" d=\"${cv(U,'M')}${cv(D,'L')}Z\" fill=\"${GD}\" ${K6}/>`};\n const hAt=(x,y)=>(Jq,q)=>{const r=(q.L*.55+q.H)*Math.PI/180;return [Jq.hd[0]+x*Math.cos(r)-y*Math.sin(r),Jq.hd[1]+x*Math.sin(r)+y*Math.cos(r)]};"),
])
a=rig.index(" if(kf)b+=`<g transform=\"${hg}\"><path d=\"M-50 -24Q-92");b=rig.index("\n",a)
rig=rig[:a]+" if(kf)b+=cloth(hAt(-50,-18),7,13,172,9,.019,0)+cloth(hAt(-50,-14),6,12,148,8,.024,1.7);"+rig[b:]
a=rig.index("<path d=\"M${q(16,-2)}Q");b=rig.index("`}",a)
rig=rig[:a]+"`+cloth((Jq,z)=>{const r=z.L*Math.PI/180;return [26*Math.cos(r),26*Math.sin(r)]},6,11.5,86,10,.02,.6)}"+rig[b+2:]
rig=sub(rig,[
("  return `<g style=\"filter:drop-shadow" if "  return `<g style=\"filter:drop-shadow" in rig else " return `<g style=\"filter:drop-shadow",
 r''' // swoosh left behind by a fast hand
 let sm='';if(P.pf)for(const w of['hl','hr']){const N=9,dt=.0085,Q=[];for(let i=0;i<=N;i++){const z=joints(P.pf(P.t-i*dt));Q.push([z[w][0],z[w][1]+z.oy-J.oy])}const v=Math.hypot(Q[0][0]-Q[3][0],Q[0][1]-Q[3][1])/(3*dt),o1=Math.max(0,Math.min(1,(v-700)/900));if(o1<=0)continue;let u='',d='';for(let i=0;i<=N;i++){const a=Q[Math.max(0,i-1)],c1=Q[Math.min(N,i+1)],g=Math.atan2(c1[1]-a[1],c1[0]-a[0]),r=21*(1-i/N);u+=(i?'L':'M')+(Q[i][0]-Math.sin(g)*r)+' '+(Q[i][1]+Math.cos(g)*r);d=`L${Q[i][0]+Math.sin(g)*r} ${Q[i][1]-Math.cos(g)*r}`+d}sm+=`<path d="${u}${d}Z" fill="#FFC53D" opacity="${.4*o1}"/>`}
 const sy=sqz(P);
'''+" return `<g style=\"filter:drop-shadow"),
("<g transform=\"translate(0 ${J.oy})\">${b}","<g transform=\"scale(${2-sy} ${sy}) translate(0 ${J.oy})\">${sm}${b}"),
("return [h[0],h[1]+J.oy]}","const s=sqz(P);return [h[0]*(2-s),(h[1]+J.oy)*s]}"),
])
open('mx/rig.js','w').write(rig)
m=open('main.js').read()
# parallax backdrop
a=m.index("function dojo(");b=m.index("\nconst big2",a)
m=m[:a]+r'''function dojo(sc,o={}){const mx=o.mx||540,my=o.my||440,r=o.r||330,dr=(SC.indexOf(sc)%2)?-1:1,pk=t=>(t-sc.s)/(sc.e-sc.s)-.5;
 A(sc,`<circle cx="${mx}" cy="${my}" r="${r+40}" fill="rgba(246,195,67,.10)" style="filter:blur(30px)"/><circle cx="${mx}" cy="${my}" r="${r}" fill="${o.c||'#B98A35'}" opacity=".62"/><circle cx="${mx}" cy="${my}" r="${r-18}" fill="none" stroke="#FFE2A0" stroke-width="4" opacity=".35"/>`,{fn:(i,t)=>{i.X=dr*16*pk(t);i.Y=-10*pk(t)}});
 A(sc,`<path d="M-300 ${FL+30}V640Q-60 520 120 610Q300 500 470 620Q640 520 800 610Q1000 500 1380 640V${FL+30}Z" fill="#20232B" opacity=".75"/>`,{fn:(i,t)=>{i.X=-dr*26*pk(t)}});
 A(sc,`<path d="M-300 ${FL}V700Q-120 560 40 660Q150 560 300 690Q440 610 560 700Q700 590 820 680Q960 560 1100 670Q1240 600 1380 700V${FL}Z" fill="#171A20" opacity=".9"/>`,{fn:(i,t)=>{i.X=-dr*52*pk(t)}});
 A(sc,`<rect x="-300" y="${FL-8}" width="1700" height="500" fill="#3A2A20"/><path d="M-300 ${FL-8}H1400" stroke="#8A6234" stroke-width="7"/><path d="M-300 ${FL+40}H1400M-300 ${FL+100}H1400" stroke="#241912" stroke-width="5"/>`,{});
 DYN(sc,t=>HITS.filter(h=>h.x&&h.t>=sc.s&&h.t<sc.e).map(h=>dustS(h.x,t-h.t,h.a)).join(''))}'''+m[b:]
m=sub(m,[("const FL=835;",r'''const FL=835;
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
'''),
("[t0+.2,p1,.16]","[t0+.09,p1,.16]"),("cl((t-t0-.28)/.2)","cl((t-t0-.2)/.2)"),("[17.8,'split',.25]","[17.67,'split',.22]"),("[t0,p,.18]","[t0-.08,p,.18]"),
("[11.67,'throwA',.12],[11.8,'throwB',.12]","[11.6,'throwA',.16],[11.79,'throwB',.15]"),
("[3.02,'palm',.16]]","[2.91,'palm',.16]]"),
("[30.05,'palm',.2]]","[29.93,'palm',.2]]"),
("h+=HX(x,y,s,POSE.lotus,{kf:1","h+=HX(x,y,s,poseAt([[0,'lotus']],t),{kf:1"),
("lv=.62*(1-eIO(cl((t-3.9)/.75))),sh=t>4.6?Math.sin(t*40)*4:0;","lv=.62*(1-eIO(cl((t-3.9)/.75))),sh=t>4.5?Math.sin((t-4.5)*38)*16*Math.exp(-(t-4.5)*6):0;"),
])
# scene 1: one unbroken pose track from the drop to the palm
a=m.index("scene({s:0,e:2.28");a2=m.index(" build(sc){dojo(sc);DYN(sc,t=>{const K=(window.OPENV",a);b=m.index("// 2 only wind",a)
m=m[:a2]+r''' build(sc){dojo(sc);DYN(sc,t=>{const H0=.41,K=[[-1,'up1'],[H0-.02,'bow2',.1],[H0+.1,'palmUp',.2],[.8,'charge',.2],[1.1,'palm',.17]],P=poseAt(K,t),g=eIO(cl((t-.46)/.56)),x=330-30*g,s=1+.3*g,p=hW(x,FL,s,P,'hr');let h='',b='';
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

'''+m[b:]
m=m.replace("Object.assign(POSE,{up1:","Object.assign(POSE,{bow2:{L:4,H:10,la:[-34,20],ra:[120,166],ll:[-46,2],rl:[46,-2],dy:0},up1:",1)
open('mx/main.js','w').write(m)
# engine: camera fx, push-through zooms, water wipe
l=open('lib.js').read()
a=l.index("const TR=0.45;");b=l.index(" let f=0;for(const x of FLASH)",a)
body=l[a:b]
body=sub(body,[
("if(sc.tr==='slide')tf=`translateX(${(1-eOC(q))*1080}px) rotate(${(1-eOC(q))*4}deg)`;","if(sc.tr==='slide')clip=q<1?wipeClip(q,t):'none';"),
("tf=`scale(${1.35-0.35*eOC(q)})`;","tf=`scale(${1.42-0.42*eOC(q)})`;"),
("sc.el.style.opacity=sc.tr==='zoom'?q:1;","sc.el.style.opacity=sc.tr==='zoom'?eIO(cl(q*3)):1;if(nx&&t>nx.s-.1&&nx.tr==='zoom'){const z=cl((t-nx.s+.1)/(TR*.8));sc.el.style.transform=`scale(${1+.3*z*z})`}"),
("sc.el.style.boxShadow=q<1&&sc.tr==='slide'?'-30px 0 40px rgba(0,0,0,.25)':'none';",""),
("const[s,fx,fy]=camAt(sc.cam,t);const sh=sc.shake?sc.shake(t):0;","const[s,fx,fy,rt]=camFx(sc,t);"),
("scale(${s}) translate(${-fx+sh}px,${-fy}px)","rotate(${rt}deg) scale(${s}) translate(${-fx}px,${-fy}px)"),
])
body=r'''// water wipe: a wave crosses right to left, the next scene is behind it
const wE=(q,t,y)=>1080+230-(1080+500)*eIO(q)+46*Math.sin(y/118+t*9)+20*Math.sin(y/47-t*13);
const wipeClip=(q,t)=>{let p='M1700 -20';for(let y=-20;y<=1100;y+=28)p+=`L${wE(q,t,y).toFixed(1)} ${y}`;return `path("${p}L1700 1100Z")`};
const wipeArt=(q,t)=>{let a='',b='',c='',d='';for(let y=-40;y<=1120;y+=20){const e=wE(q,t,y);a+=(a?'L':'M')+`${e-135-34*Math.sin(y/73+t*7)} ${y}`;b=`L${e+78+22*Math.sin(y/61-t*8)} ${y}`+b;c+=(c?'L':'M')+`${e-60-18*Math.sin(y/80+t*6)} ${y}`;d+=(d?'L':'M')+`${e+14-14*Math.sin(y/66-t*7)} ${y}`}
 let s=`<path d="${a}${b}Z" fill="${WAT}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="${c}" stroke="#fff" stroke-width="15" fill="none" stroke-dasharray="150 90" stroke-linecap="round"/><path d="${d}" stroke="${WSH}" stroke-width="13" fill="none" stroke-dasharray="110 130" stroke-linecap="round"/>`;
 for(let i=0;i<13;i++){const y=(i*167+40)%1060,r=Math.abs(Math.sin(i*7.7))%1;s+=`<g transform="translate(${wE(q,t,y)-190-r*120-60*Math.sin(q*3.14)} ${y-30*Math.sin(q*3.14+i)}) rotate(90)">${wdrop(12+r*16)}</g>`}return s};
'''+body
l=l[:a]+body+r''' {let g='';for(const sc of SC)if(sc.tr==='slide'){const q=(t-sc.s)/TR;if(q>0&&q<1)g+=wipeArt(q,t)}$('fxTop').innerHTML=g;$('fxSp').innerHTML=speedL(t)}
'''+l[b:]
open('mx/lib.js','w').write(l)
h=open('head.html').read()
open('mx/head.html','w').write(h)
bp=open('build.py').read().replace('''<div id="flash"></div>''','''<svg style="position:absolute;inset:0;z-index:40;pointer-events:none" width="1080" height="1080"><defs><clipPath id="spC"><rect width="1080" height="850"/></clipPath></defs><g id="fxSp" clip-path="url(#spC)"></g><g id="fxTop"></g></svg><div id="flash"></div>''')
open('mx/build.py','w').write(bp)
