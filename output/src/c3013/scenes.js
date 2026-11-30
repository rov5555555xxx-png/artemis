// ---------- reference background: spotlight from above (grid is CSS) ----------
function spot(cx,o=1,w=1){if(o<=0)return '';const id='sp'+(UID++);
 return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e6" stop-opacity=".26"/><stop offset="1" stop-color="#fff8e6" stop-opacity=".04"/></linearGradient><radialGradient id="${id}f"><stop offset="0" stop-color="#fff3d6" stop-opacity=".26"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient></defs>
 <g opacity="${o}"><path d="M${cx-55*w},0 L${cx+55*w},0 L${cx+300*w},860 L${cx-300*w},860Z" fill="url(#${id})"/><ellipse cx="${cx}" cy="850" rx="${330*w}" ry="${48*w}" fill="url(#${id}f)"/></g>`;}
function imgPanel(href,cx,cy,w,h,rot=0,o=1,s=1){if(o<=0||s<=0)return '';return `<g opacity="${o}" transform="translate(${cx},${cy}) rotate(${rot}) scale(${s})"><rect x="${-w/2-10}" y="${-h/2-10}" width="${w+20}" height="${h+20}" rx="14" fill="rgba(0,0,0,.45)" transform="translate(6,10)"/><rect x="${-w/2-10}" y="${-h/2-10}" width="${w+20}" height="${h+20}" rx="14" fill="#fbfaf6"/><image href="${href}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/></g>`;}
function rnd(i,k){const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);}
function smallZn(x,y,r=15,o=1,col='#d9dce2'){return `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="#2a2b2e" stroke-width="2.5"/><text x="${x}" y="${y+r*.32}" font-family="K" font-weight="800" font-size="${r*.85}" text-anchor="middle" fill="${INK}">Zn</text></g>`;}
// pressed tablet (white oval, like the user's photo)
function tab(x,y,s=1,rot=0,o=1){return o>0?`<g opacity="${o}" transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><ellipse cx="5" cy="12" rx="120" ry="50" fill="rgba(0,0,0,.4)"/><ellipse rx="120" ry="50" fill="#f6f6f4" stroke="#2a2b2e" stroke-width="3"/><ellipse cx="-28" cy="-16" rx="60" ry="13" fill="#fff"/></g>`:'';}
function shard(x,y,s,rot,o){return o>0?`<g opacity="${o}" transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-40,-20 L30,-28 L45,10 L-10,30 L-48,8Z" fill="#f6f6f4" stroke="#2a2b2e" stroke-width="3"/></g>`:'';}
const S=[];const sc=(s,e,f)=>S.push({s,e,f});

// 1. pricier, but absorption + staying power win
sc(0,3.9,t=>{let o='',h='';const dim=P(t,2.9,.5);
 o+=spot(290,1-dim*.6,.75)+spot(790,1,.75);
 const q=pop(t,0,.35);o+=imgPanel('tabs.jpg',290,460,360,360,-3,cl(q*2)*(1-dim*.45),q);
 o+=label(290,700,'ตัวเก่า',40,1-dim*.45);
 const ph=placeHand(t,'hold',790+112,700-190,-0.35,.5,.35);o+=jar(790+(ph.arrived?0:ph.dx),700+(ph.arrived?0:ph.dy),400);h+=ph.hand;
 o+=tag(290,210,'฿ ถูกกว่า',-4,34,P(t,.5,.2),pop(t,.5));
 o+=tag(790,210,'฿ แพงกว่า',4,34,P(t,.8,.2),pop(t,.8),RED);
 o+=tag(680,780,'ดูดซึม ✓',-3,30,P(t,1.7,.2),pop(t,1.7),GRN)+tag(900,780,'คงอยู่ ✓',3,30,P(t,2.2,.2),pop(t,2.2),GRN);
 const st=stampMark(790,350,'แซงหมด!',t,2.6,RED,280,-8);o+=st.o;h+=st.h;
 return {o,h};});
// 2. the old one is a pressed tablet (real photo)
sc(3.9,6.0,t=>{let o='',h='';o+=spot(540,1,.9);
 const q=pop(t,3.95,.35);o+=imgPanel('tabs.jpg',540,500,540,540,-2,cl(q*2),q);
 const w=write(t,[[540,165,'เม็ดตอก',96,4.3,.7,YEL]]);o+=w.o;h+=w.h;
 return {o,h};});
