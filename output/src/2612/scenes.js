// ---------- scenes ---------- (everything stays between y 230 and 850, centred)
const S=[];const sc=(s,e,f)=>S.push({s,e,f});
const br=(t,a=0)=>1+.012*Math.sin((t-a)*2.6);
const PROT=(x,y,r,s)=>disc(x,y,r,g(IC.protein,{s:r/95,y:r*.07}),s);
const FIB=(x,y,r,s)=>disc(x,y,r,g(IC.fiber,{s:r/95,y:r*.1}),s,'#e8f2d8');
const big=(x,y,txt,fs,p,col=YEL)=>p>0?g(`<text y="${fs*.36}" font-family="K" font-weight="900" font-size="${fs}" text-anchor="middle" fill="${col}" filter="url(#chf)">${txt}</text>`,{x,y,s:p}):'';
const stamp=(x,y,txt,fs,p,r=-6,bg=RED)=>{if(p<=0)return '';const w=tw(txt,fs,900)+56;return g(`<rect x="${-w/2}" y="${-fs*.78}" width="${w}" height="${fs*1.55}" rx="16" fill="${bg}"/><text y="${fs*.34}" font-family="K" font-weight="900" font-size="${fs}" text-anchor="middle" fill="#fff">${txt}</text>`,{x,y,s:p,r});};
const upArrow=(x,y,h,p,c=YEL)=>ch(`M${x},${y} L${x},${y-h}`,cl(p*1.4),18,c)+ch(`M${x-34},${y-h+36} L${x},${y-h} L${x+34},${y-h+36}`,cl(p*3-2),18,c);
const SRC=[['pea','ถั่วลันเตา',24.96],['rice','ข้าว',25.8],['quinoa','ควินัว',26.18],['almond','อัลมอนด์',26.68],['mung','ถั่วเขียว',27.06],['pumpkin','เมล็ดฟักทอง',27.7],['sunflower','เมล็ดทานตะวัน',28.5]];
const ring=(cx,cy,rx,ry)=>[180,218,256,0,0,0,0].length&&[[-1,-.55],[-1.08,.12],[-.92,.8],[0,-1.12],[.92,.8],[1.08,.12],[1,-.55]].map(([a,b])=>[cx+rx*a,cy+ry*b]);
const RING=[[190,390],[140,525],[150,665],[200,795],[900,400],[935,585],[890,765]];
const GRID=[[330,340],[540,340],[750,340],[330,540],[540,540],[750,540],[540,740]];

// 0-6.2 protein + fibre in one
sc(0,6.2,t=>{let o='';
 const mv=eio(P(t,3.0,.55)),gone=P(t,3.62,.25);
 const fx=lerp(1180,780,eb(P(t,.95,.45)));
 const px=lerp(lerp(540,300,eio(P(t,.95,.45))),500,mv), qx=lerp(fx,580,mv);
 if(gone<1){const k=lerp(1,.6,mv)*(1-gone);
  o+=PROT(px,520,150,k*br(t));if(t>.95)o+=FIB(qx,520,150,k*br(t,1));
  o+=label(px,745,'โปรตีน',62,1-mv);if(t>1.4)o+=label(qx,745,'ไฟเบอร์',62,(1-mv)*P(t,1.4,.2));
  o+=stamp(780,315,'ช่วยขับถ่าย',44,pop(t,2.1)*(1-mv),5,GRN);
  o+=big(540,520,'+',130,pop(t,1.4)*(1-mv));}
 if(t>=3.62){const q=pop(t,3.62,.45);o+=ticks(540,520,230,P(t,3.7,.6),YEL,6,0);
  o+=iso(540,850,510,1,q*br(t));
  o+=PROT(195,400,100,pop(t,3.9)*(t>5.15?1+.22*Math.sin(P(t,5.15,.5)*Math.PI):1));
  o+=FIB(885,400,100,pop(t,4.05)*(t>4.3?1+.22*Math.sin(P(t,4.6,.5)*Math.PI):1));
  o+=stamp(540,280,'2 อย่าง ในตัวเดียว',48,pop(t,4.0),-3);}
 return {o,h:''};});
