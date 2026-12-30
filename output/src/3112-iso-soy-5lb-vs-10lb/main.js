// ===== BAAM ISO SOY 5 lb jar vs 10 lb tub, 31/12/26 (24.8 s) =====
const J5=1200/736,J1=1396/824;
const rim='filter:drop-shadow(0 0 2.5px rgba(255,255,255,.95)) drop-shadow(0 22px 22px rgba(0,0,0,.55))';
const pimg=(f,w,r)=>`<image href="${f}" x="${-w/2}" y="${-w*r}" width="${w}" height="${w*r}" style="${rim}"/>`; // stands on y=0
const jar5=w=>pimg('jar5.png',w,J5),jar1=w=>pimg('jar1.png',w,J1),tubB=w=>pimg('tub_big.png',w,TR0);
const pop=(t,t0,a)=>{const k=t-t0;return k>0?(a||.09)*Math.exp(-k*6)*Math.cos(k*17):0};
const land=(t,t0,h)=>{const q=cl((t-t0)/.28);return -(h||420)*(1-q*q)+(q>=1?-16*Math.exp(-(t-t0-.28)*7)*Math.abs(Math.sin((t-t0-.28)*13)):0)};
const burst=(sc,x,y,t0,r1,r2)=>{for(let i=0;i<10;i++){const a=i*.628,p=A(sc,`<path d="M0 0H32" stroke="#FFE27A" stroke-width="10" stroke-linecap="round"/>`,{x,y,r:a*57.3,at:t0,out:t0+.2});p.fn=(it,t)=>{const k=eOC(cl((t-t0)/.35));it.X=x+(r1+r2*k)*Math.cos(a);it.Y=y+(r1+r2*k)*Math.sin(a)}}};
const FL=['choc','haz','ses','milk','matcha','thai','plain','dark','chothai'];let CID=0;
const fcard=(n,w,pre)=>{const h=w*1.97,id='fc'+CID++;return `<g ${SH}><clipPath id="${id}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="26"/></clipPath><image href="${pre||'fl'}_${n}.jpg" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/><rect class="fr" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="26" fill="none" stroke="#fff" stroke-width="7"/></g>`};
const big2=(t,fs)=>big(t,fs);
const eq=()=>`<g ${SH}><rect x="-46" y="-34" width="92" height="24" rx="10" fill="${GR2}" ${K6}/><rect x="-46" y="10" width="92" height="24" rx="10" fill="${GR2}" ${K6}/></g>`;

// ===================== 1 0–3.9 this one / this one: what is different? same thing, other size =====================
scene({s:0,e:3.9,cam:[[0,1,540,540],[4.2,1.02,540,540]],caps:[{at:-1,out:1.5,html:`2 ตัวนี้ ${hy('ต่างกันยังไง?')}`,cls:'big'},{at:1.6,out:2.92,html:`จริงๆ คือ${hy('ตัวเดียวกัน')}`,cls:'big'},{at:3.0,html:`แค่${hy('คนละขนาด')}`,cls:'big'}],
 build(sc){glow(sc,540,500,430,'rgba(246,150,30,.24)');
  A(sc,jar5(290),{x:200,y:780}).fn=(i,t)=>{i.S=1+pop(t,.04)+pop(t,3.05,.05);i.O=1-.45*cl((t-.5)/.1)*(1-cl((t-1.0)/.2))};
  A(sc,tubB(500),{x:785,y:780}).fn=(i,t)=>{i.S=1+pop(t,.55)+pop(t,3.2,.05);i.O=1-.45*cl((t-.02)/.1)*(1-cl((t-.5)/.1))};
  const q=A(sc,big('?',240),{x:440,y:500,out:1.6});q.fn=(i,t)=>{i.R=8*Math.sin(t*6);i.S=1+.06*Math.sin(t*9)};
  ring(sc,206,583,122,62,1.98,-4,2.95,10,'#FFD766');ring(sc,771,578,132,62,2.12,-4,2.95,10,'#FFD766');
  A(sc,eq(),{x:440,y:560,at:2.3,an:'stamp',out:2.95});
  const dim=(x,y1,t0)=>{const a=A(sc,`<path class="drw" d="M0 0V${y1-780}" stroke="#FFC93C" stroke-width="12"/><path d="M-26 0H26" stroke="#FFC93C" stroke-width="12" stroke-linecap="round"/>`,{x,y:780,at:t0,an:'fade'});a.fn=(i,t)=>drawOn(i.inner,eOC(cl((t-t0)/.4)));A(sc,`<path d="M-26 0H26" stroke="#FFC93C" stroke-width="12" stroke-linecap="round"/>`,{x,y:y1,at:t0+.3,an:'pop'})};
  dim(385,312,3.05);dim(495,244,3.2);fade(sc)}});

