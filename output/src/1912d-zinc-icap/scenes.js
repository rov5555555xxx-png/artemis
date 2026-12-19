// ===== scenes: zinc iCAP "what is it?" — new style: Zn mascots, X-ray, layered pellet, release chart (voiceover 19/12/69/2, 48.5 s) =====
const hy=(t)=>`<span class="hy">${t}</span>`;
const SIL='#D7DCE3',GOLDC='#E6C68A',BLU='#5AA9FF',GLD='#F6C343';
// Zn mascot: silver coin with a face. mood: happy | wow | sad | run
function zmas(mood,r){r=r||34;const k=`stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"`;
 let e=mood==='happy'?`<path d="M${-r*.42} ${-r*.12}q${r*.14} ${-r*.18} ${r*.28} 0M${r*.14} ${-r*.12}q${r*.14} ${-r*.18} ${r*.28} 0" ${k}/>`:`<ellipse cx="${-r*.28}" cy="${-r*.14}" rx="${r*.09}" ry="${r*.13}" fill="${INK}"/><ellipse cx="${r*.28}" cy="${-r*.14}" rx="${r*.09}" ry="${r*.13}" fill="${INK}"/>`;
 let m=mood==='wow'?`<ellipse cx="0" cy="${r*.32}" rx="${r*.12}" ry="${r*.15}" fill="${INK}"/>`:mood==='sad'?`<path d="M${-r*.2} ${r*.4}q${r*.2} ${-r*.16} ${r*.4} 0" ${k}/>`:`<path d="M${-r*.24} ${r*.22}Q0 ${r*.52} ${r*.24} ${r*.22}z" fill="${INK}"/>`;
 return `<ellipse cx="${-r*.4}" cy="${r*1.02}" rx="${r*.24}" ry="${r*.12}" fill="${INK}"/><ellipse cx="${r*.4}" cy="${r*1.02}" rx="${r*.24}" ry="${r*.12}" fill="${INK}"/><path d="M${-r*.4} ${r*.7}V${r}M${r*.4} ${r*.7}V${r}" stroke="${INK}" stroke-width="6"/>
 <circle r="${r}" fill="${SIL}" stroke="${INK}" stroke-width="5"/><circle r="${r*.8}" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
 <text x="0" y="${-r*.42}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*.42}" fill="#6B7280">Zn</text>${e}${m}
 <ellipse cx="${-r*.55}" cy="${r*.12}" rx="${r*.13}" ry="${r*.08}" fill="#F08C8C" opacity=".6"/><ellipse cx="${r*.55}" cy="${r*.12}" rx="${r*.13}" ry="${r*.08}" fill="#F08C8C" opacity=".6"/>`}
// layered pellet cross-section: n layers (outer first), Zn mascot inside
function coin(r){r=r||24;return `<circle r="${r}" fill="${GOLDC}" stroke="#7A5B2E" stroke-width="${Math.max(3,r/6)}"/><text y="${r*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*.9}" fill="#4A3A1E">Zn</text>`}
function zmas(mood,r){return coin(r||34)}
const LAY=['#9C7A45','#C9A66B','#E6C68A','#F3D9A4'];
function pellet(id,R){R=R||170;let s='';LAY.forEach((c,i)=>{const r=R-i*28;s+=`<circle id="${id}${i}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="5"/>`});
 return s+`<circle r="${R-4*28}" fill="#2A2D34" stroke="${INK}" stroke-width="5"/><g transform="translate(0 -8) scale(1.15)">${zmas('happy',32)}</g>`}
function capsule(s){let P='';{let sd=3;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};for(let i=0;i<26;i++){const x=-68+r()*62,y=-24+r()*48;if(x<-48&&Math.hypot(x+48,y)>26)continue;P+=`<circle cx="${x}" cy="${y}" r="${4+r()*2}" fill="#fff" stroke="#C9C2B4" stroke-width="1.5"/>`}}
 return `<g transform="scale(${s||1})"><path d="M0 -32H-44A32 32 0 0 0 -44 32H0z" fill="#EAF4FF" fill-opacity=".35"/>${P}<path d="M0 -32H-44A32 32 0 0 0 -44 32H0z" fill="none" stroke="${INK}" stroke-width="5"/><path d="M0 -32H44A32 32 0 0 1 44 32H0z" fill="#F3E3C3" stroke="${INK}" stroke-width="5"/><text x="34" y="11" text-anchor="middle" font-family="K" font-weight="900" font-size="28" fill="#7A5B2E">Zn</text><path d="M-60 -18q8-8 20-10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g>`}
