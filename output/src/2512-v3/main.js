import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import pageURL from './page.jpg';
import cardURL from './card.jpg';
import cap1URL from './cap1.jpg';
import cap2URL from './cap2.jpg';
import bottleURL from './bottle60.png';
import boxURL from './box.png';

const cl=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,p)=>a+(b-a)*p;
const eOC=p=>1-Math.pow(1-cl(p),3),eIO=p=>{p=cl(p);return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2};
const eOB=p=>{p=cl(p);return 1+2.70158*Math.pow(p-1,3)+1.70158*Math.pow(p-1,2)};
const P=(t,a,d)=>(t-a)/(d||.3);
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('c'),antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(1440,1440,false);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene();
const BG=new THREE.Color('#1d2026');scene.background=BG;scene.fog=new THREE.Fog(BG,9,22);
const cam=new THREE.PerspectiveCamera(30,1,.1,60);

/* ---------- lights ---------- */
scene.add(new THREE.HemisphereLight('#c8d4ff','#2a211c',1.15));
const key=new THREE.DirectionalLight('#ffe8c8',2.3);key.position.set(3,6,5);key.castShadow=true;
key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-4,right:4,top:5,bottom:-2,near:1,far:20});key.shadow.radius=4;key.shadow.bias=-.0008;scene.add(key);
const rim=new THREE.DirectionalLight('#5a8cff',2.6);rim.position.set(-5,3,-4);scene.add(rim);
const rim2=new THREE.DirectionalLight('#ffb04a',1.5);rim2.position.set(5,2,-3);scene.add(rim2);

/* ---------- helpers ---------- */
const mat=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.62,metalness:0},o||{}));
function mesh(g,m,x,y,z,parent){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=true;o.receiveShadow=true;if(parent)parent.add(o);return o}
const rbox=(w,h,d,r)=>new RoundedBoxGeometry(w,h,d,4,r);
function canvasTex(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return {c,g:c.getContext('2d'),t}}

/* ---------- backdrop: floor, pillars, floating shards, gold dust ---------- */
const floor=mesh(new THREE.CircleGeometry(30,48),mat('#23262d',{roughness:.9}),0,0,0,scene);floor.rotation.x=-Math.PI/2;floor.castShadow=false;
const flat=c=>mat(c,{flatShading:true,roughness:.85});
const busy=[];{const n=scene.children.length;for(let i=0;i<22;i++){const s=i%2?1:-1,x=s*(2.6+rnd()*6),z=-3-rnd()*9,h=2+rnd()*5;mesh(new THREE.CylinderGeometry(.12,.26+rnd()*.2,h,5),flat('#2e333d'),x,h/2,z,scene);mesh(new THREE.IcosahedronGeometry(.25+rnd()*.5,0),flat('#3a404c'),x,h+.1,z,scene)};busy.push(...scene.children.slice(n))}
const shards=[];for(let i=0;i<34;i++){const m=mesh(new THREE.IcosahedronGeometry(.05+rnd()*.17,0),flat(i%4?'#454c5a':'#b98a2e'),(rnd()-.5)*11,.3+rnd()*5,-2-rnd()*6,scene);m.castShadow=false;shards.push({m,y:m.position.y,p:rnd()*6,s:.3+rnd()})}
const dust=(()=>{const n=220,a=new Float32Array(n*3),base=[];for(let i=0;i<n;i++)base.push([(rnd()-.5)*9,rnd()*5,(rnd()-.5)*6-1,.1+rnd()*.3]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));const p=new THREE.Points(g,new THREE.PointsMaterial({color:'#ffd98a',size:.028,transparent:true,opacity:.75,depthWrite:false}));scene.add(p);busy.push(p);return t=>{base.forEach((b,i)=>{a[i*3]=b[0]+Math.sin(t+i)*.06;a[i*3+1]=(b[1]+t*b[3])%5;a[i*3+2]=b[2]});g.attributes.position.needsUpdate=true}})();
function radial(col){const k=canvasTex(256,256),gr=k.g.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');k.g.fillStyle=gr;k.g.fillRect(0,0,256,256);return k.t}
function halo(col,w){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:radial(col),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));s.scale.set(w,w,1);scene.add(s);return s}
const back=halo('rgba(120,150,230,.42)',6.5);back.position.set(0,2.1,-1.8);
const aura=halo('rgba(255,200,80,.9)',3);