// one product with its two numbers
function facts(s,e,o){scene({s,e,tr:o.tr,cam:[[s,1,540,540],[e+.3,1.04,540,540]],caps:o.caps,
 build(sc){glow(sc,o.x,500,380,'rgba(246,150,30,.24)');A(sc,o.pic,{x:o.x,y:785}).fn=(i,t)=>{i.S=1+pop(t,o.t1)+pop(t,o.t2,.06)};
  A(sc,big(o.lb,o.ls||140),{x:o.nx,y:365,at:o.t1,an:'stamp',r:-3});
  A(sc,txt('กินได้',66,'#fff',12),{x:o.nx,y:520,at:o.t2-.4,an:'pop'});
  const n=A(sc,big('0 ครั้ง',o.fs||150),{x:o.nx,y:665,at:o.t2-.1,an:'pop',r:-2});n.fn=(i,t)=>{const v=Math.round(o.n*eOC(cl((t-o.t2+.1)/.45)));i.inner.querySelectorAll('text').forEach(x=>x.textContent=v+' ครั้ง');i.S=1+pop(t,o.t2+.35,.1)};
  burst(sc,o.nx,650,o.t2+.35,210,70);fade(sc)}})}
// ===================== 2 3.9–6.85 5 lb = 57 servings =====================
facts(3.9,6.85,{tr:'slide',pic:jar5(340),x:270,nx:750,lb:'5 ปอนด์',n:57,t1:4.85,t2:6.12,caps:[{at:3.96,out:5.3,html:`กระปุกขนาด ${hy('5 ปอนด์')}`,cls:'big'},{at:5.4,html:`กินได้ ${hy('57 ครั้ง')}`,cls:'big'}]});
// ===================== 3 6.85–9.62 10 lb = 113 servings =====================
facts(6.85,9.62,{tr:'slide',pic:tubB(460),x:272,nx:782,ls:112,lb:'10 ปอนด์',n:113,t1:7.62,t2:8.64,fs:122,caps:[{at:6.92,out:8.1,html:`อีกตัวขนาด ${hy('10 ปอนด์')}`,cls:'big'},{at:8.2,html:`กินได้ถึง ${hy('113 ครั้ง')}`,cls:'big'}]});

// ===================== 4 9.62–11.96 half: two jars = one tub =====================
scene({s:9.62,e:11.96,tr:'zoom',cam:[[9.62,1,540,540],[12.3,1.03,540,540]],caps:[{at:9.68,html:`ต่างกัน${hy('ครึ่งนึง')}`,cls:'big'}],
 build(sc){glow(sc,540,480,420,'rgba(246,150,30,.24)');
  A(sc,jar5(205),{x:148,y:690});const g=A(sc,jar5(205),{x:366,y:690});g.fn=(i,t)=>{const k=cl((t-10.0)/.2);i.O=.22+.78*k;i.S=1+pop(t,10.05,.1)};
  A(sc,txt('+',110,'#fff',14,38),{x:257,y:620,at:10.05,an:'pop'});A(sc,eq(),{x:520,y:530,at:10.2,an:'stamp'});
  A(sc,tubB(440),{x:810,y:690}).fn=(i,t)=>{i.S=1+pop(t,11.35,.06)};
  [148,366].forEach(x=>A(sc,pill('5 ปอนด์',CRM,INK,44,190),{x,y:752,at:10.62,an:'pop'}));A(sc,pill('10 ปอนด์',ORG,INK,54,270),{x:810,y:752,at:11.36,an:'pop'});fade(sc)}});