// 3. dissolves all at once -> flood of Zn, body can't absorb in time, most spills out
sc(6.0,11.3,t=>{let o='',h='';o+=spot(560,1,1.05);
 const BX=740,BY=520;const B=body(BX,BY,1);
 const full=P(t,9.5,.25),fl=full>0&&full<1?Math.sin(full*Math.PI):0;
 o+=ch(B.head,P(t,6.05,.3),8)+ch(B.torso,P(t,6.1,.4),8);
 if(fl>0)o+=ch(B.torso,1,14,RED,`opacity="${fl}"`);
 const CX=250,CY=380;
 if(t<6.6){const sh=t>6.3?Math.sin(t*90)*3:0;o+=tab(CX+sh,CY,1,-10,pop(t,6.0,.3)||1);}
 else{const e=eo(P(t,6.6,.4));[[-1,-1,-30],[1,-1,25],[-1,1,40],[1,1,-20],[0,-1.3,10]].forEach(([dx,dy,r],k)=>o+=shard(CX+dx*e*110,CY+dy*e*80+e*e*60,1,r*e,1-P(t,6.9,.4)));
  const fp=P(t,6.6,.25);if(fp<1)o+=`<circle cx="${CX}" cy="${CY}" r="${40+fp*120}" fill="none" stroke="${YEL}" stroke-width="${8*(1-fp)}" opacity="${1-fp}"/>`;}
 const N=40,KEEP=7;const slots=[[-60,-60],[0,-70],[60,-60],[-35,-10],[35,-10],[-60,40],[60,40]];
 for(let i=0;i<N;i++){const t0=6.62+i*.016;if(t<t0)continue;const u=t-t0;
  const bx=CX+(rnd(i,1)-.5)*150,by=CY+(rnd(i,2)-.5)*130,ex=BX+(rnd(i,3)-.5)*120,ey=BY-60+(rnd(i,4)-.5)*90;let x,y,op2=1;
  if(u<.18){const e=eo(u/.18);x=lerp(CX,bx,e);y=lerp(CY,by,e);}
  else if(u<.6){const e=eio((u-.18)/.42);x=lerp(bx,ex,e);y=lerp(by,ey,e)-Math.sin(e*Math.PI)*50;}
  else if(i<KEEP){const e=eo(cl((u-.6)/.3));x=lerp(ex,BX+slots[i][0],e);y=lerp(ey,BY+slots[i][1],e);}
  else{const w=u-.6-(i*.035);if(w<0){x=ex;y=ey;}else{x=ex+(rnd(i,5)-.5)*80*w;y=ey+200*w+260*w*w;op2=cl(1-(y-760)/200);}}
  if(op2>0)o+=smallZn(x,y,17,op2);}
 o+=ch(`M${BX},720 L${BX},860`,P(t,9.8,.3),9,RED)+ch(`M${BX-24},832 L${BX},864 L${BX+24},832`,P(t,10.1,.1),9,RED);
 o+=tag(260,600,'สลายรวดเดียว',-3,32,P(t,7.2,.2),pop(t,7.2),RED);
 return {o,h};});
// 4. new one: real capsule photo -> drawn iCAP capsule -> zoom into one pellet -> coated in layers
sc(11.3,15.4,t=>{let o='',h='';o+=spot(540,1,.95);
 const pf=1-P(t,12.3,.3);if(pf>0){const q=pop(t,11.35,.35);o+=imgPanel('capphoto.jpg',540,480,500,500,2,cl(q*2)*pf,q);}
 if(t<12.6){const w=write(t,[[540,150,'ซิงค์ iCAP',90,11.6,.8,YEL]]);o+=w.o;h+=w.h;}
 if(t>=12.25){const cx=540,cy=470,L=560,hh=L*.42,pr=hh*.11;
  const tx=-L/2+hh/2*.55+1*pr*2.15+pr*.9, ty=-hh/2+pr*1.5+1*pr*2.05;
  const z=eio(P(t,13.35,.6)), zs=lerp(1,190/pr,z), fade=1-P(t,13.75,.2);
  const ph=placeHand(t,'pinch',cx,cy,12.25,.45,.25);
  if(fade>0){const px=cx+(ph.arrived?0:ph.dx),py=cy+(ph.arrived?0:ph.dy);const Sx=lerp(px+tx,540,z),Sy=lerp(py+ty,450,z);
   o+=`<g transform="translate(${Sx-tx*zs} ${Sy-ty*zs}) scale(${zs})" opacity="${fade}">${capsule(0,0,L,0,'icap')}`;
   const hp=P(t,12.95,.3)*(1-P(t,13.35,.15));if(hp>0)o+=ch(`M${tx+pr*1.6},${ty} A${pr*1.6},${pr*1.6} 0 1 1 ${tx+pr*1.6-.01},${ty-.5}`,hp,5,YEL);
   o+='</g>';
   if(t<13.35)o+=label(cx,cy+190,'เม็ดเล็กๆ',44,P(t,12.7,.2),YEL);}
  h+=ph.hand;
  if(t>=13.6){const cxs=540,cys=450;
   const pts=[];for(let r=0;r<=4;r++)for(let q=-4;q<=4;q++){const x=q*30+(r%2)*15,y=(r-2)*27;if(x*x+y*y<=84*84)pts.push([x,y]);}
   pts.forEach(([x,y],i)=>{const s_=pop(t,13.75+i*.008,.25);if(s_>0)o+=g(smallZn(0,0,14),{x:cxs+x,y:cys+y,s:s_});});
   const segs=[110,150,190].map((r,i)=>({d:`M${cxs+r},${cys} A${r},${r} 0 1 1 ${cxs+r-.01},${cys-.5}`,a:14.05+i*.28,dur:.26}));
   const hs=drawSeq(t,'chalk',segs,{exit:.3});segs.forEach((s2,i)=>o+=ch(s2.d,hs.p[i],14,'#fbfaf6'));h+=hs.hand;
   o+=heading(cxs,170,'เคลือบหลายชั้น',62,P(t,14.0,.4));}}
 return {o,h};});
