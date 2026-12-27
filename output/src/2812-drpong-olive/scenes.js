// ===== Dr.PONG olive oil 28/12/69 (24.0 s) — white clean studio, olive green =====
const hy=t=>`<span class="hy">${t}</span>`,rd=t=>`<span class="rd">${t}</span>`,tl=t=>`<span class="tl">${t}</span>`;
const OLV='#7F9C1B',LIM='#CBE05C',OIL='#E9C22E',GR2='#4FAE4B',PNK='#F6C6BE';
const SH=`style="filter:drop-shadow(0 12px 14px rgba(70,90,30,.22))"`;
const K5=`stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const Z=(s,x,y)=>[s,x,y+(540-470)/s];
const lerp=(a,b,k)=>a+(b-a)*k;
const mv=(t,a,d)=>eIO(cl((t-a)/d));
function ring(sc,x,y,rx,ry,t0,rot,out,w,c){const r=A(sc,`<ellipse class="drw" rx="${rx}" ry="${ry}" fill="none" stroke="${c||RED}" stroke-width="${w||9}" stroke-linecap="round" transform="rotate(${rot??-3})"/>`,{x,y,at:t0,an:'fade',out});r.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-t0)/0.35)));return r}
function txt(t,fs,c,o,y,w){return `<text y="${y||0}" text-anchor="middle" font-family="K" font-weight="${w||900}" font-size="${fs}" fill="${c||INK}" stroke="#fff" stroke-width="${o??8}" paint-order="stroke" stroke-linejoin="round">${t}</text>`}
function pill(t,bg,fg,fs,w){return `<g ${SH}><rect x="${-w/2}" y="${-fs*.85}" width="${w}" height="${fs*1.7}" rx="${fs*.85}" fill="${bg}"/></g><text y="${fs*.36}" text-anchor="middle" font-family="K" font-weight="800" font-size="${fs}" fill="${fg}">${t}</text>`}
const card=(w,h,f)=>`<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="40" fill="${f||'#fff'}" stroke="#DCE6BC" stroke-width="4"/></g>`;
function fade(sc){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(255,255,255,0) 72%,rgba(255,255,255,.94) 78%,#fff 100%)';sc.el.insertBefore(d,sc.el.querySelector('.cap'))}
const im=(src,w,r)=>`<image href="${src}" x="${-w/2}" y="${-w*r/2}" width="${w}" height="${w*r}" style="filter:drop-shadow(0 16px 16px rgba(70,80,30,.26))"/>`;
const bot=w=>im('bottle.png',w,1219/782),spo=w=>`<image href="spoon.png" x="${-w/2}" y="${-w*.317}" width="${w}" height="${w*.635}"/>`,oil=w=>im('oil.png',w,671/238),sph=w=>im('sphere.png',w,1064/1072);
// capsule rebuilt from the real product photo (capsule.py)
const sg=(L,H)=>`<image href="capsule.png" x="${-L/2}" y="${-L*.2016}" width="${L}" height="${L*.4032}" style="filter:drop-shadow(0 ${L*.05}px ${L*.045}px rgba(50,70,20,.34))"/>`;
const ht=r=>`<circle r="${r}" fill="${LIM}" stroke="${OLV}" stroke-width="${r*.14}"/><ellipse cx="${-r*.34}" cy="${-r*.42}" rx="${r*.26}" ry="${r*.15}" fill="#fff" opacity=".85"/><text y="${r*.33}" text-anchor="middle" font-family="K" font-weight="900" font-size="${r*.92}" fill="#3D4F0C">HT</text>`;
const drop=r=>`<path d="M0 ${-r*1.5}C${r*.5} ${-r*.6} ${r} ${-r*.1} ${r} ${r*.35}A${r} ${r} 0 1 1 ${-r} ${r*.35}C${-r} ${-r*.1} ${-r*.5} ${-r*.6} 0 ${-r*1.5}Z" fill="${OIL}" stroke="#C79A12" stroke-width="${r*.12}"/><path d="M${-r*.5} ${r*.3}q0 ${r*.4} ${r*.35} ${r*.55}" stroke="#fff" stroke-width="${r*.2}" fill="none" stroke-linecap="round" opacity=".85"/>`;
const xx=`<g ${SH}><path d="M-120 -120L120 120M120 -120L-120 120" stroke="#fff" stroke-width="66" stroke-linecap="round"/><path d="M-120 -120L120 120M120 -120L-120 120" stroke="${RED}" stroke-width="42" stroke-linecap="round"/></g>`;
const ok=`<g ${SH}><circle r="54" fill="${GR2}" stroke="#fff" stroke-width="8"/><path d="M-24 2L-7 20L26 -18" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;

