// ===== CENTRE-ONLY version: one focal point in the middle, one idea per beat, slower motion =====
const S=[];const sc=(s,e,f)=>S.push({s,e,f});
const C=540;
function bigTxt(y,txt,fs,col,o=1,s=1){return s>0&&o>0?g(`<text font-family="K" font-weight="900" font-size="${fs}" text-anchor="middle" fill="${col}" style="paint-order:stroke" stroke="rgba(0,0,0,.5)" stroke-width="10">${txt}</text>`,{x:C,y,s,o}):'';}
function pill(y,txt,col,o=1,s=1,fs=44){if(s<=0||o<=0)return '';const w=tw(txt,fs,900)+70;return g(`<rect x="${-w/2}" y="-40" width="${w}" height="80" rx="40" fill="${col}"/><text y="15" font-family="K" font-weight="900" font-size="${fs}" text-anchor="middle" fill="#fff">${txt}</text>`,{x:C,y,s,o});}

// 1. 0-5.3  pricier (0.5-1.8) / but absorbs + stays (1.9-3.4) / beats it (3.94)
sc(0,5.3,t=>{let o='',h='';o+=spot(C,1,.9);
 const m=eio(P(t,3.9,.6));               // blue leaves, iCAP moves to the centre
 o+=g(bjar(0,0,360,1-m),{x:lerp(410,250,m),y:700,s:pop(t,0,.4)});
 o+=g(jar(0,0,360),{x:lerp(670,C,m),y:700,s:pop(t,.2,.4)*lerp(1,1.15,m)});
 const pt=1-m;if(pt>0){o+=g(`<rect x="-90" y="-30" width="180" height="60" rx="30" fill="${TEALB}"/><text y="13" font-family="K" font-weight="900" font-size="34" text-anchor="middle" fill="#fff">฿ ถูก</text>`,{x:410,y:770,s:pop(t,.6,.3),o:pt});
  o+=g(`<rect x="-120" y="-30" width="240" height="60" rx="30" fill="${RED}"/><text y="13" font-family="K" font-weight="900" font-size="34" text-anchor="middle" fill="#fff">฿ แพงกว่า</text>`,{x:670,y:770,s:pop(t,1.2,.3),o:pt});}
 // the two wins appear right on the iCAP jar
 o+=g(`<rect x="-120" y="-34" width="240" height="68" rx="34" fill="${GRN}"/><text y="14" font-family="K" font-weight="900" font-size="38" text-anchor="middle" fill="#fff">ดูดซึม ✓</text>`,{x:lerp(670,C,m),y:lerp(420,330,m),s:pop(t,2.1,.35)});
 o+=g(`<rect x="-120" y="-34" width="240" height="68" rx="34" fill="${GRN}"/><text y="14" font-family="K" font-weight="900" font-size="38" text-anchor="middle" fill="#fff">คงอยู่ ✓</text>`,{x:lerp(670,C,m),y:lerp(500,410,m),s:pop(t,2.8,.35)});
 o+=pill(800,'แซงหมด!',RED,1,pop(t,4.3,.4),52);
 return {o,h};});
// 2. 5.3-6.45 the old one = pressed tablet (real photo, centre)
sc(5.3,6.45,t=>{let o='',h='';o+=spot(C,1,.9);
 const q=pop(t,5.32,.35);o+=imgPanel('tabs.jpg',C,480,520,520,-2,cl(q*2),q);
 o+=pill(800,'ตัวเก่า = เม็ดตอก',INK2,1,pop(t,5.45,.3),46);
 return {o,h};});
// 3. 6.45-11.3 dissolves at once (7.6) -> pours into the body -> can't absorb in time (~10.6) -> spills out
sc(6.45,11.3,t=>{let o='',h='';o+=spot(C,1,1);
 const B=body(C,600,1);o+=ch(B.head,P(t,6.5,.4),8)+ch(B.torso,P(t,6.6,.5),8);
 const full=P(t,10.4,.4),fl=full>0&&full<1?Math.sin(full*Math.PI):0;if(fl>0)o+=ch(B.torso,1,14,RED,`opacity="${fl}"`);
 const TY=200;
 if(t<7.6){const sh=t>7.0?Math.sin(t*80)*4:0;o+=tab(C+sh,TY,.9,0,pop(t,6.5,.4)||1);}
 else{const e=eo(P(t,7.6,.5));[[-1,-1,-30],[1,-1,25],[-1,1,40],[1,1,-20],[0,-1.3,10]].forEach(([dx,dy,r])=>o+=shard(C+dx*e*120,TY+dy*e*60+e*e*40,.9,r*e,1-P(t,8.0,.5)));
  const fp=P(t,7.6,.35);if(fp<1)o+=`<circle cx="${C}" cy="${TY}" r="${40+fp*130}" fill="none" stroke="${YEL}" stroke-width="${8*(1-fp)}" opacity="${1-fp}"/>`;}
 // a thick stream falls straight down into the chest; most keeps falling through
 for(let i=0;i<36;i++){const t0=7.65+i*.05;if(t<t0)continue;const u=t-t0;const x=C+(rnd(i,3)-.5)*150;let y=TY+u*520,op=1;
  const keep=i%6==0;const stop=560+(rnd(i,4)-.5)*120;if(keep&&y>stop)y=stop;if(!keep)op=cl(1-(y-820)/120);
  if(op>0)o+=smallZn(x,y,17,op);}
 o+=pill(150,'ดูดซึมไม่ทัน!',RED,1,pop(t,10.6,.4),50);
 return {o,h};});