// 5. Zn released slowly, one by one
sc(15.4,17.6,t=>{let o='',h='';o+=spot(540,1,.95);const cxs=540,cys=450;
 const pts=[];for(let r=0;r<=4;r++)for(let q=-4;q<=4;q++){const x=q*30+(r%2)*15,y=(r-2)*27;if(x*x+y*y<=84*84)pts.push([x,y]);}
 pts.forEach(([x,y])=>o+=smallZn(cxs+x,cys+y,14));[110,150,190].forEach(r=>o+=ch(`M${cxs+r},${cys} A${r},${r} 0 1 1 ${cxs+r-.01},${cys-.5}`,1,14,'#fbfaf6'));
 o+=heading(cxs,170,'เคลือบหลายชั้น',62,1);
 for(let i=0;i<4;i++){const q=P(t,15.55+i*.42,1.1);if(q<=0||q>=1)continue;const ang=(-50+i*35)*Math.PI/180;o+=smallZn(cxs+Math.cos(ang)*lerp(200,330,q),cys+Math.sin(ang)*lerp(200,330,q),15,1-q*q);}
 o+=tag(cxs,760,'ค่อยๆ ปล่อย',-3,40,P(t,15.6,.2),pop(t,15.6));
 return {o,h};});
// 6+7. all at once vs a little at a time -> which absorbs better? -> the slow one
function compare(t,win){let o='',h='';const L=290,R=790,BY=560,s=.78;
 const dimL=win?.45:1;o+=spot(L,dimL,.7)+spot(R,win||t>=19.25?1:0,.7);
 const BL=body(L,BY,s);o+=`<g opacity="${dimL}">`+ch(BL.head,win?1:P(t,17.65,.3),7)+ch(BL.torso,win?1:P(t,17.7,.35),7);
 for(let i=0;i<22;i++){const t0=17.95+i*.012;const tt=win?30:t;if(tt<t0)continue;const u=tt-t0;const ex=L+(rnd(i,7)-.5)*110,ey=BY-50+(rnd(i,8)-.5)*80;let x,y,op=1;
  if(u<.35){const e=eio(u/.35);x=lerp(L,ex,e);y=lerp(150,ey,e);}else if(i<4){x=ex;y=ey;}else{const w=u-.35-i*.03;if(w<0){x=ex;y=ey;}else{x=ex+(rnd(i,9)-.5)*60*w;y=ey+220*w+240*w*w;op=cl(1-(y-760)/150);}}
  if(op>0)o+=smallZn(x,y,15,op);}
 o+='</g>';
 if(win||t>=19.25){const BR=body(R,BY,s);o+=ch(BR.head,win?1:P(t,19.25,.3),7)+ch(BR.torso,win?1:P(t,19.3,.35),7);
  const slots=[[-50,-40],[0,-50],[50,-40],[-30,0],[30,0],[-55,40],[0,40],[55,40]];
  for(let i=0;i<8;i++){const t0=19.5+i*.32;const tt=win?30:t;if(tt<t0)continue;const e=eio(cl((tt-t0)/.35));o+=smallZn(R+slots[i][0],lerp(150,BY-30+slots[i][1],e),15);}}
 if(!win){let w=write(t,[[L,175,'ยัดทีเดียว',64,17.75,.6,RED]]);o+=w.o;h+=w.h;if(t>=19.25){w=write(t,[[R,175,'ทีละนิด',64,19.35,.55,YEL]]);o+=w.o;h+=w.h;}else if(t>=18.4)o+=ctext(L,175,'ยัดทีเดียว',64,1,RED,'middle',900);
  o+=g(`<text font-family="K" font-weight="900" font-size="130" text-anchor="middle" fill="#fff">?</text>`,{x:540,y:480,s:pop(t,20.7,.35)});}
 else{o+=ctext(L,175,'ยัดทีเดียว',64,1,RED,'middle',900)+ctext(R,175,'ทีละนิด',64,1,YEL,'middle',900);
  o+=cross(L,BY-30,150,P(t,22.15,.3));const st=stampMark(R,BY-30,'ดูดซึมดีกว่า!',t,22.4,GRN,330,-6);o+=st.o;h+=st.h;}
 return {o,h};}
