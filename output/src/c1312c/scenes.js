// ---------- 1312 extra helpers ----------
function gtub(cx,bottom,h,col='#6b6e74',o=1){const w=h*.9;if(o<=0)return '';return `<g opacity="${o}"><ellipse cx="${cx}" cy="${bottom-4}" rx="${w*.5}" ry="${h*.04}" fill="rgba(0,0,0,.4)"/><path d="M${cx-w*.44},${bottom-h*.82} L${cx+w*.44},${bottom-h*.82} L${cx+w*.4},${bottom} L${cx-w*.4},${bottom}Z" fill="${col}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="${cx-w*.5}" y="${bottom-h}" width="${w}" height="${h*.2}" rx="10" fill="#4a4c51" stroke="${INK}" stroke-width="5"/><rect x="${cx-w*.3}" y="${bottom-h*.6}" width="${w*.6}" height="${h*.26}" rx="8" fill="rgba(255,255,255,.18)"/></g>`;}
function shaker(cx,cy,s,lvl,lab='',labS=0){const id=uid();const body='M-95,-150 L95,-150 L78,190 Q78,205 62,205 L-62,205 Q-78,205 -78,190Z';
 let o=`<defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs><ellipse cx="0" cy="210" rx="110" ry="16" fill="rgba(0,0,0,.4)"/>
 <path d="${body}" fill="rgba(255,255,255,.13)"/>
 <rect x="-120" y="${205-355*lvl}" width="240" height="400" fill="#9b6a43" clip-path="url(#${id})"/>
 <rect x="-120" y="${205-355*lvl}" width="240" height="14" fill="#c08a5c" clip-path="url(#${id})"/>
 <path d="${body}" fill="none" stroke="${CH}" stroke-width="8" stroke-linejoin="round"/>
 <rect x="-105" y="-205" width="210" height="58" rx="14" fill="#2f3135" stroke="${CH}" stroke-width="7"/><rect x="-36" y="-238" width="72" height="36" rx="10" fill="#2f3135" stroke="${CH}" stroke-width="6"/>`;
 for(let i=0;i<4;i++)o+=`<line x1="-60" y1="${130-i*70}" x2="-30" y2="${130-i*70}" stroke="${CH}" stroke-width="5" opacity=".6"/>`;
 if(labS>0)o+=g(`<circle r="95" fill="${YEL}" opacity=".25"/><text y="30" font-family="K" font-weight="900" font-size="92" text-anchor="middle" fill="${YEL}" style="paint-order:stroke" stroke="${INK}" stroke-width="12">${lab}</text>`,{x:0,y:40,s:labS});
 return g(o,{x:cx,y:cy,s});}
function crown(x,y,s){if(s<=0)return '';return g(`<path d="M-80,30 L-90,-40 L-45,-5 L0,-60 L45,-5 L90,-40 L80,30Z" fill="${YEL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-82" y="26" width="164" height="22" rx="6" fill="#f0b81f" stroke="${INK}" stroke-width="6"/><circle cx="0" cy="-62" r="10" fill="${RED}" stroke="${INK}" stroke-width="4"/><circle cx="-90" cy="-42" r="9" fill="${RED}" stroke="${INK}" stroke-width="4"/><circle cx="90" cy="-42" r="9" fill="${RED}" stroke="${INK}" stroke-width="4"/>`,{x,y,s});}
function scissors(x,y,s,open,r=0){const a=open*22;const blade=`<path d="M0,-10 L-210,-4 Q-230,0 -210,6 L0,10Z" fill="#dfe3e8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="62" cy="0" r="34" fill="none" stroke="${RED}" stroke-width="16"/><line x1="0" y1="0" x2="34" y2="0" stroke="${RED}" stroke-width="16"/>`;
 return g(`<g transform="rotate(${a})">${blade}</g><g transform="rotate(${-a})">${blade}</g><circle r="9" fill="${INK}"/>`,{x,y,s,r});}
