// "Dawn Fire" anime style kit — all original, drawn in canvas.
const W=1440,H=1080,DPR=window.devicePixelRatio||1;
const C=document.getElementById('c'),X=C.getContext('2d');
C.width=W*DPR;C.height=H*DPR;
const SAFE=location.hash.includes('safe');
const IMG={};['pouch','hand'].forEach(n=>{const i=new Image();i.src=n+'.png';IMG[n]=i;});

// ---------- math ----------
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,k)=>a+(b-a)*k;
const pr=(t,a,b)=>clamp((t-a)/(b-a));
const eo=k=>1-Math.pow(1-k,3);
const eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const eback=k=>{const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);};
const ebounce=k=>{const n=7.5625,d=2.75;if(k<1/d)return n*k*k;if(k<2/d)return n*(k-=1.5/d)*k+.75;if(k<2.5/d)return n*(k-=2.25/d)*k+.9375;return n*(k-=2.625/d)*k+.984375;};
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function hash(i){let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}

// ---------- glow sprites ----------
function sprite(r,stops){const c=document.createElement('canvas');c.width=c.height=r*2;const g=c.getContext('2d');const gr=g.createRadialGradient(r,r,0,r,r,r);stops.forEach(s=>gr.addColorStop(s[0],s[1]));g.fillStyle=gr;g.fillRect(0,0,r*2,r*2);return c;}
const SP={
 gold:sprite(128,[[0,'rgba(255,255,235,1)'],[.12,'rgba(255,236,150,.95)'],[.35,'rgba(255,170,40,.45)'],[1,'rgba(255,90,0,0)']]),
 fire:sprite(128,[[0,'rgba(255,250,220,1)'],[.15,'rgba(255,190,60,.9)'],[.45,'rgba(240,70,10,.35)'],[1,'rgba(160,0,0,0)']]),
 blue:sprite(128,[[0,'rgba(240,250,255,1)'],[.15,'rgba(120,200,255,.9)'],[.45,'rgba(40,100,255,.35)'],[1,'rgba(0,30,160,0)']]),
 white:sprite(128,[[0,'rgba(255,255,255,1)'],[.3,'rgba(255,255,240,.5)'],[1,'rgba(255,255,220,0)']]),
 warm:sprite(128,[[0,'rgba(255,240,200,.9)'],[.4,'rgba(255,190,110,.35)'],[1,'rgba(255,140,60,0)']]),
};
function glow(sp,x,y,r,a=1){X.save();X.globalCompositeOperation='lighter';X.globalAlpha=clamp(a);X.drawImage(SP[sp],x-r,y-r,r*2,r*2);X.restore();}

// ---------- clouds (pre-rendered) ----------
function makeCloud(seed,w,h,lit){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');const r=rng(seed);
 const puffs=[];for(let i=0;i<26;i++){const x=w*(.12+.76*r()),y=h*(.35+.4*r())+(Math.abs(x-w/2)/w)*h*.3,rad=h*(.14+.2*r());puffs.push([x,y,rad]);}
 puffs.sort((a,b)=>a[1]-b[1]);
 puffs.forEach(([x,y,rad])=>{const gr=g.createRadialGradient(x-rad*.3,y-rad*.45,rad*.1,x,y,rad);gr.addColorStop(0,lit[0]);gr.addColorStop(.6,lit[1]);gr.addColorStop(1,lit[2]);g.fillStyle=gr;g.beginPath();g.arc(x,y,rad,0,7);g.fill();});
 // flat-ish bottom
 const fg=g.createLinearGradient(0,h*.6,0,h);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(1,'rgba(0,0,0,.0)');
 return c;}
const CL={
 dawn:[0,1,2,3].map(i=>makeCloud(10+i,520,220,['rgba(255,248,225,1)','rgba(255,196,140,.96)','rgba(214,120,110,.0)'])),
 sky:[0,1,2,3,4].map(i=>makeCloud(30+i,560,240,['rgba(255,255,255,1)','rgba(222,232,248,.97)','rgba(150,175,215,0)'])),
 dark:[0,1].map(i=>makeCloud(50+i,560,240,['rgba(120,40,30,.9)','rgba(60,15,15,.8)','rgba(20,0,0,0)'])),
};

