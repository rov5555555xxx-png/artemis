// ===== CoQ10 ubiquinol, the rare form (Dr.Aum) 01/01/27, 35.2 s =====
const PWR=849/1303;
function dish(r,img){const w=r*1.78,id='ds'+(BID++);return `<g ${SH}><circle r="${r+14}" fill="#8FA0B5" stroke="${INK}" stroke-width="6"/><circle r="${r+4}" fill="none" stroke="#E3ECF5" stroke-width="7"/><circle r="${r-6}" fill="#20242C" stroke="${INK}" stroke-width="5"/></g><clipPath id="${id}"><circle r="${r-10}"/></clipPath><g clip-path="url(#${id})"><image href="${img}" x="${-w/2}" y="${-w*PWR/2}" width="${w}" height="${w*PWR}" style="filter:drop-shadow(0 8px 8px rgba(0,0,0,.6))"/></g><path d="M${-r*.8} ${-r*.42}A${r*.9} ${r*.9} 0 0 1 ${-r*.3} ${-r*.85}" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".55"/>`}
function glow(sc,x,y,r,o){return A(sc,`<circle r="${r}" fill="rgba(246,195,67,.26)" style="filter:blur(28px)"/>`,{x,y,...o})}
const XX=`<path d="M-46 -46L46 46M46 -46L-46 46" stroke="#fff" stroke-width="38" stroke-linecap="round"/><path d="M-46 -46L46 46M46 -46L-46 46" stroke="${RED}" stroke-width="24" stroke-linecap="round"/>`;
const CROWN=`<g ${SH}><path d="M-46 26L-56 -28L-24 -4L0 -42L24 -4L56 -28L46 26Z" fill="${GLD}" ${K6}/></g>`;
function caps0(w){return `<g ${SH}><rect x="${-w/2}" y="${-w*.22}" width="${w}" height="${w*.44}" rx="${w*.22}" fill="#FFF3CF" ${K6}/><path d="M${-w*.3} ${-w*.1}H${w*.12}" stroke="#fff" stroke-width="${w*.06}" stroke-linecap="round"/></g>`}
function rays2(sc,x,y,at){const r=A(sc,[...Array(16)].map((_,i)=>`<path transform="rotate(${i*22.5})" d="M-10 -235L0 -330L10 -235Z" fill="${i%2?'#FFF0C4':GLD}"/>`).join(''),{x,y,at,an:'grow',spin:14});return r}