function phoneCard(x,y,s,o){if(s<=0)return '';return g(`<rect x="-150" y="-44" width="300" height="88" rx="16" fill="#f7f5ef" stroke="${INK}" stroke-width="4"/><image href="isosoy.png" x="-138" y="-36" width="67" height="72"/><text x="-60" y="-6" font-family="K" font-weight="800" font-size="27" fill="${INK}">คำสั่งซื้อใหม่</text><text x="-60" y="28" font-family="K" font-weight="600" font-size="22" fill="#6b6e74">ISO SOY 10 LB</text><circle cx="120" cy="0" r="17" fill="${GRN}"/><path d="M111,0 L118,8 L130,-8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,{x,y,s,o});}
function arcSeg(cx,cy,r,a0,a1){const p=a=>[cx+r*Math.cos((a-90)*Math.PI/180),cy+r*Math.sin((a-90)*Math.PI/180)];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `M${x0},${y0} A${r},${r} 0 ${a1-a0>180?1:0} 1 ${x1},${y1}`;}

// 1. 0-3.5 "กินได้เกือบ 4 เดือน": tub in the middle, calendar flips month by month while the tub's level drains slowly
const MONS=['ธ.ค.','ม.ค.','ก.พ.','มี.ค.'],FLIP=[0,0.75,1.5,2.25];
sc(0,3.5,t=>{let o='',h='';
 const ph=placeHand(t,'hold',540+200,640-230,-0.45,.45,.3);o+=soyTub(540+(ph.arrived?0:ph.dx),640+(ph.arrived?0:ph.dy),330);h+=ph.hand;
 // level gauge (left)
 const lv=lerp(1,.08,eio(P(t,0.3,2.9)));
 o+=`<rect x="150" y="300" width="74" height="320" rx="37" fill="rgba(255,255,255,.08)" stroke="${CH}" stroke-width="6"/><rect x="160" y="${310+300*(1-lv)}" width="54" height="${300*lv}" rx="27" fill="#c08a5c"/>`;
 o+=label(187,670,'ในถัง',34,1,CH);
 // calendar (right) flipping months
 let k=0;FLIP.forEach((f,i)=>{if(t>=f)k=i;});const fl=k>0?P(t,FLIP[k],.25):1;const sy=k>0?lerp(.2,1,eo(fl)):1;
 o+=g(`<rect x="-120" y="-115" width="240" height="230" rx="16" fill="#f7f5ef" stroke="${INK}" stroke-width="5"/><rect x="-120" y="-115" width="240" height="62" rx="16" fill="${RED}"/><rect x="-120" y="-75" width="240" height="22" fill="${RED}"/><text y="-70" font-family="K" font-weight="900" font-size="34" text-anchor="middle" fill="#fff">เดือนที่ ${k+1}</text><text y="55" font-family="K" font-weight="900" font-size="86" text-anchor="middle" fill="${INK}">${MONS[k]}</text>`,{x:870,y:440,s:1}).replace('scale(1)',`scale(1,${sy})`);
 o+=ticks(870,440,130,P(t,2.25,.5),YEL,8);
 o+=bigT(540,800,'1 ถัง กินได้เกือบ 4 เดือน',64,YEL,1+.05*Math.sin(t*6)*Math.exp(-t*.6),-1);
 return {o,h};});
// 2. 3.5-5.0 "113 ครั้ง": 4 month-blocks of days fill with a shake each day (113 filled, 7 empty) = almost every day for 4 months
sc(3.5,5.0,t=>{let o='',h='';
 for(let b=0;b<4;b++){const bx=112+b*220;o+=g(`<text x="102" y="0" font-family="K" font-weight="900" font-size="34" text-anchor="middle" fill="${YEL}">เดือน ${b+1}</text>`,{x:bx,y:258,s:pop(t,3.52+b*.05,.3)});
  for(let c=0;c<30;c++){const i=b*30+c,x=bx+(c%6)*34+17,y=300+Math.floor(c/6)*34;const on=i<113;
   o+=`<rect x="${x-14}" y="${y-14}" width="28" height="28" rx="6" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.25)" stroke-width="2"/>`;
   const sp=on?pop(t,3.6+i*.0085,.2):0;if(sp>0)o+=`<g transform="translate(${x},${y}) scale(${sp})"><circle r="11" fill="#c08a5c" stroke="${CH}" stroke-width="2.5"/></g>`;}}
 const n=Math.round(113*eo(P(t,3.6,.96)));o+=bigT(540,600,n+' ครั้ง',112,YEL,pop(t,3.55,.3)*(n==113?1+.1*Math.exp(-(t-4.6)*6)*Math.sin((t-4.6)*30):1),-2);
 o+=pillC(540,720,'ชงได้แทบทุกวัน 4 เดือน',GRN,pop(t,4.55,.3),42);
 return {o,h};});