/* ---------- character ---------- */
function faceTex(k,expr,blink){const g=k.g;g.clearRect(0,0,512,512);
 const eye=(x,open)=>{g.fillStyle='#17131a';if(open<.3){g.lineWidth=17;g.strokeStyle='#17131a';g.lineCap='round';g.beginPath();g.arc(x,250,34,Math.PI*1.12,Math.PI*1.88);g.stroke();return}g.beginPath();g.roundRect(x-31,218-((expr==='shock')?10:0),62,expr==='shock'?104:88*open,30);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+9,240,13,0,7);g.arc(x-10,278,6,0,7);g.fill()};
 const open=expr==='happy'?0:expr==='tired'?.45:blink?.1:1;eye(160,open);eye(352,open);
 g.strokeStyle='#1d1418';g.lineWidth=24;g.lineCap='round';const br=(x1,y1,x2,y2)=>{g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
 if(expr==='tired'){br(110,190,200,166);br(312,166,402,190)}else if(expr==='shock'){br(110,150,200,138);br(312,138,402,150)}else if(expr==='confident'){br(108,166,206,190);br(306,190,404,166)}else{br(112,180,202,168);br(310,168,400,180)}
 g.fillStyle='rgba(255,110,100,.35)';g.beginPath();g.ellipse(96,340,42,24,0,0,7);g.ellipse(416,340,42,24,0,0,7);g.fill();
 g.fillStyle='#6e2226';
 if(expr==='happy'||expr==='talk'){g.beginPath();g.moveTo(196,358);g.quadraticCurveTo(256,372,316,358);g.quadraticCurveTo(306,452,256,450);g.quadraticCurveTo(206,452,196,358);g.fill();g.fillStyle='#fff';g.fillRect(212,364,88,17);g.fillStyle='#f4797a';g.beginPath();g.ellipse(256,428,34,17,0,0,7);g.fill()}
 else if(expr==='shock'){g.beginPath();g.ellipse(256,410,38,50,0,0,7);g.fill()}
 else if(expr==='eat'){g.beginPath();g.ellipse(256,398,40,34,0,0,7);g.fill()}
 else{g.strokeStyle='#6e2226';g.lineWidth=15;g.beginPath();if(expr==='tired'){g.moveTo(212,420);g.quadraticCurveTo(256,385,300,420)}else{g.moveTo(210,385);g.quadraticCurveTo(262,420,308,370)}g.stroke()}
 k.t.needsUpdate=true}