// 6.2-11.3 the new FITWHEY plant protein, 7 sources
sc(6.2,11.3,t=>{let o='';const small=eio(P(t,10.0,.4));
 o+=iso(540,lerp(850,810,small),lerp(500,430,small),1,br(t));
 if(t<7.3){const dr=drawSeq(t,'chalk',[{d:'M790,430 L836,476',a:6.62,dur:.12},{d:'M836,476 L905,372',a:6.74,dur:.14}],{enter:.1,exit:.15});o+=ch('M790,430 L836,476',dr.p[0],22,GRN)+ch('M836,476 L905,372',dr.p[1],22,GRN);o+=stamp(540,285,'ตอบโจทย์!',54,pop(t,6.66),-4,GRN);return {o,h:dr.hand};}
 if(t<7.3){o+=stamp(540,285,'ตอบโจทย์!',54,pop(t,6.66),-4,GRN);}
 if(t>=7.3&&t<9.9){o+=heading(540,295,'โปรตีนพืช',70,P(t,7.6,.35));
 const STAR='M0,-26 Q4,-4 26,0 Q4,4 0,26 Q-4,4 -26,0 Q-4,-4 0,-26Z';
 [[230,430,7.45],[835,395,7.6],[215,700,7.75],[860,690,7.9]].forEach(([x,y,a],i)=>{const q=pop(t,a,.3);if(q>0)o+=g('<path d="'+STAR+'" fill="'+YEL+'" stroke="#2a2b2e" stroke-width="3"/>',{x:x,y:y,s:q*(1+.15*Math.sin(t*6+i)),r:(t-a)*90+i*40});});
 o+=stamp(880,500,'ตัวใหม่!',50,pop(t,8.3),8+3*Math.sin(t*9)*(t>8.6?1:0));}
 o+=big(540,285,'7 ชนิด',120,pop(t,10.3,.4));
 if(t>=10.0)SRC.forEach(([k],i)=>{const [x,y]=RING[i];o+=disc(x,y,70,g(IC[k],{s:1.2}),pop(t,10.25+i*.12,.3));});
 return {o,h:''};});
// 11.3-15.28 protein, fibre, flavour
sc(11.3,15.28,t=>{let o='';
 if(t<13.48){o+=iso(540,850,480,1,br(t));
  o+=PROT(195,470,120,pop(t,11.75));o+=label(195,665,'จากพืช',48,P(t,11.95,.2));
  o+=FIB(885,470,120,pop(t,12.8));o+=label(885,665,'จากพืช',48,P(t,13.0,.2));}
 else{o+=iso(330,850,540,1,br(t));
  o+=heading(790,300,'เลือกรสได้',64,P(t,13.6,.3));
  [['#7a4a2b','ช็อกโกแลต','เฮเซลนัท'],['#8a8f99','รสอื่น',''],['#a9aeb8','รสอื่น','']].forEach(([c,a,b],i)=>{const y=420+i*165,q=pop(t,13.75+i*.18);
   const on=t<14.4?-1:(t<14.72?1:t<14.95?2:0);
   o+=g(`<rect x="-185" y="-70" width="370" height="140" rx="30" fill="#efe8d6" stroke="${on===i?YEL:'#2a2b2e'}" stroke-width="${on===i?14:4}"/><circle cx="-118" cy="0" r="42" fill="${c}"/>${i?'<text x="-118" y="20" font-family="K" font-weight="900" font-size="58" text-anchor="middle" fill="#fff">?</text>':''}<text x="52" y="${b?-6:16}" font-family="K" font-weight="800" font-size="44" text-anchor="middle" fill="${INK}">${a}</text><text x="52" y="44" font-family="K" font-weight="800" font-size="44" text-anchor="middle" fill="${INK}">${b}</text>`,{x:790,y,s:q});});}
 return {o,h:''};});
// 15.28-18.56 high protein, lots of fibre
sc(15.28,18.56,t=>{let o='';
 o+=iso(540,850,500,1,br(t));
 o+=PROT(200,610,120,pop(t,15.95));o+=upArrow(200,460,200,P(t,16.4,.4));
 o+=label(200,790,'โปรตีน 32 กรัม',46,P(t,16.54,.2),YEL);
 o+=FIB(880,610,120,pop(t,17.4));o+=upArrow(880,460,200,P(t,17.92,.4));
 o+=label(880,790,'ไฟเบอร์ 5 กรัม',46,P(t,18.04,.2),YEL);
 o+=ticks(200,610,135,P(t,16.6,.5),YEL,2,0)+ticks(880,610,135,P(t,18.2,.35),YEL,2,0);
 return {o,h:''};});