// 3. 5.0-7.35 "แต่ละครั้งได้โปรตีน 30 กรัม": scoop 1 + scoop 2 pour into the shaker, then 30 g held big
function scoop(x,y,tilt,flip=1){return g(`<rect x="40" y="-10" width="130" height="20" rx="10" fill="#e9ecef" stroke="${INK}" stroke-width="4"/><path d="M-60,0 A60,52 0 0 0 60,0Z" fill="#f4f2ec" stroke="${INK}" stroke-width="5"/><ellipse cx="0" cy="0" rx="58" ry="12" fill="#c08a5c"/>`,{x,y,r:tilt*flip,s:1}).replace('<g ',`<g transform="scale(${flip},1)" `).replace('transform="scale','data-x="1" transform="scale');}
sc(5.0,7.35,t=>{let o='',h='';
 const l1=.31*eio(P(t,5.45,.4)),l2=.31*eio(P(t,5.95,.4));
 const sc1=(x0,x1,a,dir,lbl,lx)=>{const inn=eo(P(t,a,.3)),out=eio(P(t,a+.75,.3));if(inn<=0||out>=1)return '';const x=lerp(x0,x1,inn)+(x0-x1)*out;const tl=lerp(0,-40,eio(P(t,a+.3,.25)))*(1-out);
  let r=`<g transform="translate(${x},285) scale(${dir},1) rotate(${tl})"><rect x="40" y="-10" width="100" height="20" rx="10" fill="#e9ecef" stroke="${INK}" stroke-width="4"/><path d="M-60,0 A60,52 0 0 0 60,0Z" fill="#f4f2ec" stroke="${INK}" stroke-width="5"/><ellipse cx="0" cy="0" rx="58" ry="12" fill="#c08a5c"/></g>`;
  if(t>a+.4&&t<a+.75)r+=`<rect x="${x-dir*40-9}" y="290" width="18" height="${50}" rx="9" fill="#c08a5c"/>`;
  r+=pillC(lx,430,lbl,INK,inn*(1-out),44);return r;};
 o+=shaker(540,540,.95*pop(t,5.02,.3),l1+l2,'30 g',0);
 o+=sc1(-200,480,5.05,-1,'ช้อนที่ 1',235)+sc1(1280,600,5.55,1,'ช้อนที่ 2',845);
 const gs=pop(t,6.2,.4)*(1+.05*Math.sin((t-6.2)*7));if(gs>0)o+=g(`<circle r="150" fill="${YEL}" opacity=".18"/><circle r="118" fill="${YEL}" opacity=".22"/><text y="45" font-family="K" font-weight="900" font-size="140" text-anchor="middle" fill="${YEL}" style="paint-order:stroke" stroke="${INK}" stroke-width="16">30 g</text>`,{x:540,y:560,s:gs});
 o+=ticks(540,560,150,P(t,6.3,.6),YEL,8);
 return {o,h};});
