// ===== scenes: zinc & male hormone, paper-doodle style (voiceover lv_0_20261216091615) =====
const hy=(t,c)=>`<span class="hy"${c?` style="--hc:${c}"`:''}>${t}</span>`;

// S1 0-3.80 what does this zinc help with? (thinker + big ?) -> zoom on the male-hormone card -> symmetric card | jar
const S1C=[300,482],S1J=[805,720];
scene({s:0,e:3.8,cam:[[0,1,540,500],[1.7,1.1,540,490],[2.05,1.1,540,490],[2.45,1.55,S1C[0],S1C[1]],[2.95,1.55,S1C[0],S1C[1]],[3.4,1,540,500],[3.8,1,540,500]],
 caps:[{at:-1,out:1.75,html:`ซิงค์ตัวนี้ ${hy('ช่วยอะไร?')}`,cls:'big'},{at:1.8,html:`เกี่ยวกับ ${hy('ฮอร์โมนเพศชาย','#9CC2FF')}`}],
 build(sc){
  const gl=A(sc,`<circle r="230" fill="rgba(255,226,170,.14)"/><circle r="160" fill="rgba(255,226,170,.2)"/>`,{x:620,y:470,at:-1,pulse:3});
  const jr=A(sc,jar(250),{x:620,y:720,at:-1,float:0.3});
  const mv=(it,y0)=>it.fn=(it,t)=>{const k=eIO(cl((t-1.85)/0.5));it.X=620+(S1J[0]-620)*k};
  mv(jr);gl.fn=(it,t)=>{const k=eIO(cl((t-1.85)/0.5));it.X=620+(S1J[0]-620)*k;it.Y=470+17*k};
  // thinker + big question mark (question part)
  const TX=235,TY=560,TS=1.0;
  const tb=A(sc,thinkerBody(),{x:TX,y:TY,s:TS,at:-1,out:1.95});
  tb.fn=(it,t)=>{it.R=-2*Math.sin(cl(t/0.5)*Math.PI/2)+1.2*Math.sin(t*2.4)*cl((t-0.6)/0.3)};
  const th=A(sc,thinkerHand(),{x:TX,y:TY,s:TS,at:-1,out:1.95});
  th.fn=(it,t)=>{const k=eOB(cl((t-0.15)/0.4));it.Y=TY+(1-k)*170;it.O=cl((t-0.1)/0.15)};
  [[330,330,12],[380,280,18],[445,225,24]].forEach(([x,y,r],i)=>A(sc,`<circle r="${r}" fill="#fff" ${OL}/>`,{x,y,at:0.6+i*0.15,an:'pop',out:1.95}));
  const q=A(sc,`<text x="0" y="0" text-anchor="middle" font-family="K" font-weight="900" font-size="300" fill="${YEL}" stroke="${INK}" stroke-width="14" paint-order="stroke">?</text>`,{x:880,y:420,at:1.0,an:'stamp',out:1.95,r:10});
  q.fn=(it,t)=>{it.R=10+6*Math.sin(t*3.2);it.S=1+0.04*Math.sin(t*5)};
  // answer part: hormone card left, jar right (equal side margins)
  A(sc,`<g transform="scale(1.3)"><rect x="-120" y="-125" width="240" height="250" rx="34" fill="#fff" ${OL}/><g transform="translate(0 -35) scale(1.3)">${male()}</g>${label('ฮอร์โมน',34).replace('<text','<text y="65"')}${label('เพศชาย',34,BLUE).replace('<text','<text y="103"')}</g>`,{x:S1C[0],y:S1C[1],at:2.15,an:'stamp',r:-3});
  [[S1C[0]-124,S1C[1]-208],[S1C[0]+124,S1C[1]-208],[S1C[0],S1C[1]+215]].forEach(([x,y],i)=>A(sc,tmol('#FFB020',.8),{x,y,at:2.45+i*.12,an:'pop',float:i}));
  const ar=A(sc,`<path class="drw" d="M664 470C612 404 530 404 478 450" stroke="#D9B98A" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M478 450l26 -4M478 450l8 24" stroke="#D9B98A" stroke-width="8" stroke-linecap="round" class="drw"/>`,{at:3.0,an:'fade'});ar.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-3.0)/0.4)));
 }});