// 1 · 0–5.34 rare form: real powder + box from frame 0, then the colour test
scene({s:0,e:5.34,cam:[[0,1,540,540],[2.75,1.03,540,535],[3.25,...Z(1.62,305,525)],[4.15,...Z(1.68,305,525)],[4.6,1,540,540],[6,1.03,540,535]],
 caps:[{at:-1,out:3.0,size:84,html:`ฟอร์ม${hy('หายาก')}มากในไทย`},{at:3.2,out:4.2,html:`ต้องสี${hy('เหลืองอ่อน')}`,cls:'big'},{at:4.3,html:`ไม่ใช่<span class="rd">เหลืองเข้ม</span>นะ`,cls:'big'}],
 build(sc){
  glow(sc,305,525,270);
  const d=A(sc,dish(192,'pw.png'),{x:305,y:535});d.fn=(it,t)=>{it.S=1+.06*Math.exp(-t*7)*Math.cos(t*18)};
  const b=A(sc,box(292),{x:755,y:535,float:1,out:3.05});
  const w=A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="176" fill="#7A5B2E" stroke="${INK}" stroke-width="22" paint-order="stroke" stroke-linejoin="round" transform="translate(0 10)">โคคิวเท็น</text><text text-anchor="middle" font-family="K" font-weight="900" font-size="176" fill="#FFD766" stroke="${INK}" stroke-width="14" paint-order="stroke" stroke-linejoin="round">โคคิวเท็น</text>`,{x:540,y:270,out:2.85});
  w.fn=(it,t)=>{it.S=1+.1*Math.exp(-t*8)*Math.cos(t*20)+.018*Math.sin(t*5)};
  ring(sc,305,535,224,220,1.3,-4,2.95,12);redArrow(sc,438,362,1.45,35,2.95,80,17);
  A(sc,chip('ผงของจริง','#fff',INK,34),{x:305,y:752,out:2.95});
  for(let i=0;i<6;i++){const a=i*1.05+.3;A(sc,star(20,'#FFF6DE'),{x:305+212*Math.cos(a),y:535+196*Math.sin(a),at:3.3+i*.09,out:4.3,an:'pop',spin:70})}
  A(sc,dish(192,'pw2.png'),{x:775,y:535,at:4.3,an:'right'});
  A(sc,`<g transform="scale(1.25)">${check(GRN)}</g>`,{x:440,y:395,at:4.5,an:'stamp'});
  A(sc,XX,{x:775,y:535,at:4.95,an:'stamp',s:1.5});
  A(sc,chip('เหลืองอ่อน','#FFF3B0',INK,40),{x:305,y:262,at:4.45,an:'pop'});A(sc,chip('เหลืองเข้ม','#E0912B','#fff',40),{x:775,y:262,at:4.5,an:'pop'});
  fade(sc)}});

// 2 · 5.34–6.84 this is ubiquinol: read it on the box
scene({s:5.34,e:6.84,tr:'zoom',cam:[[5.34,1,540,540],[5.7,1,540,540],[6.15,...Z(1.75,575,262)],[7.4,...Z(1.82,575,262)]],
 caps:[{at:5.42,html:`นี่คือ${hy('ยูบิควินอล')}`,cls:'big'}],
 build(sc){glow(sc,540,450,320);A(sc,box(470),{x:540,y:455});const L=lab(470);ring(sc,540+L.x,455+L.y,L.rx+10,L.ry,6.1,-1,null,8);fade(sc)}});

// 3 · 6.84–8.76 one CoQ10 splits into two forms
scene({s:6.84,e:8.76,tr:'slide',cam:[[6.84,1,540,540],[9.3,1.05,540,520]],
 caps:[{at:6.94,html:`CoQ10 มี ${hy('2 ฟอร์ม')}`,cls:'big'}],
 build(sc){
  const k=t=>eOB(cl((t-7.75)/.5));
  const ln=A(sc,`<path d="M-190 0H190" stroke="#fff" stroke-width="8" stroke-dasharray="4 20" stroke-linecap="round" opacity=".6"/>`,{x:540,y:440});ln.fn=(it,t)=>{it.S=k(t);it.O=cl((t-7.8)*4)};
  [[-1,1],[1,0]].forEach(([d,o])=>{const q=A(sc,bead(150,o),{x:0,y:0});q.fn=(it,t)=>{const e=k(t);it.X=540+d*225*e;it.Y=440+10*Math.sin(t*3+d);it.S=1;it.O=d<0?cl((t-7.72)*9):1;it.R=d*6*Math.sin(t*4)}});
  A(sc,chip('ยูบิควิโนน','#8D5A3E','#fff',44),{x:315,y:675,at:8.0,an:'pop'});A(sc,chip('ยูบิควินอล',GLD,INK,44),{x:765,y:675,at:8.15,an:'pop'});
  fade(sc)}});

// 4 · 8.76–11.26 better: more of it stays in the body
scene({s:8.76,e:11.26,tr:'zoom',cam:[[8.76,1,540,540],[10.2,1,540,540],[10.65,...Z(1.2,745,475)],[11.8,...Z(1.24,745,475)]],
 caps:[{at:8.84,out:10.0,html:`ตัวนี้${hy('ดีกว่า')}`,cls:'big'},{at:10.06,html:`${hy('ดูดซึม')}ได้ดีกว่า`,cls:'big'}],
 build(sc){
  [[300,1],[780,0]].forEach(([cx,o])=>{
   if(!o)glow(sc,cx,470,250,{at:8.8});
   A(sc,`<g transform="scale(.74)">${bust()}</g>`,{x:cx,y:450});
   for(let i=0;i<12;i++){const t0=8.55+i*.13,c=i%4,r=i>>2,tx=cx+(c-1.5)*58,ty=640-r*56,stay=!o||i%4===1;
    const q=A(sc,bead(25,o),{x:0,y:0});q.fn=(it,t)=>{const u=cl((t-t0)/.35),v=eIO(cl((t-t0-.3)/.4)),w=stay?0:cl((t-t0-.75)/.55);
     it.X=cx+(tx-cx)*v+(stay?0:(c<2?-1:1)*w*120);it.Y=130+190*u*u+(ty-320)*v+(stay?0:w*w*70);it.O=(u>0?1:0)*(1-w);it.R=stay?0:w*160}}});
  A(sc,chip('ฟอร์มทั่วไป','#8D5A3E','#fff',38),{x:300,y:735});A(sc,chip('ยูบิควินอล',GLD,INK,38),{x:780,y:735});
  ring(sc,780,580,142,108,10.55,-3);fade(sc)}});

// 5 · 11.26–13.84 the body can use it straight away: the plug that fits lights the lamp
scene({s:11.26,e:13.84,tr:'slide',cam:[[11.26,1,540,540],[12.75,1,540,540],[13.15,...Z(1.1,690,450)],[14.4,...Z(1.13,690,450)]],
 caps:[{at:11.36,out:12.98,html:`ร่างกาย${hy('เอาไปใช้')}ได้ดี`,cls:'big'},{at:13.04,html:`คือ${hy('ดีกว่าหมด')}!`,cls:'big'}],
 build(sc){
  [[300,1],[780,0]].forEach(([cx,o])=>{
   const c=o?'#8D5A3E':GLD,on=o?99:12.05;
   if(!o){const g=A(sc,`<circle r="210" fill="rgba(255,214,90,.55)" style="filter:blur(34px)"/>`,{x:cx,y:265});g.fn=(it,t)=>{it.O=cl((t-on)*7);it.S=1+.05*Math.sin(t*9)};
    const ry=A(sc,[...Array(9)].map((_,i)=>`<path transform="rotate(${-112+i*28})" d="M0 -138V-176" stroke="${GLD}" stroke-width="12" stroke-linecap="round"/>`).join(''),{x:cx,y:262});ry.fn=(it,t)=>{it.O=cl((t-on)*7);it.S=.92+.1*Math.abs(Math.sin(t*7))}}
   const B=f=>`<path d="M0 -106C62 -106 104 -62 104 -6C104 38 74 58 58 92H-58C-74 58 -104 38 -104 -6C-104 -62 -62 -106 0 -106Z" fill="${f}" ${K6}/><path d="M-30 92V30L-14 46L0 26L14 46L30 30V92" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-66 -38Q-54 -72 -24 -80" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>`;
   A(sc,`<g ${SH}>${B('#4A5160')}</g>`,{x:cx,y:265});
   if(!o){const l=A(sc,B('#FFE37A'),{x:cx,y:265});l.fn=(it,t)=>{it.O=cl((t-on)*9)}}
   const f=`<path d="M-26 10q10 -12 20 0M6 10q10 -12 20 0M-16 34" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" transform="translate(0 -36)"/>`;
   if(!o)A(sc,f,{x:cx,y:265,at:on,an:'pop'});
   A(sc,`<g ${SH}><rect x="-68" y="0" width="136" height="118" rx="18" fill="#C9CFDA" ${K6}/><rect x="-36" y="58" width="16" height="40" rx="5" fill="${INK}"/><rect x="20" y="58" width="16" height="40" rx="5" fill="${INK}"/></g>`,{x:cx,y:358});
   const pins=o?`<circle cx="-46" cy="-62" r="0"/><path d="M-50 -48V-84M50 -48V-84M0 -48V-84" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M-50 -48V-84M50 -48V-84M0 -48V-84" stroke="#DADFE8" stroke-width="15" stroke-linecap="round"/>`:`<path d="M-28 -48V-90M28 -48V-90" stroke="${INK}" stroke-width="22"/><path d="M-28 -48V-86M28 -48V-86" stroke="#DADFE8" stroke-width="11"/>`;
   const p=A(sc,`<g ${SH}><path d="M0 60C0 120 -8 150 0 230" stroke="${INK}" stroke-width="26" fill="none"/><path d="M0 60C0 120 -8 150 0 230" stroke="${c}" stroke-width="14" fill="none"/>${pins}<rect x="-76" y="-50" width="152" height="112" rx="26" fill="${c}" ${K6}/></g><g transform="translate(0 8)">${bead(40,o)}</g>`,{x:cx,y:620});
   p.fn=(it,t)=>{if(!o){it.Y=620-93*eIO(cl((t-11.7)/.35))}else{const u=t-11.7;it.Y=620-22*Math.max(0,Math.sin(cl(u/1.5)*Math.PI*3))*(u<1.5?1:0);it.X=cx+(u>0&&u<1.5?5*Math.sin(t*50):0);it.R=u>0&&u<1.5?3*Math.sin(t*22):0}}});
  A(sc,chip('ใช้ได้เลย',GRN,INK,38),{x:780,y:705,at:12.3,an:'stamp'});A(sc,chip('ต้องแปลงก่อน','#fff',INK,34),{x:300,y:735,at:12.5,an:'pop'});
  A(sc,CROWN,{x:780,y:145,at:13.1,an:'drop',s:1.05});fade(sc)}});