// ---------- backgrounds ----------
const BLADES=(()=>{const r=rng(7),a=[];for(let i=0;i<620;i++){const x=r()*1700-130,row=r();a.push({x,row,h:18+row*70,ph:r()*6.28,lean:(r()-.5)*.5,c:r()});}return a.sort((p,q)=>p.row-q.row);})();
function hillY(x,k){return k===0?700+Math.sin(x*.004+1)*28+Math.sin(x*.011)*10:780+Math.sin(x*.003+3)*36+Math.sin(x*.009+1)*12;}
function bgDawn(t,o={}){
 const sunX=o.sunX??720,sunY=o.sunY??640;
 let g=X.createLinearGradient(0,-100,0,H);g.addColorStop(0,'#2d5fae');g.addColorStop(.32,'#7fa9d8');g.addColorStop(.52,'#ffd49a');g.addColorStop(.66,'#ffb25c');g.addColorStop(1,'#ff9c3c');
 X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 // sun & rays
 glow('warm',sunX,sunY,900,.9);
 X.save();X.globalCompositeOperation='lighter';X.translate(sunX,sunY);X.rotate(t*.05);
 for(let i=0;i<18;i++){const a=i/18*Math.PI*2,w=.05+.04*hash(i);const len=1400;X.globalAlpha=.07+.06*Math.sin(t*1.3+i*2.1);
  X.fillStyle='#fff3c8';X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a-w)*len,Math.sin(a-w)*len);X.lineTo(Math.cos(a+w)*len,Math.sin(a+w)*len);X.fill();}
 X.restore();
 glow('white',sunX,sunY,230,1);glow('gold',sunX,sunY,420,.7);
 // clouds drifting
 [[ -60,150,1.2,0],[980,110,1.0,1],[420,250,.8,2],[1200,300,.7,3],[60,360,.6,1]].forEach(([x,y,s,i],k)=>{const c=CL.dawn[i];const xx=((x+t*(14+k*5))%1900)-260;X.globalAlpha=.95;X.drawImage(c,xx,y,c.width*s,c.height*s);X.globalAlpha=1;});
 // far hills
 for(let k=0;k<2;k++){X.beginPath();X.moveTo(-200,H+200);for(let x=-200;x<=W+200;x+=20)X.lineTo(x,hillY(x,k));X.lineTo(W+200,H+200);X.closePath();
  const hg=X.createLinearGradient(0,660+k*80,0,H);if(k===0){hg.addColorStop(0,'#c9c25a');hg.addColorStop(1,'#6e9a2c');}else{hg.addColorStop(0,'#a7c84a');hg.addColorStop(.4,'#5f9a2a');hg.addColorStop(1,'#2f6a1c');}
  X.fillStyle=hg;X.fill();
  // rim light
  X.save();X.globalCompositeOperation='lighter';X.strokeStyle=k===0?'rgba(255,220,120,.55)':'rgba(255,230,140,.5)';X.lineWidth=5;X.beginPath();for(let x=-200;x<=W+200;x+=20)X.lineTo(x,hillY(x,k)+2);X.stroke();X.restore();}
 // grass blades
 X.lineCap='round';
 BLADES.forEach(b=>{const base=hillY(b.x,1)+b.row*320;if(base>H+40)return;const sw=Math.sin(t*1.6+b.ph+b.x*.004)*8*(.4+b.row)+b.lean*20;
  X.strokeStyle=b.c<.3?`rgba(255,226,120,${.5+b.row*.4})`:`rgba(${70+b.row*40|0},${140+b.c*50|0},${40},${.7})`;X.lineWidth=2+b.row*3;
  X.beginPath();X.moveTo(b.x,base);X.quadraticCurveTo(b.x+sw*.3,base-b.h*.6,b.x+sw,base-b.h);X.stroke();});
 // lens flare streak + rainbow arc
 X.save();X.globalCompositeOperation='lighter';
 X.globalAlpha=.18;X.strokeStyle='#ffffff';X.lineWidth=3;X.beginPath();X.moveTo(-100,sunY);X.lineTo(W+100,sunY);X.stroke();
 const rad=520;const rb=['#ff5050','#ffb040','#fff060','#60ff90','#60a0ff','#b070ff'];X.lineWidth=6;rb.forEach((c,i)=>{X.globalAlpha=.06;X.strokeStyle=c;X.beginPath();X.arc(sunX,sunY,rad+i*6,Math.PI*1.05,Math.PI*1.45);X.stroke();});
 [[.35,30,'#ffd080'],[.6,18,'#a0ffd0'],[.85,50,'#ffb0ff']].forEach(([k,r,c])=>{const fx=lerp(sunX,W-sunX,k),fy=lerp(sunY,H-sunY,k);X.globalAlpha=.12;X.fillStyle=c;X.beginPath();X.arc(fx,fy,r,0,7);X.fill();});
 X.restore();
 drift(t,'gold',40,.6);
}
function bgFire(t,o={}){
 const cx=o.cx??720,cy=o.cy??470;
 let g=X.createRadialGradient(cx,cy,50,cx,cy,1100);g.addColorStop(0,'#7a1a06');g.addColorStop(.45,'#3a0804');g.addColorStop(1,'#120202');
 X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 // swirling background flame ribbons
 X.save();X.globalCompositeOperation='lighter';
 for(let i=0;i<9;i++){const r=rng(100+i);const y0=r()*H,amp=80+r()*120,ph=r()*6;const sp=(.25+r()*.3);
  ribbon(x=>[x,y0+Math.sin(x*.004+t*sp*2+ph)*amp],-200,W+200,70+r()*60,`rgba(255,${80+r()*60|0},20,.10)`,`rgba(255,180,60,.06)`);}
 X.restore();
 drift(t,'fire',70,1);
}
function bgSky(t,o={}){
 let g=X.createLinearGradient(0,-100,0,H);g.addColorStop(0,'#1546a8');g.addColorStop(.5,'#3c86d8');g.addColorStop(.85,'#9cc9f0');g.addColorStop(1,'#d9ecfb');
 X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 const sx=o.sunX??1180,sy=o.sunY??170;
 glow('white',sx,sy,420,.9);
 X.save();X.globalCompositeOperation='lighter';X.translate(sx,sy);
 for(let i=0;i<14;i++){const a=Math.PI*.45+i/14*Math.PI*.9+Math.sin(t*.3+i)*.02,w=.025+.02*hash(i+9);X.globalAlpha=.08+.05*Math.sin(t+i);X.fillStyle='#fffbe8';X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a-w)*1800,Math.sin(a-w)*1800);X.lineTo(Math.cos(a+w)*1800,Math.sin(a+w)*1800);X.fill();}
 X.restore();
 [[-120,620,1.5,0],[700,700,1.6,1],[1150,560,1.2,2],[200,420,.8,3],[900,330,.7,4],[-80,180,.9,2]].forEach(([x,y,s,i],k)=>{const c=CL.sky[i];const xx=((x+t*(10+k*4))%2000)-300;X.drawImage(c,xx,y,c.width*s,c.height*s);});
 drift(t,'white',26,.35);
}
// drifting motes / embers
function drift(t,sp,n,a){for(let i=0;i<n;i++){const h1=hash(i+1),h2=hash(i+50),h3=hash(i+90);const sp2=20+h2*60;const y=H+40-((t*sp2+h1*1400)%(H+200));const x=(h3*W+Math.sin(t*.8+i)*40);const r=3+h2*7;
 const fl=.5+.5*Math.sin(t*5+i*3);glow(sp,x,y,r*4,a*(.4+.6*fl));}}