// carousel: card index p sits in the centre
function wheel(sc,pos,o){FL.forEach((n,k)=>{const c=A(sc,fcard(n,300,o.big&&['milk','matcha','thai','plain','dark'].includes(n)?'fd':'fl'),{x:540,y:488});c.fn=(i,t)=>{let d=((k-pos(t))%9+9)%9;if(d>4.5)d-=9;const a=Math.min(1,Math.abs(d));i.X=540+d*338+(o.dx?o.dx(t):0)*(1+0*d);i.S=1.08-.16*a;i.O=Math.abs(d)>2.3?0:(1-.45*a)*(k==o.pick?1:1-(o.dim?o.dim(t):0));if(k==o.pick&&o.sel){const s=o.sel(t),f=i.inner.querySelector('.fr');f.setAttribute('stroke',s>.5?GR2:'#fff');f.setAttribute('stroke-width',7+9*s);i.S+=.02*s+(o.t0?pop(t,o.t0,.08):0)}}})}
// ===================== 5 11.96–14.4 not sure which flavour =====================
scene({s:11.96,e:14.4,tr:'slide',cam:[[11.96,1,540,540],[14.7,1,540,540]],caps:[{at:12.0,out:13.3,html:`ใครยัง${rd('ไม่มั่นใจ')}`,cls:'big'},{at:13.36,html:`รสที่เลือก ${hy('อร่อยไหม?')}`,cls:'big'}],
 build(sc){wheel(sc,t=>-.3+6.3*(1-Math.pow(1-cl((t-11.96)/2.7),1.35)),{});
  A(sc,big('?',300),{x:850,y:400,at:13.4,an:'stamp',r:12}).fn=(i,t)=>{i.R=12+7*Math.sin(t*7)};A(sc,big('?',210),{x:225,y:560,at:13.6,an:'stamp',r:-14}).fn=(i,t)=>{i.R=-14+7*Math.sin(t*7+1)};fade(sc)}});

// ===================== 6 14.4–15.72 start small: 1, 3, 5 lb =====================
scene({s:14.4,e:15.72,tr:'zoom',cam:[[14.4,1,540,540],[16,1.02,540,540]],caps:[{at:14.42,html:`เลือก${hy('ขนาดเล็กๆ')} ไปก่อน`,cls:'big'}],
 build(sc){glow(sc,540,500,420,'rgba(246,150,30,.24)');A(sc,`<path d="M-460 0H460" stroke="#4B5363" stroke-width="8" stroke-linecap="round"/>`,{x:540,y:694});
  [[jar1(170),185,'1 ปอนด์',14.42],[jar5(224),510,'3 ปอนด์',14.66],[jar5(290),870,'5 ปอนด์',14.9]].forEach(([g,x,l,t0])=>{A(sc,g,{x,y:690,at:t0,an:'pop'});A(sc,pill(l,ORG,INK,54,250),{x,y:754,at:t0+.08,an:'pop'})});fade(sc)}});

// ===================== 7 15.72–19.16 sure about the taste =====================
scene({s:15.72,e:19.16,tr:'slide',cam:[[15.72,1,540,540],[19.4,1.02,540,540]],caps:[{at:15.78,out:17.65,html:`ถ้ามั่นใจว่า${hy('อร่อยแน่')}`,cls:'big'},{at:17.8,html:`เป็นรส${hy('ถูกปากตัวเอง')}`,cls:'big'}],
 build(sc){const mv=t=>eIO(cl((t-17.62)/.45));wheel(sc,t=>5-.9*Math.pow(1-cl((t-15.72)/.8),2),{big:1,pick:5,dim:t=>.55*cl((t-16.4)/.25)+.45*mv(t),sel:t=>cl((t-16.4)/.2),t0:16.45,dx:t=>230*mv(t)});
  const c=A(sc,check(GR2),{x:700,y:215,at:16.6,an:'stamp',s:1.6});c.fn=(i,t)=>{i.X=695+230*mv(t)};burst(sc,540,488,16.5,330,70);
  const p=A(sc,person({shirt:BLUE,armL:'up',armR:'up',mood:'happy'}),{x:270,y:800,at:17.7,an:'left',s:1.2});p.fn=(i,t)=>{i.Y=800-26*Math.abs(Math.sin((t-17.8)*7))};
  for(let k=0;k<4;k++){const t0=17.95+k*.17,h=A(sc,heart(RED,.75),{x:0,y:0,at:t0,an:'pop'});h.fn=(i,t)=>{const u=(t-t0)/1.5;i.X=[470,120,440,500][k]+14*Math.sin(t*5+k);i.Y=[520,300,330,420][k]-90*u;i.O=1-.6*cl(u)}}
  fade(sc)}});

