// Lutein+ — Dawn Fire style. Timings from the voiceover transcript.
const CUTS=[[4.36,1,11],[5.86,-1,12],[12.56,1,13],[17.30,-1,14],[22.06,1,15],[26.26,-1,16],[31.08,1,17],[36.90,-1,18],[40.22,1,19]];
const SC=[
 {s:0,e:2.94,bg:'dawn',z:[1.0,1.04],d:sOpen},
 {s:2.94,e:4.36,bg:'dawn',z:[1.02,1.08],d:sEye},
 {s:4.36,e:5.86,bg:'dawn',z:[1.0,1.03],d:sEverywhere},
 {s:5.86,e:12.56,bg:'dawnDim',z:[1.0,1.05],d:sRetina},
 {s:12.56,e:17.30,bg:'fire',z:[1.0,1.05],d:sBarrier},
 {s:17.30,e:22.06,bg:'fire',z:[1.0,1.04],d:sHeroes},
 {s:22.06,e:26.26,bg:'fireDark',z:[1.0,1.05],d:sPhone},
 {s:26.26,e:27.9,bg:'dawn',z:[1.0,1.03],d:sDose},
 {s:27.9,e:31.08,bg:'dawnDim',z:[1.0,1.04],d:sDose},
 {s:31.08,e:36.90,bg:'sky',z:[1.0,1.03],d:sSearch},
 {s:36.90,e:40.22,bg:'sky',z:[1.0,1.04],d:sGlobe},
 {s:40.22,e:46.2,bg:'skyHero',z:[1.0,1.05],d:sFinal},
];
function bg(name,t){if(name==='dawn')bgDawn(t);else if(name==='dawnDim'){bgDawn(t,{sunY:760});X.fillStyle='rgba(40,10,0,.35)';X.fillRect(-200,-200,W+400,H+400);spot(720,470,620,.25);}
 else if(name==='fire')bgFire(t);else if(name==='fireDark'){bgFire(t);X.fillStyle='rgba(0,0,30,.25)';X.fillRect(-200,-200,W+400,H+400);}
 else if(name==='sky')bgSky(t);else if(name==='skyHero')bgSky(t,{sunX:720,sunY:420});}

window.render=function(t){
 X.setTransform(DPR,0,0,DPR,0,0);X.clearRect(0,0,W,H);
 const sc=SC.find(s=>t>=s.s&&t<s.e)||SC[SC.length-1];const lt=t-sc.s,k=clamp(lt/(sc.e-sc.s));
 // camera + impact shake
 const z=lerp(sc.z[0],sc.z[1],eio(k));let shx=0,shy=0;CUTS.forEach(([tc])=>{const d=t-tc;if(d>0&&d<.35){const a=(1-d/.35)*10;shx+=Math.sin(d*90)*a;shy+=Math.cos(d*70)*a;}});
 X.setTransform(DPR*z,0,0,DPR*z,DPR*(720-720*z+shx),DPR*(500-500*z+shy));
 bg(sc.bg,t);
 sc.d(t,lt);
 X.setTransform(DPR,0,0,DPR,0,0);
 vignette(sc.bg.startsWith('fire')?.7:.4);
 CUTS.forEach(([tc,dir,seed])=>cutFX(t,tc,dir,seed));
 if(SAFE){X.strokeStyle='rgba(0,255,0,.8)';X.lineWidth=3;X.strokeRect(130,130,1180,820);X.font='900 30px K';X.fillStyle='#0f0';X.fillText(t.toFixed(2),20,40);}
};