// ===================== 1 0–3.64 this capsule = olive oil (one spoon) -> that spoon multiplies to 26 =====================
scene({s:0,e:3.64,cam:[[0,1,540,540],[1.7,1.025,540,535],[2.1,1,540,540],[2.9,1,540,540],[3.3,1.03,540,535],[4.2,1.03,540,535]],
 caps:[{at:-1,out:1.86,html:`เม็ดเดียว = ${hy('26 ช้อน')} !`,size:100},{at:2.0,html:`น้ำมันมะกอก ${hy('26 ช้อนชา')}`,size:88}],
 build(sc){const k=t=>mv(t,1.9,.45),hop=(t,a)=>Math.sin(cl((t-a)/.4)*Math.PI);
  A(sc,bot(240),{x:0,y:0}).fn=(it,t)=>{it.X=lerp(224,216,k(t));it.Y=lerp(430,338,k(t));it.S=lerp(1,.854,k(t))};
  A(sc,sg(282),{x:0,y:0,r:-14}).fn=(it,t)=>{it.X=lerp(478,456,k(t));it.Y=lerp(430,345,k(t))+7*Math.sin(t*3);it.S=1+.08*hop(t,.05)};
  A(sc,`<path d="M-30 -16H30M-30 16H30" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`,{x:0,y:0}).fn=(it,t)=>{it.X=lerp(670,643,k(t));it.Y=lerp(430,335,k(t));it.S=1+.3*hop(t,.35)};
  A(sc,pill('1 เม็ด',OLV,'#fff',44,180),{x:478,y:585,out:1.86});A(sc,pill('น้ำมันมะกอก',OIL,INK,44,280),{x:844,y:585,out:1.86});
  A(sc,txt('26',222,RED,16,56)+txt('ช้อนชา',74,INK,10,146),{x:844,y:310,at:2.3,an:'pop'}).fn=(it,t)=>{it.S=1+.15*hop(t,2.84)+.012*Math.sin(t*5)};
  let n=0;[9,8,9].forEach((c,j)=>{for(let i=0;i<c;i++){const q=n++,X=540+(i-(c-1)/2)*95,y=556+j*80;if(!q)continue;A(sc,spo(110),{x:X,y,at:2.25+q*.036,an:'pop'})}});
  // the one big spoon of oil flies down and becomes spoon no. 1
  A(sc,spo(260),{x:0,y:0}).fn=(it,t)=>{const e=k(t);it.X=lerp(844,160,e);it.Y=lerp(425,556,e)+110*Math.sin(e*Math.PI)+5*Math.sin(t*3+1)*(1-e);it.S=lerp(1,.423,e)*(1+.12*hop(t,.6)*(1-e))};
  A(sc,pill('เทียบจากปริมาณ Hydroxytyrosol (HT) 30 มก.','#EEF4D3','#4C5F12',28,630),{x:540,y:794});
  }});

// ===================== 2 3.64–5.88 olives, pressed, into the capsule, by Dr.PONG =====================
scene({s:3.64,e:5.88,tr:'iris',cam:[[3.64,1,540,540],[5,1.05,540,520],[5.4,1,540,540]],
 caps:[{at:3.72,out:5.06,html:`น้ำมันมะกอก${hy('สกัดแล้ว')}`,size:84},{at:5.2,html:`ของ ${hy('Dr.PONG')}`,cls:'big'}],
 build(sc){const kx=t=>mv(t,5.0,.4);
  for(let i=0;i<9;i++)A(sc,drop(19),{x:0,y:0}).fn=(it,t)=>{const u=(t-4.05-i*.17)/.42;it.X=lerp(540,300,kx(t));it.Y=505+130*u*u;it.O=u<0||u>1?0:1};
  A(sc,sph(350),{x:0,y:0}).fn=(it,t)=>{it.X=lerp(540,300,kx(t));it.Y=325;it.S=1+.025*Math.sin(t*9)*cl((t-3.9)/.3);it.R=4*Math.sin(t*2)};
  A(sc,sg(330,140),{x:0,y:0}).fn=(it,t)=>{it.X=lerp(540,300,kx(t));it.Y=690;it.S=.9+.1*cl((t-4.4)/.8)};
  A(sc,bot(360),{x:735,y:450,at:5.08,an:'right'});
  fade(sc)}});