// S2 3.80-6.90 look at women first: few T; then men: many T (big, countable)
scene({s:3.8,e:6.9,tr:'slide',cam:[[3.8,1,540,520],[4.3,1.3,330,500],[5.5,1.3,330,500],[6.0,1.3,750,500],[6.45,1.05,540,480],[6.9,1.05,540,480]],
 caps:[{at:4.42,out:5.38,html:`ลองสังเกต ${hy('ผู้หญิง','#FFB6CF')}`},{at:5.42,html:`ผู้หญิง มีฮอร์โมนเพศชาย <span class="rd">น้อยกว่า</span>`,size:60}],
 build(sc){
  A(sc,person({g:'f',shirt:PINK,pants:'#5B4A7A',hair:'#5A3A26',mood:'neutral',armL:'hip'}),{x:330,y:780,s:.9,at:3.8});
  A(sc,person({g:'m',shirt:BLUE,mood:'happy',armR:'hip'}),{x:750,y:780,s:.92,at:3.8});
  const TT=c=>`<g transform="scale(1.15)">${tmol(c||'#FFB020')}</g>`;
  // countable rows above heads
  [0,1].forEach(i=>A(sc,TT(),{x:300+i*64,y:300,at:4.9+i*0.15,an:'stamp'}));
  A(sc,chip('น้อย',RED,'#fff',34),{x:330,y:225,at:5.3,an:'pop',pulse:8});
  for(let i=0;i<6;i++)A(sc,TT(),{x:590+i*64,y:300,at:5.95+i*0.07,an:'stamp'});
  A(sc,chip('เยอะ',BLUE,'#fff',34),{x:750,y:225,at:6.4,an:'pop',pulse:8});
  let det='';[[-28,-18],[30,28]].forEach(([x,y])=>det+=`<g transform="translate(${330+x} ${540+y})">${tmol('#FFB020',.5)}</g>`);
  [[-44,-42],[0,-50],[44,-42],[-52,4],[0,0],[52,4],[-26,46],[26,46]].forEach(([x,y])=>det+=`<g transform="translate(${760+x} ${550+y})">${tmol('#FFB020',.45)}</g>`);
  lens(sc,{at:4.1,out:6.75,r:140,k:2.0,path:[[4.1,330,540],[5.55,330,540],[5.95,760,550],[6.75,760,550]],detail:det});
 }});

// S3 6.90-10.86 muscle harder to build (muscle picture straining, slow progress ring); fat stores easily (lens)
scene({s:6.9,e:10.86,tr:'iris',cam:[[6.9,1,540,520],[7.4,1.3,700,450],[8.75,1.3,700,450],[9.15,1.45,340,560],[10.86,1.5,350,580]],
 caps:[{at:7.46,out:8.9,html:`กล้ามเนื้อ ${hy('สร้างยากกว่า')}`},{at:8.94,html:`ไขมัน <span class="rd">สะสมง่ายกว่า</span>`}],
 build(sc){
  A(sc,person({g:'f',shirt:YEL,pants:'#5B4A7A',hair:'#5A3A26',mood:'tired',armL:'hip',armR:'hip',bust:1}),{x:300,y:780,s:.92,at:6.9});
  // big muscle straining inside a slow progress ring
  A(sc,`<circle r="200" fill="#16171B" stroke="#D9B98A" stroke-width="6"/><circle r="222" fill="none" stroke="#3A3D44" stroke-width="20"/><circle id="pr3" r="222" fill="none" stroke="${TEAL}" stroke-width="20" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="0 2000"/>`,{x:720,y:420,at:6.95,an:'pop'});
  const m=A(sc,`<g transform="scale(1.45)">${arm()}</g>`,{x:720,y:420,at:7.05,an:'pop'});
  m.fn=(it,t)=>{const e=Math.max(0,t-7.4);it.S=1+0.04*Math.sin(e*3.2)+0.02*e/3;it.R=Math.sin(t*38)*1.2*(e>0?1:0)};
  A(sc,`<text id="pc3" y="0" text-anchor="middle" font-family="K" font-weight="900" font-size="42" fill="#fff">5%</text>`,{x:720,y:598,at:7.2,an:'pop'});
  A(sc,chip('สร้างกล้ามเนื้อ','#fff',INK,30),{x:720,y:190,at:7.1,an:'pop'});
  A(sc,chip('ยาก!',RED,'#fff',40),{x:930,y:250,at:7.95,an:'stamp',pulse:9});
  for(let i=0;i<5;i++){const d=A(sc,`<path d="M0 -16C8 -4 12 4 12 10A12 12 0 0 1 -12 10C-12 4 -8 -4 0 -16z" fill="#8FD3FF" stroke="${INK}" stroke-width="3"/>`,{x:640+i*45,y:240,at:7.6,an:'fade'});
   d.fn=(it,t)=>{const c=((t-7.6+i*0.37)%1.2);it.Y=250+c*160;it.X=600+i*55+Math.sin(i)*20;it.O=t<7.6?0:cl(1-c/1.2)}}
  sc.upd=t=>{const k=cl((t-7.3)/3.4);const p=0.05+0.17*(1-Math.pow(1-k,2));const L=2*Math.PI*222;$('pr3').setAttribute('stroke-dasharray',`${L*p} ${L}`);$('pc3').textContent=Math.round(p*100)+'%'};
  // original spots: chest, upper arm, hips-thighs
  const WS=[[300,518,9.05,'หน้าอก',140,430,74,44],[384,522,9.6,'ต้นแขน',530,450,24,40],[240,660,10.15,'สะโพก-ต้นขา',175,750,22,46],[360,660,10.15,'',0,0,22,46]];
  WS.forEach(([x,y,t0,,,,rx,ry],j)=>{const N=j==0?14:5;for(let i=0;i<N;i++)A(sc,fat(j==0?9+rnd()*7:7+rnd()*5),{x:x+(rnd()-.5)*rx*1.3,y:y+(rnd()-.5)*ry*1.1,at:t0+0.1+i*(j==0?0.04:0.07),an:'pop'})});
  WS.forEach(([x,y,t0,lab,lx,ly,rx,ry])=>{
   const r=A(sc,`<ellipse class="drw" rx="${rx}" ry="${ry}" fill="none" stroke="${RED}" stroke-width="7"/>`,{x,y,at:t0+0.15,an:'fade'});r.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-t0-0.15)/0.35)));
   if(!lab)return;
   A(sc,`<line x1="${lx}" y1="${ly}" x2="${x+(lx<x?-rx:rx)*.8}" y2="${y}" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`,{x:0,y:0,at:t0+0.25,an:'fade'});
   A(sc,chip(lab,RED,'#fff',28),{x:lx,y:ly,at:t0+0.25,an:'pop'})});
 }});