// ---- S1 0–2.94: frame 0 title, product + eye, gold stream
function sOpen(t,lt){
 flameSlash([150,860],[1320,170],[560,300],.75+lt*.45,170,21,1,'source-over');
 const bob=Math.sin(t*2)*8;
 glow('gold',430,500,380,.55);
 drawImg('pouch',430,490+bob,560,{rim:'rgba(255,230,160,.95)',rimB:50,rot:-.05});
 eyeFront(1030,420,190,t,{glow:clamp((lt-1.6)/.8),look:-.3});
 // gold particles stream from pouch to eye
 for(let i=0;i<16;i++){const ph=((lt*.9+i/16)%1);if(lt<.5)continue;const x=lerp(560,960,ph),y=lerp(460,420,ph)-Math.sin(ph*Math.PI)*170+Math.sin(i*3)*18;orb(x,y,9+hash(i)*7,'gold');}
 cap(t,-1,2.94,[['รู้ได้ไง?',1]],1030,690,100,{pulse:1});
 cap(t,-1,2.94,[['ต้องวิ่งไปที่ ',0],['ดวงตา',1]],720,905,96,{pulse:1});
}
// ---- S2 2.94–4.36: big eye, retina
function sEye(t,lt){
 speedLines(720,440,t,.35,'255,240,200');
 eyeFront(720,430,330,t,{glow:.9,open:lerp(.85,1,eo(clamp(lt/.4)))});
 for(let i=0;i<10;i++){const a=i/10*6.28+lt*2;const r=lerp(520,60,clamp((lt*1.3+i*.08)%1));orb(720+Math.cos(a)*r,430+Math.sin(a)*r*.6,10,'gold');}
 cap(t,2.94,4.36,[['ช่วยดูแล ',0],['จอประสาทตา',1]],720,900,92);
}
// ---- S3 4.36–5.86: runs everywhere
function sEverywhere(t,lt){
 speedLines(720,480,t,.5,'255,235,180');
 for(let i=0;i<26;i++){const a=hash(i+3)*6.28;const d=((lt*1.1+hash(i)*1)%1);const r=lerp(30,900,eo(d));orb(720+Math.cos(a)*r,480+Math.sin(a)*r*.75,lerp(22,8,d),'gold');}
 glow('white',720,480,260,.9);orb(720,480,60,'gold','L');
 cap(t,4.36,5.86,[['จริงๆ วิ่งไป',0],['ทุกที่',1]],720,880,96);
}
// ---- S4 5.86–12.56: retina proteins catch & store
function sRetina(t,lt){
 const cx=700,cy=450,R=300;const acc=clamp((t-8.9)/3.4);
 eyeSection(cx,cy,R,t,{acc});
 const ca=clamp((t-7.2)/.5);const pts=catchers(cx,cy,R,t,7,ca);
 // flowing particles: from left through lens to retina; after 8.74 they get caught
 for(let i=0;i<22;i++){const per=1.6,ph=((lt/per+hash(i))%1);const target=pts[i%pts.length];
  const sx=cx-R*1.7,sy=cy+(hash(i+5)-.5)*R*.5;const lx=cx-R*.72,ly=cy+(hash(i+5)-.5)*R*.2;
  let x,y;if(ph<.4){const q=ph/.4;x=lerp(sx,lx,q);y=lerp(sy,ly,q);}else{const q=(ph-.4)/.6;x=lerp(lx,target[0],q);y=lerp(ly,target[1],q);
   if(t<8.74){x=lerp(lx,cx+R*1.4,q);y=lerp(ly,target[1]+(hash(i)-.5)*200,q);} }
  orb(x,y,10,'gold');}
 // stuck orbs accumulate
 const stuck=Math.floor(acc*21);for(let j=0;j<stuck;j++){const p=pts[j%pts.length];const ring=Math.floor(j/pts.length);orb(p[0]-ring*14+Math.sin(t*3+j)*2,p[1]+((j%2)?1:-1)*ring*10,9,'gold');}
 if(t>=7.2)label(t,7.2,'โปรตีนจับสาร',cx+R*1.02,cy-R*.95,40,'#7dffcf');
 if(t>=10.06){label(t,10.06,'สะสมที่จุดรับภาพ',cx+R*.6,cy+R*1.08,40,'#ffe066');}
 cap(t,5.86,7.2,[['แต่ ',0],['จอประสาทตา',1],['เรา...',0]],720,900,88);
 cap(t,7.2,8.74,[['มี',0],['โปรตีน',1],['จับสารนี้',0]],720,900,88);
 cap(t,8.74,10.06,[['พอสาร',0],['วิ่งผ่าน',1]],720,900,92);
 cap(t,10.06,12.56,[['ดึงมา ',0],['สะสมไว้',1]],720,900,96,{pulse:1});
}
// ---- S5 12.56–17.30: barrier vs blue light
function sBarrier(t,lt){
 const cx=760,cy=450,R=290;eyeSection(cx,cy,R,t,{acc:1});
 const sk=clamp((t-12.7)/.9);hexShield(cx,cy,R*.74,-Math.PI*.38,Math.PI*.38,t,sk,70);
 // blue light rays hit the shield and turn into gold sparks
 if(t>13.6){for(let i=0;i<6;i++){const per=.9,ph=((t-13.6)/per+i/6)%1;const ang=-Math.PI*.28+hash(i+20)*Math.PI*.56;const tx=cx+Math.cos(ang)*R*.72,ty=cy+Math.sin(ang)*R*.72;
   const sx=-60,sy=cy+(hash(i+30)-.5)*600;streak(sx,sy,tx,ty,ph*1.25,9,'blue');
   if(ph>.78){const b=(ph-.78)/.22;for(let j=0;j<6;j++){const a=j/6*6.28+i;glow('gold',tx+Math.cos(a)*b*60,ty+Math.sin(a)*b*60,14,1-b);}}}}
 glow('blue',100,cy,240,.5);
 cap(t,12.56,13.96,[['เหมือน ',0],['เกราะ',1],['กันแสง',0]],720,900,96,{fx:'slam'});
 cap(t,13.96,15.6,[['ดูดซับ',1],['แสงสีฟ้า',3]],720,900,96);
 cap(t,15.6,17.30,[['ไม่ให้ทำลาย',0],['จอประสาทตา',1]],720,900,86);
}
// ---- S6 17.30–22.06: Lutein + Zeaxanthin heroes, then into the eye
function sHeroes(t,lt){
 if(t<20.14){
  flameSlash([200,820],[1260,150],[560,260],.4+lt*.5,200,31);
  const k1=eback(clamp(lt/.45)),k2=eback(clamp((lt-.5)/.45));
  X.save();X.translate(470,430);X.scale(k1,k1);orb(0,0,150,'gold','L');X.restore();
  X.save();X.translate(970,430);X.scale(k2,k2);orb(0,0,150,'fire','Z');X.restore();
  label(t,17.5,'ลูทีน',470,660,62,'#ffe066');label(t,18.0,'ซีแซนทีน',970,660,62,'#ffb070');
  label(t,17.5,'LUTEIN',470,712,34,'#fff',{w:600});label(t,18.0,'ZEAXANTHIN',970,712,34,'#fff',{w:600});
  cap(t,18.6,20.14,[['ช่วย',0],['ดูดซับ',1],['แสงสีฟ้า',3]],720,900,92);
 }else{
  const k=eio(clamp((t-20.14)/1.0));
  eyeFront(720,430,260,t,{glow:clamp((t-20.9)/.6)});
  orb(lerp(470,690,k),lerp(430,430,k),lerp(150,26,k),'gold','L');orb(lerp(970,750,k),lerp(430,430,k),lerp(150,26,k),'fire','Z');
  if(k>.95)speedLines(720,430,t,.3,'255,220,150',40);
  cap(t,20.14,22.06,[['เข้าไปใน',0],['ดวงตา',1]],720,900,96);
 }
}
// ---- S7 22.06–26.26: heavy phone use, blue light
function sPhone(t,lt){
 const tired=clamp((t-23.9)/.6);
 phone(430,480,280,500,t,{rot:-.08});
 for(let i=0;i<5;i++){const ph=((lt*.9+i/5)%1);streak(520,330+i*60,960,430+(i-2)*40,ph*1.3,10,'blue');}
 if(tired>0){flameSlash([640,900],[1330,160],[1150,760],(t-23.9)*1.2,150,41);}
 eyeFront(1010,430,200,t,{tired,open:lerp(1,.62,tired)});
 cap(t,22.06,23.86,[['เล่น',0],['มือถือ',3],['หนัก',0]],720,900,96);
 cap(t,23.86,26.26,[['ตา',0],['เสื่อมก่อนวัย',2]],720,900,100,{pulse:1});
 redCircle(t,24.5,1010,430,250,150);
}
// ---- S8 26.26–31.08: 1 capsule a day, eye relaxed & shielded
function sDose(t,lt){
 if(t<27.9){
  drawImg('pouch',460,500,560,{rim:'rgba(255,240,190,.95)',rimB:45,rot:-.04});
  const dy=eo(clamp(lt/.5));drawImg('hand',1000,lerp(-150,230,dy),520,{});
  cap(t,26.26,27.9,[['วันละ ',0],['1',1],[' แคปซูล',0]],720,905,96,{pulse:1});
  redCircle(t,26.9,972,444,62,70,{lw:8});
 }else{
  const cx=720,cy=440;eyeFront(cx,cy,240,t,{glow:.6});
  const sk=clamp((t-28)/.6);if(sk>0){X.save();X.globalCompositeOperation='lighter';X.globalAlpha=.35*sk;X.fillStyle='#ffcf4a';X.beginPath();X.ellipse(cx,cy,360,260,0,0,7);X.fill();X.restore();
   hexShield(cx,cy,330,Math.PI*.7,Math.PI*1.3,t,sk,60);}
  for(let i=0;i<4;i++){const ph=((t-27.9)*.9+i/4)%1;const sy=200+i*150;streak(-50,sy,cx-320,cy+(i-1.5)*70,ph*1.25,9,'blue');}
  cap(t,27.9,28.82,[['ดูดซับ',1],['แสงสีฟ้า',3]],720,905,92);
  cap(t,28.82,31.08,[['ตาไม่ต้องรับ',0],['ภาระหนัก',1]],720,905,92);
 }
}
// ---- S9 31.08–36.90: search
function sSearch(t,lt){
 const full='วิตามินดูแลดวงตา';const g=graphemes(full);const n=Math.floor(clamp((t-32.9)/1.4)*g.length);
 searchBar(720,t<35.06?380:250,960,120,g.slice(0,n).join(''),t);
 if(t<32.8){const k=eback(clamp(lt/.4));X.save();X.translate(720,640);X.scale(k,k);orb(0,0,110,'gold','?');X.restore();
  cap(t,31.08,32.8,[['สารนี้คือ',0],['อะไร?',1]],720,900,96);}
 else if(t<35.06){cap(t,32.8,35.06,[['ลองค้นหา ',0],['วิตามินดูแลดวงตา',1]],720,900,80);}
 else{resultCard(720,440,900,150,'Lutein ลูทีน','วิตามินดูแลดวงตา',t,35.2,'L');resultCard(720,610,900,150,'Zeaxanthin ซีแซนทีน','วิตามินดูแลดวงตา',t,35.45,'Z');
  redCircle(t,35.9,720,525,500,190,{lw:10});
  cap(t,35.06,36.9,[['เจอ',0],['2 สารนี้',1],[' หน้าแรก',0]],720,900,92);}
}
// ---- S10 36.90–40.22: widely used abroad
function sGlobe(t,lt){
 globe(720,440,250,t);
 [[560,330,37.0],[880,300,37.25],[640,520,37.5],[830,500,37.75],[740,370,38.6],[950,420,38.8],[520,440,39.0]].forEach(([x,y,t0])=>pin(x,y,t,t0));
 cap(t,36.9,38.6,[['วิตามิน',0],['ดูแลดวงตา',1]],720,900,92);
 cap(t,38.6,40.22,[['ต่างประเทศ',0],['ใช้กันแพร่หลาย',1]],720,900,86);
}
// ---- S11 40.22–end: Dr.Aum hero, MCT oil
function sFinal(t,lt){
 flameSlash([180,900],[1290,120],[520,260],.3+lt*.38,220,51,1,'source-over');
 const k=eback(clamp(lt/.5));const bob=Math.sin(t*1.8)*8;
 glow('gold',720,490,460,.7);
 X.save();X.translate(720,500+bob);X.scale(k,k);X.translate(-720,-500);drawImg('pouch',720,500,600,{rim:'rgba(255,240,190,1)',rimB:60});X.restore();
 pill(t,41.5,'+ MCT Oil',1120,360,52,{rot:.06});
 pill(t,41.9,'ช่วยดูดซึม',1120,470,48,{rot:.06});
 pill(t,40.6,'LUTEIN',320,360,48,{rot:-.06});pill(t,40.9,'ZEAXANTHIN',320,470,44,{rot:-.06});
 if(t>=43.64){redCircle(t,43.8,1120,415,210,120,{lw:9});}
 cap(t,40.22,41.42,[['ของ ',0],['Dr.Aum',1]],720,905,96);
 cap(t,41.42,43.64,[['ใส่ ',0],['MCT Oil',1],[' ช่วยดูดซึม',0]],720,905,86);
 cap(t,43.64,46.2,[['ดูดซึมดี',1],['แน่ๆ',0]],720,905,96,{pulse:1});
}