// ===================== 3 5.88–8.78 same view under a lens: few HT vs packed HT =====================
scene({s:5.88,e:8.78,tr:'slide',cam:[[5.88,1,540,540],[7.4,1,540,540],[7.95,...Z(1.06,575,470)],[9.3,...Z(1.07,575,470)]],
 caps:[{at:5.98,out:7.22,html:`สกัด${hy('สารสำคัญ')}มาแล้ว`,size:84},{at:7.4,html:`ความเข้มข้น${hy('สูงกว่า')}`,size:90}],
 build(sc){const R=185;
  const lens2=(x,f)=>A(sc,`<g ${SH}><circle r="${R}" fill="${f}" stroke="#fff" stroke-width="16"/></g><circle r="${R+9}" fill="none" stroke="${OLV}" stroke-width="5"/>`,{x,y:345,at:5.7,an:'none'});
  lens2(310,'#FBEFB4');lens2(770,'#F1F6D2');
  [[-60,-50],[50,30],[-30,90]].forEach(([a,b],i)=>A(sc,ht(29),{x:310+a,y:345+b,at:6.1+i*.12,an:'pop',float:i}));
  const P=[[0,0]];for(let i=0;i<6;i++)P.push([64*Math.cos(i*1.047),64*Math.sin(i*1.047)]);for(let i=0;i<12;i++)P.push([128*Math.cos(i*.5236+.26),128*Math.sin(i*.5236+.26)]);
  P.forEach(([a,b],i)=>A(sc,ht(29),{x:770+a,y:345+b,at:6.25+i*.06,an:'pop'}).fn=(it,t)=>{it.X=770+a+3*Math.sin(t*3+i);it.Y=345+b+3*Math.cos(t*2.6+i*2)});
  A(sc,oil(62),{x:310,y:645});A(sc,sg(250,106),{x:770,y:640});
  A(sc,`<rect x="-330" y="-420" width="560" height="860" fill="#fff"/>`,{x:290,y:480}).fn=(it,t)=>{it.O=.58*cl((t-7.4)/.4)};
  ring(sc,770,345,212,212,7.75,-60,null,10);
  A(sc,txt('น้ำมันทั่วไป',40,'#7C8570'),{x:310,y:782});A(sc,txt('แบบสกัด',44,OLV),{x:770,y:760});
  fade(sc)}});

// ===================== 4 8.78–10.5 no pouring many spoons =====================
scene({s:8.78,e:10.5,tr:'zoom',cam:[[8.78,1,540,540],[9.9,1.03,540,535],[10.2,1.06,540,530]],
 caps:[{at:8.86,html:`ไม่ต้องเท${rd('หลายช้อน')}`,size:94}],
 build(sc){const dim=t=>1-.72*cl((t-9.85)/.25);
  A(sc,oil(170),{x:265,y:440}).fn=(it,t)=>{it.R=5*Math.sin(t*6)*cl(9.7-t);it.O=dim(t)};
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){const n=j*3+i;A(sc,spo(178),{x:495+i*172,y:270+j*160,at:8.84+n*.075,an:'pop'}).fn=(it,t)=>{it.O=dim(t)}}
  A(sc,xx,{x:540,y:435,at:9.55,an:'stamp',out:9.95});
  A(sc,sg(470,200),{x:540,y:430,at:9.98,an:'pop',r:-14});A(sc,ok,{x:770,y:300,at:10.14,an:'stamp',s:1.15});
  fade(sc)}});