// 18.56-22.84 per serving
sc(18.56,22.84,t=>{let o='';
 o+=iso(215,830,450,1,br(t));
 o+=heading(720,280,'1 ครั้ง ได้',60,P(t,18.6,.35));
 const row=(y,a,icon,name,val)=>{const q=pop(t,a,.35);if(q<=0)return '';return g(`<rect x="-270" y="-78" width="540" height="156" rx="34" fill="rgba(255,255,255,.09)" stroke="rgba(255,255,255,.25)" stroke-width="3"/>`,{x:720,y,s:q})+icon(q)+g(`<text x="0" y="0" font-family="K" font-weight="800" font-size="46" fill="${CH}">${name}</text><text x="0" y="64" font-family="K" font-weight="900" font-size="70" fill="${YEL}">${val}</text>`,{x:622,y:y-12,o:cl(q)});};
 o+=row(410,19.66,q=>PROT(535,410,62,q),'โปรตีน','32 กรัม');
 o+=row(585,21.02,q=>FIB(535,585,62,q),'ไฟเบอร์','5 กรัม');
 o+=row(760,22.0,q=>disc(535,760,62,`<text y="26" font-family="K" font-weight="900" font-size="78" text-anchor="middle" fill="${INK}">0</text>`,q),'น้ำตาล','0');
 return {o,h:''};});
// 22.84-29.24 the seven sources, one at a time in the middle
sc(22.84,29.24,t=>{let o='';
 if(t<24.96){o+=iso(540,850,520,1,br(t));o+=big(540,265,'7 ชนิด',120,pop(t,24.5,.35));o+=ticks(540,560,250,P(t,23.2,.6),YEL,6,0)+ticks(540,560,250,P(t,23.9,.6),YEL,6,0);}
 else{let cur=0;SRC.forEach(([, ,a],i)=>{if(t>=a)cur=i;});const [k,lab,a]=SRC[cur];
  const q=pop(t,a,.28);o+=disc(540,500,215,g(IC[k],{s:4.2}),lerp(.75,1,q));
  o+=ticks(540,500,230,P(t,a,.4),YEL,6,0);
  SRC.forEach(([k2],i)=>{const x=180+i*120,on=i===cur;if(i<=cur)o+=disc(x,795,on?52:44,g(IC[k2],{s:on?.95:.8}),1,on?YEL:'#efe8d6');else o+=`<circle cx="${x}" cy="795" r="44" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="4" stroke-dasharray="10 10"/>`;});
  o+=big(540,255,(cur+1)+' / 7',72,1,CH);}
 return {o,h:''};});
// 29.24-31.06 all seven
sc(29.24,31.06,t=>{let o='';
 SRC.forEach(([k],i)=>{const [x,y]=GRID[i];o+=disc(x,y,88,g(IC[k],{s:1.6}),pop(t,29.26+i*.08,.3)*(1+.1*Math.sin(P(t,30.2+i*.05,.4)*Math.PI)));});
 o+=stamp(850,750,'เน้นๆ!',50,pop(t,30.34),-8);
 return {o,h:''};});
// 31.06-33.48 dairy or soy allergy
sc(31.06,33.48,t=>{let o='';
 if(t<32.5){
  o+=disc(320,500,175,g(IC.milk,{s:3.2}),pop(t,31.45,.35));o+=label(320,750,'นมวัว',60,P(t,31.55,.2));
  o+=ch('M205,385 L435,615',P(t,31.75,.2),22,RED);
  if(t>=31.9){o+=disc(760,500,175,g(IC.soy,{s:3.6}),pop(t,32.05,.3));o+=label(760,750,'ถั่วเหลือง',60,P(t,32.1,.2));o+=ch('M645,385 L875,615',P(t,32.25,.2),22,RED);}
  o+=heading(540,270,'ใครแพ้',68,P(t,31.1,.3));}
 else{o+=iso(540,850,490,1,br(t));o+=check(860,430,170,P(t,32.7,.3),GRN,28);o+=stamp(540,290,'ทานได้!',60,pop(t,32.75),-4,GRN);}
 return {o,h:''};});
// 33.48-34.94 45 servings
sc(33.48,34.94,t=>{let o='';
 o+=iso(315,850,520,1,br(t));
 const n=Math.round(lerp(1,45,eio(P(t,33.6,.75))));
 o+=heading(790,330,'กินได้',64,1);o+=big(790,520,''+n,240,1);o+=label(790,720,'ครั้ง',70,1);
 o+=ticks(790,520,160,P(t,34.35,.45),YEL,6,0);
 return {o,h:''};});