// S4 10.86-13.42 at some age muscle breaks down fast (age tour 25 -> 45 -> 65)
scene({s:10.86,e:13.42,tr:'slide',cam:[[10.86,1.45,230,450],[11.45,1.45,230,450],[11.85,1.45,540,450],[12.25,1.45,850,450],[12.95,1.45,850,450],[13.42,1.2,700,460]],
 caps:[{at:11.32,out:12.2,html:`อายุ${hy('มากขึ้น')}...`},{at:12.24,html:`กล้ามเนื้อ <span class="rd">สลายเร็วมาก</span>`}],
 build(sc){
  A(sc,`<path d="M60 710H1020" stroke="#5A4A30" stroke-width="8" stroke-linecap="round"/><path d="M60 710H1020" stroke="${YEL}" stroke-width="3" stroke-dasharray="20 18"/>`,{at:10.8});
  const P=[[230,0,'happy','flex','อายุ 25',1],[540,1,'neutral','down','อายุ 45',.8],[850,2,'tired','down','อายุ 65',.62]];
  P.forEach(([x,age,mood,armR,lab,ms],i)=>{
   A(sc,person({g:'m',shirt:[TEAL,BLUE,'#8A93A6'][i],mood,armR,age}),{x,y:705,s:.62,at:10.86});
   A(sc,chip(lab,YEL,INK,30),{x,y:372,at:10.9+i*.5,an:'pop'});
   if(i<2)A(sc,`<circle r="78" fill="#fff" ${OL}/><g transform="scale(${ms*.5})">${arm()}</g>`,{x,y:262,at:11.0+i*.55,an:'pop',float:i});
  });
  A(sc,`<circle r="78" fill="#fff" stroke="${RED}" stroke-width="7"/>`,{x:850,y:262,at:11.9,an:'pop'});
  // crumbling arm pieces
  const pcs=[];for(let i=0;i<7;i++)pcs.push(A(sc,`<path d="M-16 -14L14 -18L20 10L-6 18L-20 4z" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`,{x:850+(i%3-1)*26,y:252+Math.floor(i/3)*24,at:11.9,an:'pop'}));
  pcs.forEach((p,i)=>{const vx=(rnd()-.5)*160,vy=-60-rnd()*80;p.fn=(it,t)=>{const d=Math.max(0,t-12.45);it.X=it.x+vx*d;it.Y=it.y+vy*d+600*d*d;it.R=d*300*(i%2?1:-1);it.O=d>0?cl(1-(it.Y-380)/200):1}});
  A(sc,`<g transform="scale(.52)">${arm('#F1D4BC')}</g>`,{x:850,y:262,at:11.9,an:'pop',out:12.42});
  A(sc,chip('สลาย!',RED,'#fff',40),{x:960,y:180,at:12.5,an:'stamp',pulse:10});
  FLASH.push(12.45);
 }});