// 6 · 13.84–15.36 only a little dearer
scene({s:13.84,e:15.36,tr:'zoom',cam:[[13.84,1,540,540],[15.9,1.05,540,520]],
 caps:[{at:13.92,html:`แต่${hy('แพงกว่า')}นิดหน่อย`,cls:'big'}],
 build(sc){
  const coin=`<g ${SH}><ellipse cy="20" rx="108" ry="34" fill="#B47A14" ${K6}/><rect x="-108" y="0" width="216" height="20" fill="#B47A14"/><path d="M-108 0V20M108 0V20" ${K6}/><ellipse rx="108" ry="34" fill="${GLD}" ${K6}/><ellipse rx="76" ry="21" fill="none" stroke="#B47A14" stroke-width="5"/></g><text y="12" text-anchor="middle" font-family="K" font-weight="900" font-size="34" fill="#8A5A0C">฿</text>`;
  [[310,1,5],[770,0,6]].forEach(([cx,o,n])=>{for(let i=0;i<n;i++)A(sc,coin,{x:cx,y:640-i*44,at:i===5?14.45:-1,an:'right'});
   const q=A(sc,bead(64,o),{x:cx,y:0});q.fn=(it,t)=>{const u=eOC(cl((t-14.25)/.25)),dn=eBn(cl((t-14.85)/.4)),up=o?0:130*u-86*dn;it.Y=348-up}});
  A(sc,chip('ฟอร์มทั่วไป','#8D5A3E','#fff',38),{x:310,y:735});A(sc,chip('ยูบิควินอล',GLD,INK,38),{x:770,y:735});
  A(sc,`<path d="M-250 0H150" stroke="#fff" stroke-width="6" stroke-dasharray="14 14" opacity=".7"/>`,{x:540,y:438,at:14.5,an:'fade'});
  ring(sc,770,428,136,58,14.92,-2);redArrow(sc,925,372,15.0,48,null,70,15);
  fade(sc)}});