function makeChar(o){
 const g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const skin=mat(o.skin||'#e0a57c',{roughness:.55}),shirt=mat(o.shirt),pants=mat(o.pants||'#27304a'),dark=mat('#171a22'),hairM=flat(o.hair||'#16141c'),white=mat('#f2efe8');
 for(const s of[-1,1]){mesh(rbox(.36,.86,.4,.09),pants,s*.23,.55,0,body);mesh(rbox(.42,.22,.58,.08),white,s*.23,.11,.07,body);mesh(rbox(.44,.07,.6,.03),dark,s*.23,.035,.07,body)}
 mesh(rbox(.86,.2,.54,.07),dark,0,1.02,0,body);mesh(rbox(.15,.12,.04,.02),mat('#d9a93a',{metalness:.6,roughness:.3}),0,1.02,.28,body);
 const torso=new THREE.Group();torso.position.y=1.05;body.add(torso);
 mesh(rbox(.98,1.02,.6,.2),shirt,0,.53,0,torso);
 mesh(rbox(.56,.3,.1,.05),mat(o.shirt2||o.shirt),0,.27,.29,torso);
 for(const s of[-1,1]){mesh(new THREE.CylinderGeometry(.018,.018,.3,8),white,s*.13,.8,.33,torso);mesh(new THREE.SphereGeometry(.036,8,8),white,s*.13,.64,.33,torso)}
 const col=mesh(new THREE.TorusGeometry(.27,.09,10,24),shirt,0,1.05,-.03,torso);col.rotation.x=Math.PI/2-.15;
 const head=new THREE.Group();head.position.y=1.58;torso.add(head);
 mesh(rbox(1.04,.98,.9,.2),skin,0,0,0,head);
 for(const s of[-1,1])mesh(rbox(.14,.24,.2,.06),skin,s*.55,-.06,0,head);
 const fk=canvasTex(512,512);const face=new THREE.Mesh(new THREE.PlaneGeometry(.94,.94),new THREE.MeshStandardMaterial({map:fk.t,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}));face.position.set(0,-.02,.453);head.add(face);
 /* spiky low-poly hair */
 const hr=(x,y,z,r)=>{const m=mesh(new THREE.IcosahedronGeometry(r,0),hairM,x,y,z,head);m.rotation.set(rnd()*3,rnd()*3,rnd()*3)};
 for(let ix=-3;ix<=3;ix++)for(let iz=-2;iz<=2;iz++)hr(ix*.165+(rnd()-.5)*.05,.49+(rnd()*.09)-Math.abs(ix)*.012+(iz===2?-.03:0),iz*.19-.02,.155+rnd()*.05);
 for(let i=0;i<22;i++){const x=(rnd()-.5)*1.05;hr(x,-.1+rnd()*.55,-.46+rnd()*.06,.19)}
 for(const s of[-1,1])for(let i=0;i<5;i++)hr(s*.52,.38-i*.09,.12-i*.12,.14);
 for(let i=0;i<7;i++)hr(-.42+i*.13,.44+(i%2)*.05-(i>4?.05:0),.43,.11);
 let hat=null;
 if(o.hat){hat=new THREE.Group();head.add(hat);const red=mat('#d6222c'),fur=mat('#fbfaf5',{roughness:1});
  const rimm=mesh(new THREE.TorusGeometry(.47,.11,10,28),fur,0,.6,0,hat);rimm.rotation.x=Math.PI/2;
  const c1=mesh(new THREE.CylinderGeometry(.24,.47,.46,20),red,.03,.83,0,hat);c1.rotation.z=-.12;
  const c2=mesh(new THREE.ConeGeometry(.24,.56,20),red,.27,1.08,0,hat);c2.rotation.z=-1.15;
  mesh(new THREE.IcosahedronGeometry(.14,1),fur,.56,1.0,0,hat);hat.rotation.z=-.06}
 /* arms: two-bone IK toward a hand target given in character space */
 const L1=.56,L2=.55;
 const seg=(len,r,m)=>{const p=new THREE.Group();body.add(p);mesh(rbox(r,len+.1,r,.09),m,0,0,0,p);return p};
 const arms=[-1,1].map(s=>({s,u:seg(L1,.28,shirt),f:seg(L2,.23,skin),cuff:mesh(rbox(.29,.16,.29,.06),shirt,0,0,0,body),h:(()=>{const h=new THREE.Group();body.add(h);mesh(rbox(.27,.28,.22,.09),skin,0,0,0,h);const th=mesh(rbox(.1,.19,.11,.045),skin,-s*.15,.06,.04,h);h.userData.th=th;const idx=mesh(rbox(.1,.26,.1,.045),skin,-s*.07,.22,0,h);h.userData.idx=idx;return h})()}));
 const up=V(0,1,0);
 const place=(p,a,b)=>{p.position.copy(a).add(b).multiplyScalar(.5);p.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())};
 function arm(i,target,opt){const A=arms[i],sh=V(A.s*.6,1.92,0);const d=target.clone().sub(sh);let D=d.length();const max=L1+L2-.02;if(D>max){d.multiplyScalar(max/D);D=max}D=Math.max(D,.2);
  const dir=d.clone().normalize();const a=(L1*L1-L2*L2+D*D)/(2*D);const h=Math.sqrt(Math.max(0,L1*L1-a*a));
  const pole=V(A.s*1,-.7,-.25);pole.sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  const el=sh.clone().add(dir.clone().multiplyScalar(a)).add(pole.multiplyScalar(h));const hd=sh.clone().add(dir.multiplyScalar(D));
  place(A.u,sh,el);place(A.f,el,hd);A.cuff.position.copy(el);A.cuff.quaternion.copy(A.u.quaternion);
  const fdir=hd.clone().sub(el).normalize();A.h.position.copy(hd).add(fdir.clone().multiplyScalar(.1));
  A.h.quaternion.setFromUnitVectors(up,(opt&&opt.dir)||fdir);
  A.h.userData.idx.visible=!!(opt&&opt.point);const up2=!!(opt&&opt.thumb),th=A.h.userData.th;th.scale.set(up2?1.35:1,up2?1.7:1,up2?1.35:1);th.position.set(up2?-A.s*.04:-A.s*.15,up2?.22:.06,.04)}
 let lastFace='';
 return {g,body,torso,head,hat,arm,
  face(e,t){const b=((t*0.9+ (o.phase||0))%2.6)<.11;const k=e+b;if(k!==lastFace){faceTex(fk,e,b);lastFace=k}},
  pose(t){body.position.y=Math.abs(Math.sin(t*3.1+(o.phase||0)))*.025;torso.rotation.z=Math.sin(t*2.1+(o.phase||0))*.018;head.rotation.set(Math.sin(t*2.7)*.035,Math.sin(t*1.9+(o.phase||0))*.09,Math.sin(t*2.3+(o.phase||0))*.035);torso.rotation.x=0;head.position.y=1.58}}}