// 4. 7.35-10.1 "โปรตีนที่ให้เยอะที่สุดเท่าที่เคยเจอ": an ordinary tub gives a short row of shakes, this tub a row across the whole board
function miniCup(x,y,s=1){if(s<=0)return '';return g(`<path d="M-20,-30 L20,-30 L16,30 L-16,30Z" fill="#9b6a43" stroke="${CH}" stroke-width="4" stroke-linejoin="round"/><rect x="-23" y="-42" width="46" height="14" rx="5" fill="#2f3135" stroke="${CH}" stroke-width="3.5"/>`,{x,y,s});}
sc(7.35,10.1,t=>{let o='',h='';
 o+=gtub(165,430,150,'#6b6e74',cl(P(t,7.37,.25)));o+=pillC(165,245,'ทั่วไป',INK,pop(t,7.4,.3),38);
 for(let i=0;i<4;i++)o+=miniCup(300+i*66,400,pop(t,7.6+i*.12,.25));
 o+=soyTub(165,715,185,1,pop(t,7.95,.3));o+=pillC(165,478,'ตัวนี้',RED,pop(t,8.0,.3),38);
 for(let i=0;i<10;i++)o+=miniCup(300+i*66,685,pop(t,8.15+i*.07,.22));
 o+=burst(890,560,80,'เยอะสุด!',YEL,INK,pop(t,8.85,.35),-10,34);
 return {o,h};});
// 5. 10.1-12.24 "ทั้งถัง 10 ปอนด์ หรือ 4 กิโลครึ่ง": hand sets the tub on a scale, needle swings to 4.5
sc(10.1,12.24,t=>{let o='',h='';
 o+=g(`<rect x="-230" y="0" width="460" height="22" rx="10" fill="#cfd3da" stroke="${INK}" stroke-width="5"/><rect x="-200" y="22" width="400" height="150" rx="22" fill="#e9ecef" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="97" r="62" fill="#fff" stroke="${INK}" stroke-width="5"/>`,{x:540,y:560,s:pop(t,10.12,.3)});
 const ph=placeHand(t,'hold',540+200,560-230,10.15,.4,.3);o+=soyTub(540+(ph.arrived?0:ph.dx),560+(ph.arrived?0:ph.dy),300);
 const na=lerp(-120,95,eb(P(t,10.6,.6)));o+=`<line x1="540" y1="657" x2="${540+48*Math.sin(na*Math.PI/180)}" y2="${657-48*Math.cos(na*Math.PI/180)}" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><circle cx="540" cy="657" r="8" fill="${INK}"/>`;
 h+=ph.hand;
 o+=pillC(205,330,'10 ปอนด์',INK,pop(t,10.5,.35),44);
 o+=pillC(870,330,'4.5 กิโล',RED,pop(t,11.25,.35),44);
 return {o,h};});
// 6. 12.24-13.2 "ตกครั้งละไม่กี่บาท": a few coins drop and bounce
sc(12.24,13.2,t=>{let o='',h='';
 o+=shaker(540,450,.7,.62,'',0);
 [[380,-0],[700,.12],[560,.24]].forEach(([x,d],i)=>{const p=P(t,12.3+d,.4);const y=lerp(120,640-i*4,eb(p));if(p>0)o+=coin(x,y,58,'฿','#f2c84b',INK,60);});
 o+=pillC(540,770,'ไม่กี่บาท',GRN,pop(t,12.6,.3),46);
 return {o,h};});