// ===================== 5 10.5–11.8 blood test card: LDL =====================
scene({s:10.5,e:11.8,tr:'up',cam:[[10.5,1,540,540],[11.1,1,540,540],[11.5,...Z(1.14,540,455)],[12.4,...Z(1.16,540,455)]],
 caps:[{at:10.56,html:`ใครที่ต้องการเรื่อง ${hy('LDL')}`,size:80}],
 build(sc){
  A(sc,card(620,560),{x:540,y:440});
  A(sc,`<rect x="-310" y="-50" width="620" height="100" rx="40" fill="${OLV}"/><rect x="-310" y="0" width="620" height="50" fill="${OLV}"/><text y="18" text-anchor="middle" font-family="K" font-weight="800" font-size="46" fill="#fff">ผลตรวจไขมัน</text>`,{x:540,y:210});
  [['HDL','#8CB43A',190],['LDL','#F0A030',290],['TG','#A9B59A',150]].forEach(([n,c,w],i)=>{const y=335+i*130;
   A(sc,`<text x="0" y="18" font-family="K" font-weight="900" font-size="54" fill="${INK}">${n}</text><rect x="150" y="-18" width="340" height="36" rx="18" fill="#EFF3E2"/><rect class="b" x="150" y="-18" width="1" height="36" rx="18" fill="${c}"/>`,{x:290,y}).fn=(it,t)=>{it.inner.querySelector('.b').setAttribute('width',36+(w-36)*eOC(cl((t-10.6-i*.1)/.5)))}});
  ring(sc,540,465,290,62,11.2,-1);
  fade(sc)}});

// ===================== 6 11.8–14.5 bad fat drifting along to the heart =====================
const fatF=r=>`<g ${SH}><circle r="${r}" fill="#FFD75E" stroke="#C48F12" stroke-width="5"/></g><ellipse cx="${-r*.4}" cy="${-r*.5}" rx="${r*.22}" ry="${r*.12}" fill="#fff" opacity=".9"/><path d="M${-r*.5} ${-r*.22}l${r*.3} ${r*.12}M${r*.5} ${-r*.22}l${-r*.3} ${r*.12}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="${-r*.3}" cy="${r*.05}" r="${r*.09}" fill="${INK}"/><circle cx="${r*.3}" cy="${r*.05}" r="${r*.09}" fill="${INK}"/><path d="M${-r*.24} ${r*.46}q${r*.24} ${-r*.24} ${r*.48} 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const hrt=`<g ${SH}><path d="M0 170C-190 40 -230 -50 -200 -120C-170 -185 -60 -190 0 -95C60 -190 170 -185 200 -120C230 -50 190 40 0 170Z" fill="#F28B8B" stroke="#C95C62" stroke-width="6"/></g><path d="M-160 -80Q-150 -130 -105 -137" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="-52" cy="-12" r="11" fill="${INK}"/><circle cx="52" cy="-12" r="11" fill="${INK}"/><path class="mo" d="M-24 46Q0 26 24 46" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-78 -44l34 -14M78 -44l-34 -14" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
scene({s:11.8,e:14.5,tr:'slide',cam:[[11.8,1,540,540],[12.9,1,540,540],[13.6,...Z(1.14,600,450)],[15,...Z(1.17,600,450)]],
 caps:[{at:11.88,out:13.14,html:`ไม่อยากให้${rd('ไขมันไม่ดี')}`,size:88},{at:13.3,html:`ไปที่ ${rd('หลอดเลือดหัวใจ')}`,size:84}],
 build(sc){
  A(sc,`<path d="M-700 0H420" stroke="#E99C98" stroke-width="250"/><path d="M-700 0H420" stroke="#FBDAD5" stroke-width="222"/><path d="M-700 -84H420" stroke="#fff" stroke-width="14" opacity=".7"/>`,{x:400,y:450});
  for(let i=0;i<9;i++)A(sc,`<ellipse rx="28" ry="20" fill="#F2A09B"/><ellipse rx="14" ry="8" fill="#E5827F"/>`,{x:0,y:0}).fn=(it,t)=>{it.X=-60+((i*112+t*120)%900);it.Y=450+75*Math.sin(i*2.3+t*.8);it.R=20*Math.sin(t+i);it.O=.8*cl((820-it.X)/60)};
  A(sc,hrt,{x:775,y:440}).fn=(it,t)=>{const b=Math.pow(Math.max(0,Math.sin(t*6.5)),6);it.S=.98+.06*b;it.R=1.5*Math.sin(t*22)*cl((t-13.2)/.3)};
  [[560,402],[545,505],[448,455],[340,398],[325,512]].forEach(([x,y],i)=>A(sc,fatF(50),{x:0,y:0}).fn=(it,t)=>{const k=cl((t-11.75-i*.18)/1.5);it.X=lerp(-90,x,eOC(k));it.Y=y+7*Math.sin(t*4+i);it.R=6*Math.sin(t*3+i)});
  fade(sc)}});