const hero=makeChar({shirt:'#e3a52c',shirt2:'#c98d17',hat:true});scene.add(hero.g);
const grey=makeChar({shirt:'#7b808c',shirt2:'#646a75',pants:'#3b3f48',phase:1.3});scene.add(grey.g);
const pB=makeChar({shirt:'#2f6fe0',shirt2:'#2457b4',phase:2.1,hair:'#3a2316'});scene.add(pB.g);
const pC=makeChar({shirt:'#25a86b',shirt2:'#1c8453',phase:3.4,hair:'#2a1b30'});scene.add(pC.g);

/* ---------- props ---------- */
const loader=new THREE.TextureLoader();const imgs={};
const loadImg=(k,u)=>new Promise(r=>{const i=new Image();i.onload=()=>{imgs[k]=i;r()};i.src=u});
function flatMat(map){return new THREE.MeshBasicMaterial({map,transparent:true,toneMapped:false,fog:false})}
function framed(w,h,tex,frame){const g=new THREE.Group();const b=mesh(rbox(w+.09,h+.09,.07,.03),mat(frame||'#f4f4f6',{roughness:.35}),0,0,0,g);const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),flatMat(tex));p.position.z=.037;g.add(p);scene.add(g);return g}
let phone,phoneK,cardP,photo1,photo2,bottleP,boxP,capsule,arrow,bars=[],coupons=[];
function cutout(k,h){const i=imgs[k],t=new THREE.Texture(i);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;const p=new THREE.Mesh(new THREE.PlaneGeometry(h*i.width/i.height,h),flatMat(t));scene.add(p);return p}
function photoTex(k){const c=canvasTex(900,1060),g=c.g;g.fillStyle='#fff';g.fillRect(0,0,900,1060);g.drawImage(imgs[k],35,35,830,830);g.fillStyle='#16171b';g.font='900 74px K';g.textAlign='center';g.fillText('รูปจริง ZINC iCAP',450,985);c.t.needsUpdate=true;return c.t}
function couponMesh(label){const c=canvasTex(512,300),g=c.g;g.fillStyle='#d62b33';g.beginPath();g.roundRect(8,8,496,284,30);g.fill();g.lineWidth=10;g.strokeStyle='#fff';g.stroke();g.fillStyle='#fff';g.textAlign='center';g.font='900 130px K';g.fillText(label,256,190);g.font='800 46px K';g.fillText('คูปอง',256,70);c.t.needsUpdate=true;const p=new THREE.Mesh(new THREE.PlaneGeometry(.78,.46),flatMat(c.t));scene.add(p);return p}
/* screenshot drawn to a canvas so highlights sit exactly on the real price and basket button */
function drawPhone(price,basket){const g=phoneK.g,W=1080,H=1977;g.drawImage(imgs.page,0,0,W,H);
 const ring=(x,y,rx,ry,p)=>{if(p<=0)return;g.strokeStyle='#ffd400';g.lineWidth=18;g.lineCap='round';g.beginPath();g.ellipse(x,y,rx,ry,0,-1.6,-1.6+Math.min(1,p)*6.5);g.stroke()};
 ring(215,1140,200,88,price);ring(770,1892,315,92,basket);phoneK.t.needsUpdate=true}