sc(17.6,22.0,t=>compare(t,false));
sc(22.0,24.5,t=>compare(t,true));
// 8. released slowly -> stays longer: old 2 h vs iCAP 6 h
sc(24.5,28.6,t=>{let o='',h='';o+=spot(540,1,1.1);
 o+=axes(1)+ch(BLUE,1,10,BLU)+label(hx(1.8),vy(.8)-30,'ตัวเก่า 2 ชม.',34,1,BLU);
 const hs=drawSeq(t,'chalk',[{d:GOLD,a:25.0,dur:1.2}],{exit:.35});o+=ch(GOLD,hs.p[0],12,YEL);h+=hs.hand;
 const m=P(t,26.4,.3);o+=ch(`M${hx(6)},${vy(.72)-30} L${hx(6)},${Y0}`,m,5,YEL,'stroke-dasharray="0.04 0.03"');
 o+=tag(hx(6),vy(.72)-70,'iCAP 6 ชม.',-3,40,m,pop(t,26.4));
 return {o,h};});
// 9. quality zinc, absorbed well, stays in the body
sc(28.6,33.2,t=>{let o='',h='';o+=spot(540,1,.95);
 const B=body(540,560,1.05);o+=ch(B.head,1,8)+ch(B.torso,1,8);
 const w=write(t,[[540,150,'ซิงค์คุณภาพ',80,28.8,.8,YEL]]);o+=w.o;h+=w.h;
 for(let i=0;i<14;i++){const c=i%4,r=Math.floor(i/4);o+=zdot(540-90+c*60+(r%2)*20,510+r*55,14,YEL,P(t,30.3+i*.07,.2));}
 const gl=P(t,31.5,.8);if(gl>0)o+=`<circle cx="540" cy="560" r="${250+gl*15}" fill="none" stroke="${YEL}" stroke-width="6" opacity="${Math.sin(Math.min(gl,1)*Math.PI)*.7}"/>`;
 o+=check(820,330,80,P(t,31.8,.3));
 return {o,h};});
// 10. new formula: absorbs better, stays long, 6 h -> basket bottom-left
sc(33.2,40.6,t=>{let o='',h='';o+=spot(340,1,.75);
 o+=ch('M160,800 L520,800',1,8);o+=jar(340,800,440);
 const w=write(t,[[560,330,'ดูดซึมดีกว่า',58,33.6,.8,CH,'start'],[560,480,'อยู่ได้นาน',58,35.4,.7,CH,'start'],[560,630,'ปล่อยยาว 6 ชม.',58,36.6,.9,YEL,'start']]);o+=w.o;h+=w.h;
 [[525,312,33.4],[525,462,35.2],[525,612,36.4]].forEach(([x,y,a])=>o+=check(x,y,52,P(t,a,.25)));
 const q=pop(t,39.1,.4);o+=g(`<path d="M-55,-10 L55,-10 L42,45 L-42,45Z" fill="${YEL}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-35,-10 Q0,-60 35,-10" fill="none" stroke="${YEL}" stroke-width="8"/>`,{x:110,y:840,s:q});
 const ar=P(t,39.3,.35);o+=ch('M300,860 Q210,850 165,815',ar,10,YEL)+ch('M190,800 L162,812 L176,840',cl(ar*2-1),10,YEL);
 return {o,h};});