// 7 · 15.36–18.4 price is no problem? then take this form
scene({s:15.36,e:18.4,tr:'slide',cam:[[15.36,1,540,540],[16.5,1.02,540,535],[17.05,...Z(1.18,500,430)],[19,...Z(1.22,500,430)]],
 caps:[{at:15.44,out:16.5,html:`ไม่เกี่ยง${hy('ราคา')} ?`,cls:'big'},{at:16.58,html:`กิน<span class="tl">ฟอร์มนี้</span>ได้เลย`,cls:'big'}],
 build(sc){
  const g=glow(sc,400,440,280,{at:16.55});
  const o={g:'m',shirt:'#4A7BE0',pants:'#3B4A6B'},P=(x)=>`<g transform="scale(1.24)">${person(x)}</g>`;
  const a=A(sc,P({...o,mood:'calm',armL:'down',armR:'point'}),{x:400,y:775}),b=A(sc,P({...o,mood:'happy',armL:'hip',armR:'thumb'}),{x:400,y:775});
  a.fn=(it,t)=>{it.O=t<16.45?1:0};b.fn=(it,t)=>{it.O=t<16.45?0:1;it.S=1+.05*Math.exp(-(t-16.45)*6)*Math.sin((t-16.45)*26)*(t>16.45?1:0)};
  const tag=A(sc,`<g ${SH}><path d="M-120 -66H76L134 0L76 66H-120Q-134 66 -134 52V-52Q-134 -66 -120 -66Z" fill="#F7F3EC" ${K6}/><circle cx="88" r="13" fill="${INK}"/></g><text x="-24" y="24" text-anchor="middle" font-family="K" font-weight="900" font-size="66" fill="${INK}">ราคา</text>`,{x:0,y:0});
  tag.fn=(it,t)=>{const u=Math.max(0,t-16.0);it.X=800+1500*u*u+10*Math.sin(t*4);it.Y=350-500*u+900*u*u;it.R=-6+u*260};
  const c=A(sc,caps0(200)+[-1,0,1].map(i=>`<g transform="translate(${i*48} 0)">${bead(21,0)}</g>`).join(''),{x:0,y:0,at:16.6});
  c.fn=(it,t)=>{const i=eOB(cl((t-16.6)/.4)),k=eIO(cl((t-17.35)/.5));it.X=800-400*k;it.Y=400-130*Math.sin(k*Math.PI)-125*k*0+(-120+ -0)*0+ (k*(-120))*0 + (265-400)*0 + k*(285-400);it.S=i*(1-.72*k);it.R=-12+360*k;it.O=1-cl((k-.93)/.07)};
  for(let i=0;i<9;i++){const q=A(sc,star(22,i%2?GLD:'#FFF6DE'),{x:0,y:0,at:17.85});q.fn=(it,t)=>{const k=cl((t-17.85)/.6),a=i*.698;it.X=400+(110+150*eOC(k))*Math.cos(a);it.Y=250+(90+120*eOC(k))*Math.sin(a);it.O=1-k;it.R=t*200}}
  fade(sc)}});