/* capsule with visible pellets */
function makeCapsule(){const g=new THREE.Group();const white=mat('#f7f5ee',{roughness:.3});
 mesh(new THREE.CylinderGeometry(.085,.085,.14,20),white,0,.07,0,g);mesh(new THREE.SphereGeometry(.085,20,12,0,7,0,Math.PI/2),white,0,.14,0,g);
 const shell=new THREE.MeshStandardMaterial({color:'#dfeaff',transparent:true,opacity:.28,roughness:.1});mesh(new THREE.CylinderGeometry(.083,.083,.14,20,1,true),shell,0,-.07,0,g);mesh(new THREE.SphereGeometry(.083,20,12,0,7,Math.PI/2,Math.PI/2),shell,0,-.14,0,g);
 const pm=mat('#fff3d2');for(let i=0;i<70;i++){const a=rnd()*7,r=Math.sqrt(rnd())*.062;mesh(new THREE.SphereGeometry(.019,6,6),pm,Math.cos(a)*r,-.19+rnd()*.19,Math.sin(a)*r,g)}
 scene.add(g);return g}
const pellets=Array.from({length:46},(_,i)=>{const m=mesh(new THREE.SphereGeometry(.035,8,8),mat('#ffe7a0',{emissive:'#d99a1e',emissiveIntensity:1.1}),0,0,0,scene);m.castShadow=false;return m});