// 7. 13.2-15.5 "คนส่วนใหญ่ชอบสั่ง ในช่วงต้นเดือน": phone, order notifications stack up, then "ต้นเดือน"
sc(13.2,15.5,t=>{let o='',h='';
 const ps=pop(t,13.22,.3);o+=g(`<rect x="-180" y="-280" width="360" height="560" rx="40" fill="#18191c" stroke="${CH}" stroke-width="8"/><rect x="-158" y="-250" width="316" height="500" rx="24" fill="#2c2e33"/><rect x="-40" y="-270" width="80" height="12" rx="6" fill="#444"/>`,{x:540,y:460,s:ps});
 for(let i=0;i<4;i++){const a=13.4+i*.28;const sl=eo(P(t,a,.3));if(sl>0)o+=phoneCard(540,300+i*100+40*(1-sl),1,cl(sl*2));}
 const cq=pop(t,14.85,.35);o+=g(`<rect x="-120" y="-60" width="240" height="120" rx="16" fill="#f7f5ef" stroke="${INK}" stroke-width="5"/><rect x="-120" y="-60" width="240" height="40" rx="14" fill="${RED}"/><text y="-30" font-family="K" font-weight="900" font-size="26" text-anchor="middle" fill="#fff">ปฏิทิน</text><text y="44" font-family="K" font-weight="900" font-size="58" text-anchor="middle" fill="${INK}">1-12</text>`,{x:840,y:270,s:cq,r:6});
 o+=pillC(540,790,'ช่วงต้นเดือน',RED,pop(t,14.9,.35),46);
 return {o,h};});
// 8. 15.5-22.0 normal price = tall red bar "2,XXX" -> scissors cut it down -> real ฿1,208 example
sc(15.5,22.0,t=>{let o='',h='';
 const gr=.25+.75*eio(P(t,15.5,.6));const cutY=500;const top=700-380*gr;
 const cutP=P(t,19.6,.25),fallP=P(t,19.8,.7);
 if(t<19.8){o+=`<rect x="440" y="${top}" width="200" height="${700-top}" rx="10" fill="${RED}" stroke="${CH}" stroke-width="6"/>`;}
 else{const fy=lerp(0,520,fallP*fallP),fr=fallP*35;o+=g(`<rect x="-100" y="${top-cutY}" width="200" height="${cutY-top}" rx="10" fill="${RED}" stroke="${CH}" stroke-width="6"/>`,{x:540+fallP*220,y:cutY+fy,r:fr,o:1-fallP});
  o+=`<rect x="440" y="${cutY}" width="200" height="200" rx="10" fill="${GRN}" stroke="${CH}" stroke-width="6"/>`;}
 o+=`<line x1="380" y1="702" x2="700" y2="702" stroke="${CH}" stroke-width="7" stroke-linecap="round"/>`;
 if(t<19.8){const q2=pop(t,17.3,.35);o+=imgPanel('price2188c.png',540,top-68,500,500*98/620,0,cl(q2*2),q2);o+=label(540,top+70,'ราคาปกติ',38,cl(P(t,16.0,.3)),'#fff');}
 if(t>=19.0&&t<20.3){const sx=lerp(1000,640,eo(P(t,19.0,.5)))-(t>19.6?lerp(0,560,eio(P(t,19.6,.5))):0);o+=scissors(sx+210,cutY,1,Math.abs(Math.sin((t-19)*14)),0);}
 if(t>=19.6&&t<19.9)o+=`<line x1="420" y1="${cutY}" x2="660" y2="${cutY}" stroke="#fff" stroke-width="5" stroke-dasharray="14 10"/>`;
 const q=pop(t,20.2,.35);o+=imgPanel('price1208.png',540,380,760,760*177/1080,0,cl(q*2),q);
 o+=label(540,290,'ตัวอย่างราคา',34,cl(P(t,20.3,.25)),CH);
 const ah=drawSeq(t,'chalk',[{d:'M800,500 L800,660',a:20.8,dur:.3},{d:'M765,625 L800,665 L835,625',a:21.15,dur:.2}],{exit:.35});o+=ch('M800,500 L800,660',ah.p[0],14,GRN)+ch('M765,625 L800,665 L835,625',ah.p[1],14,GRN);h+=ah.hand;
 o+=bigT(800,760,'ถูกลงเยอะ!',58,GRN,pop(t,21.0,.3),-3);
 return {o,h};});