// 8 · 18.4–20.54 the real box: brand, then form
scene({s:18.4,e:20.54,tr:'zoom',cam:[[18.4,1,540,540],[18.7,1,540,540],[19.1,...Z(1.95,440,697)],[19.5,...Z(1.95,440,697)],[19.95,...Z(1.95,580,262)],[21,...Z(2,580,262)]],
 caps:[{at:18.48,out:19.5,html:`เช่นของ ${hy('Dr.Aum')}`,cls:'big'},{at:19.58,html:`ก็ใช้${hy('ฟอร์มนี้')}`,cls:'big'}],
 build(sc){glow(sc,540,450,330);const W=470,H=W*BR;A(sc,box(W),{x:540,y:455});
  ring(sc,540-W*.218,455+H*.405,W*.255,H*.088,19.0,-1,19.55,7);const L=lab(W);ring(sc,540+L.x,455+L.y,L.rx+10,L.ry,19.95,-1,null,7);fade(sc)}});

// 9 · 20.54–22.82 boosts energy for the cell
scene({s:20.54,e:22.82,tr:'iris',cam:[[20.54,1.1,540,540],[21.0,1,540,540],[21.7,1,540,540],[22.2,1.07,540,520],[23.3,1.1,540,515]],
 caps:[{at:20.7,html:`บูสต์${hy('พลังงาน')}ให้เซลล์`,cls:'big'}],
 build(sc){
  const g=glow(sc,370,455,300);g.fn=(it,t)=>{it.O=.3+.7*cl((t-21)/1)};
  A(sc,cell(235),{x:370,y:455});
  const m=A(sc,mito(230),{x:370,y:455});m.fn=(it,t)=>{const k=cl((t-21.0)/.9);it.S=1+(.03+.05*k)*Math.sin(t*16);it.R=2*k*Math.sin(t*30)};
  for(let i=0;i<9;i++){const q=A(sc,bead(25,0),{x:0,y:0});q.fn=(it,t)=>{const k=eIO(cl((t-20.5-i*.16)/.55)),a=Math.PI+(i%3-1)*.16;it.X=370+300*(1-k)*Math.cos(a)-60*k*0;it.Y=455+ (i%3-1)*60*(1-k);it.O=cl(k*8)*(1-cl((k-.85)/.15))}}
  const face=A(sc,`<path d="M-44 0q14 -18 28 0M16 0q14 -18 28 0M-20 26Q0 48 20 26" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`,{x:370,y:330,at:21.5,an:'pop'});
  const w=A(sc,`<path d="M0 0C60 -46 110 46 176 0" stroke="${INK}" stroke-width="28" fill="none"/><path d="M0 0C60 -46 110 46 176 0" stroke="#5A6272" stroke-width="14" fill="none"/><path class="fl" d="M0 0C60 -46 110 46 176 0" stroke="${GLD}" stroke-width="12" fill="none" stroke-dasharray="22 26" stroke-linecap="round"/>`,{x:600,y:455});w.fn=(it,t)=>{it.inner.querySelector('.fl').setAttribute('stroke-dashoffset',-t*260)};
  const bt=A(sc,`<g ${SH}><rect x="-44" y="-226" width="88" height="44" rx="12" fill="#C9CFDA" ${K6}/><rect x="-96" y="-190" width="192" height="390" rx="34" fill="#15181E" stroke="#E9EDF3" stroke-width="12"/></g><g class="lv"></g><path d="M16 -84L-46 14H-6L-18 86L48 -18H8Z" fill="#fff" ${K6}/>`,{x:850,y:455});
  bt.fn=(it,t)=>{const k=eIO(cl((t-20.95)/1.05)),n=Math.max(1,Math.ceil(k*5)),c=n<2?'#E5483A':n<4?GLD:GRN;it.inner.querySelector('.lv').innerHTML=[...Array(n)].map((_,i)=>`<rect x="-76" y="${122-i*70}" width="152" height="58" rx="13" fill="${c}"/>`).join('');it.S=1+.07*Math.exp(-Math.max(0,t-22)*6)*Math.sin(Math.max(0,t-22)*24)};
  for(let i=0;i<8;i++){const a=i*.785+.39;const z=A(sc,`<path d="M0 0L16 -8L10 8L28 0" stroke="${GLD}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:0,y:0,r:a*57.3,at:22.0});z.fn=(it,t)=>{const k=((t-22)*1.7+i*.13)%1;it.X=850+(130+50*k)*Math.cos(a);it.Y=455+(235+40*k)*Math.sin(a);it.O=1-k}}
  fade(sc)}});

// 10 · 22.82–26.82 level in the cell: two cells fill up, count them
scene({s:22.82,e:26.82,tr:'slide',cam:[[22.82,1,540,540],[25.5,1.02,540,535],[26.0,...Z(1.1,690,465)],[27.4,...Z(1.13,690,465)]],
 caps:[{at:22.92,out:24.3,html:`ยิ่งใช้${hy('ฟอร์มนี้')}`,cls:'big'},{at:24.38,out:25.72,html:`${hy('CoQ10')} ในเซลล์ยิ่งเพิ่ม`},{at:25.8,html:`ดีกว่า<span class="rd">ฟอร์มทั่วไป</span>`,cls:'big'}],
 build(sc){
  const pos=[[0,0]];for(let i=0;i<6;i++)pos.push([62*Math.cos(i*1.0472),62*Math.sin(i*1.0472)]);for(let i=0;i<12;i++)pos.push([124*Math.cos(i*.5236+.26),124*Math.sin(i*.5236+.26)]);
  const g=glow(sc,780,445,290);g.fn=(it,t)=>{it.O=cl((t-24.3)/1)};
  [[300,1,7],[780,0,19]].forEach(([cx,o,n])=>{const c=A(sc,cell(222),{x:cx,y:445});
   for(let i=0;i<n;i++){const t0=23.15+(o?i*.32:i*.125),[dx,dy]=pos[i];const q=A(sc,bead(27,o),{x:0,y:0});q.fn=(it,t)=>{const k=cl((t-t0)/.4),e=eOB(k);it.X=cx+dx*e-(1-e)*40*(i%2?1:-1)*(1-k);it.Y=445+dy*e-(1-k)*330;it.O=cl(k*6);it.S=1;it.R=6*Math.sin(t*3+i)}}});
  A(sc,chip('ฟอร์มทั่วไป','#8D5A3E','#fff',38),{x:300,y:712});A(sc,chip('ยูบิควินอล',GLD,INK,38),{x:780,y:712});
  A(sc,`<g ${SH}><path d="M0 -62L54 4H24V62H-24V4H-54Z" fill="${GRN}" ${K6}/></g>`,{x:960,y:240,at:25.5,an:'up',bob:0});
  ring(sc,780,712,160,46,25.95,-2);fade(sc)}});

// 11 · 26.82–30.94 looking for ubiquinol? this box answers it
scene({s:26.82,e:30.94,tr:'zoom',cam:[[26.82,1,540,540],[29.3,1.03,540,535],[29.75,1,540,540],[30.2,1.06,540,525],[31.5,1.09,540,522]],
 caps:[{at:26.92,out:29.5,html:`หา${hy('ยูบิควินอล')}อยู่ ?`,cls:'big'},{at:29.58,html:`${hy('Dr.Aum')} ตอบโจทย์!`,cls:'big'}],
 build(sc){
  const th=A(sc,`<g ${SH} transform="scale(1.5)">${thinkerBody()}${thinkerHand()}</g>`,{x:300,y:505,out:29.55});th.fn=(it,t)=>{it.R=1.6*Math.sin(t*2.4)};
  A(sc,`<g ${SH}><circle cx="-238" cy="120" r="17" fill="#fff"/><circle cx="-196" cy="86" r="27" fill="#fff"/><path d="M-150 40C-206 10 -196 -84 -126 -96C-110 -160 -14 -176 28 -132C86 -170 176 -130 168 -62C222 -28 204 62 138 70C106 122 14 124 -22 92C-64 122 -140 100 -150 40Z" fill="#fff"/></g>`,{x:735,y:330,at:27.0,an:'pop',float:1,out:29.5});
  const q=A(sc,bead(88,0),{x:735,y:320,at:27.3,an:'pop',out:29.5});q.fn=(it,t)=>{it.Y=320+9*Math.sin(t*2.2+1)};
  [[640,620,'?'],[930,560,'?']].forEach(([x,y,c],i)=>A(sc,txt(c,130,'#FFD766',14),{x,y,at:27.8+i*.35,an:'pop',float:i*2,out:29.5}));
  const r=rays2(sc,540,445,29.55);r.fn=it=>{it.O=.55};glow(sc,540,445,330,{at:29.5});
  A(sc,box(440),{x:540,y:445,at:29.5,an:'drop'});
  A(sc,`<g transform="scale(1.9)">${check(GRN)}</g>`,{x:775,y:215,at:30.2,an:'stamp'});
  fade(sc)}});

// 12 · 30.94–32.4 real photo: 30 capsules in a box
scene({s:30.94,e:32.4,tr:'iris',cam:[[30.94,1.06,540,520],[31.4,1,540,540],[33,1.05,540,520]],
 caps:[{at:31.0,html:`1 กล่อง ${hy('30 เม็ด')}`,cls:'big'}],
 build(sc){
  A(sc,`<image href="blister.jpg" x="-700" y="-700" width="1400" height="1400" style="filter:blur(26px) brightness(.4)"/>`,{x:540,y:540});
  A(sc,`<g ${SH}><rect x="-356" y="-336" width="712" height="672" rx="34" fill="#fff"/></g><clipPath id="blc"><rect x="-340" y="-320" width="680" height="640" rx="22"/></clipPath><image clip-path="url(#blc)" href="blister.jpg" x="-350" y="-350" width="700" height="700"/>`,{x:540,y:445,r:-1.5});
  const n=A(sc,`<g ${SH}><circle r="96" fill="${RED}" stroke="#fff" stroke-width="10"/></g><text class="n" y="26" text-anchor="middle" font-family="K" font-weight="900" font-size="104" fill="#fff"></text>`,{x:835,y:195,at:31.1,an:'pop'});n.fn=(it,t)=>{it.inner.querySelector('.n').textContent=Math.round(30*eOC(cl((t-31.15)/.6)));it.S=1+.12*Math.exp(-Math.max(0,t-31.75)*7)*Math.sin(Math.max(0,t-31.75)*26)};n.inner.querySelector('.n').setAttribute('y',36);
  fade(sc)}});

// 13 · 32.4–35.3 tap the yellow basket, bottom left
scene({s:32.4,e:35.4,tr:'slide',cam:[[32.4,1,540,540],[33.6,1.02,540,535],[34.1,...Z(1.42,400,560)],[36,...Z(1.5,395,565)]],
 caps:[{at:32.48,out:33.5,html:`ใคร${hy('สนใจ')} ?`,cls:'big'},{at:33.58,html:`กดสั่งที่${hy('ซ้ายล่าง')}`,cls:'big'}],
 build(sc){
  glow(sc,765,445,290);A(sc,box(340),{x:765,y:445,float:1});
  A(sc,`<g ${SH}><rect x="-175" y="-318" width="350" height="636" rx="46" fill="#0B0C0F" stroke="#8C93A0" stroke-width="8"/><clipPath id="scr"><rect x="-156" y="-298" width="312" height="596" rx="30"/></clipPath><g clip-path="url(#scr)"><rect x="-156" y="-298" width="312" height="596" fill="#2B303B"/><circle r="120" cy="-90" fill="#3A404D"/><path d="M-26 -126L34 -90L-26 -54Z" fill="rgba(255,255,255,.75)"/></g>${[0,66,132].map(y=>`<circle cx="122" cy="${y}" r="20" fill="rgba(255,255,255,.4)"/>`).join('')}<path d="M-134 262H50" stroke="rgba(255,255,255,.35)" stroke-width="10" stroke-linecap="round"/></g>`,{x:325,y:445});
  A(sc,`<rect x="-122" y="-46" width="244" height="92" rx="18" fill="#fff" ${K6}/><g transform="translate(-74 3) scale(.86)">${basket()}</g><text x="40" y="14" text-anchor="middle" font-family="K" font-weight="900" font-size="39" fill="${INK}">สั่งเลย</text>`,{x:302,y:636,pulse:9});
  ring(sc,302,636,146,70,34.0,-2,null,9);redArrow(sc,352,576,34.15,32,null,100,17);
  fade(sc)}});