window.ready=(async()=>{await document.fonts.load('900 70px K','รูปจริง');await document.fonts.load('900 70px K','A1฿');await document.fonts.load('800 46px K','คูปอง');
 await Promise.all([loadImg('page',pageURL),loadImg('card',cardURL),loadImg('cap1',cap1URL),loadImg('cap2',cap2URL),loadImg('bottle',bottleURL),loadImg('box',boxURL)]);
 phoneK=canvasTex(1080,1977);drawPhone(0,0);phone=framed(.93,.93*1977/1080,phoneK.t,'#0d0e12');
 const ck=canvasTex(528,845);ck.g.drawImage(imgs.card,0,0);ck.t.needsUpdate=true;cardP=framed(1.0,1.0*845/528,ck.t);
 photo1=framed(1.12,1.12*1060/900,photoTex('cap1'));photo2=framed(.62,.62*1060/900,photoTex('cap2'));
 bottleP=cutout('bottle',1.35);boxP=cutout('box',1.45);capsule=makeCapsule();
 arrow=new THREE.Group();const am=mat('#ff3d47',{emissive:'#a30f18',emissiveIntensity:.7,flatShading:true});const pts=[V(.55,1.2,0),V(1.0,2.15,0),V(1.3,1.9,0),V(1.75,3.0,0)];
 for(let i=0;i<3;i++){const a=pts[i],b=pts[i+1],m=mesh(new THREE.CylinderGeometry(.09,.09,a.distanceTo(b)+.1,8),am,0,0,0,arrow);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())}
 const tip=mesh(new THREE.ConeGeometry(.24,.45,8),am,1.83,3.15,0,arrow);tip.quaternion.setFromUnitVectors(V(0,1,0),V(.45,1.1,0).normalize());arrow.position.z=-.75;scene.add(arrow);
 bars=[['#8b909b'],['#2fd07c']].map(([c])=>mesh(rbox(.34,1,.34,.06),mat(c,{emissive:c,emissiveIntensity:.18}),0,0,0,scene));
 coupons=['฿ ?','฿ ??','฿ ???'].map(couponMesh);
})();

const SC=[0,2.04,3.44,5.36,6.84,8.62,10.88,13.58,16.2,18.14];
function setCam(px,py,pz,tx,ty,tz){cam.position.set(px,py,pz);cam.lookAt(tx,ty,tz)}
/* two hands holding a flat object centred at (x,y,z) with half width w */
function hold(c,y,z,w,x){x=x||0;c.arm(0,V(x-w,y,z-.1),{dir:V(.2,1,0).normalize()});c.arm(1,V(x+w,y,z-.1),{dir:V(-.2,1,0).normalize()})}
const rest=(c,i)=>c.arm(i,V((i?1:-1)*.72,.95,.15));