// ===================== 7 14.5–16.5 on target =====================
scene({s:14.5,e:16.5,tr:'iris',shake:t=>t>15.2&&t<15.5?9*Math.sin(t*90)*(15.5-t)/.3:0,cam:[[14.5,1,540,540],[15.15,1,540,540],[15.5,...Z(1.1,540,440)],[17,...Z(1.13,540,440)]],
 caps:[{at:14.58,out:15.52,html:`ตัวนี้ ${hy('ตรงจุด')}`,size:104},{at:15.68,html:`ถ้าเป็นเรื่อง ${hy('LDL')}`,size:92}],
 build(sc){
  A(sc,`<g ${SH}><circle r="255" fill="#fff"/></g><circle r="255" fill="${OLV}"/><circle r="205" fill="#fff"/><circle r="155" fill="${LIM}"/><circle r="105" fill="#fff"/>`+txt('LDL',74,INK,0,26),{x:540,y:435});
  A(sc,sg(330,140),{x:0,y:0}).fn=(it,t)=>{const k=cl((t-14.75)/.45),e=k*k;it.X=lerp(-240,362,e);it.Y=lerp(900,592,e);it.R=-28;it.S=lerp(1.25,1,e)};
  A(sc,`<g stroke="${OIL}" stroke-width="14" stroke-linecap="round">${[...Array(10)].map((_,i)=>{const a=i*.628;return `<path d="M${285*Math.cos(a)} ${285*Math.sin(a)}L${325*Math.cos(a)} ${325*Math.sin(a)}"/>`}).join('')}</g>`,{x:540,y:435,at:15.2,an:'grow',out:15.9});
  fade(sc)}});