// generic ribbon along a function path
function ribbon(f,x0,x1,w,c1,c2){X.beginPath();const pts=[];for(let x=x0;x<=x1;x+=30)pts.push(f(x));X.moveTo(pts[0][0],pts[0][1]-w/2);pts.forEach(p=>X.lineTo(p[0],p[1]-w/2));for(let i=pts.length-1;i>=0;i--)X.lineTo(pts[i][0],pts[i][1]+w/2);X.closePath();X.fillStyle=c1;X.fill();X.lineWidth=w*.25;X.strokeStyle=c2;X.stroke();}

// spotlight + vignette
function spot(x=720,y=470,r=560,a=.35){glow('white',x,y,r,a);}
function vignette(a=.55){const g=X.createRadialGradient(720,540,380,720,540,980);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(10,2,0,${a})`);X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);}

// ---------- brush flame slash ----------
// points along a quadratic curve from a to b with control c; p = draw-on progress (0..1.6), strands of fire
function flameSlash(a,b,c,p,width,seed=1,hot=1,blend='lighter'){
 if(p<=0)return;const r=rng(seed);const head=clamp(p),tail=clamp(p-.55);if(head<=tail)return;
 const fade=p>1?clamp(1-(p-1)/.6):1;
 const Q=(k)=>{const u=1-k;return[u*u*a[0]+2*u*k*c[0]+k*k*b[0],u*u*a[1]+2*u*k*c[1]+k*k*b[1]];};
 X.save();X.globalCompositeOperation=blend;
 const strands=9;
 for(let s=0;s<strands;s++){const off=(r()-.5)*width*1.1,wob=r()*6,ww=width*(.25+r()*.5),col=s%3;
  const N=40;const top=[],bot=[];
  for(let i=0;i<=N;i++){const k=lerp(tail,head,i/N);const q=Q(k),q2=Q(Math.min(1,k+.01));let nx=-(q2[1]-q[1]),ny=q2[0]-q[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;
   const env=Math.sin(Math.PI*i/N);const o=off*env+Math.sin(i*.5+wob+p*8)*width*.08;const hw=ww*env*.5;
   top.push([q[0]+nx*(o-hw),q[1]+ny*(o-hw)]);bot.push([q[0]+nx*(o+hw),q[1]+ny*(o+hw)]);}
  X.beginPath();X.moveTo(top[0][0],top[0][1]);top.forEach(v=>X.lineTo(v[0],v[1]));for(let i=bot.length-1;i>=0;i--)X.lineTo(bot[i][0],bot[i][1]);X.closePath();
  X.globalAlpha=fade*(col===0?.55:col===1?.45:.35);X.fillStyle=col===0?'#ff5a12':col===1?'#ffa020':'#ff2a10';X.fill();}
 // hot core
 const N=40;X.lineCap='round';
 for(let pass=0;pass<2;pass++){X.beginPath();for(let i=0;i<=N;i++){const q=Q(lerp(tail,head,i/N));i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]);}
  X.globalAlpha=fade*(pass?1:.6)*hot;X.strokeStyle=pass?'#fffbe6':'#ffd860';X.lineWidth=pass?width*.09:width*.28;X.stroke();}
 // curling tongues
 for(let i=0;i<6;i++){const k=lerp(tail,head,(i+.5)/6);const q=Q(k),q2=Q(Math.min(1,k+.01));const ang=Math.atan2(q2[1]-q[1],q2[0]-q[0])+(r()<.5?-1:1)*(.5+r()*.5)+Math.PI,len=width*(.35+r()*.35);X.globalAlpha=fade*.3;X.strokeStyle=i%2?'#ffb030':'#ff6a1a';X.lineWidth=width*.08;
  X.beginPath();X.moveTo(q[0],q[1]);X.quadraticCurveTo(q[0]+Math.cos(ang)*len,q[1]+Math.sin(ang)*len,q[0]+Math.cos(ang+.5)*len*1.3,q[1]+Math.sin(ang+.5)*len*1.3);X.stroke();}
 // sparks along the head
 const hq=Q(head);glow('fire',hq[0],hq[1],width*1.4,fade*.9);
 for(let i=0;i<14;i++){const k=lerp(tail,head,r());const q=Q(k);const d=(p-k)*500;const ang=r()*6.28;glow('gold',q[0]+Math.cos(ang)*d*r(),q[1]+Math.sin(ang)*d*r()-d*.3,6+r()*8,fade*.8);}
 X.restore();}
// full-screen transition slash + flash at time tc
function cutFX(t,tc,dir=1,seed=3){const k=(t-tc+.25)/.7;if(k<0||k>1.4)return;
 const a=dir>0?[-200,1100]:[1640,1100],b=dir>0?[1640,-50]:[-200,-50],c=[720,dir>0?700:700];
 flameSlash(a,b,c,k*1.6,260,seed);
 const f=1-Math.abs(t-tc)/.18;if(f>0){X.save();X.globalCompositeOperation='lighter';X.fillStyle=`rgba(255,240,210,${f*.85})`;X.fillRect(-200,-200,W+400,H+400);X.restore();}}
function speedLines(cx,cy,t,a=.5,col='255,255,255',n=70){X.save();X.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const ang=hash(i+Math.floor(t*12)*.37)*6.28,r0=260+hash(i*3+Math.floor(t*12))*240,len=500+hash(i+7)*600,w=.004+hash(i+3)*.008;
 X.globalAlpha=a*(.4+.6*hash(i+11));X.fillStyle=`rgb(${col})`;X.beginPath();X.moveTo(cx+Math.cos(ang)*r0,cy+Math.sin(ang)*r0);X.lineTo(cx+Math.cos(ang-w)*(r0+len),cy+Math.sin(ang-w)*(r0+len));X.lineTo(cx+Math.cos(ang+w)*(r0+len),cy+Math.sin(ang+w)*(r0+len));X.fill();}X.restore();}
function streak(x0,y0,x1,y1,p,w=10,sp='gold'){if(p<=0||p>1.3)return;const k=clamp(p),f=p>1?1-(p-1)/.3:1;const x=lerp(x0,x1,k),y=lerp(y0,y1,k);X.save();X.globalCompositeOperation='lighter';X.lineCap='round';
 const tx=lerp(x0,x1,Math.max(0,k-.5)),ty=lerp(y0,y1,Math.max(0,k-.5));const g=X.createLinearGradient(tx,ty,x,y);g.addColorStop(0,'rgba(255,200,80,0)');g.addColorStop(1,sp==='blue'?'rgba(170,220,255,1)':'rgba(255,250,220,1)');
 X.globalAlpha=f;X.strokeStyle=g;X.lineWidth=w;X.beginPath();X.moveTo(tx,ty);X.lineTo(x,y);X.stroke();X.lineWidth=w*3;X.globalAlpha=f*.25;X.stroke();X.restore();glow(sp,x,y,w*5,f);}

// ---------- kinetic captions ----------
const SEG=new Intl.Segmenter('th',{granularity:'grapheme'});
function graphemes(s){return Array.from(SEG.segment(s),x=>x.segment);}
// parts: [[text, style]] style: 0 white, 1 gold key, 2 red key, 3 blue key
function cap(t,t0,t1,parts,x,y,size,o={}){
 if(t<t0-.01||t>t1)return;const out=clamp((t1-t)/.18);const fx=o.fx||'drop';
 X.save();X.font=`900 ${size}px K`;X.textBaseline='alphabetic';X.lineJoin='round';
 const items=[];let tw=0;parts.forEach(([s,st])=>graphemes(s).forEach(g=>{const w=X.measureText(g).width;items.push({g,st,w});tw+=w;}));
 let cx=x-tw/2;const st0=o.stagger??.035;
 // dark plate glow behind for legibility
 items.forEach((it,i)=>{it.x=cx;cx+=it.w;it.k=clamp((t-t0-i*st0)/.32);});
 for(const pass of [0,1,2]){items.forEach(it=>{if(it.k<=0)return;let dy=0,sc=1,rot=0;const k=it.k;
  if(fx==='drop'){dy=-(1-ebounce(k))*size*.9;sc=1;}
  else if(fx==='slam'){sc=lerp(2.2,1,eo(k));}
  else if(fx==='pop'){sc=eback(k);}
  if(it.st&&o.pulse)sc*=1+.06*Math.sin((t-t0)*8);
  X.save();X.globalAlpha=out*clamp(k*3);X.translate(it.x+it.w/2,y+dy);X.scale(sc,sc);X.rotate(rot);
  if(pass===0){X.lineWidth=size*.2;X.strokeStyle=o.edge||'#1d0703';X.shadowColor='rgba(0,0,0,.55)';X.shadowBlur=size*.15;X.strokeText(it.g,-it.w/2,0);}
  else if(pass===1){if(it.st){X.shadowColor=it.st===3?'rgba(60,160,255,.9)':it.st===2?'rgba(255,40,20,.9)':'rgba(255,140,0,.95)';X.shadowBlur=size*.45;}
   X.lineWidth=size*.07;X.strokeStyle=it.st===1?'#ff7a00':it.st===2?'#b80000':it.st===3?'#0a4fd0':'#ffffff';X.strokeText(it.g,-it.w/2,0);}
  else{const g=X.createLinearGradient(0,-size*.8,0,size*.1);
   if(it.st===1){g.addColorStop(0,'#fffbe0');g.addColorStop(.45,'#ffe066');g.addColorStop(1,'#ff9d00');}
   else if(it.st===2){g.addColorStop(0,'#ffe0d8');g.addColorStop(.4,'#ff4a3a');g.addColorStop(1,'#c00000');}
   else if(it.st===3){g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#9fdcff');g.addColorStop(1,'#2d8cff');}
   else{g.addColorStop(0,'#ffffff');g.addColorStop(1,'#ffe9cf');}
   X.fillStyle=g;X.fillText(it.g,-it.w/2,0);}
  X.restore();});}
 X.restore();}
// small label
function label(t,t0,s,x,y,size,col='#fff',o={}){if(t<t0)return;const k=clamp((t-t0)/.35);X.save();X.globalAlpha=k*(o.a??1);X.font=`${o.w||900} ${size}px K`;X.textAlign='center';X.lineJoin='round';X.translate(x,y);const sc=eback(k);X.scale(sc,sc);
 X.lineWidth=size*.28;X.strokeStyle=o.edge||'#1d0703';X.strokeText(s,0,0);X.fillStyle=col;X.fillText(s,0,0);X.restore();}
// pill sticker
function pill(t,t0,s,x,y,size,o={}){if(t<t0)return;const k=clamp((t-t0)/.4);X.save();X.font=`900 ${size}px K`;const w=X.measureText(s).width+size*1.1,h=size*1.55;X.translate(x,y);X.scale(eback(k),eback(k));X.rotate(o.rot||0);
 X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=18;X.shadowOffsetY=6;rr(-w/2,-h/2,w,h,h/2);const g=X.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,o.c1||'#3a1206');g.addColorStop(1,o.c2||'#170502');X.fillStyle=g;X.fill();X.shadowColor='transparent';
 X.lineWidth=5;const bg=X.createLinearGradient(-w/2,0,w/2,0);bg.addColorStop(0,'#ffe27a');bg.addColorStop(.5,'#fff7d0');bg.addColorStop(1,'#ff9d00');X.strokeStyle=o.border||bg;X.stroke();
 X.fillStyle=o.fg||'#fff4d6';X.textAlign='center';X.textBaseline='middle';X.fillText(s,0,size*.06);X.restore();}
function rr(x,y,w,h,r){X.beginPath();X.moveTo(x+r,y);X.arcTo(x+w,y,x+w,y+h,r);X.arcTo(x+w,y+h,x,y+h,r);X.arcTo(x,y+h,x,y,r);X.arcTo(x,y,x+w,y,r);X.closePath();}
// red hand-drawn annotation ellipse
function redCircle(t,t0,x,y,rx,ry,o={}){if(t<t0)return;const k=eo(clamp((t-t0)/.3));X.save();X.strokeStyle='#E8231F';X.lineWidth=o.lw||10;X.lineCap='round';X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=8;
 X.beginPath();const N=60,end=k*1.12;for(let i=0;i<=N*end;i++){const a=-Math.PI*.6+i/N*Math.PI*2;const w=1+.04*Math.sin(i*.4+1.3);const px=x+Math.cos(a)*rx*w,py=y+Math.sin(a)*ry*w*(1+.03*i/N);i?X.lineTo(px,py):X.moveTo(px,py);}X.stroke();X.restore();}
function redArrow(t,t0,x,y,len=90,ang=Math.PI/2){if(t<t0)return;const k=eo(clamp((t-t0)/.25));const bob=Math.sin((t-t0)*7)*6;X.save();X.translate(x,y+bob);X.rotate(ang-Math.PI/2);X.strokeStyle='#E8231F';X.lineWidth=11;X.lineCap='round';X.lineJoin='round';X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=8;
 X.beginPath();X.moveTo(0,-len*k);X.lineTo(0,0);X.moveTo(-26,-30);X.lineTo(0,0);X.lineTo(26,-30);X.globalAlpha=k;X.stroke();X.restore();}

// ---------- characters / props ----------
// anime eye (front). s=scale (half width ~ s), open 0..1, mood 'ok'|'tired'|'glow'
function eyeFront(cx,cy,s,t,o={}){const open=o.open??1,tired=o.tired||0,gl=o.glow||0;
 X.save();X.translate(cx,cy);
 const top=-s*.62*open,bot=s*.42*open;
 const lid=()=>{X.beginPath();X.moveTo(-s,s*.05);X.bezierCurveTo(-s*.55,top*1.25,s*.45,top*1.3,s*1.02,-s*.12);X.bezierCurveTo(s*.6,bot*1.1,-s*.5,bot*1.1,-s,s*.05);X.closePath();};
 // white glow behind
 if(gl>0)glow('gold',0,0,s*2.2,gl*.8);
 lid();const sg=X.createLinearGradient(0,top,0,bot);sg.addColorStop(0,'#e9d8cf');sg.addColorStop(.35,'#ffffff');sg.addColorStop(1,'#f4eee8');X.fillStyle=sg;X.fill();
 X.save();lid();X.clip();
 if(tired>0){X.strokeStyle=`rgba(220,40,40,${.7*tired})`;X.lineWidth=2.5;for(let i=0;i<7;i++){const r=rng(i+40);X.beginPath();const sx=(r()<.5?-1:1)*s*.95,sy=(r()-.5)*s*.3;X.moveTo(sx,sy);X.quadraticCurveTo(sx*.75,sy+(r()-.5)*s*.3,sx*.5,(r()-.5)*s*.3);X.stroke();}}
 const ir=s*.5,lx=(o.look||0)*s*.15;
 const ig=X.createRadialGradient(lx,-ir*.2,ir*.1,lx,0,ir);
 if(gl>.5){ig.addColorStop(0,'#fff6c0');ig.addColorStop(.45,'#ffb21e');ig.addColorStop(.85,'#c25200');ig.addColorStop(1,'#5a1800');}
 else{ig.addColorStop(0,'#ffcf6a');ig.addColorStop(.5,'#b5651d');ig.addColorStop(.9,'#4a1c08');ig.addColorStop(1,'#220a03');}
 X.fillStyle=ig;X.beginPath();X.arc(lx,0,ir,0,7);X.fill();
 // iris streaks
 X.strokeStyle='rgba(255,220,140,.35)';X.lineWidth=2;for(let i=0;i<24;i++){const a=i/24*6.28;X.beginPath();X.moveTo(lx+Math.cos(a)*ir*.35,Math.sin(a)*ir*.35);X.lineTo(lx+Math.cos(a)*ir*.92,Math.sin(a)*ir*.92);X.stroke();}
 X.fillStyle='#120402';X.beginPath();X.arc(lx,0,ir*.42,0,7);X.fill();
 // lid shadow
 const ls=X.createLinearGradient(0,top,0,top+s*.45);ls.addColorStop(0,'rgba(60,20,10,.55)');ls.addColorStop(1,'rgba(60,20,10,0)');X.fillStyle=ls;X.fillRect(-s*1.2,top-10,s*2.4,s*.6);
 // highlights
 X.fillStyle='#fff';X.beginPath();X.ellipse(lx-ir*.35,-ir*.38,ir*.22,ir*.15,-.5,0,7);X.fill();X.beginPath();X.arc(lx+ir*.38,ir*.32,ir*.08,0,7);X.fill();
 if(gl>.5){X.save();X.globalCompositeOperation='lighter';X.globalAlpha=gl*.6;X.drawImage(SP.gold,lx-ir,-ir,ir*2,ir*2);X.restore();}
 X.restore();
 // upper lash line
 X.lineCap='round';X.lineJoin='round';X.strokeStyle='#1a0703';X.lineWidth=s*.11;
 X.beginPath();X.moveTo(-s*1.02,s*.06);X.bezierCurveTo(-s*.55,top*1.25,s*.45,top*1.3,s*1.02,-s*.12);X.stroke();
 X.lineWidth=s*.07;X.beginPath();X.moveTo(s*.98,-s*.12);X.quadraticCurveTo(s*1.2,-s*.25,s*1.3,-s*.42);X.stroke();X.beginPath();X.moveTo(s*.9,-s*.2);X.quadraticCurveTo(s*1.08,-s*.4,s*1.1,-s*.55);X.stroke();
 X.lineWidth=s*.035;X.strokeStyle='#3a1208';X.beginPath();X.moveTo(-s*.9,s*.1);X.bezierCurveTo(-s*.5,bot*1.1,s*.5,bot*1.1,s*.95,-s*.05);X.stroke();
 // brow-ish crease
 X.lineWidth=s*.03;X.strokeStyle='rgba(60,20,10,.6)';X.beginPath();X.moveTo(-s*.6,top*1.25-s*.12);X.quadraticCurveTo(0,top*1.55-s*.12,s*.7,top*1.2-s*.12);X.stroke();
 X.restore();}

// eye cross-section; returns geometry helpers
function eyeSection(cx,cy,R,t,o={}){
 X.save();
 // glow ring
 glow('warm',cx,cy,R*1.7,.35);
 // sclera
 let g=X.createRadialGradient(cx-R*.3,cy-R*.3,R*.2,cx,cy,R);g.addColorStop(0,'#fffaf3');g.addColorStop(.8,'#f6dccd');g.addColorStop(1,'#d9a08a');
 X.fillStyle=g;X.beginPath();X.arc(cx,cy,R,0,7);X.fill();
 // vitreous inner
 g=X.createRadialGradient(cx,cy,R*.1,cx,cy,R*.86);g.addColorStop(0,'rgba(255,245,235,.6)');g.addColorStop(1,'rgba(255,215,190,.7)');X.fillStyle=g;X.beginPath();X.arc(cx,cy,R*.86,0,7);X.fill();
 // retina band (back half, right side)
 X.lineCap='round';X.strokeStyle='#e0603a';X.lineWidth=R*.09;X.beginPath();X.arc(cx,cy,R*.88,-Math.PI*.42,Math.PI*.42);X.stroke();
 X.strokeStyle='#ff9a5a';X.lineWidth=R*.03;X.beginPath();X.arc(cx,cy,R*.84,-Math.PI*.42,Math.PI*.42);X.stroke();
 // macula pigment (accumulation)
 const acc=o.acc||0;if(acc>0){glow('gold',cx+R*.88,cy,R*(.25+acc*.35),.4+acc*.6);}
 // optic nerve
 X.fillStyle='#e9a080';X.beginPath();X.moveTo(cx+R*.92,cy+R*.2);X.lineTo(cx+R*1.45,cy+R*.28);X.lineTo(cx+R*1.45,cy+R*.5);X.lineTo(cx+R*.85,cy+R*.42);X.fill();
 // cornea + iris + lens (left)
 X.strokeStyle='rgba(150,210,255,.9)';X.lineWidth=6;X.beginPath();X.arc(cx-R*.62,cy,R*.48,Math.PI*.72,Math.PI*1.28);X.stroke();
 X.fillStyle='#8a4a1c';X.fillRect(cx-R*.86,cy-R*.42,R*.05,R*.26);X.fillRect(cx-R*.86,cy+R*.16,R*.05,R*.26);
 g=X.createRadialGradient(cx-R*.72,cy-R*.05,5,cx-R*.72,cy,R*.2);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(190,225,255,.75)');X.fillStyle=g;X.beginPath();X.ellipse(cx-R*.72,cy,R*.1,R*.2,0,0,7);X.fill();
 X.strokeStyle='#5d2a14';X.lineWidth=5;X.beginPath();X.arc(cx,cy,R,0,7);X.stroke();
 X.restore();}
// protein catchers on the retina, returns their anchor points
function catchers(cx,cy,R,t,n=7,a=1){const pts=[];X.save();X.globalAlpha=a;for(let i=0;i<n;i++){const ang=-Math.PI*.34+i/(n-1)*Math.PI*.68;const bx=cx+Math.cos(ang)*R*.8,by=cy+Math.sin(ang)*R*.8;const ix=-Math.cos(ang),iy=-Math.sin(ang);
 const wig=Math.sin(t*4+i)*.15;const L=R*.13;const tx=bx+ix*L,ty=by+iy*L;
 X.strokeStyle='#1a8f6a';X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(bx,by);X.lineTo(tx,ty);
 const px=-iy,py=ix;X.moveTo(tx,ty);X.lineTo(tx+ix*L*.5+px*L*(.45+wig),ty+iy*L*.5+py*L*(.45+wig));X.moveTo(tx,ty);X.lineTo(tx+ix*L*.5-px*L*(.45+wig),ty+iy*L*.5-py*L*(.45+wig));X.stroke();
 X.fillStyle='#4be0a8';X.beginPath();X.arc(bx,by,6,0,7);X.fill();pts.push([tx+ix*L*.35,ty+iy*L*.35]);}X.restore();return pts;}
function orb(x,y,r,col='gold',letter){glow(col==='gold'?'gold':col,x,y,r*2.4,.9);const g=X.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);
 if(col==='gold'){g.addColorStop(0,'#fffbe0');g.addColorStop(.45,'#ffc928');g.addColorStop(1,'#c26a00');}else if(col==='fire'){g.addColorStop(0,'#fff0d0');g.addColorStop(.45,'#ff8a1e');g.addColorStop(1,'#b02a00');}else{g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#78c4ff');g.addColorStop(1,'#1a4fc0');}
 X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,7);X.fill();X.strokeStyle='rgba(255,255,255,.7)';X.lineWidth=Math.max(2,r*.06);X.stroke();
 if(letter){X.save();X.font=`900 ${r*1.05}px K`;X.textAlign='center';X.textBaseline='middle';X.lineWidth=r*.18;X.lineJoin='round';X.strokeStyle='#5a2000';X.strokeText(letter,x,y+r*.05);X.fillStyle='#fff';X.fillText(letter,x,y+r*.05);X.restore();}}
function hexShield(cx,cy,R,a0,a1,t,k,thick=60){if(k<=0)return;X.save();X.globalCompositeOperation='lighter';const n=11;
 for(let i=0;i<n;i++){const kk=clamp(k*1.6-i/n*.6);if(kk<=0)continue;const ang=lerp(a0,a1,(i+.5)/n);const x=cx+Math.cos(ang)*R,y=cy+Math.sin(ang)*R;const s=thick*.55*eback(kk);
  X.save();X.translate(x,y);X.rotate(ang);X.beginPath();for(let j=0;j<6;j++){const aa=j/6*6.28+Math.PI/6;j?X.lineTo(Math.cos(aa)*s,Math.sin(aa)*s):X.moveTo(Math.cos(aa)*s,Math.sin(aa)*s);}X.closePath();
  X.fillStyle=`rgba(255,190,40,${.28+.12*Math.sin(t*6+i)})`;X.fill();X.strokeStyle='rgba(255,240,170,.95)';X.lineWidth=4;X.stroke();X.restore();}
 X.restore();for(let i=0;i<5;i++){const ang=lerp(a0,a1,(i+.5)/5);glow('gold',cx+Math.cos(ang)*R,cy+Math.sin(ang)*R,thick*1.5,.5*k);}}
function phone(cx,cy,w,h,t,o={}){X.save();X.translate(cx,cy);X.rotate(o.rot||0);X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=30;rr(-w/2,-h/2,w,h,w*.14);X.fillStyle='#1b1b24';X.fill();X.shadowColor='transparent';X.lineWidth=6;X.strokeStyle='#5b5b70';X.stroke();
 rr(-w/2+14,-h/2+14,w-28,h-28,w*.1);const g=X.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'#bfe6ff');g.addColorStop(.5,'#3e9bff');g.addColorStop(1,'#1546c8');X.fillStyle=g;X.fill();
 X.save();X.clip();X.globalAlpha=.35;X.fillStyle='#fff';for(let i=0;i<5;i++){rr(-w/2+34,-h/2+60+i*h*.16,w-68,h*.1,12);X.fill();}X.restore();
 X.fillStyle='#000';rr(-w*.15,-h/2+22,w*.3,14,7);X.fill();X.restore();glow('blue',cx,cy,w*1.6,.6);}
function capsule(x,y,len,rot,o={}){X.save();X.translate(x,y);X.rotate(rot);const r=len*.22;X.shadowColor='rgba(0,0,0,.35)';X.shadowBlur=16;X.shadowOffsetY=6;
 rr(-len/2,-r,len,r*2,r);const g=X.createLinearGradient(0,-r,0,r);g.addColorStop(0,'#ffffff');g.addColorStop(.35,'#f4efe8');g.addColorStop(1,'#cfc6bb');X.fillStyle=g;X.fill();X.shadowColor='transparent';
 X.strokeStyle='rgba(120,100,80,.5)';X.lineWidth=2;X.beginPath();X.moveTo(0,-r);X.lineTo(0,r);X.stroke();X.fillStyle='rgba(255,255,255,.8)';rr(-len*.4,-r*.65,len*.8,r*.28,r*.14);X.fill();X.restore();}
function drawImg(name,cx,cy,h,o={}){const im=IMG[name];if(!im.complete||!im.naturalWidth)return;const w=h*im.naturalWidth/im.naturalHeight;X.save();X.translate(cx,cy);X.rotate(o.rot||0);X.globalAlpha=o.a??1;
 if(o.rim){X.shadowColor=o.rim;X.shadowBlur=o.rimB||40;}X.drawImage(im,-w/2,-h/2,w,h);if(o.rim){X.shadowBlur=0;X.drawImage(im,-w/2,-h/2,w,h);}X.restore();}
function globe(cx,cy,R,t){glow('white',cx,cy,R*1.6,.4);X.save();let g=X.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);g.addColorStop(0,'#bff0ff');g.addColorStop(.5,'#2f8fe0');g.addColorStop(1,'#0b3a8a');X.fillStyle=g;X.beginPath();X.arc(cx,cy,R,0,7);X.fill();X.clip();
 X.fillStyle='rgba(120,220,120,.9)';const rot=t*.4;
 const lands=[[0,-.35,.32,.22],[.9,.1,.28,.36],[1.9,-.2,.38,.25],[2.7,.35,.22,.18],[3.6,-.1,.3,.3],[4.6,.25,.25,.2],[5.4,-.4,.2,.14]];
 lands.forEach(([lon,lat,w,h])=>{const a=lon+rot;const z=Math.cos(a);if(z<-.1)return;const x=cx+Math.sin(a)*R*.95,y=cy+lat*R;X.beginPath();X.ellipse(x,y,w*R*Math.max(.15,z),h*R,0,0,7);X.fill();});
 X.strokeStyle='rgba(255,255,255,.25)';X.lineWidth=2;for(let i=-2;i<=2;i++){X.beginPath();X.ellipse(cx,cy+i*R*.35,R*Math.sqrt(1-Math.pow(i*.35,2)),R*.08,0,0,7);X.stroke();}
 for(let i=0;i<6;i++){const a=i/6*Math.PI+rot%(Math.PI/6);X.beginPath();X.ellipse(cx,cy,Math.abs(Math.sin(a))*R,R,0,0,7);X.stroke();}
 X.restore();X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=4;X.beginPath();X.arc(cx,cy,R,0,7);X.stroke();}
function pin(x,y,t,t0,lbl){if(t<t0)return;const k=eback(clamp((t-t0)/.35));X.save();X.translate(x,y);X.scale(k,k);X.fillStyle='#E8231F';X.strokeStyle='#fff';X.lineWidth=5;X.beginPath();X.arc(0,-50,26,Math.PI*.85,Math.PI*2.15);X.lineTo(0,0);X.closePath();X.fill();X.stroke();X.fillStyle='#fff';X.beginPath();X.arc(0,-50,10,0,7);X.fill();X.restore();}
function searchBar(x,y,w,h,txt,t){X.save();X.shadowColor='rgba(0,0,40,.35)';X.shadowBlur=24;X.shadowOffsetY=8;rr(x-w/2,y-h/2,w,h,h/2);X.fillStyle='#fff';X.fill();X.shadowColor='transparent';X.lineWidth=3;X.strokeStyle='#d7dbe3';X.stroke();
 // magnifier
 X.strokeStyle='#5f6b7a';X.lineWidth=7;X.beginPath();X.arc(x-w/2+h*.55,y-4,h*.17,0,7);X.stroke();X.beginPath();X.moveTo(x-w/2+h*.67,y+h*.1);X.lineTo(x-w/2+h*.8,y+h*.23);X.stroke();
 X.font=`600 ${h*.42}px K`;X.fillStyle='#202124';X.textBaseline='middle';X.fillText(txt,x-w/2+h*1.0,y+3);
 const tw=X.measureText(txt).width;if(Math.floor(t*2.5)%2===0){X.fillStyle='#1a73e8';X.fillRect(x-w/2+h*1.0+tw+4,y-h*.25,4,h*.5);}X.restore();}
function resultCard(x,y,w,h,title,sub,t,t0,hl){if(t<t0)return;const k=eo(clamp((t-t0)/.35));X.save();X.globalAlpha=k;X.translate(0,(1-k)*40);X.shadowColor='rgba(0,0,40,.25)';X.shadowBlur=18;X.shadowOffsetY=6;rr(x-w/2,y-h/2,w,h,22);X.fillStyle='#fff';X.fill();X.shadowColor='transparent';
 X.fillStyle=hl?'#fff4cc':'#f1f3f6';rr(x-w/2+20,y-h/2+20,h-40,h-40,16);X.fill();if(hl)orb(x-w/2+h/2,y,(h-40)*.32,hl==='L'?'gold':'fire',hl);
 X.font=`900 ${h*.3}px K`;X.fillStyle=hl?'#1a0dab':'#9aa3ad';X.textBaseline='middle';X.fillText(title,x-w/2+h+6,y-h*.14);X.font=`600 ${h*.2}px K`;X.fillStyle='#5f6b7a';X.fillText(sub,x-w/2+h+6,y+h*.2);X.restore();}