// 34.94-36.94 fibre high, protein plenty
sc(34.94,36.94,t=>{let o='';
 const two=t>=36.0;
 o+=iso(330,850,540,1,br(t));
 if(!two){o+=FIB(780,560,160,pop(t,35.0));o+=upArrow(780,370,120,P(t,35.44,.35));o+=label(780,800,'ไฟเบอร์ 5 กรัม',50,1,YEL);}
 else{o+=PROT(780,560,160,pop(t,36.02));o+=upArrow(780,370,120,P(t,36.62,.3));o+=label(780,800,'โปรตีน 32 กรัม',50,1,YEL);}
 return {o,h:''};});
// 36.94-40.56 first from FITWHEY: seven plants into one tub
sc(36.94,40.56,t=>{let o='';
 SRC.forEach(([k],i)=>{const [x,y]=RING[i],m=eio(P(t,39.05+i*.1,.55));if(m<1)o+=disc(lerp(x,540,m),lerp(y,600,m),72*(1-.55*m),g(IC[k],{s:1.25*(1-.55*m)}),pop(t,37.9+i*.1,.3));});
 o+=iso(540,830,450,1,br(t)*(1+.09*Math.sin(P(t,39.75,.5)*Math.PI)));
 const ph=placeHand(t,'stamp',540,300,36.9,.45,.25,.35);
 o+=stamp(540,300,'ครั้งแรก!',68,pop(t,37.95),-4);
 
 o+=ticks(540,600,240,P(t,39.85,.6),YEL,6,0)+ticks(540,600,250,P(t,37.1,.6),YEL,6,0);
 return {o,h:ph.hand};});
// 40.56-43.8 try the new one / not like the others
sc(40.56,43.8,t=>{let o='';const m=eio(P(t,42.35,.45));
 if(m>0){const gx=lerp(1250,800,m);
  o+=g(`<rect x="-105" y="-430" width="210" height="80" rx="16" fill="#6d7078"/><rect x="-160" y="-362" width="320" height="362" rx="62" fill="#8a8e97"/><rect x="-160" y="-260" width="320" height="170" fill="#b9bcc4"/><text y="-155" font-family="K" font-weight="900" font-size="54" text-anchor="middle" fill="${INK}">รุ่นอื่น</text>`,{x:gx,y:830,o:.75});}
 o+=iso(lerp(540,320,m),850,lerp(590,540,m),1,br(t));
 if(t<42.35){o+=stamp(850,330,'ลองเลย!',52,pop(t,41.0),8);o+=ticks(540,560,270,P(t,41.1,.6),YEL,6,0)+ticks(540,560,270,P(t,41.85,.5),YEL,6,0);}
 o+=big(560,520,'≠',150,pop(t,42.75,.35));
 return {o,h:''};});
// 43.8-end seven plants, then the yellow basket bottom-left
sc(43.8,48.2,t=>{let o='';const b=eio(P(t,45.75,.45));
 const cx=lerp(540,660,b),h=lerp(440,500,b);
 if(b<1)SRC.forEach(([k],i)=>{const [x,y]=RING[i];o+=g(disc(x,y,70,g(IC[k],{s:1.2}),pop(t,43.9+i*.14,.3)),{o:1-b});});
 o+=iso(cx,lerp(820,850,b),h,1,br(t));
 o+=big(540,330,'',1,1);
 if(t>=45.9){const q=pop(t,46.0,.4),bob=Math.sin(t*7)*14;
  o+=g(`<circle r="135" fill="rgba(255,210,63,.18)"/><path d="M-78,-18 H78 L58,82 Q55,94 42,94 H-42 Q-55,94 -58,82Z" fill="${YEL}" stroke="#2a2b2e" stroke-width="7"/><rect x="-94" y="-40" width="188" height="30" rx="12" fill="#ffc21a" stroke="#2a2b2e" stroke-width="7"/><path d="M-48,-40 Q-40,-100 0,-100 Q40,-100 48,-40" fill="none" stroke="${YEL}" stroke-width="14" stroke-linecap="round"/><path d="M-32,6 V66 M0,6 V66 M32,6 V66" stroke="#2a2b2e" stroke-width="9" stroke-linecap="round"/>`,{x:230,y:745,s:q*br(t*2)});
  o+=g(ch('M80,-120 Q10,-40 -40,30',P(t,46.4,.35),18,YEL)+ch('M-48,-26 L-42,34 L18,30',P(t,46.7,.2),18,YEL),{x:170+bob*.5,y:585+bob});}
 return {o,h:''};});