function ring(sc,x,y,rx,ry,t0,rot){const r=A(sc,`<ellipse class="drw" rx="${rx}" ry="${ry}" fill="none" stroke="${RED}" stroke-width="9" transform="rotate(${rot||-4})"/>`,{x,y,at:t0,an:'fade'});r.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-t0)/0.35)));return r}
function arrowDn(sc,x,y,t0,r){return A(sc,`<path d="M0 -64V14M-28 -14L0 18L28 -14" stroke="${RED}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x,y,at:t0,an:'drop',r:r||0})}

// ---------- release chart ----------
const CX0=170,CX1=930,CY0=640,CYH=420;
const hx=h=>CX0+(CX1-CX0)*h/8, vy=v=>CY0-CYH*v;
// the chart the user picked and reused in 1911/2211/2311/2411/3011 (CHARTV=2):
// blue = ordinary bisglycinate, smooth peak at 2 h then a long gradual tail; gold = iCAP rises, flat plateau to 6 h, then a clear decline
const vBlue=h=>0.9*Math.pow(h/2,2)*Math.exp(2*(1-h/2));
const vGold=h=>0.82*(1-Math.exp(-h*1.1))*(h<6?1:Math.exp(-(h-6)*0.3));
function pathTo(f,h1){let d='';for(let h=0;h<=h1+1e-6;h+=0.05)d+=(d?'L':'M')+hx(h).toFixed(1)+' '+vy(f(h)).toFixed(1);return d}
function chartAxes(){let s=`<rect x="${CX0-90}" y="${CY0-CYH-70}" width="${CX1-CX0+140}" height="${CYH+170}" rx="26" fill="#16171B" stroke="#3A3D44" stroke-width="4"/>`;
 for(let h=0;h<=8;h+=2){s+=`<text x="${hx(h)}" y="${CY0+44}" text-anchor="middle" font-family="K" font-weight="900" font-size="30" fill="#9AA0AC">${h}</text>`}
 s+=`<path d="M${CX0} ${CY0-CYH-20}V${CY0}H${CX1+20}" stroke="#9AA0AC" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${CX1+20}" y="${CY0+84}" text-anchor="end" font-family="K" font-weight="900" font-size="26" fill="#9AA0AC">ชั่วโมง</text><text x="${CX0-20}" y="${CY0-CYH-34}" font-family="K" font-weight="900" font-size="28" fill="#D9B98A">ซิงค์ในร่างกาย</text>`;return s}

// S1 0-4.40 what is this one? -> X-ray scan reveals the capsule
scene({s:0,e:4.4,cam:[[0,1,540,500],[2.0,1.02,540,495],[4.4,1.04,560,490]],
 caps:[{at:-1,out:2.05,html:`ซิงค์ตัวนี้ ${hy('คืออะไร?')}`,cls:'big'},{at:2.1,html:`ซิงค์ฟอร์ม${hy('ดูดซึมดี')}อยู่แล้ว`,size:66}],
 build(sc){
  // thinker (left) + jar (centre) + REAL capsule photo (right), all on frame 0
  const TX=215,TY=610,TS=.9;
  const tb=A(sc,thinkerBody(),{x:TX,y:TY,s:TS,at:-1});tb.fn=(it,t)=>{it.R=1.2*Math.sin(t*2.4)};
  A(sc,thinkerHand(),{x:TX,y:TY,s:TS,at:-1});
  [[285,370,10],[320,325,15],[365,280,20]].forEach(([x,y,r],i)=>A(sc,`<circle r="${r}" fill="#fff" ${OL}/>`,{x,y,at:0.3+i*0.12,an:'pop',out:2.1}));
  const q=A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="170" fill="${YEL}" stroke="${INK}" stroke-width="12" paint-order="stroke">?</text>`,{x:420,y:300,at:-1,r:10,out:2.1});q.fn=(it,t)=>{it.R=10+6*Math.sin(t*3.2)};
  A(sc,`<circle r="200" fill="rgba(255,226,170,.14)"/><circle r="140" fill="rgba(255,226,170,.18)"/>`,{x:540,y:500,at:-1,pulse:3});
  A(sc,jar(200),{x:540,y:700,at:-1,float:.3});
  const ph=A(sc,photoPanel('cap1.jpg',300,300),{x:850,y:440,at:-1,float:1.4});ph.fn=(it,t)=>{it.R=4};
  A(sc,chip('เม็ดจริง',RED,'#fff',28),{x:850,y:262,at:-1});
  ring(sc,835,470,135,80,2.2,-28);
  A(sc,chip('ดูดซึมดี',TEAL,'#fff',30),{x:850,y:640,at:2.5,an:'pop'});
  A(sc,`<g transform="scale(.7)">${check()}</g>`,{x:640,y:400,at:2.6,an:'stamp'});
 }});

// S2 4.40-7.74 zinc bisglycinate, popular abroad -> coated in many layers
scene({s:4.4,e:7.74,tr:'slide',cam:[[4.4,1,540,500],[6.3,1,540,500],[6.8,1.18,540,470],[7.74,1.2,540,470]],
 caps:[{at:4.44,out:5.9,html:`ซิงค์${hy('บิสไกลซิเนต')}`},{at:5.94,out:6.62,html:`<span class="tl">นิยมในต่างประเทศ</span>`},{at:6.66,html:`เคลือบ${hy('หลายๆ ชั้น')}`}],
 build(sc){
  // globe + plane (popular abroad)
  const gl=A(sc,`<g transform="scale(.75)">${globeS()}</g>`,{x:820,y:250,at:4.5,an:'pop',out:6.6});
  [[700,TEAL,'m'],[830,PINK,'f'],[960,BLUE,'m']].forEach(([x,c,g],i)=>{A(sc,person({g,shirt:c,mood:'happy',hair:i==1?'#C99A4A':'#5A3A26'}),{x,y:760,s:.5,at:5.9+i*.1,an:'up',out:6.6});A(sc,heart(RED,.5),{x,y:470,at:6.1+i*.1,an:'pop',out:6.6})});gl.fn=(it,t)=>{it.R=Math.sin(t*1.5)*3};
  const pl=A(sc,`<path transform="scale(1)" d="M-26 0L18 -6L30 0L18 6zM-4 -4L-14 -26H-6L10 -4zM-4 4L-14 26H-6L10 4zM-24 -2L-32 -12H-26L-18 -2z" fill="#fff" stroke="${INK}" stroke-width="3"/>`,{x:820,y:330,at:5.9,an:'fade',out:6.6});
  pl.fn=(it,t)=>{const a=(t-5.9)*3.2;it.X=820+Math.cos(a)*120;it.Y=250+Math.sin(a)*46;it.R=a*57.3+90};
  // the mascot moves to centre and gets coated layer by layer
  const C=[540,470];
  LAY.forEach((c,i)=>{const r=172-28*i;A(sc,`<circle r="${r}" fill="${c}" stroke="${INK}" stroke-width="5"/>`,{x:C[0],y:C[1],at:6.75+(3-i)*0.24,an:'pop'})});
  A(sc,`<circle r="60" fill="#2A2D34" stroke="${INK}" stroke-width="5"/>`,{x:C[0],y:C[1],at:6.7,an:'pop'});
  const m=A(sc,zmas('happy',46),{x:300,y:470,at:4.4,an:'pop'});m.fn=(it,t)=>{const k=eIO(cl((t-6.2)/0.45));it.X=300+(C[0]-300)*k;it.Y=480+(C[1]-6-480)*k;it.S=1-0.25*k;it.R=t<6.2?Math.sin(t*6)*5:0};
  A(sc,chip('บิสไกลซิเนต','#fff',INK,30),{x:300,y:360,at:4.6,an:'pop',out:6.2});
  const cnt=A(sc,`<rect x="-90" y="-34" width="180" height="68" rx="34" fill="${YEL}" ${OL}/><text id="lc2" y="13" text-anchor="middle" font-family="K" font-weight="900" font-size="34" fill="${INK}">ชั้นที่ 1</text>`,{x:860,y:240,at:6.8,an:'pop'});
  sc.upd=t=>{const n=1+Math.min(3,Math.floor(Math.max(0,t-6.75)/0.24));$('lc2').textContent='ชั้นที่ '+n};
 }});
function globeS(){return `<circle r="110" fill="#1F3A5A" ${OL}/><path d="M-60 -60C-30 -70 -10 -50 -20 -26C-30 -4 -60 0 -70 -20zM10 -90C40 -86 70 -60 60 -40C44 -30 20 -40 14 -60zM-10 10C20 0 60 20 50 50C40 76 0 80 -16 56C-24 40 -26 20 -10 10z" fill="#3FA46A" stroke="${INK}" stroke-width="4"/><ellipse rx="110" ry="40" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3"/><path d="M0 -110V110" stroke="#fff" stroke-opacity=".2" stroke-width="3"/>`}

// S3 7.74-10.38 so it releases slowly — why do that?
scene({s:7.74,e:10.38,tr:'iris',cam:[[7.74,1,540,500],[9.1,1,540,500],[9.6,1.08,600,480],[10.38,1.08,600,480]],
 caps:[{at:7.78,out:9.1,html:`ค่อยๆ ${hy('ปลดปล่อย')}`},{at:9.14,html:`ทำไมต้อง<span class="rd">ทำแบบนั้น?</span>`}],
 build(sc){
  A(sc,pellet('pl3',160),{x:300,y:480,at:7.74});
  // mascots walk out one by one
  for(let i=0;i<4;i++){const t0=8.0+i*0.55;const m=A(sc,zmas('happy',26),{x:300,y:480,at:t0,an:'pop'});m.fn=(it,t)=>{const k=cl((t-t0)/2.4);it.X=430+360*k;it.Y=640-Math.abs(Math.sin((t-t0)*9))*14;it.O=k>=1?0:1}}
  const ck=A(sc,`<circle r="56" fill="#fff" ${OL}/><g id="hd3"><path d="M0 0V-38" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g><path d="M0 0L22 0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle r="7" fill="${INK}"/>`,{x:300,y:250,at:7.8,an:'pop'});
  A(sc,chip('ช้าๆ ทีละนิด','#fff',INK,28),{x:620,y:560,at:8.3,an:'pop',out:9.1});
  const pp=A(sc,person({g:'m',shirt:BLUE,mood:'happy'}),{x:880,y:790,s:.7,at:7.8,an:'right'});pp.fn=(it,t)=>faceSwap(it.inner,t>9.1?'wow':'happy');
  const q=A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="240" fill="${YEL}" stroke="${INK}" stroke-width="12" paint-order="stroke">?</text>`,{x:880,y:300,at:9.15,an:'stamp',r:10});q.fn=(it,t)=>{it.R=10+6*Math.sin(t*3.2)};
  sc.upd=t=>$('hd3').setAttribute('transform',`rotate(${(t-7.74)*180})`);
 }});

// S4 10.38-17.18 ordinary bisglycinate absorbs too fast: peak at 2 h, then declines until 8 h
scene({s:10.38,e:17.18,tr:'slide',cam:[[10.38,1,540,470],[12.7,1,540,470],[13.3,1.28,380,500],[14.9,1.28,380,500],[15.5,1,540,470],[17.18,1,540,470]],
 caps:[{at:10.42,out:12.82,html:`บิสไกลซิเนต<span class="rd">ดูดซึมเร็วเกินไป</span>`,size:62},{at:12.86,out:15.0,html:`${hy('2 ชม.แรก')} ขึ้นสูงสุด`},{at:15.04,out:16.2,html:`แล้ว<span class="rd">ลดลงเรื่อยๆ</span>`},{at:16.24,html:`จนครบ ${hy('8 ชม.')}`}],
 build(sc){
  A(sc,chartAxes(),{at:10.38});
  A(sc,chip('บิสไกลซิเนตทั่วไป',BLU,'#fff',28),{x:760,y:180,at:10.5,an:'pop'});
  // rush: speed lines + crowd of mascots running into the chart start
  for(let i=0;i<6;i++){const t0=10.6+i*0.12;const m=A(sc,zmas('wow',22),{at:t0,an:'fade'});m.fn=(it,t)=>{const k=cl((t-t0)/0.9);it.X=hx(0)-140+150*k+i*6;it.Y=vy(0)-20-i*14-Math.abs(Math.sin(t*20))*8;it.O=t<t0?0:(k>=1?0:1)}}
  const cv=A(sc,`<path id="cb4" d="M0 0" stroke="${BLU}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 10px rgba(90,169,255,.7))"/>`,{at:10.38});
  const rid=A(sc,zmas('happy',28),{at:11.4,an:'pop'});
  rid.fn=(it,t)=>{const h=sc.h||0;it.X=hx(h);it.Y=vy(vBlue(h))-40;faceSwap2(it,h>3.5?'sad':'happy')};
  // peak marker
  ring(sc,hx(2),vy(0.9)+4,70,46,14.3);
  A(sc,chip('2 ชม. สูงสุด',RED,'#fff',28),{x:hx(2)+150,y:vy(0.9)-10,at:14.4,an:'pop'});
  A(sc,`<path d="M0 0L-6 70M-6 70l-12 -22M-6 70l18 -18" stroke="${RED}" stroke-width="9" fill="none" stroke-linecap="round"/>`,{x:hx(5),y:vy(vBlue(5))-120,at:15.3,an:'pop',out:16.3});
  A(sc,chip('8 ชม.',YEL,INK,30),{x:hx(8)-20,y:vy(0.05)-70,at:16.3,an:'stamp'});
  sc.upd=t=>{const h=t<12.86?0:t<14.3?2*eOC(cl((t-12.86)/1.3)):2+6*eIO(cl((t-14.6)/1.9));sc.h=h;$('cb4').setAttribute('d',h>0?pathTo(vBlue,h):'M0 0')};
 }});
function faceSwap2(it,mood){if(it._m===mood)return;it._m=mood;it.inner.innerHTML=zmas(mood,28)}

// S5 17.18-24.70 this one is coated in layers -> releases slowly -> body absorbs steadily -> stays longer
scene({s:17.18,e:24.7,tr:'iris',cam:[[17.18,1,540,490],[24.7,1.06,560,480]],
 caps:[{at:17.22,out:19.1,html:`ตัวนี้${hy('เคลือบหลายชั้น')}`},{at:19.14,out:20.5,html:`<span class="tl">ค่อยๆ ปล่อย</span>ซิงค์`},{at:20.54,out:22.76,html:`ร่างกาย${hy('ค่อยๆ ดูดซึม')}`},{at:22.8,html:`อยู่ในร่างกาย<span class="tl">นานกว่า</span>`}],
 build(sc){
  const P=[250,470];
  const pl=A(sc,pellet('pl5',170),{x:P[0],y:P[1],at:17.18});
  A(sc,chip('iCAP',GLD,INK,32),{x:P[0],y:250,at:17.3,an:'pop'});
  // conveyor/blood vessel
  A(sc,`<path d="M420 470H760" stroke="#6E1F2A" stroke-width="70" stroke-linecap="round"/><path d="M420 470H760" stroke="#B23A48" stroke-width="54" stroke-linecap="round"/><path d="M440 458H740" stroke="#fff" stroke-opacity=".18" stroke-width="10" stroke-linecap="round"/>`,{at:17.18});
  A(sc,chip('เลือด','#fff',INK,24),{x:590,y:400,at:17.4,an:'pop'});
  // the body = a person; zinc battery over the head stays high
  A(sc,person({g:'m',shirt:TEAL,mood:'happy',armR:'thumb'}),{x:880,y:800,s:.62,at:17.18});
  A(sc,`${battery('bt5')}<text y="92" text-anchor="middle" font-family="K" font-weight="900" font-size="34" fill="#fff">ซิงค์ในร่างกาย</text>`,{x:880,y:250,s:.9,at:17.3,an:'pop'});
  // layers peel one by one, each releasing mascots that walk through the vessel
  const PE=[18.2,19.3,20.4,21.5];
  PE.forEach((t0,i)=>{for(let j=0;j<2;j++){const ts=t0+j*0.35;const m=A(sc,zmas('happy',22),{x:P[0],y:P[1],at:ts,an:'pop'});m.fn=(it,t)=>{const k=cl((t-ts)/1.6);it.X=P[0]+150+(840-P[0]-150)*k;it.Y=470-Math.abs(Math.sin((t-ts)*10))*10;it.O=k>=1?0:1}}});
  const clk=A(sc,`<circle r="62" fill="#fff" ${OL}/><g id="hd5"><path d="M0 0V-42" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g><circle r="7" fill="${INK}"/><text id="hr5" y="104" text-anchor="middle" font-family="K" font-weight="900" font-size="34" fill="#fff">1 ชม.</text>`,{x:640,y:200,at:17.3,an:'pop'});
  sc.upd=t=>{PE.forEach((t0,i)=>{const k=cl((t-t0)/0.4);const el=$('pl5'+i);el.setAttribute('opacity',1-k);el.setAttribute('transform',`scale(${1+0.25*k})`)});
   const lv=0.15+0.75*eOC(cl((t-18.6)/1.6))+0.03*Math.sin(t*3)*cl(t-20);$('bt5').setAttribute('width',126*lv);$('bt5').setAttribute('fill',lv<.4?RED:TEAL);
   const hrs=1+Math.min(5,Math.floor(Math.max(0,t-17.3)/1.25));$('hr5').textContent=hrs+' ชม.';$('hd5').setAttribute('transform',`rotate(${(t-17.3)*290})`)};
  A(sc,`<g transform="scale(.7)">${check()}</g>`,{x:1000,y:170,at:22.9,an:'stamp'});
 }});

// S6 24.70-31.02 ordinary: 2 h then drops; this one stays high up to 6 h (almost no drop in the first 6 h)
scene({s:24.7,e:31.02,tr:'slide',cam:[[24.7,1,540,470],[28.2,1,540,470],[28.8,1.12,520,490],[31.02,1.12,520,490]],
 caps:[{at:24.74,out:26.26,html:`ทั่วไป ${hy('2 ชม.')} แล้วลดลง`},{at:26.3,out:28.86,html:`ตัวนี้สูงได้ถึง <span class="hy">6 ชม.</span>`},{at:28.9,html:`6 ชม.แรก <span class="tl">แทบไม่ลดลง</span>`}],
 build(sc){
  A(sc,chartAxes(),{at:24.7});
  const bl=A(sc,`<path d="${pathTo(vBlue,8)}" stroke="${BLU}" stroke-width="10" fill="none" stroke-linecap="round"/>`,{at:24.7});bl.fn=(it,t)=>{it.O=1-0.65*cl((t-26.3)/0.4)};
  A(sc,chip('ทั่วไป',BLU,'#fff',26),{x:hx(3.6),y:vy(vBlue(3.6))+40,at:24.75,an:'pop'});
  A(sc,`<path id="cgf6" d="M0 0" fill="${GLD}" fill-opacity=".18"/>`,{at:24.7});
  const cv=A(sc,`<path id="cg6" d="M0 0" stroke="${GLD}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 12px rgba(246,195,67,.8))"/>`,{at:24.7});
  const rid=A(sc,zmas('happy',30),{at:26.3,an:'pop'});rid.fn=(it,t)=>{const h=sc.h||0;it.X=hx(h);it.Y=vy(vGold(h))-42-Math.abs(Math.sin(t*8))*6};
  A(sc,chip('iCAP',GLD,INK,28),{x:hx(4.6),y:vy(0.82)+70,at:26.6,an:'pop'});
  const vl=A(sc,`<path d="M${hx(6)} ${CY0}V${CY0-CYH-10}" stroke="#F3D9A4" stroke-width="5" stroke-dasharray="12 10"/>`,{at:27.6,an:'fade'});
  A(sc,chip('6 ชม.',YEL,INK,32),{x:hx(6)+70,y:CY0-CYH+10,at:27.6,an:'stamp',pulse:7});
  // highlight the 0-6 h plateau
  const bx=A(sc,`<rect class="drw" x="${hx(2.2)}" y="${vy(0.82)-34}" width="${hx(6)-hx(2.2)}" height="68" rx="30" fill="none" stroke="${RED}" stroke-width="8"/>`,{at:29.0,an:'fade'});bx.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-29.0)/0.4)));
  arrowDn(sc,hx(4.1),vy(0.82)-80,29.3);
  sc.upd=t=>{const h=t<26.3?0:6*eIO(cl((t-26.3)/1.6))+2*eIO(cl((t-28.0)/0.8));sc.h=h;$('cg6').setAttribute('d',h>0?pathTo(vGold,h):'M0 0');$('cgf6').setAttribute('d',h>0?pathTo(vGold,h)+`L${hx(h)} ${CY0}L${CX0} ${CY0}Z`:'M0 0')};
 }});

// S7 31.02-32.48 this is the advantage
scene({s:31.02,e:32.48,tr:'zoom',cam:[[31.02,1.15,540,470],[32.48,1,540,480]],
 caps:[{at:31.06,html:`นี่แหละ ${hy('ข้อดี!')}`,cls:'big'}],
 build(sc){
  A(sc,`<g fill="rgba(255,226,170,.22)">${[...Array(16)].map((_,i)=>`<path transform="rotate(${i*22.5})" d="M-22 -60L0 -420L22 -60z"/>`).join('')}</g>`,{x:540,y:460,at:31.02,an:'fade',spin:16});
  A(sc,`<circle r="180" fill="rgba(255,226,170,.2)"/>`,{x:540,y:460,at:31.02,pulse:3});
  A(sc,jar(230),{x:500,y:700,at:31.04,an:'pop'});
  A(sc,person({g:'m',shirt:TEAL,mood:'grin',armR:'thumb'}),{x:850,y:800,s:.66,at:31.1,an:'right'});
  [[330,300,'happy'],[700,260,'happy'],[260,600,'happy']].forEach(([x,y,m],i)=>A(sc,zmas(m,30),{x,y,at:31.15+i*.08,an:'pop',bob:i}));
  FLASH.push(31.05);
 }});

// S8 32.48-37.82 made in Thailand, Thai factory (real photos), new innovation iCAP, stays longer
function photoPanel(src,w,h){return `<rect x="${-w/2-12}" y="${-h/2-12}" width="${w+24}" height="${h+24}" rx="26" fill="#fff" style="filter:drop-shadow(0 18px 26px rgba(0,0,0,.55))"/><clipPath id="cp${src.replace('.','')}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16"/></clipPath><image href="${src}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#cp${src.replace('.','')})"/>`}
scene({s:32.48,e:37.82,tr:'iris',cam:[[32.48,1,540,480],[37.82,1.05,540,470]],
 caps:[{at:32.52,out:33.7,html:`<span class="hy">ผลิตในไทย</span>`,cls:'big'},{at:33.74,out:34.76,html:`โรงงานไทย`,cls:'big'},{at:34.8,out:36.0,html:`นวัตกรรมใหม่ ${hy('iCAP')}`},{at:36.04,html:`อยู่ในร่างกาย${hy('นานกว่าเดิม')}`,size:66}],
 build(sc){
  // flag + jar
  const fl=A(sc,`<g id="fl8">${[['#A51931',0],['#F4F5F8',1],['#2D2A4A',2],['#F4F5F8',4],['#A51931',5]].map(([c,i])=>`<rect x="0" y="${i*34}" width="300" height="${i==2?68:34}" fill="${c}"/>`).join('')}</g><rect x="0" y="0" width="300" height="204" fill="none" stroke="${INK}" stroke-width="6"/><rect x="-14" y="-20" width="14" height="380" rx="6" fill="#B9C0CC" ${OL}/>`,{x:150,y:300,at:32.5,an:'pop',out:33.85});
  fl.fn=(it,t)=>{it.R=Math.sin(t*3)*2};
  A(sc,jar(220),{x:730,y:720,at:32.52,an:'right',out:33.85});
  // real factory photos (blurred enlarged copy behind)
  const bg=A(sc,`<image href="p1.jpg" x="-700" y="-420" width="1400" height="843" preserveAspectRatio="xMidYMid slice" style="filter:blur(22px) brightness(.45)"/>`,{x:540,y:470,at:33.74,an:'fade'});
  const ph1=A(sc,photoPanel('p1.jpg',760,457),{x:540,y:440,at:33.74,an:'up',out:35.45});ph1.fn=(it,t)=>{it.S=1+0.03*(t-33.74)};
  const ph2=A(sc,photoPanel('p2.jpg',760,457),{x:540,y:440,at:35.4,an:'up',out:36.55});ph2.fn=(it,t)=>{it.S=1+0.03*(t-35.4)};
  const ph3=A(sc,photoPanel('p3.jpg',760,457),{x:540,y:440,at:36.5,an:'up'});ph3.fn=(it,t)=>{it.S=1+0.03*(t-36.5)};
  A(sc,chip('โรงงานไทย',RED,'#fff',34),{x:270,y:205,at:33.9,an:'stamp',r:-4});
  A(sc,`<circle r="60" fill="${YEL}" ${OL}/><path d="M-18 14C-30 4 -32 -14 -22 -28C-12 -42 12 -42 22 -28C32 -14 30 4 18 14V26H-18z" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-12 36H12" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>${chip('iCAP',GLD,INK,26).replace('<rect','<rect transform="translate(0 92)"').replace('<text','<text transform="translate(0 92)"')}`,{x:850,y:230,at:34.9,an:'stamp',pulse:6});
 }});

// S9 37.82-42.94 bisglycinate already absorbs well -> this one goes further: stays longer (stairs)
scene({s:37.82,e:42.94,tr:'slide',cam:[[37.82,1,540,480],[39.7,1,540,480],[40.3,1.06,580,450],[42.94,1.06,580,450]],
 caps:[{at:37.86,out:39.84,html:`บิสไกลซิเนต ${hy('ดูดซึมดีอยู่แล้ว')}`,size:62},{at:39.88,out:41.36,html:`<span class="tl">พัฒนาขึ้นไปอีก!</span>`,cls:'big'},{at:41.4,html:`เก็บในร่างกาย${hy('ได้นานขึ้น')}`}],
 build(sc){
  A(sc,`<rect x="-120" y="-40" width="240" height="80" rx="10" fill="#3A3D44" ${OL}/>${label('ทั่วไป',30,'#9AA0AC').replace('<text','<text y="11"')}`,{x:220,y:680,at:37.82});
  A(sc,`<rect x="-120" y="-120" width="240" height="240" rx="10" fill="${BLU}" ${OL}/>${label('ดูดซึมดี',36,'#fff').replace('<text','<text y="0"')}${label('บิสไกลซิเนต',26,'#fff').replace('<text','<text y="40"')}`,{x:480,y:600,at:37.9,an:'up'});
  A(sc,`<rect x="-120" y="-200" width="240" height="400" rx="10" fill="${GLD}" ${OL}/>${label('อยู่นานขึ้น',36,INK).replace('<text','<text y="-60"')}${label('iCAP',40,INK).replace('<text','<text y="-10"')}`,{x:740,y:520,at:39.9,an:'up'});
  const up=A(sc,`<path d="M0 60V-50M-36 -14L0 -54L36 -14" stroke="#5EE0C8" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:925,y:380,at:40.1,an:'pop'});up.fn=(it,t)=>{it.Y=380-Math.abs(Math.sin(t*4))*16};
  const m=A(sc,zmas('happy',40),{at:37.82,an:'pop'});
  m.fn=(it,t)=>{const k1=eIO(cl((t-38.6)/0.5)),k2=eIO(cl((t-40.1)/0.5));const x=220+260*k1+260*k2,y=596-160*k1-160*k2-Math.sin(k1*Math.PI)*90-Math.sin(k2*Math.PI)*90;it.X=x;it.Y=y-(t>40.7?Math.abs(Math.sin(t*6))*12:0)};
  [[650,200],[830,180],[880,300]].forEach(([x,y],i)=>A(sc,star(18,YEL),{x,y,at:40.3+i*.1,an:'pop',spin:90}));
  A(sc,`<g transform="scale(.8)">${check()}</g>`,{x:850,y:220,at:41.5,an:'stamp'});
 }});

// S10 42.94-48.51 new zinc innovation — order at the yellow basket — just launched
function basket(){return `<path d="M-120 -20H120L96 110H-96z" fill="#FFD43B" ${OL}/><path d="M-60 -20C-60 -110 60 -110 60 -20" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M-60 -20C-60 -110 60 -110 60 -20" stroke="#FFD43B" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-60 20V80M0 20V80M60 20V80" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".5"/>`}
scene({s:42.94,e:48.51,tr:'iris',cam:[[42.94,1,540,480],[44.7,1,540,480],[45.3,1.08,600,445],[46.6,1.08,600,445],[47.2,1,540,480],[48.51,1.02,540,480]],
 caps:[{at:42.98,out:44.76,html:`นวัตกรรมใหม่ของ${hy('ซิงค์')}`},{at:44.8,out:46.7,html:`กดที่<span class="hy">ตะกร้าสีเหลือง</span>`},{at:46.74,html:`<span class="rd">เพิ่งเปิดตัวใหม่!</span>`,cls:'big'}],
 build(sc){
  A(sc,`<circle r="200" fill="rgba(255,226,170,.18)"/>`,{x:330,y:540,at:42.94,pulse:3});
  A(sc,jar(240),{x:330,y:780,at:42.96,an:'left',float:.2});
  const b=A(sc,basket(),{x:740,y:520,at:44.85,an:'drop'});b.fn=(it,t)=>{const d=t-45.55;it.S=1+(d>0&&d<0.3?0.12*Math.sin(d/0.3*Math.PI):0)};
  const hand=A(sc,`<path d="M0 0C-6 -40 -6 -80 0 -96C8 -110 26 -104 26 -88V-36C34 -44 52 -40 54 -26C64 -32 80 -26 80 -12C92 -16 104 -6 102 10C100 60 80 90 40 96C10 100 -20 80 -28 50C-34 30 -24 14 0 0z" fill="${SKIN}" ${OL}/>`,{x:820,y:640,at:45.2,an:'pop'});hand.fn=(it,t)=>{const d=t-45.4;it.Y=640-(d>0&&d<0.3?24*Math.sin(d/0.3*Math.PI):0)};
  A(sc,`<circle r="46" fill="none" stroke="#fff" stroke-width="5"/>`,{x:760,y:560,at:45.55,an:'pop',out:45.95});
  const ph=A(sc,photoPanel('cap2.jpg',250,250),{x:560,y:290,at:43.3,an:'pop'});ph.fn=(it,t)=>{it.R=-4+1.5*Math.sin(t*2.2)};
  [[170,300],[910,250],[600,720]].forEach(([x,y],i)=>A(sc,zmas('happy',26),{x,y,at:43.1+i*.12,an:'pop',bob:i}));
  FLASH.push(46.78);
 }});