// 9. 22.0-24.5 "ตกครั้งละ 10 กว่าบาท ได้โปรตีน 30 กรัม": coin = shaker (chalk "=" written by hand)
sc(22.0,24.5,t=>{let o='',h='';
 const cs=pop(t,22.05,.35);if(cs>0)o+=g(coin(0,0,125,'10+','#f2c84b',INK,84)+`<text y="185" font-family="K" font-weight="900" font-size="44" text-anchor="middle" fill="${CH}">บาท/ครั้ง</text>`,{x:270,y:430,s:cs});
 const hs=drawSeq(t,'chalk',[{d:'M490,410 L590,410',a:22.8,dur:.22},{d:'M490,460 L590,460',a:23.1,dur:.22}],{exit:.35});o+=ch('M490,410 L590,410',hs.p[0],12,CH)+ch('M490,460 L590,460',hs.p[1],12,CH);h+=hs.hand;
 o+=shaker(810,450,.82*pop(t,23.4,.3),.62,'30 g',pop(t,23.9,.35));
 return {o,h};});
// 10. 24.5-26.5 "ใครอยากได้โปรตีนที่คุ้ม": tub centre + "คุ้ม!" stamp
sc(24.5,26.5,t=>{let o='',h='';
 o+=soyTub(540,660,420,1,pop(t,24.52,.3));
 const sm=stampMark(540,450,'คุ้ม!',t,25.55,RED,260,-10);o+=sm.o;h+=sm.h;
 return {o,h};});
// 11. 26.5-28.5 "ซื้อครั้งเดียว แต่กินได้ยาว 4 เดือน": 1 tub on top, a long chalk arrow ticks off 4 months under it
sc(26.5,28.5,t=>{let o='',h='';
 o+=soyTub(540,480,270,1,pop(t,26.52,.3));o+=pillC(830,330,'ซื้อ 1 ครั้ง',INK,pop(t,26.6,.3),40);
 const hs=drawSeq(t,'chalk',[{d:'M180,590 L900,590',a:27.15,dur:.75},{d:'M865,562 L905,590 L865,618',a:27.95,dur:.15}],{exit:.35});o+=ch('M180,590 L900,590',hs.p[0],12,YEL)+ch('M865,562 L905,590 L865,618',hs.p[1],12,YEL);h+=hs.hand;
 for(let i=0;i<4;i++){const x=270+i*170;o+=g(`<circle r="46" fill="${INK}" stroke="${YEL}" stroke-width="6"/><text y="14" font-family="K" font-weight="900" font-size="38" text-anchor="middle" fill="${YEL}">ด.${i+1}</text>`,{x,y:590,s:pop(t,27.25+i*.2,.3)});}
 o+=bigT(540,750,'กินยาว 4 เดือน',76,YEL,pop(t,27.95,.3),-2);
 return {o,h};});
// 12. 28.5-29.98 "ไม่อยากกดในราคาเต็ม": "ราคาเต็ม" tag gets crossed
sc(28.5,29.98,t=>{let o='',h='';
 o+=ptag(560,460,'ราคาเต็ม',INK,1.5*pop(t,28.52,.3),-4);
 const A='M370,270 L750,650',B='M750,270 L370,650';const xh=drawSeq(t,'marker',[{d:A,a:29.05,dur:.22},{d:B,a:29.35,dur:.22}],{exit:.35});o+=ch(A,xh.p[0],16,RED)+ch(B,xh.p[1],16,RED);h+=xh.hand;
 return {o,h};});