// 4. 11.3-12.6 the new one (real capsule photo, centre)
sc(11.3,12.6,t=>{let o='',h='';o+=spot(C,1,.9);
 const q=pop(t,11.35,.35);o+=imgPanel('capphoto.jpg',C,470,520,520,2,cl(q*2),q);
 o+=pill(800,'ตัวใหม่ ซิงค์ iCAP',GOLDB,1,pop(t,11.6,.3),46);
 return {o,h};});
// 5. 12.6-15.4 tiny pellets -> zoom into one -> coated in layers (slower zoom)
sc(12.6,15.4,t=>{let o='',h='';o+=spot(C,1,.9);
 const L=600,hh=L*.42,pr=hh*.11;const tx=-L/2+hh/2*.55+1*pr*2.15+pr*.9, ty=-hh/2+pr*1.5+1*pr*2.05;
 const z=eio(P(t,13.2,.9)), zs=lerp(1,190/pr,z), fade=1-P(t,14.0,.25);
 if(fade>0){const Sx=lerp(C+tx,C,z),Sy=lerp(470+ty,470,z);
  o+=`<g transform="translate(${Sx-tx*zs} ${Sy-ty*zs}) scale(${zs})" opacity="${fade}">${capsule(0,0,L,0,'icap')}`;
  const hp=P(t,12.75,.3)*(1-P(t,13.2,.2));if(hp>0)o+=`<circle cx="${tx}" cy="${ty}" r="${pr*1.6}" fill="none" stroke="${YEL}" stroke-width="5"/>`;o+='</g>';}
 if(t<13.2)o+=pill(800,'ข้างในเป็นเม็ดเล็กๆ',INK2,1,pop(t,12.7,.3),44);
 if(t>=13.9){const pts=[];for(let r=0;r<=4;r++)for(let q=-4;q<=4;q++){const x=q*30+(r%2)*15,y=(r-2)*27;if(x*x+y*y<=84*84)pts.push([x,y]);}
  pts.forEach(([x,y],i)=>{const s_=pop(t,14.0+i*.01,.3);if(s_>0)o+=g(smallZn(0,0,14),{x:C+x,y:470+y,s:s_});});
  const segs=[110,150,190].map((r,i)=>({d:`M${C+r},470 A${r},${r} 0 1 1 ${C+r-.01},469.5`,a:14.3+i*.32,dur:.3}));
  const hs=drawSeq(t,'chalk',segs,{exit:.3});segs.forEach((s2,i)=>o+=ch(s2.d,hs.p[i],14,'#fbfaf6'));h+=hs.hand;
  o+=pill(800,'เคลือบหลายชั้น',INK2,1,pop(t,14.3,.3),46);}
 return {o,h};});
// 6. 15.4-17.6 released slowly, one by one
sc(15.4,17.6,t=>{let o='',h='';o+=spot(C,1,.9);
 const pts=[];for(let r=0;r<=4;r++)for(let q=-4;q<=4;q++){const x=q*30+(r%2)*15,y=(r-2)*27;if(x*x+y*y<=84*84)pts.push([x,y]);}
 pts.forEach(([x,y])=>o+=smallZn(C+x,470+y,14));[110,150,190].forEach(r=>o+=ch(`M${C+r},470 A${r},${r} 0 1 1 ${C+r-.01},469.5`,1,14,'#fbfaf6'));
 for(let i=0;i<3;i++){const q=P(t,15.6+i*.65,1.4);if(q<=0||q>=1)continue;o+=smallZn(C,lerp(660,780,q),16,1-q*q);}
 o+=pill(150,'ค่อยๆ ปล่อยทีละนิด',GOLDB,1,pop(t,15.5,.3),46);
 return {o,h};});
// 7. 17.6-24.5 ONE short gut in the centre: first a flood (17.8), then a trickle (19.4) in the SAME place -> stamp
const GD=[440,640];
function gutC(){let o=`<rect x="240" y="330" width="600" height="160" rx="22" fill="rgba(255,240,220,.06)"/>`+ch('M240,330 L840,330',1,7)+ch('M240,490 L840,490',1,7);
 GD.forEach(x=>o+=`<rect x="${x-34}" y="478" width="68" height="26" rx="8" fill="${YEL}"/>`);
 o+=`<rect x="240" y="515" width="600" height="70" rx="14" fill="rgba(226,51,47,.25)"/>`+label(C,630,'เข้าเลือด',30,1,'#ff9b95');
 o+=ch('M845,410 L930,410',1,8,'#9aa0a6')+label(905,380,'ทิ้ง',28,1,'#9aa0a6');return o;}