window.draw3d=function(t){
 let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k])i=k;const lt=t-SC[i],sw=Math.sin(t*.9);
 [phone,cardP,photo1,photo2,bottleP,boxP,capsule,arrow,...bars,...coupons,...pellets].forEach(o=>o.visible=false);
 [grey,pB,pC].forEach(c=>c.g.visible=false);hero.g.visible=true;hero.g.position.set(0,0,0);hero.g.rotation.set(0,0,0);hero.g.scale.setScalar(1);
 hero.pose(t);hero.hat.visible=(i===0||i===6||i===9);aura.material.opacity=0;aura.position.set(0,1.8,-.6);
 busy.forEach(o=>o.visible=t<5.36);shards.forEach(s=>{s.m.visible=t<5.36;s.m.position.y=s.y+Math.sin(t*s.s+s.p)*.15;s.m.rotation.set(t*s.s*.5,t*s.s*.3,0)});dust(t);
 back.material.color.set(i===7?'#ff8a8a':'#ffffff');
 const show=(o,x,y,z)=>{o.visible=true;o.position.set(x,y,z)};
 if(i===0){const e=eIO(P(t,.1,1.7));hero.face(t<1.3?'talk':'happy',t);
  show(phone,0,1.33+Math.sin(t*3)*.012,.86);phone.scale.setScalar(1.14);phone.rotation.set(-.04,sw*.05,0);hold(hero,.7,1.02,.66);
  drawPhone(P(t,.25,.4),0);setCam(lerp(.5,0,e),lerp(2.45,2.05,e),lerp(8.6,7.8,e),0,lerp(1.95,1.82,e),0)}
 else if(i===1){hero.face(t<2.6?'talk':'confident',t);const e=eOB(P(t,2.04,.45));
  show(bottleP,.36,1.33,.92);show(boxP,-.36,1.38,.74);bottleP.scale.setScalar(.6+.4*e);boxP.scale.setScalar(.6+.4*e);
  hero.arm(0,V(-.82,.95,.55),{dir:V(.5,.4,.6).normalize()});hero.arm(1,V(.82,.95,.6),{dir:V(-.5,.4,.6).normalize()});
  const o=eOC(lt/1.4);setCam(lerp(-1.3,.25,o),1.35,lerp(6.2,6.6,o),0,1.98,0)}
 else if(i===2){hero.face(t<4.9?'talk':'happy',t);const e=eOB(P(t,3.44,.4));
  show(photo1,0,1.5,.95);photo1.scale.setScalar(.5+.5*e);photo1.rotation.set(0,sw*.08,Math.sin(t*2)*.02);hold(hero,1.15,.95,.63);
  const o=eOC(lt/1.9);setCam(lerp(.9,0,o),2.05,lerp(6.3,7.0,o),0,1.86,0)}
 else if(i===3){hero.face('happy',t);const h1=.35*eOC(P(t,5.55,.6)),h2=1.15*eOC(P(t,5.8,.8));
  hero.arm(0,V(-.95,2.25+Math.sin(t*8)*.06,.45),{thumb:true,dir:V(0,1,0)});hero.arm(1,V(.95,2.25+Math.sin(t*8+2)*.06,.45),{thumb:true,dir:V(0,1,0)});
  [[h1,-.27],[h2,.27]].forEach(([h,x],k)=>{show(bars[k],x,.92+Math.max(.02,h)/2,1.05);bars[k].scale.y=Math.max(.02,h)});
  setCam(Math.sin(lt*.8)*.4,2.2,7.1,0,1.83,0)}
 else if(i===4){const eat=eIO(P(t,6.95,.55)),inside=t>7.55,f=eIO(P(t,7.55,.7));
  if(!inside){hero.face(t<7.3?'talk':'eat',t);const mouth=V(.03,2.33,.74),from=V(.62,1.55,1.0),p=from.lerp(mouth,eat);
   hero.arm(1,p.clone().add(V(.2,-.17,-.05)),{dir:V(-.7,.6,0).normalize()});hero.arm(0,V(-.75,1.0,.2));
   show(capsule,p.x,p.y,p.z+.06);capsule.rotation.set(0,t*1.5,1.1);capsule.scale.setScalar(1.25)}
  else{hero.face('happy',t);hero.arm(0,V(-1.15,2.3+Math.sin(t*10)*.05,.35),{thumb:true,dir:V(0,1,0)});hero.arm(1,V(1.15,2.3+Math.sin(t*10)*.05,.35),{thumb:true,dir:V(0,1,0)});
   aura.material.opacity=f*.85;aura.position.set(0,1.6,-.45);aura.scale.setScalar(2.6+f*1.2+Math.sin(t*9)*.15);
   pellets.forEach((m,k)=>{const ph=(t*.55+k*.0618*3)%1,a=k*2.4+t*2;m.visible=true;m.position.set(Math.cos(a)*(.75+.2*Math.sin(k)),.5+ph*2.6,Math.sin(a)*.75);m.scale.setScalar((1-ph*.6)*f)})}
  const z=eIO(P(t,6.84,.75)),out=eIO(P(t,7.55,.5));setCam(0,lerp(2.3,2.15,out),lerp(lerp(5.6,4.7,z),6.9,out),0,lerp(lerp(2.15,2.25,z),1.82,out),0)}
 else if(i===5){grey.g.visible=true;grey.pose(t);hero.g.position.set(.82,0,0);hero.g.rotation.y=-.12;hero.g.scale.setScalar(.82);grey.g.position.set(-.82,0,0);grey.g.rotation.y=.12;grey.g.scale.setScalar(.82);
  const tired=eIO(P(t,8.9,.4));grey.face(tired>.4?'tired':'confident',t);hero.face('happy',t);
  grey.torso.rotation.x=.16*tired;grey.head.position.y=1.58-.1*tired;grey.head.rotation.x=.3*tired;
  grey.arm(0,V(-.7,.95+.02,.1+.3*tired));grey.arm(1,V(.7,.97,.1+.3*tired));
  hero.arm(0,V(-1.0,2.3+Math.sin(t*9)*.07,.3),{thumb:true,dir:V(0,1,0)});hero.arm(1,V(1.0,2.3+Math.sin(t*9+1)*.07,.3),{thumb:true,dir:V(0,1,0)});
  aura.material.opacity=.55*eIO(P(t,9.36,.6));aura.position.set(.82,1.5,-.6);aura.scale.setScalar(3);
  const e=eIO(P(t,10.2,.4));setCam(0,2.1,lerp(8.0,7.55,e),0,1.8,0)}
 else if(i===6){hero.face(t<12.5?'happy':'talk',t);const toP=eIO(P(t,11.9,.3))*(1-eIO(P(t,12.5,.3))),toB=eIO(P(t,12.6,.35));
  show(phone,0,1.33,.86);phone.scale.setScalar(1.14);phone.rotation.set(-.04,sw*.04,0);hold(hero,.7,1.02,.66);
  drawPhone(P(t,11.96,.4),P(t,12.6,.35));
  let tx=0,ty=1.78,d=7.2;ty=lerp(ty,1.35,toP);d=lerp(d,4.6,toP);ty=lerp(ty,1.05,toB);d=lerp(d,4.9,toB);setCam(0,ty+.22,d,tx,ty,0)}
 else if(i===7){const up=t>=15.26;hero.face(t<14.24?'confident':'shock',t);
  show(cardP,0,1.62,.92);cardP.rotation.set(-.03,sw*.06,t>14.24?Math.sin(t*30)*.02*(1-cl(P(t,14.24,.5))):0);hold(hero,1.0,.92,.64);
  if(up){arrow.visible=true;const e=eOB(P(t,15.26,.45));arrow.scale.set(e,e,1)}
  const e=eIO(P(t,14.24,.3)),b=eIO(P(t,15.26,.4));setCam(0,2.0,lerp(lerp(7.0,6.2,e),7.6,b),0,lerp(1.78,1.95,b),0)}
 else if(i===8){[pB,pC].forEach(c=>{c.g.visible=true;c.pose(t)});
  const who=[[pB,-1.2,16.3],[hero,0,16.74],[pC,1.2,17.0]];
  who.forEach(([c,x,a],k)=>{c.g.position.set(x,0,k===1?.25:-.1);c.g.scale.setScalar(.72);c.face(t>17.64?'shock':'happy',t);
   const e=eOB(P(t,a,.3));c.arm(0,V(-.42,1.25,.7),{dir:V(.3,1,0).normalize()});c.arm(1,V(.42,1.25,.7),{dir:V(-.3,1,0).normalize()});
   if(t>=a){show(coupons[k],x,.98+Math.sin(t*4+k*2)*.03,k===1?.88:.55);coupons[k].scale.setScalar(.95*e);coupons[k].rotation.z=(k-1)*.07}});
  setCam(Math.sin(lt*.7)*.35,2.05,lerp(7.9,7.5,eOC(lt/1.9)),0,1.5,0)}
 else{hero.face('happy',t);show(phone,0,1.33+Math.sin(t*3)*.012,.86);phone.scale.setScalar(1.14);phone.rotation.set(-.04,sw*.05,0);hold(hero,.7,1.02,.66);
  drawPhone(P(t,18.2,.3),P(t,18.42,.3));const e=eOC(lt/2);setCam(0,2.05,lerp(7.6,7.0,e),0,1.72,0)}
 cam.zoom=i===5?.78:.9;cam.setViewOffset(1440,1440,0,i===5?-330:-100,1440,1440);cam.updateProjectionMatrix();if(i===0||i===1||i===2||i===6||i===7||i===9){[phone,cardP,photo1,bottleP,boxP,arrow].forEach(o=>o.visible=false);rest(hero,0);rest(hero,1)}
 renderer.render(scene,cam);
};