// S5 13.42-16.62 men too: low zinc -> male hormone drops
scene({s:13.42,e:16.62,tr:'iris',bg:'#EAF6F0',grid:'#CFE7DC',cam:[[13.42,1,540,520],[14.05,1.4,760,360],[15.25,1.4,760,360],[15.65,1.4,740,610],[16.62,1.3,720,600]],
 caps:[{at:13.46,out:14.0,html:`ผู้ชาย${hy('ก็เหมือนกัน')}`},{at:14.04,out:15.5,html:`ถ้า<span class="rd">ขาดซิงค์</span>...`},{at:15.54,html:`ฮอร์โมนเพศชาย <span class="rd">ตก!</span>`}],
 build(sc){
  const m=A(sc,person({g:'m',shirt:TEAL,mood:'neutral'}),{x:280,y:790,s:.95,at:13.42});m.fn=(it,t)=>faceSwap(it.inner,t>15.6?'sad':t>14.6?'wow':'neutral');
  // fuel gauge
  A(sc,`<path d="M-150 0A150 150 0 0 1 150 0" fill="#fff" stroke="${INK}" stroke-width="10"/><path d="M-130 0A130 130 0 0 1 -92 -92" stroke="${RED}" stroke-width="22" fill="none"/><path d="M92 -92A130 130 0 0 1 130 0" stroke="${TEAL}" stroke-width="22" fill="none"/><rect x="-160" y="0" width="320" height="70" rx="16" fill="#fff" ${OL}/>${label('E',34,RED).replace('<text','<text x="-118" y="50"')}${label('F',34,TEAL).replace('<text','<text x="118" y="50"')}<g transform="translate(0 46)"><circle r="30" fill="#B9C0CC" ${OL}/>${label('Zn',30).replace('<text','<text y="11"')}</g><g id="ndl5"><path d="M0 0L0 -118" stroke="${INK}" stroke-width="10" stroke-linecap="round"/></g><circle r="16" fill="${INK}"/><circle id="lamp5" cx="120" cy="-110" r="18" fill="#FFD866" ${OL}/>`,{x:760,y:400,at:13.5,an:'pop'});
  A(sc,chip('ซิงค์',YEL,INK,32),{x:760,y:200,at:13.6,an:'pop'});
  // hormone bar
  A(sc,`<rect x="-200" y="-40" width="400" height="80" rx="40" fill="#fff" ${OL}/><rect id="hb5" x="-188" y="-28" width="376" height="56" rx="28" fill="${BLUE}"/><g transform="translate(-260 0) scale(.75)">${male()}</g>`,{x:790,y:610,at:13.7,an:'pop'});
  const ar=A(sc,`<path d="M0 -60V40M-34 6L0 44L34 6" stroke="${RED}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:1000,y:610,at:15.6,an:'drop'});ar.fn=(it,t)=>{it.Y=it.y+Math.abs(Math.sin(t*6))*12};
  sc.upd=t=>{const k=eIO(cl((t-14.1)/1.0));$('ndl5').setAttribute('transform',`rotate(${60-125*k+Math.sin(t*20)*3*(k>0&&k<1?1:0)})`);
   $('lamp5').setAttribute('fill',t>15&&Math.floor(t*5)%2?RED:'#FFD866');
   const h=1-0.78*eIO(cl((t-15.55)/0.8));$('hb5').setAttribute('width',376*h);$('hb5').setAttribute('fill',h<0.5?RED:BLUE)};
 }});

// S6 16.62-20.54 muscle builds slower; body stores fat in spots (lens hops belly / sides / chest)
scene({s:16.62,e:20.54,tr:'slide',cam:[[16.62,1.3,300,470],[18.2,1.3,300,470],[18.7,1.5,760,580],[20.0,1.5,760,560],[20.54,1.3,740,550]],
 caps:[{at:16.66,out:18.3,html:`สร้างกล้ามเนื้อ ${hy('ช้าลง')}`},{at:18.36,html:`ร่างกายเก็บไขมัน <span class="rd">เฉพาะจุด</span>`,size:60}],
 build(sc){
  // phone with slow loading bar
  A(sc,`<rect x="-150" y="-260" width="300" height="520" rx="44" fill="#15171C" stroke="#8A93A6" stroke-width="5"/><rect x="-130" y="-228" width="260" height="456" rx="26" fill="#fff"/><g transform="translate(0 -70) scale(.9)">${arm()}</g>${label('กำลังสร้างกล้าม',28).replace('<text','<text y="60"')}<rect x="-100" y="90" width="200" height="34" rx="17" fill="#EEE" ${OL}/><rect id="pb6" x="-94" y="96" width="10" height="22" rx="11" fill="${TEAL}"/><text id="pc6" y="172" text-anchor="middle" font-family="K" font-weight="900" font-size="38" fill="${INK}">3%</text><g id="sp6" transform="translate(96 -190)"><circle r="18" fill="none" stroke="#DDD" stroke-width="7"/><path d="M0 -18A18 18 0 0 1 18 0" stroke="${TEAL}" stroke-width="7" fill="none"/></g>`,{x:300,y:470,at:16.62,an:'none',float:1});
  A(sc,`<text font-family="K" font-weight="900" font-size="54" fill="#fff" opacity=".7">z</text><text x="34" y="-40" font-family="K" font-weight="900" font-size="40" fill="#fff" opacity=".6">z</text>`,{x:440,y:230,at:17.3,an:'pop',float:2});
  sc.upd=t=>{const k=cl((t-16.7)/3.6);const v=3+15*k;$('pb6').setAttribute('width',Math.max(10,188*v/100));$('pc6').textContent=Math.round(v)+'%';$('sp6').setAttribute('transform',`translate(96 -190) rotate(${t*360})`)};
  // man with belly
  A(sc,person({g:'m',tank:true,belly:1,mood:'sad',pants:'#3B4A6B'}),{x:760,y:800,s:1.0,at:16.62});
  // original spots: belly, both waist sides, chest
  const MS=[[760,574,18.85,'พุง',960,650,62,40],[650,556,19.25,'ข้างเอว',560,490,24,46],[870,556,19.55,'',0,0,24,46],[760,498,19.85,'หน้าอก',960,420,70,26]];
  let det='';MS.forEach(([x,y,t0,,,,rx,ry])=>{for(let i=0;i<5;i++)det+=`<g class="fd" data-t="${t0+i*0.05}" transform="translate(${x+(rnd()-.5)*rx*1.3} ${y+(rnd()-.5)*ry*1.2})"><g>${fat(8+rnd()*5)}</g></g>`});
  const L=lens(sc,{at:18.5,out:20.15,r:105,k:2.0,path:[[18.5,760,574],[19.05,760,574],[19.17,650,556],[19.37,650,556],[19.47,870,556],[19.67,870,556],[19.77,760,498],[20.15,760,498]],detail:det});
  L.fn=(L,t)=>L.det.querySelectorAll('.fd').forEach(g=>{const k=cl((t-+g.dataset.t)/0.3);g.firstChild.setAttribute('transform',`scale(${k?eOB(k):0})`)});
  MS.forEach(([x,y,t0,lab,lx,ly,rx,ry])=>{
   const r=A(sc,`<ellipse class="drw" rx="${rx}" ry="${ry}" fill="none" stroke="${RED}" stroke-width="7"/>`,{x,y,at:t0+0.12,an:'fade'});r.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-t0-0.12)/0.3)));
   if(!lab)return;
   A(sc,`<line x1="${lx}" y1="${ly}" x2="${x+(lx<x?-rx:rx)*.8}" y2="${y}" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`,{x:0,y:0,at:t0+0.2,an:'fade'});
   A(sc,chip(lab,RED,'#fff',28),{x:lx,y:ly,at:t0+0.2,an:'pop'})});
 }});

// S7 20.54-24.14 most important: in bed (tasteful)
scene({s:20.54,e:24.14,tr:'iris',bg:'#EDEAF8',grid:'#DAD4EE',cam:[[20.54,1,540,520],[21.6,1.0,540,520],[22.05,1.45,790,380],[23.2,1.45,790,380],[24.14,1.12,620,480]],
 caps:[{at:21.06,out:21.6,html:`${hy('ที่สำคัญเลย!')}`},{at:21.64,out:22.55,html:`เรื่อง${hy('บนเตียง','#FFB6CF')}`},{at:22.58,html:`สำคัญกับผู้ชาย <span class="rd">มาก!</span>`}],
 build(sc){
  A(sc,`<rect x="-150" y="-130" width="300" height="260" rx="20" fill="#2E3560" ${OL}/><path d="M0 -130V130M-150 0H150" stroke="${INK}" stroke-width="10"/><path d="M-60 -60a46 46 0 1 0 40 -70a36 36 0 1 1 -40 70z" fill="#FFE59A"/>${star(10,'#fff').replace('<path','<path transform="translate(70 -70)"')}${star(8,'#fff').replace('<path','<path transform="translate(90 60)"')}${star(7,'#fff').replace('<path','<path transform="translate(-90 70)"')}`,{x:300,y:330,at:20.54});
  A(sc,`<rect x="-300" y="-40" width="600" height="120" rx="20" fill="#8C5A3C" ${OL}/><rect x="-290" y="-150" width="40" height="230" rx="12" fill="#8C5A3C" ${OL}/><rect x="-250" y="-70" width="530" height="70" rx="24" fill="#fff" ${OL}/><rect x="-232" y="-128" width="130" height="64" rx="28" fill="#FCE3EC" ${OL}/><rect x="-92" y="-128" width="130" height="64" rx="28" fill="#E3ECFC" ${OL}/><path d="M-60 -72H280V-10Q120 10 -60 -10z" fill="${BLUE}" ${OL}/>`,{x:520,y:690,at:20.54});
  const h=A(sc,heart(RED,1.5),{x:790,y:330,at:20.6,an:'pop'});h.fn=(it,t)=>{const b=t-Math.floor(t*1.6)/1.6;it.S=1+0.12*Math.exp(-b*14)};
  A(sc,battery('bt7'),{x:790,y:490,at:21.7,an:'pop'});
  sc.upd=t=>{const k=eOC(cl((t-21.8)/0.9));$('bt7').setAttribute('width',126*(0.2+0.8*k));$('bt7').setAttribute('fill',k<0.5?YEL:TEAL)};
  [[680,220],[910,260],[930,420]].forEach(([x,y],i)=>A(sc,star(16,PINK),{x,y,at:22.1+i*.15,an:'pop',spin:60}));
 }});

// S8 24.14-26.90 zinc = essential, men can't lack it (puzzle piece snaps in)
scene({s:24.14,e:26.9,tr:'zoom',bg:'#FFF4D6',grid:'#F2E2B6',cam:[[24.14,1,560,500],[25.0,1.0,560,500],[25.7,1.5,420,470],[26.3,1.5,420,470],[26.9,1.2,500,500]],
 caps:[{at:24.18,out:26.2,html:`ซิงค์ = ${hy('สิ่งจำเป็น')}`},{at:26.24,html:`ผู้ชาย<span class="rd">ขาดไม่ได้!</span>`}],
 build(sc){
  const puz=`M-50 -50H-14C-14 -74 14 -74 14 -50H50V-14C74 -14 74 14 50 14V50H-50z`;
  A(sc,`<circle r="230" fill="rgba(255,226,170,.2)"/>`,{x:420,y:500,at:25.75,an:'pop'});
  const m=A(sc,person({g:'m',shirt:'#B9C0CC',mood:'sad'}),{x:420,y:800,s:1.0,at:24.14,out:25.86});m.fn=(it,t)=>faceSwap(it.inner,t>25.8?'grin':'sad');
  A(sc,`<path d="${puz}" fill="#3A3F55" stroke="${INK}" stroke-width="5" stroke-dasharray="10 8"/>`,{x:420,y:530,at:24.14,out:25.9});
  A(sc,jar(200),{x:820,y:760,at:24.2,an:'right',float:1});
  const pc=A(sc,`<path d="${puz}" fill="${YEL}" ${OL}/>${label('Zn',40).replace('<text','<text y="14"')}`,{x:760,y:380,at:24.5,an:'pop'});
  pc.fn=(it,t)=>{const k=eIO(cl((t-25.2)/0.6));it.X=760+(420-760)*k;it.Y=380+(530-380)*k-Math.sin(k*Math.PI)*160;it.R=(1-k)*200};
  const sh=A(sc,`<g fill="${YEL}" stroke="${INK}" stroke-width="4">${[0,1,2,3,4,5,6,7].map(i=>`<path transform="rotate(${i*45}) translate(0 -120)" d="M-10 0L0 -40L10 0z"/>`).join('')}</g>`,{x:420,y:530,at:25.85,an:'pop'});sh.fn=(it,t)=>{it.S=1+0.3*eOC(cl((t-25.85)/0.5));it.O=1-cl((t-26.5)/0.4)};
  const c=A(sc,person({g:'m',shirt:TEAL,mood:'grin',armL:'flex',armR:'flex'}),{x:420,y:800,s:1.0,at:25.85,an:'fade'});
  A(sc,`<path d="${puz}" fill="${YEL}" ${OL}/>${label('Zn',40).replace('<text','<text y="14"')}`,{x:420,y:530,at:25.85,an:'fade'});
  FLASH.push(25.85);
 }});

// S9/S10 the original gauge (low / normal / over-normal), with zooms
function gaugeSvg(id,lowLab){const cx=0,cy=0,R=300;
 const arc=(a0,a1,col,w)=>{const p0=[cx-R*Math.cos(Math.PI*a0),cy-R*Math.sin(Math.PI*a0)],p1=[cx-R*Math.cos(Math.PI*a1),cy-R*Math.sin(Math.PI*a1)];return `<path d="M${p0[0]} ${p0[1]} A${R} ${R} 0 0 1 ${p1[0]} ${p1[1]}" stroke="${col}" stroke-width="${w}" fill="none"/>`};
 let s=`<defs><pattern id="gh${id}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="#3A3D44"/><rect width="8" height="18" fill="#5A5E68"/></pattern></defs>`;
 s+=arc(0,1,INK,84)+arc(0,0.33,'#E5484D',70)+arc(0.33,0.72,'#D9B98A',70)+arc(0.72,1,`url(#gh${id})`,70);
 const lab=(a,txt,col)=>{const r=R+(a>0.9?120:86);return `<text x="${cx-r*Math.cos(Math.PI*a)}" y="${cy-r*Math.sin(Math.PI*a)+14}" text-anchor="middle" font-family="K" font-weight="900" font-size="40" fill="${col}">${txt}</text>`};
 s+=lab(0.13,lowLab||'ต่ำ','#FF7B7F')+lab(0.525,'ปกติ','#F3D9A4')+lab(0.93,'สูงเกิน','#9AA0AC');
 s+=`<g id="nd${id}"><path d="M0 0L${-(R-20)} 0" stroke="#fff" stroke-width="16" stroke-linecap="round"/></g><circle r="30" fill="#16171B" stroke="#fff" stroke-width="8"/>`;
 return s}
const GX=540,GY=610;
function setNeedle(id,v){$('nd'+id).setAttribute('transform',`rotate(${v*180})`)}
function gpt(a,r){return [GX-r*Math.cos(Math.PI*a),GY-r*Math.sin(Math.PI*a)]}
function znFly(sc,x0,y0,t0,n){for(let i=0;i<n;i++){const it=A(sc,`<circle r="24" fill="#E6C68A" stroke="#7A5B2E" stroke-width="4"/><text y="9" text-anchor="middle" font-family="K" font-weight="900" font-size="22" fill="#4A3A1E">Zn</text>`,{x:x0,y:y0,at:t0+i*0.2,an:'pop'});
 it.fn=(it,t)=>{const k=eIO(cl((t-it.at-0.15)/0.55));it.X=x0+(GX-x0)*k;it.Y=y0+(GY-y0)*k-Math.sin(k*Math.PI)*120;it.S=1-0.6*k;it.O=k>=1?0:1}}}

scene({s:26.9,e:31.18,tr:'slide',cam:[[26.9,1,540,500],[27.9,1,540,500],[28.6,1.5,750,450],[30.3,1.5,750,450],[31.18,1.12,540,480]],
 caps:[{at:26.94,out:27.9,html:`${hy('ต้องบอกก่อน!')}`},{at:27.94,html:`ซิงค์<span class="rd">ไม่ได้</span>ดันเกินปกติ`}],
 build(sc){
  A(sc,gaugeSvg(9),{x:GX,y:GY,at:26.9});
  A(sc,chip('คนปกติ',TEAL,'#fff',32),{x:330,y:250,at:27.0,an:'pop'});
  A(sc,jar(140),{x:150,y:340,at:27.3,an:'left',r:-14});
  znFly(sc,190,240,28.1,4);
  const [bx,by]=gpt(0.72,300);
  A(sc,`<g transform="rotate(${0.72*180-90})"><rect x="-14" y="-62" width="28" height="124" rx="10" fill="#fff" ${OL}/></g>`,{x:bx,y:by,at:27.5,an:'pop'});
  const [xx,xy]=gpt(0.86,300);A(sc,cross(),{x:xx,y:xy,at:29.62,an:'stamp',s:1.3});
  // effort marks at the needle tip while it strains toward 'over-normal'
  const ef=A(sc,`<path d="M0 -30L0 -54M22 -22L38 -40M-22 -22L-38 -40" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M48 -6C54 4 56 10 56 14A9 9 0 0 1 38 14C38 10 42 4 48 -6z" fill="#8FD3FF" stroke="${INK}" stroke-width="3"/>`,{x:0,y:0,at:28.75,an:'fade',out:29.6});
  ef.fn=(it,t)=>{const v=sc.nv||0.52;const [px,py]=gpt(v,300);it.X=px;it.Y=py;it.S=1+0.12*Math.sin(t*30)};
  sc.upd=t=>{let v=0.52;
   v+=0.12*eOC(cl((t-28.3)/0.4));                                   // easy part: up to ~0.64
   const g=cl((t-28.7)/0.9);v+=0.10*(g*g)*(t>28.7?1:0);               // straining: slow creep to ~0.74
   if(t>28.7&&t<29.6)v+=0.012*Math.sin(t*46)*(0.4+g);                  // shaking with effort
   if(t>29.62){const b=cl((t-29.75)/0.6);v=0.74-0.22*eOB(b)};            // ✕ -> falls back to where it was
   sc.nv=v;setNeedle(9,v)};
  sc.shake=t=>(t>28.9&&t<29.6)?Math.sin(t*70)*2.5*cl((t-28.9)/0.6):((t>29.62&&t<29.85)?Math.sin(t*90)*6:0);
 }});

scene({s:31.18,e:37.84,tr:'iris',cam:[[31.18,1.5,330,520],[32.6,1.5,330,520],[33.4,1.5,420,420],[34.3,1.5,540,360],[35.3,1.5,540,360],[35.9,1.0,540,480],[37.84,1.04,540,480]],
 caps:[{at:31.22,out:32.15,html:`แต่ใน<span class="rd">คนที่ขาด</span>`},{at:32.18,out:34.4,html:`ช่วยยก${hy('กลับขึ้นมา')}`},{at:34.46,html:`อยู่ใน<span class="tl">จุดที่ควรเป็น</span>`}],
 build(sc){
  A(sc,gaugeSvg(10,'ขาด'),{x:GX,y:GY,at:31.18});
  A(sc,chip('คนที่ขาด',RED,'#fff',32),{x:250,y:360,at:31.3,an:'stamp',out:35.4});
  A(sc,jar(140),{x:920,y:340,at:31.9,an:'right',r:14});
  znFly(sc,880,250,32.2,5);
  const up=A(sc,`<path d="M0 50V-40M-30 -10L0 -44L30 -10" stroke="${TEAL}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:300,y:560,at:32.7,an:'pop',out:34.3});up.fn=(it,t)=>{const k=eIO(cl((t-32.7)/1.4));const [x,y]=gpt(0.2+0.38*k,170);it.X=x;it.Y=y};
  A(sc,check(),{x:GX+120,y:GY-450,at:34.4,an:'stamp',s:1.2});
  [[420,250],[660,250],[540,170]].forEach(([x,y],i)=>A(sc,star(18,YEL),{x,y,at:34.5+i*.1,an:'pop',spin:90}));
  A(sc,person({g:'m',shirt:TEAL,mood:'happy',armL:'thumb'}),{x:170,y:830,s:.7,at:35.6,an:'left'});
  A(sc,chip('ปกติแล้ว!',TEAL,'#fff',32),{x:880,y:700,at:35.8,an:'pop',pulse:6});
  sc.upd=t=>{const k=eIO(cl((t-32.7)/1.4));setNeedle(10,0.12+0.38*k+0.01*Math.sin(t*6)*cl(t-34.1))};
 }});

// S11 37.84-43.50 low zinc -> low hormone; this one boosts it back (battery charge)
scene({s:37.84,e:43.5,tr:'slide',bg:'#FFF4D6',grid:'#F2E2B6',cam:[[37.84,1,540,520],[38.5,1.4,340,390],[40.2,1.4,340,390],[40.7,1.05,560,520],[41.35,1.4,460,380],[42.6,1.4,460,380],[43.5,1.1,540,500]],
 caps:[{at:38.54,out:40.38,html:`ใครขาดซิงค์ จน<span class="rd">ฮอร์โมนต่ำ</span>`,size:62},{at:40.42,out:42.05,html:`ตัวนี้ช่วย ${hy('บูสต์!')}`,cls:'big'},{at:42.1,html:`กลับสู่<span class="tl">ระดับที่ควรเป็น</span>`,size:64}],
 build(sc){
  const m1=A(sc,person({g:'m',shirt:'#8A93A6',mood:'tired'}),{x:330,y:800,s:.95,at:37.84,out:42.25});
  const m2=A(sc,person({g:'m',shirt:TEAL,mood:'grin',armL:'flex',armR:'flex'}),{x:330,y:800,s:.95,at:42.3,an:'pop',bob:0});
  A(sc,`<g transform="scale(1.3)">${battery('bt11')}</g><g id="bolt11" opacity="0"><path d="M10 -44L-24 8H2L-10 46L26 -8H0z" fill="${YEL}" ${OL}/></g><g transform="translate(-170 0) scale(.7)">${male()}</g>`,{x:360,y:250,at:37.9,an:'pop'});
  A(sc,`<circle r="190" fill="rgba(255,226,170,.2)"/>`,{x:800,y:560,at:40.45,an:'pop',pulse:4});
  A(sc,jar(230),{x:800,y:770,at:40.42,an:'right'});
  const cab=A(sc,`<path class="drw" d="M740 400C700 250 560 160 480 230" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round"/><path class="drw" d="M740 400C700 250 560 160 480 230" stroke="${TEAL}" stroke-width="6" fill="none" stroke-linecap="round"/>`,{at:40.8,an:'fade'});cab.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-40.8)/0.5)));
  A(sc,chip('BOOST!',RED,'#fff',40),{x:560,y:150,at:41.4,an:'stamp',pulse:9});
  sc.upd=t=>{const k=eIO(cl((t-41.3)/1.2));const w=126*(0.1+0.9*k);$('bt11').setAttribute('width',w);$('bt11').setAttribute('fill',k<.35?RED:k<.7?YEL:TEAL);$('bolt11').setAttribute('opacity',t>41.3&&t<42.8?(Math.floor(t*6)%2?1:.5):0);
   if(t<41.3)$('bt11').setAttribute('fill',(Math.floor(t*3)%2)?RED:'#F7A49B')};
  FLASH.push(42.3);
 }});

// S12 43.50-49.34 benefits board: camera hops card to card
const CARDS=[['bed','เรื่องบนเตียง',43.6],['muscle','มวลกล้ามเนื้อ',44.6],['balance','สมดุลฮอร์โมน',46.1],['acne','สิว',46.98],['skin','ผิว',47.42],['hair','ผม',47.7],['nail','เล็บ',47.95],['shield','ภูมิคุ้มกัน',48.2],['mood','อารมณ์',48.98]];
const CXY=CARDS.map((c,i)=>[250+(i%3)*290,215+Math.floor(i/3)*235]);
scene({s:43.5,e:49.34,tr:'iris',bg:'#E9D3B0',grid:'#DFC49C',cam:[[43.5,1.9,250,215],[44.3,1.9,250,215],[44.7,1.9,540,215],[45.8,1.9,540,215],[46.2,1.9,830,215],[46.75,1.9,830,215],[47.0,1.75,250,450],[47.4,1.75,540,450],[47.7,1.75,830,450],[47.98,1.75,250,685],[48.25,1.75,540,685],[48.75,1.75,540,685],[49.0,1.75,830,685],[49.34,1.45,700,560]],
 caps:[{at:43.55,out:44.5,html:`ช่วยทั้ง${hy('เรื่องบนเตียง','#FFB6CF')}`},{at:44.55,out:46.0,html:`รักษา${hy('มวลกล้ามเนื้อ')}`},{at:46.08,out:46.9,html:`${hy('สมดุลฮอร์โมน','#9CC2FF')}`},{at:46.95,html:`สิว ผิว ผม เล็บ ภูมิฯ อารมณ์`,size:60}],
 build(sc){
  CARDS.forEach(([k,lab,t0],i)=>{const [x,y]=CXY[i];const r=[-4,3,-2,2,-3,4,-2,3,-4][i];
   A(sc,`<rect x="-115" y="-100" width="230" height="210" rx="10" fill="#fff" stroke="${INK}" stroke-width="5" style="filter:drop-shadow(6px 8px 0 rgba(35,40,59,.25))"/><g transform="translate(0 -18) scale(.95)">${iconFace(k)}</g>${label(lab,lab.length>8?26:32).replace('<text','<text y="84"')}<circle cy="-96" r="12" fill="${RED}" ${OL}/>`,{x,y,r,at:t0-0.25,an:'stamp'});
   A(sc,`<g transform="scale(.55)">${check()}</g>`,{x:x+90,y:y-70,at:t0+0.15,an:'stamp'})});
 }});

// S13 49.34-53.17 a mineral that keeps hormones in balance (icons orbit the jar)
scene({s:49.34,e:53.3,tr:'zoom',bg:'#FFF4D6',grid:'#F2E2B6',cam:[[49.34,1.3,540,450],[50.6,1.04,540,470],[53.3,1.0,540,480]],
 caps:[{at:49.5,html:`แร่ธาตุที่ดูแล${hy('สมดุลฮอร์โมน','#9CC2FF')}`,size:60}],
 build(sc){
  A(sc,`<g fill="rgba(255,226,170,.22)">${[...Array(16)].map((_,i)=>`<path transform="rotate(${i*22.5})" d="M-22 -60L0 -420L22 -60z"/>`).join('')}</g>`,{x:540,y:440,at:49.34,an:'fade',spin:12});
  A(sc,`<circle r="170" fill="rgba(255,226,170,.22)"/>`,{x:540,y:440,at:49.34,pulse:3});
  A(sc,jar(200),{x:540,y:630,at:49.4,an:'pop',float:0});
  const K=['bed','muscle','balance','acne','skin','hair','nail','shield','mood'];
  K.forEach((k,i)=>{const it=A(sc,`<g transform="scale(.92)">${iconFace(k)}</g>`,{x:540,y:440,at:49.5+i*.08,an:'pop'});
   it.fn=(it,t)=>{const a=i/K.length*Math.PI*2+t*0.5-Math.PI/2;const rr=eOC(cl((t-49.5)/0.6));it.X=540+Math.cos(a)*370*rr;it.Y=440+Math.sin(a)*285*rr}});
  A(sc,chip('สมดุล',TEAL,'#fff',34),{x:540,y:225,at:50.6,an:'stamp',pulse:5});
 }});