function run(t,n,gap,takeEvery){let o='',got=0;
 for(let i=0;i<n;i++){const t0=i*gap;if(t<t0)continue;const u=t-t0;const lane=370+(i%3)*40;const door=GD[i%2];const x=240+u*260;
  const takes=i%takeEvery==0;
  if(takes&&x>=door){const v=u-(door-240)/260;if(v<.45)o+=smallZn(door,lerp(lane,550,cl(v/.45)),15);else got++;}
  else if(x<900)o+=smallZn(x,lane,15,cl((900-x)/60));}
 for(let k=0;k<got;k++)o+=smallZn(300+k*44,550,15,1,YEL);return {o,got};}
sc(17.6,24.5,t=>{let o='',h='';o+=spot(C,1,1.1);o+=gutC();
 const flood=t<19.25;
 if(flood){const r=run(t-17.8,12,.06,4);o+=r.o;o+=pill(180,'ยัดทีเดียว',RED,1,pop(t,17.65,.3),50);
  o+=bigTxt(760,`เข้าได้ ${r.got}/12`,70,RED,P(t,18.6,.2));}
 else{const r=run(t-19.4,6,.55,1);o+=r.o;o+=pill(180,'ทีละนิด',GOLDB,1,pop(t,19.3,.3),50);
  o+=bigTxt(760,`เข้าได้ ${r.got}/6`,70,GRN,P(t,20.2,.2));}
 const st=stampMark(C,420,'ดูดซึมดีกว่า!',t,22.6,GRN,360,-6);o+=st.o;h+=st.h;
 return {o,h};});
// 8. 24.5-28.6 stays longer: 2 h vs 6 h (graph, centred, big)
sc(24.5,28.6,t=>{let o='',h='';o+=spot(C,1,1.1);
 o+=axes(1)+ch(BLUE,1,10,BLU)+label(hx(1.8),vy(.8)-30,'ตัวเก่า 2 ชม.',36,1,BLU);
 const hs=drawSeq(t,'chalk',[{d:GOLD,a:25.0,dur:1.6}],{exit:.35});o+=ch(GOLD,hs.p[0],12,YEL);h+=hs.hand;
 const m=P(t,26.8,.3);o+=ch(`M${hx(6)},${vy(.72)-30} L${hx(6)},${Y0}`,m,5,YEL,'stroke-dasharray="0.04 0.03"');
 o+=tag(hx(6),vy(.72)-70,'iCAP 6 ชม.',-3,42,m,pop(t,26.8));
 return {o,h};});
// 9. 28.6-33.2 quality zinc, absorbed well (body fills, centre)
sc(28.6,33.2,t=>{let o='',h='';o+=spot(C,1,.95);
 const B=body(C,600,1.05);o+=ch(B.head,1,8)+ch(B.torso,1,8);
 for(let i=0;i<12;i++){const c=i%4,r=Math.floor(i/4);o+=zdot(C-90+c*60+(r%2)*20,560+r*55,14,YEL,P(t,30.3+i*.12,.25));}
 const gl=P(t,31.8,.9);if(gl>0)o+=`<circle cx="${C}" cy="600" r="${250+gl*15}" fill="none" stroke="${YEL}" stroke-width="6" opacity="${Math.sin(Math.min(gl,1)*Math.PI)*.7}"/>`;
 o+=pill(150,'ซิงค์คุณภาพ',GOLDB,1,pop(t,28.8,.3),50);
 return {o,h};});
// 10. 33.2-40.6 jar centre; ONE badge at a time in the same spot; basket at the end
sc(33.2,40.6,t=>{let o='',h='';o+=spot(C,1,.9);
 o+=g(jar(0,0,440),{x:C,y:720,s:pop(t,33.25,.4)});
 const items=[[33.6,35.3,'ดูดซึมดีกว่า',GRN],[35.4,36.5,'อยู่ได้นาน',GRN],[36.6,40.6,'ปล่อยยาว 6 ชม.',GOLDB]];
 items.forEach(([a,b,txt,col])=>{if(t>=a&&t<b)o+=pill(800,txt+' ✓',col,1,pop(t,a,.3),50);});
 const q=pop(t,39.1,.4);o+=g(`<path d="M-55,-10 L55,-10 L42,45 L-42,45Z" fill="${YEL}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-35,-10 Q0,-60 35,-10" fill="none" stroke="${YEL}" stroke-width="8"/>`,{x:110,y:840,s:q});
 const ar=P(t,39.3,.4);o+=ch('M400,800 Q260,820 170,815',ar,10,YEL)+ch('M200,795 L168,814 L196,838',cl(ar*2-1),10,YEL);
 return {o,h};});