// ===================== 8 16.5–18.1 once a day with a meal =====================
const plate=`<g ${SH}><circle r="230" fill="#fff" stroke="#DCE3C8" stroke-width="5"/></g><circle r="172" fill="#F8FAF0" stroke="#E6ECD4" stroke-width="5"/>
<path d="M-140 20C-150 -70 -80 -130 0 -112C-10 -60 -20 0 -20 60C-60 90 -130 80 -140 20Z" fill="#fff" stroke="#D9D9C8" stroke-width="5"/><path d="M-110 -20l18 -8M-70 -60l18 6M-60 0l16 -10M-100 34l18 4M-40 -84l14 8M-54 46l16 -6" stroke="#DAD8C4" stroke-width="7" stroke-linecap="round"/>
<path d="M20 -100C80 -130 150 -70 140 -20C120 10 60 0 30 -20C10 -50 0 -80 20 -100Z" fill="#8CBF4A" stroke="#5E8C28" stroke-width="5"/><path d="M36 -84Q80 -60 116 -34" stroke="#CFE89B" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="66" cy="-26" r="25" fill="#EF6A55" stroke="#C24434" stroke-width="5"/><circle cx="112" cy="-66" r="21" fill="#EF6A55" stroke="#C24434" stroke-width="5"/>
<path d="M0 60C10 10 80 10 120 30C150 60 120 120 60 130C20 130 -8 100 0 60Z" fill="#fff" stroke="#E0DCC6" stroke-width="5"/><circle cx="66" cy="74" r="31" fill="#FFC93C" stroke="#E0A21C" stroke-width="4"/><path d="M52 64q8-10 18-8" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`;
const fork=`<path d="M0 190V-20M-26 -170V-90Q-26 -40 0 -40Q26 -40 26 -90V-170M0 -170V-60" stroke="#A9B2A0" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const tspn=`<ellipse cy="-115" rx="38" ry="58" fill="#C9D0C0" stroke="#A9B2A0" stroke-width="6"/><path d="M0 -58V190" stroke="#A9B2A0" stroke-width="16" stroke-linecap="round"/>`;
scene({s:16.5,e:18.1,tr:'slide',cam:[[16.5,...Z(1.07,585,470)],[17.25,...Z(1.07,585,470)],[17.65,1,540,540],[18.6,1.02,540,538]],
 caps:[{at:16.56,out:17.34,html:`วันละ ${hy('1 เม็ด')}`,size:108},{at:17.44,html:`พร้อม${hy('มื้ออาหาร')}`,size:100}],
 build(sc){
  A(sc,fork,{x:148,y:440});A(sc,tspn,{x:692,y:440});A(sc,plate,{x:420,y:440});
  A(sc,`<g ${SH}><ellipse rx="112" ry="112" fill="#EEF4D3" stroke="${OLV}" stroke-width="5"/></g>`,{x:850,y:470});
  A(sc,sg(172,74),{x:850,y:470,at:16.6,an:'drop',r:-20});
  A(sc,pill('1 เม็ด',OLV,'#fff',44,190),{x:850,y:625,at:16.95,an:'pop'});
  fade(sc)}});

// ===================== 9 18.1–20.44 scale balances at 26 teaspoons =====================
scene({s:18.1,e:20.44,tr:'zoom',cam:[[18.1,1,540,540],[19.6,1,540,540],[20.0,1.05,540,530],[21,1.06,540,530]],
 caps:[{at:18.18,out:19.32,html:`เทียบเท่า${hy('น้ำมันมะกอก')}`,size:88},{at:19.46,html:hy('26 ช้อนชา')+' เลย !',size:104}],
 build(sc){const T0=18.3,T1=19.75,k=t=>cl((t-T0)/(T1-T0)),tilt=t=>{const e=1-k(t);return -10*e+(t>T1?1.6*Math.sin((t-T1)*14)*Math.exp(-(t-T1)*5):0)};
  A(sc,`<path d="M0 -190V250" stroke="${OLV}" stroke-width="22" stroke-linecap="round"/><path d="M-130 256H130" stroke="${OLV}" stroke-width="30" stroke-linecap="round"/>`,{x:540,y:470});
  A(sc,`<path d="M-270 0H270" stroke="${OLV}" stroke-width="20" stroke-linecap="round"/><circle r="26" fill="${LIM}" stroke="${OLV}" stroke-width="8"/>`,{x:540,y:280}).fn=(it,t)=>{it.R=tilt(t)};
  const pan=(sd,html,w)=>{const p=A(sc,`<path d="M0 0L${-w} 210M0 0L${w} 210" stroke="#B9C48F" stroke-width="6"/><g class="in">${html}</g><g ${SH}><path d="M${-w-14} 210H${w+14}Q${w-20} 268 0 268Q${-w+20} 268 ${-w-14} 210Z" fill="#fff" stroke="${OLV}" stroke-width="7" stroke-linejoin="round"/></g>`,{x:0,y:0});
   p.fn=(it,t)=>{const a=tilt(t)*Math.PI/180;it.X=540+sd*270*Math.cos(a);it.Y=280+sd*270*Math.sin(a);if(sd>0)[...it.inner.querySelectorAll('.sp')].forEach((e,i)=>e.setAttribute('opacity',k(t)*26>=i+.5?1:0))};return p};
  pan(-1,`<g transform="translate(0 162) rotate(-6)">${sg(200,86)}</g>`,130);
  let s='',n=0;[[8,190],[7,162],[6,134],[5,106]].forEach(([c,y])=>{for(let i=0;i<c;i++){s+=`<g class="sp" transform="translate(${(i-(c-1)/2)*27} ${y})">${spo(84)}</g>`;n++}});pan(1,s,130);
  A(sc,pill('1 เม็ด',OLV,'#fff',42,180),{x:270,y:650});
  const c=A(sc,pill('26 ช้อนชา',OIL,INK,42,250),{x:810,y:650});c.fn=(it,t)=>{it.inner.querySelector('text').textContent=Math.max(1,Math.round(26*k(t)))+' ช้อนชา';it.S=1+.12*Math.sin(cl((t-T1)/.35)*Math.PI)};
  fade(sc)}});

// ===================== 10 20.44–21.65 easier to take =====================
const wom=(m)=>`<path d="M-128 70C-160 -110 -96 -180 0 -180C96 -180 160 -110 128 70C124 130 -124 130 -128 70Z" fill="#5A3D2B" ${K5}/><path d="M-34 90V150H34V90Z" fill="${SKIN}" ${K5}/><path d="M-150 250C-150 170 -90 146 -36 140Q0 172 36 140C90 146 150 170 150 250Z" fill="${m?'#A9C94A':'#C6CDBB'}" ${K5}/><path d="M-98 -20C-98 80 -50 118 0 118C50 118 98 80 98 -20C98 -110 -98 -110 -98 -20Z" fill="${SKIN}" ${K5}/><path d="M-102 -10C-110 -130 -40 -150 0 -148C40 -150 110 -130 102 -10C92 -60 60 -86 20 -92C-20 -72 -70 -64 -102 -10Z" fill="#5A3D2B" ${K5}/><ellipse cx="-58" cy="40" rx="18" ry="10" fill="#F39A92" opacity=".6"/><ellipse cx="58" cy="40" rx="18" ry="10" fill="#F39A92" opacity=".6"/>`+(m?`<path d="M-56 8q14-20 30 0M26 8q14-20 30 0" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-32 52Q0 92 32 52Z" fill="#C9414B" ${K5}/>`:`<path d="M-56 -8l28 14l-28 12M56 -8l-28 14l28 12" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-30 72q10-14 20 0t20 0t20 0" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`);
scene({s:20.44,e:21.65,tr:'slide',cam:[[20.44,1,540,540],[20.85,1,540,540],[21.25,...Z(1.06,585,450)],[22.2,...Z(1.07,585,450)]],
 caps:[{at:20.5,html:`${hy('กินง่ายกว่า')}ด้วย`,size:100}],
 build(sc){
  A(sc,card(400,580,'#F4F5F0'),{x:310,y:450});A(sc,card(400,580,'#EEF6D2'),{x:770,y:450});
  A(sc,`<g transform="scale(.92)">${wom(0)}</g>`,{x:310,y:500}).fn=(it,t)=>{it.R=2.5*Math.sin(t*16)};
  A(sc,`<g transform="scale(.92)">${wom(1)}</g>`,{x:770,y:500}).fn=(it,t)=>{it.Y=500-8*Math.abs(Math.sin(t*6))};
  A(sc,spo(210),{x:330,y:255}).fn=(it,t)=>{it.Y=255+6*Math.sin(t*4)};
  A(sc,sg(170,72),{x:770,y:240,r:-14}).fn=(it,t)=>{it.Y=240+6*Math.sin(t*4)};
  A(sc,`<rect x="-240" y="-330" width="450" height="680" fill="#fff"/>`,{x:310,y:450}).fn=(it,t)=>{it.O=.6*cl((t-20.95)/.3)};
  A(sc,ok,{x:925,y:215,at:21.0,an:'stamp'});
  fade(sc)}});