// ===================== 8 19.16–22.36 take the big tub: 3 reasons =====================
scene({s:19.16,e:22.36,tr:'zoom',cam:[[19.16,1,540,540],[20.4,1.03,540,540],[22.6,1.0,540,540]],caps:[{at:19.2,out:20.42,html:`กด${hy('ถังใหญ่')}ไปเลยครับ`,cls:'big'},{at:20.5,out:20.94,html:hy('คุ้มสุด'),cls:'big'},{at:20.98,out:21.62,html:`กินได้${hy('เยอะสุด')}`,cls:'big'},{at:21.68,html:`ราคา${hy('ดีสุด')}`,cls:'big'}],
 build(sc){glow(sc,540,500,440,'rgba(255,190,70,.36)');const mv=t=>eIO(cl((t-20.32)/.35));
  A(sc,tubB(560),{x:540,y:785}).fn=(i,t)=>{const k=mv(t);i.X=540-262*k;i.Y=785+land(t,19.2,300);i.S=1-.14*k+pop(t,19.48,.05)+pop(t,20.56,.03)};
  A(sc,pill('10 ปอนด์',RED,'#fff',72,360),{x:540,y:745,at:19.75,an:'stamp',r:-3}).fn=(i,t)=>{i.X=540-262*mv(t);i.S=1-.16*mv(t)};burst(sc,540,480,19.5,330,90);
  [['คุ้มสุด',20.55,290],['กินได้เยอะสุด',21.0,465],['ราคาดีสุด',21.7,640]].forEach(([l,t0,y])=>{A(sc,`<g ${SH}><rect x="-240" y="-64" width="480" height="128" rx="26" fill="${CRM}" ${K6}/></g><circle cx="-172" r="38" fill="#fff" ${K6}/><text x="52" y="20" text-anchor="middle" font-family="K" font-weight="900" font-size="${l.length>10?52:66}" fill="${INK}">${l}</text>`,{x:800,y,at:20.42+(y-290)/2500,an:'right'}).fn=(i,t)=>{i.S=1+pop(t,t0,.07)};A(sc,check(GR2),{x:628,y,at:t0,an:'stamp',s:1.25})});fade(sc)}});

// ===================== 9 22.36–24.8 many people pick it, it lasts =====================
scene({s:22.36,e:24.9,tr:'slide',cam:[[22.36,1,540,540],[24.8,1.02,540,540]],caps:[{at:22.42,out:23.36,html:`หลายคน${hy('เลือกตัวนี้')}`,cls:'big'},{at:23.42,html:`เพราะ${hy('กินได้นานจริง')}`,cls:'big'}],
 build(sc){glow(sc,540,500,440,'rgba(255,190,70,.36)');const mv=t=>eIO(cl((t-23.38)/.35));
  [[335,{g:'f',shirt:TEAL,armL:'down',armR:'down',mood:'happy'},.92,.2],[750,{shirt:'#8B6FD6',armL:'down',armR:'down',mood:'happy'},.92,.25],[165,{shirt:BLUE,armL:'up',armR:'up',mood:'happy'},1.04,.05],[915,{g:'f',shirt:PINK,armL:'up',armR:'up',mood:'happy'},1.04,.1]].forEach(([x,o,s,d],k)=>{A(sc,person(o),{x,y:k<2?715:795,s,at:22.36+d,an:'up',out:23.36}).fn=(i,t)=>{i.Y=(k<2?715:795)-22*Math.abs(Math.sin((t-22.4)*7+k))}});
  A(sc,tubB(480),{x:540,y:790}).fn=(i,t)=>{i.X=540-265*mv(t);i.S=1+.03*mv(t)+pop(t,22.6,.05)};
  [0,1,2,3].forEach(k=>{const x=672+(k%2)*236,y=300+(k>>1)*216,t0=23.52+k*.16;A(sc,`<g transform="scale(.52)">${calendar(400,360,'เดือน',74)}<text y="140" text-anchor="middle" font-family="K" font-weight="900" font-size="200" fill="${INK}">${k+1}</text></g>`,{x,y,at:t0,an:'pop'})});
  A(sc,pill('วันละครั้ง = เกือบ 4 เดือน',GR2,'#fff',40,520),{x:782,y:690,at:24.2,an:'stamp',r:-2});fade(sc)}});