// 13. 29.98-31.5 "ลองกดดูราคาด้านล่าง": tub + arrow to the pulsing basket
sc(29.98,31.5,t=>{let o='',h='';
 o+=soyTub(580,640,400,1,pop(t,30.0,.3));
 o+=basket(1+.12*Math.sin((t-30)*8));
 const ah=drawSeq(t,'marker',[{d:'M380,700 Q250,690 195,760',a:30.3,dur:.35},{d:'M168,735 L193,765 L228,746',a:30.70,dur:.18}],{exit:.35});o+=ch('M380,700 Q250,690 195,760',ah.p[0],12,YEL)+ch('M168,735 L193,765 L228,746',ah.p[1],12,YEL);h+=ah.hand;
 return {o,h};});
// 14. 31.5-34.64 "ราคาแต่ละช่วงไม่เท่ากัน / ต้นเดือนลดเยอะ": a cursor walks the calendar and the price label changes; then days 1-12 turn green and get circled
function priceAt(d){return d<=12?0:d<=21?1:2;}
sc(31.5,34.64,t=>{let o='',h='';
 const cx=540,cy=450,X=c=>cx-270+c*90,Y=r=>cy-95+r*62;
 const q=pop(t,31.52,.3);let inner=`<rect x="-330" y="-215" width="660" height="430" rx="18" fill="#f7f5ef" stroke="${INK}" stroke-width="5"/><rect x="-330" y="-215" width="660" height="66" rx="18" fill="${RED}"/><rect x="-330" y="-170" width="660" height="21" fill="${RED}"/><text y="-168" font-family="K" font-weight="900" font-size="38" text-anchor="middle" fill="#fff">ราคาตลอดเดือน</text>`;
 const gN=Math.floor(12*eo(P(t,33.2,.5)));
 for(let d=1;d<=31;d++){const c=(d-1)%7,r=Math.floor((d-1)/7);const x=X(c)-cx,y=Y(r)-cy;
  if(d<=gN)inner+=`<rect x="${x-38}" y="${y-28}" width="76" height="56" rx="10" fill="${GRN}"/>`;
  inner+=`<text x="${x}" y="${y+12}" font-family="K" font-weight="800" font-size="34" text-anchor="middle" fill="${d<=gN?'#fff':INK}">${d}</text>`;}
 o+=g(inner,{x:cx,y:cy,s:q});
 let lab='',col=INK;
 if(t<33.2){const d=1+Math.min(30,Math.floor(30*P(t,31.6,1.5)));const c=(d-1)%7,r=Math.floor((d-1)/7);
  o+=`<rect x="${X(c)-42}" y="${Y(r)-32}" width="84" height="64" rx="12" fill="none" stroke="${YEL}" stroke-width="7"/>`;
  const p=priceAt(d);lab=['ราคาถูก','ราคากลางๆ','ราคาแพง'][p];col=[GRN,'#d68a1c',RED][p];
  o+=pillC(540,745,lab,col,pop(t,31.6,.3),48);}
 else{const rg=ring(t,cx-40,(Y(0)+Y(1))/2,350,78,33.3,.5,GRN);o+=rg.o;h+=rg.h;
  o+=pillC(540,745,'ต้นเดือน ถูกสุด ✓',GRN,pop(t,33.7,.35),48);}
 o+=basket();
 return {o,h};});
// 15. 34.64-37.3 "ลองกดดู ไม่ต้องจ่ายราคาเต็ม": tub, crossed full-price tag, basket
sc(34.64,37.3,t=>{let o='',h='';
 o+=soyTub(540,640,420,1,pop(t,34.66,.3));
 o+=pillC(540,760,'ไม่ต้องจ่ายราคาเต็ม!',RED,pop(t,35.4,.35),46);
 const pul=1+.12*Math.sin((t-34.6)*8);o+=basket(pul);
 const ah=drawSeq(t,'marker',[{d:'M380,700 Q250,690 195,760',a:35.0,dur:.35},{d:'M168,735 L193,765 L228,746',a:35.40,dur:.18}],{exit:.35});o+=ch('M380,700 Q250,690 195,760',ah.p[0],12,YEL)+ch('M168,735 L193,765 L228,746',ah.p[1],12,YEL);h+=ah.hand;
 return {o,h};});