// ===================== 11 21.65–24.0 lemon-scented softgel, bottle =====================
const lem=r=>`<g ${SH}><circle r="${r}" fill="#FFD633"/></g><circle r="${r*.88}" fill="#FFF9DA"/>${[...Array(8)].map((_,i)=>`<path transform="rotate(${i*45})" d="M${r*.05} ${-r*.12}L${r*.26} ${-r*.7}Q0 ${-r*.88} ${-r*.26} ${-r*.7}L${-r*.05} ${-r*.12}Z" fill="#FFE25E" stroke="#FFE25E" stroke-width="${r*.05}" stroke-linejoin="round"/>`).join('')}`;
scene({s:21.65,e:24.1,tr:'iris',cam:[[21.65,1,540,540],[22.6,1.03,540,535],[22.9,1,540,540],[24.1,1.05,540,530]],
 caps:[{at:21.72,out:22.64,html:`แคปซูล${hy('กลิ่นเลมอน')}`,size:92},{at:22.78,html:`${hy('กินง่ายมาก')}ครับ`,size:104}],
 build(sc){const k=t=>mv(t,22.55,.4);
  [[250,250,92,-1],[830,280,104,1],[270,630,104,1],[810,610,88,-1]].forEach(([x,y,r,d],i)=>A(sc,lem(r),{x,y,at:21.6+i*.07,an:'pop'}).fn=(it,t)=>{it.R=d*t*26;it.X=lerp(x,x+(x<540?-40:50),k(t))});
  A(sc,bot(360),{x:540,y:445,at:22.6,an:'pop'});
  A(sc,sg(430,184),{x:0,y:0}).fn=(it,t)=>{it.X=lerp(540,828,k(t));it.Y=lerp(440,655,k(t))+6*Math.sin(t*3);it.S=lerp(1,.5,k(t));it.R=-14};
  A(sc,ok,{x:735,y:215,at:23.05,an:'stamp',s:1.1});
  fade(sc)}});
