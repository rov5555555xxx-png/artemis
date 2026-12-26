// ===== BAAM ISO SOY "promo is over" 27/12/69 (21.6 s) — CoQ10-style captions / dark studio / zooms, new price drawings =====
const hy=t=>`<span class="hy">${t}</span>`,rd=t=>`<span class="rd">${t}</span>`,tl=t=>`<span class="tl">${t}</span>`;
const GLD='#F6C343',ORG='#F6961E',GRN='#5EE0C8',GR2='#35C46A',CRM='#FFF3DC',PANEL='#1B1E25';
const SH=`style="filter:drop-shadow(0 14px 16px rgba(0,0,0,.45))"`;
const K6=`stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
const Z=(s,x,y)=>[s,x,y+(540-470)/s]; // camera focus: world point lands at screen (540,470)
function ring(sc,x,y,rx,ry,t0,rot,out,w,c){const r=A(sc,`<ellipse class="drw" rx="${rx}" ry="${ry}" fill="none" stroke="${c||RED}" stroke-width="${w||9}" transform="rotate(${rot??-3})"/>`,{x,y,at:t0,an:'fade',out});r.fn=(it,t)=>drawOn(it.inner,eOC(cl((t-t0)/0.35)));return r}
function redArrow(sc,x,y,t0,rot,out,len,w){len=len||100;w=w||16;const q=(rot||0)*Math.PI/180;const a=A(sc,`<g transform="rotate(${rot||0})"><path d="M0 ${-len}V-14M${-w*1.7} ${-14-w*1.7}L0 -12L${w*1.7} ${-14-w*1.7}" stroke="${RED}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,{x,y,at:t0,an:'fade',out});
 a.fn=(it,t)=>{const d=(1-eOB(cl((t-t0)/0.4)))*-80+Math.sin(t*9)*6*cl(t-t0-.4);it.X=x-Math.sin(q)*d;it.Y=y+Math.cos(q)*d};return a}
function txt(t,fs,c,o,y){return `<text y="${y||0}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${c||'#fff'}" stroke="${INK}" stroke-width="${o??8}" paint-order="stroke" stroke-linejoin="round">${t}</text>`}
const big=(t,fs)=>`<g transform="translate(0 10)">${txt(t,fs,'#8A4A0C',22)}</g>${txt(t,fs,'#FFC93C',14)}`;
const TR0=890/826;
function tub(w){const h=w*TR0;return `<image href="tub.png" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" style="filter:drop-shadow(0 0 2.5px rgba(255,255,255,.95)) drop-shadow(0 0 1px rgba(255,255,255,.8)) drop-shadow(0 22px 24px rgba(0,0,0,.6))"/>`}
let PID=0;
function strip(src,w,ar){const h=w*ar,id='st'+(PID++);return `<g ${SH}><clipPath id="${id}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16"/></clipPath><image href="${src}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="none" clip-path="url(#${id})"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16" fill="none" stroke="#fff" stroke-width="7"/></g>`}
const s1413=w=>strip('p1413.png',w,172/553),s1669=w=>strip('p1669.png',w,174/520),s2188=w=>strip('p2188.png',w,98/604);
const glow=(sc,x,y,r,c,o)=>A(sc,`<circle r="${r}" fill="${c||'rgba(246,150,30,.2)'}" style="filter:blur(28px)"/>`,{x,y,...o});
// price tag with a hole and string, pointing up
function tag(t,c,fg,w,fs){w=w||230;const h=w*.62;return `<g ${SH}><path d="M${-w*.32} ${-h*.62}H${w*.32}L${w/2} ${-h*.3}V${h*.5}Q${w/2} ${h*.62} ${w/2-16} ${h*.62}H${-w/2+16}Q${-w/2} ${h*.62} ${-w/2} ${h*.5}V${-h*.3}Z" fill="${c}" ${K6}/><circle cy="${-h*.38}" r="${w*.05}" fill="${INK}"/></g><text y="${h*.32}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs||w*.3}" fill="${fg||'#fff'}">${t}</text>`}
function basket(){return `<path d="M-30 -8L-14 -36M30 -8L14 -36" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-42 -10H42L32 32H-32Z" fill="${GLD}" ${K6}/><path d="M-16 0V22M0 0V22M16 0V22" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`}
function pill(t,bg,fg,fs,w){return `<g ${SH}><rect x="${-w/2}" y="${-fs*.85}" width="${w}" height="${fs*1.7}" rx="${fs*.85}" fill="${bg}" ${K6}/></g><text y="${fs*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${fg}">${t}</text>`}
function sign(t,c,fg){return `<rect x="-265" y="0" width="530" height="190" rx="26" fill="${c}" ${K6}/><rect x="-249" y="16" width="498" height="158" rx="16" fill="none" stroke="${fg}" stroke-width="5" opacity=".7"/><text y="126" text-anchor="middle" font-family="K" font-weight="900" font-size="88" fill="${fg}">${t}</text>`}
function calendar(w,h,title,fs){const c=w/7;let s=`<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="22" fill="${CRM}" ${K6}/><path d="M${-w/2} ${-h/2+98}V${-h/2+22}Q${-w/2} ${-h/2} ${-w/2+22} ${-h/2}H${w/2-22}Q${w/2} ${-h/2} ${w/2} ${-h/2+22}V${-h/2+98}Z" fill="${ORG}" ${K6}/></g>`;
 for(const x of [-w*.3,w*.3])s+=`<rect x="${x-9}" y="${-h/2-26}" width="18" height="50" rx="9" fill="#C9D2DE" stroke="${INK}" stroke-width="5"/>`;
 s+=`<text y="${-h/2+72}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs||60}" fill="${INK}">${title}</text>`;return s}
function fade(sc){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(11,12,15,.6) 0,rgba(11,12,15,0) 12%,rgba(11,12,15,0) 70%,rgba(11,12,15,.93) 77%,rgba(11,12,15,1) 100%)';sc.el.insertBefore(d,sc.el.querySelector('.cap'))}

// ===================== 1 0–2.64 the 1,2xx price is gone =====================
scene({s:0,e:2.64,cam:[[0,1,540,540],[.95,1.02,540,540],[1.4,...Z(1.7,560,640)],[2.02,...Z(1.75,560,640)],[2.35,1,540,540],[3.2,1,540,540]],
 caps:[{at:-1,out:1.12,html:`ใครจะกด${hy('ตัวนี้')}`,cls:'big'},{at:1.18,out:2.0,html:`ราคา${hy('พันนิดๆ')}`,cls:'big'},{at:2.06,html:rd('ไม่มีแล้วนะ'),cls:'big'}],
 build(sc){
  glow(sc,540,430,330);
  const w=A(sc,big('ISO SOY',150),{x:540,y:252});w.fn=(it,t)=>{it.S=1+.12*Math.exp(-t*8)*Math.cos(t*20)};
  const b=A(sc,tub(330),{x:540,y:460});b.fn=(it,t)=>{it.S=1+.05*Math.exp(-t*7)*Math.cos(t*18);it.R=2.2*Math.sin(t*2.4)*(t<2?1:0)+cl(1-Math.abs(t-2.25)*4)*5*Math.sin(t*60)};
  // price strip hangs on the tub, gets stamped off and falls
  const st=A(sc,s1413(470),{x:540,y:662});st.fn=(it,t)=>{const f=cl((t-2.2)/.42);it.Y=662+620*f*f;it.X=540+90*f;it.R=-2+46*f;it.O=1-cl((f-.75)/.25)};
  ring(sc,592,640,108,46,1.42,-3,2.1,8,'#FFD766');
  const x=A(sc,`<path class="drw" d="M-175 -62L175 62" stroke="${RED}" stroke-width="24" stroke-linecap="round"/><path class="drw" d="M175 -62L-175 62" stroke="${RED}" stroke-width="24" stroke-linecap="round"/>`,{x:540,y:662,at:2.02});x.fn=(it,t)=>{drawOn(it.inner,cl((t-2.02)/.16));const f=cl((t-2.2)/.42);it.Y=662+620*f*f;it.X=540+90*f;it.R=-2+46*f;it.O=1-cl((f-.75)/.25)};
  for(let i=0;i<8;i++){const a=i*.785;const p=A(sc,`<path d="M0 0H26" stroke="#FFE27A" stroke-width="9" stroke-linecap="round"/>`,{x:0,y:0,r:a*57.3,at:2.2,out:2.4});p.fn=(it,t)=>{const k=eOC(cl((t-2.2)/.35));it.X=540+(120+130*k)*Math.cos(a);it.Y=655+(60+80*k)*Math.sin(a)}}
  fade(sc)}});

// ===================== 2a 2.64–3.95 shop sign flips: promo → over =====================
scene({s:2.64,e:3.95,tr:'zoom',cam:[[2.64,1,540,540],[2.9,1,540,540],[3.7,...Z(1.28,540,470)],[4.6,...Z(1.34,540,470)]],
 caps:[{at:2.72,html:`หมด${rd('โปรโมชั่น')}แล้ว`,cls:'big'}],
 build(sc){
  glow(sc,540,460,320);
  // user 27/12: keep the top-to-bottom flip, no jerks → constant-turn cosine (no stall edge-on), ropes stay on the top edge, sway has no kick
  const shd='<rect class="sh" x="-265" y="0" width="530" height="190" rx="26" fill="#000" opacity="0"/>';
  const g=A(sc,`<path class="rp" stroke="${GLD}" stroke-width="9" fill="none" stroke-linejoin="round"/><circle r="17" fill="${GLD}" ${K6}/><rect class="eg" x="-265" width="530" fill="#12151F"/><g class="f1">${sign('โปรโมชั่น',GR2,'#fff')}${shd}</g><g class="f2">${sign('หมดแล้ว!',RED,'#fff')}${shd}</g>`,{x:540,y:200});
  const q=c=>g.inner.querySelector(c),f1=q('.f1'),f2=q('.f2'),rp=q('.rp'),eg=q('.eg'),sh=g.inner.querySelectorAll('.sh');
  const sn=p=>.5-.5*Math.cos(Math.PI*cl(p));
  g.fn=(it,t)=>{const th=Math.PI*(1.06*sn((t-3.04)/.54)-.06*sn((t-3.58)/.24)),c=Math.cos(th),a=Math.max(.004,Math.abs(c)),z=Math.abs(Math.sin(th)),h=190*a+14*z;
   f1.setAttribute('opacity',c>0?1:0);f2.setAttribute('opacity',c>0?0:1);[f1,f2].forEach(f=>f.setAttribute('transform',`translate(0 ${275-95*a}) scale(1 ${a})`));
   sh.forEach(e=>e.setAttribute('opacity',.35*z*z));eg.setAttribute('y',275-h/2);eg.setAttribute('height',h);eg.setAttribute('rx',26);eg.setAttribute('ry',Math.max(5,26*a));
   const y=279-h/2;rp.setAttribute('d',`M-190 ${y}L0 0L190 ${y}`);it.R=4*Math.sin((t-2.64)*4.4)*Math.exp(-(t-2.64)*1.1)};
  fade(sc)}});

// ===================== 2b 3.95–5.5 the price springs up =====================
scene({s:3.95,e:5.5,tr:'slide',cam:[[3.95,...Z(1.3,560,590)],[4.5,...Z(1.3,560,590)],[4.85,...Z(1.02,520,455)],[5.8,...Z(1.05,520,455)]],
 caps:[{at:4.02,out:4.92,html:`ราคาจะ${rd('ดีดขึ้น')}`,cls:'big'},{at:4.96,html:`ดีดขึ้น${rd('ตามระเบียบ')}`,cls:'big'}],
 build(sc){
  const top=t=>{const c=cl((t-4.15)/.35),r=cl((t-4.52)/.7);return t<4.52?600+48*eIO(c):600+48-378*(1-Math.exp(-r*5)*Math.cos(r*13))};
  A(sc,`<path d="M0 -430V0M-22 0H22${[...Array(9)].map((_,i)=>`M-16 ${-i*48-40}H0`).join('')}" stroke="#8C93A0" stroke-width="8" stroke-linecap="round"/>`,{x:300,y:735});
  const fill=A(sc,`<path class="v" stroke="${RED}" stroke-width="16" stroke-linecap="round"/><path class="hd" d="M-34 26L0 -12L34 26" stroke="${RED}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:342,y:0});
  fill.fn=(it,t)=>{const y=Math.min(724,top(t)+60);it.inner.querySelector('.v').setAttribute('d',`M0 728V${y}`);it.inner.querySelector('.hd').setAttribute('transform',`translate(0 ${y})`)};
  A(sc,`<g ${SH}><rect x="-150" y="0" width="300" height="34" rx="10" fill="#8C93A0" ${K6}/></g>`,{x:600,y:728});
  const sp=A(sc,`<path class="c0" fill="none" stroke="${INK}" stroke-width="24" stroke-linejoin="round" stroke-linecap="round"/><path class="c1" fill="none" stroke="${GLD}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>`,{x:600,y:0});
  sp.fn=(it,t)=>{const a=top(t)+84,b=722,n=7;let d=`M-62 ${b}`;for(let i=1;i<=n;i++)d+=`L${i%2?62:-62} ${b+(a-b)*i/n}`;it.inner.querySelectorAll('path').forEach(p=>p.setAttribute('d',d))};
  const tg=A(sc,tag('ราคา',RED,'#fff',270,86),{x:600,y:0});tg.fn=(it,t)=>{it.Y=top(t);it.R=t>4.52?7*Math.sin((t-4.52)*15)*Math.exp(-(t-4.52)*3):0};
  for(let i=0;i<5;i++){const l=A(sc,`<path d="M0 0V60" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>`,{x:470+i*65,y:0,at:4.52,out:4.72});l.fn=(it,t)=>{it.Y=560-(t-4.52)*500+(i%2)*40}}
  fade(sc)}});

// ===================== 3a 5.5–7.12 beginning of the month =====================
scene({s:5.5,e:7.12,tr:'iris',cam:[[5.5,1,540,540],[6.1,1,540,540],[6.6,...Z(1.1,540,478)],[7.8,...Z(1.13,540,478)]],
 caps:[{at:5.58,html:`ยังดีที่เป็น${hy('ต้นเดือน')}`,cls:'big'}],
 build(sc){
  // the good window runs 27 → 31 then 1 → 10 (user, 27/12): 15 days = 5 columns x 3 rows, lit one after another
  const W=640,H=500,cw=124,rh=122;glow(sc,540,460,340);
  A(sc,calendar(W,H,'ต้นเดือน'),{x:540,y:460});
  [27,28,29,30,31,1,2,3,4,5,6,7,8,9,10].forEach((d,i)=>{const x=540+(i%5-2)*cw,y=460-H/2+168+(i/5|0)*rh,t0=5.95+i*.05;
   const q=A(sc,`<rect x="-53" y="-50" width="106" height="100" rx="18" fill="${GLD}" class="bg" opacity="0"/><text y="23" text-anchor="middle" font-family="K" font-weight="900" font-size="66" fill="${INK}">${d}</text>`,{x,y});
   q.fn=(it,t)=>{const k=cl((t-t0)/.16);it.inner.querySelector('.bg').setAttribute('opacity',k);it.S=1+.14*Math.sin(Math.PI*k)}});
  const rg=A(sc,`<path class="drw" d="M-250 -190H262Q316 -190 316 -136V136Q316 190 262 190H-262Q-316 190 -316 136V-136Q-316 -190 -236 -194" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round" transform="rotate(-.6)"/>`,{x:540,y:460-H/2+290});rg.fn=(it,t)=>{drawOn(it.inner,eIO(cl((t-6.62)/.38)));it.O=t<6.62?0:1};
  fade(sc)}});

// ===================== 3b 7.12–8.28 gauge: not that high yet =====================
scene({s:7.12,e:8.28,tr:'zoom',cam:[[7.12,1,540,540],[7.35,1,540,540],[7.8,...Z(1.22,520,470)],[8.9,...Z(1.27,520,470)]],
 caps:[{at:7.18,html:`ราคา${tl('ยังไม่สูงมาก')}`,cls:'big'}],
 build(sc){
  const R=250,cx=540,cy=620,P=(a,r)=>`${Math.cos(a)*r} ${-Math.sin(a)*r}`,arc=(a,b,c)=>`<path d="M${P(a,R)}A${R} ${R} 0 0 1 ${P(b,R)}" stroke="${c}" stroke-width="86" fill="none"/>`,D=Math.PI;
  glow(sc,540,500,320);
  A(sc,`<g ${SH}><path d="M${-R} 0A${R} ${R} 0 0 1 ${R} 0" stroke="${INK}" stroke-width="112" fill="none"/>${arc(D,D*.665,GR2)}${arc(D*.665,D*.335,GLD)}${arc(D*.335,0,RED)}</g>`,{x:cx,y:cy});
  A(sc,txt('ถูก',64,'#fff',12),{x:cx-R+6,y:cy+86});A(sc,txt('แพง',64,'#fff',12),{x:cx+R-6,y:cy+86});
  const n=A(sc,`<path d="M-17 0L0 -222L17 0Z" fill="#fff" ${K6}/><circle r="38" fill="${ORG}" ${K6}/>`,{x:cx,y:cy});
  n.fn=(it,t)=>{const k=cl((t-7.25)/.5);it.R=-84+48*eOB(k)+2.5*Math.sin(t*16)*k};
  fade(sc)}});

// user 27/12: the "over 2,000" price must weigh the same as 1,669 → equal cards, both in frame the whole time
const card=(w,h,inner)=>`<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="${RED}" stroke-width="8"/></g>${inner}`;
// ===================== 4 8.28–10.1 still under the 2,000 line =====================
scene({s:8.28,e:10.1,tr:'slide',cam:[[8.28,1,540,540],[9.0,1,540,540],[9.5,...Z(1.1,540,452)],[10.8,...Z(1.14,540,452)]],
 caps:[{at:8.36,out:9.2,html:`อย่างน้อย${hy('ราคา')}`,cls:'big'},{at:9.24,html:`ยัง${hy('ไม่ถึง 2,000')}`,cls:'big'}],
 build(sc){
  glow(sc,540,450,330);
  A(sc,`<path d="M-470 0H470" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M-470 0H470" stroke="${RED}" stroke-width="12" stroke-linecap="round" stroke-dasharray="34 24"/>`,{x:540,y:405});
  const c=A(sc,card(540,176,`<text y="41" text-anchor="middle" font-family="K" font-weight="900" font-size="116" fill="${RED}">฿2,000</text>`),{x:540,y:292});
  c.fn=(it,t)=>{const k=t-9.45;it.S=1+(k>0?.1*Math.exp(-k*4)*Math.abs(Math.cos(k*11)):0)+.05*Math.exp(-Math.max(0,t-8.5)*5)};
  const y=t=>{const u=eOC(cl((t-8.5)/.8));return 690-174*u+(t>9.3?14*Math.exp(-(t-9.3)*7)*Math.sin((t-9.3)*24):0)};
  const p=A(sc,s1669(540),{x:540,y:0});p.fn=(it,t)=>{it.Y=y(t)};
  A(sc,pill('ตัวอย่างราคา',CRM,INK,34,264),{x:540,y:0}).fn=(it,t)=>{it.Y=y(t)+118};
  A(sc,check(GR2),{x:806,y:440,at:9.62,an:'stamp',s:1.15});
  fade(sc)}});

// ===================== 5 10.1–12.48 cheaper than the usual price =====================
scene({s:10.1,e:12.48,tr:'zoom',cam:[[10.1,1,540,540],[11.0,1,540,540],[11.5,1.05,540,530],[13.2,1.08,540,528]],
 caps:[{at:10.16,out:11.2,html:`ยังซื้อได้ในราคา`,cls:'big'},{at:11.26,html:hy('ถูกกว่าปกติ'),cls:'big'}],
 build(sc){
  glow(sc,540,450,340);const W=600,H=W*174/520;
  const pu=(it,t,t0)=>{const k=t-t0;it.S=1+(k>0?.07*Math.exp(-k*4)*Math.abs(Math.cos(k*11)):0)};
  const a=A(sc,card(W,H,`<image href="p2188a.png" x="-278" y="-84" width="478" height="${478*98/398}"/><image href="p2188b.png" x="-284" y="38.0" width="196" height="40.0"/>`),{x:540,y:298});a.fn=(it,t)=>pu(it,t,10.45);
  const b=A(sc,s1669(W),{x:540,y:622});b.fn=(it,t)=>pu(it,t,11.3);
  A(sc,pill('ราคาปกติ',RED,'#fff',46,280),{x:350,y:168});A(sc,pill('ต้นเดือน',ORG,INK,46,280),{x:350,y:492});
  const dn=A(sc,`<g ${SH}><path d="M-30 -46H30V4H64L0 58L-64 4H-30Z" fill="${GR2}" ${K6}/></g>`,{x:660,y:460,at:10.85,an:'down'});dn.fn=(it,t)=>{it.Y=460+4*Math.sin(t*9)};
  // one ring each, same size: first the usual price, then this one
  ring(sc,549,275,134,54,10.5,-2,null,10);ring(sc,622,594,130,54,11.35,-2,null,10,'#FFD766');
  fade(sc)}});

// ===================== 6 12.48–15.12 check the price at the yellow basket =====================
scene({s:12.48,e:15.12,tr:'slide',cam:[[12.48,1,540,540],[13.45,1.02,540,540],[13.85,...Z(1.7,600,660)],[14.42,...Z(1.75,600,660)],[14.75,...Z(1.12,540,460)],[15.8,...Z(1.17,540,460)]],
 caps:[{at:12.56,out:13.5,html:`ใครคิดจะซื้อ${hy('ตัวนี้')}`,cls:'big'},{at:13.56,out:14.4,html:`ลอง${hy('เช็กราคา')}ดู`,cls:'big'},{at:14.46,html:`ว่ามัน${hy('คุ้มไหม')} ?`,cls:'big'}],
 build(sc){
  glow(sc,330,450,280);
  A(sc,tub(330),{x:325,y:470,float:1});
  A(sc,`<g ${SH}><rect x="-165" y="-300" width="330" height="600" rx="44" fill="#0B0C0F" stroke="#8C93A0" stroke-width="7"/><clipPath id="scr"><rect x="-148" y="-282" width="296" height="564" rx="30"/></clipPath><g clip-path="url(#scr)"><rect x="-148" y="-282" width="296" height="564" fill="#2B303B"/><rect x="-148" y="-282" width="296" height="250" fill="#4A3A22"/></g>${[-40,20,80].map(y=>`<circle cx="114" cy="${y+30}" r="18" fill="rgba(255,255,255,.4)"/>`).join('')}<path d="M-126 250H50" stroke="rgba(255,255,255,.35)" stroke-width="9" stroke-linecap="round"/></g>`,{x:735,y:480});
  A(sc,`<image href="tub.png" x="-85" y="-92" width="170" height="${170*TR0}"/>`,{x:725,y:322});
  A(sc,`<rect x="-92" y="-38" width="184" height="76" rx="17" fill="#fff" ${K6}/><g transform="translate(-52 2) scale(.76)">${basket()}</g><text x="32" y="12" text-anchor="middle" font-family="K" font-weight="900" font-size="32" fill="${INK}">ดูราคา</text>`,{x:690,y:668,pulse:9});
  ring(sc,690,668,116,60,13.88,-2,14.5,8);redArrow(sc,724,612,14.0,28,14.5,84,15);
  // worth it? tag pops between them
  const q=A(sc,tag('?',ORG,INK,230,130),{x:540,y:440,at:14.5,an:'stamp'});q.fn=(it,t)=>{it.R=7*Math.sin((t-14.5)*7)};
  fade(sc)}});

// ===================== 7 15.12–16.74 a different price in every period → a big hand stamps "ราคาไม่เท่ากัน" over it (user 27/12) =====================
const STW=790,STH=336;
// the print: red ink, white rim so it reads on every bar colour, slightly worn
function print_(){return `<filter id="worn" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".11" numOctaves="2" seed="8" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -9 6.7" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
 <rect x="${-STW/2}" y="${-STH/2}" width="${STW}" height="${STH}" rx="34" fill="#FFF6EA"/><g filter="url(#worn)"><rect x="${-STW/2+13}" y="${-STH/2+13}" width="${STW-26}" height="${STH-26}" rx="25" fill="none" stroke="#DF2026" stroke-width="15"/><rect x="${-STW/2+32}" y="${-STH/2+32}" width="${STW-64}" height="${STH-64}" rx="14" fill="none" stroke="#DF2026" stroke-width="5"/>
 <text y="-28" text-anchor="middle" font-family="K" font-weight="900" font-size="132" fill="#DF2026">ราคา</text><text y="122" text-anchor="middle" font-family="K" font-weight="900" font-size="166" fill="#DF2026">ไม่เท่ากัน</text></g>`}
// the stamp from above: wooden plate, knob, one clean fist (style A skin, no nails) and a blue sleeve
function stamper(){const sk='#F6C9A0',dk='#E3A877',st=`stroke="${INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`;
 return `<rect x="${-STW/2-8}" y="${-STH/2+6}" width="${STW+16}" height="${STH+12}" rx="40" fill="#B3161C" ${st}/><rect x="${-STW/2-8}" y="${-STH/2-16}" width="${STW+16}" height="${STH+8}" rx="40" fill="#B9763A" ${st}/><rect x="${-STW/2+16}" y="${-STH/2+6}" width="${STW-32}" height="${STH-36}" rx="26" fill="#D08E4C"/>
 <path d="M-330 -70H-190M-340 0H-220M-320 70H-180M200 80H330M230 20H345" stroke="#B9763A" stroke-width="8" stroke-linecap="round"/>
 <ellipse cy="62" rx="128" ry="62" fill="#8E5626" ${st}/>
 <g transform="translate(0 -40)">
  <path d="M70 -30L560 -560" stroke="${INK}" stroke-width="150"/><path d="M60 -20L560 -560" stroke="${sk}" stroke-width="132"/>
  <path d="M225 -198L700 -712" stroke="${INK}" stroke-width="212"/><path d="M231 -204L700 -712" stroke="#2F7FD6" stroke-width="194"/><path d="M231 -204L262 -238" stroke="#7DB4EE" stroke-width="194"/>
  <path d="M-96 -118C-70 -158 20 -166 78 -138C140 -108 164 -40 146 34C132 92 84 122 26 122H-88C-120 122 -134 98 -124 74C-148 62 -152 34 -138 18C-158 2 -158 -28 -140 -42C-152 -66 -136 -92 -112 -94C-112 -104 -106 -112 -96 -118Z" fill="${sk}" ${st}/>
  <path d="M75 -112C122 -78 134 -18 116 36" stroke="#fff" stroke-width="12" opacity=".28" fill="none" stroke-linecap="round"/>
  <path d="M-138 -42H-28M-138 18H-22M-122 74H-26" stroke="${dk}" stroke-width="9" stroke-linecap="round"/>
  <path d="M84 -120C40 -150 -34 -142 -72 -112C-96 -92 -78 -62 -48 -70C-18 -80 16 -72 38 -44" fill="${sk}"/><path d="M40 -140C0 -146 -44 -134 -72 -112C-96 -92 -78 -62 -48 -70C-18 -80 16 -72 38 -44" fill="none" ${st}/>
 </g>`}
const HIT=15.93;
scene({s:15.12,e:16.74,tr:'zoom',
 caps:[{at:15.2,html:`ราคาแต่ละช่วง<span class="bx">ไม่เท่ากัน</span>`,size:75}],
 build(sc){
  sc.cam=[[15.12,...Z(1.3,330,560)],[15.3,...Z(1.3,360,550)],[15.72,1,540,540],[HIT,1,540,540],[HIT+.05,1.05,540,556],[HIT+.13,1.01,540,532],[HIT+.24,1.03,540,540],[17.4,1.05,540,540]];
  A(sc,`<path d="M-400 0H400" stroke="#8C93A0" stroke-width="9" stroke-linecap="round"/>`,{x:540,y:690});
  [['ช่วงโปร','14XX',258,GR2,280],['ต้นเดือน','16XX',305,GLD,540],['ปกติ','21XX',400,RED,800]].forEach(([n,p,h,c,x],i)=>{const t0=15.13+i*.15;
   const b=A(sc,`<g ${SH}><rect class="b" x="-88" width="176" rx="18" fill="${c}" ${K6}/></g>`,{x,y:686});b.fn=(it,t)=>{const k=Math.max(.03,eOB(cl((t-t0)/.36)));const r=it.inner.querySelector('.b');r.setAttribute('y',-h*k);r.setAttribute('height',h*k)};
   A(sc,txt('฿'+p,66,'#fff',12),{x,y:686-h-24,at:t0+.14,an:'pop'});
   A(sc,txt(n,46,c===GLD?INK:'#fff',c===GLD?0:8),{x,y:660,at:t0+.12,an:'fade'})});
  const PX=540,PY=556,PR=-6;
  A(sc,`<g ${SH}>${print_()}</g>`,{x:PX,y:PY,r:PR,at:HIT,an:'none'});
  for(let i=0;i<10;i++){const a=i*.628+.3;const p=A(sc,`<path d="M0 0H44" stroke="#FFE27A" stroke-width="12" stroke-linecap="round"/>`,{x:0,y:0,r:a*57.3,at:HIT,out:HIT+.2});p.fn=(it,t)=>{const k=eOC(cl((t-HIT)/.3));it.X=PX+(400+70*k)*Math.cos(a);it.Y=PY+(170+70*k)*Math.sin(a)}}
  // shadow closes in as the stamp comes down, then hand lifts off up-right
  const lift=t=>t<HIT?Math.pow(1-cl((t-15.6)/(HIT-15.6)),1.6):(q=>q*q*(3-2*q))(cl((t-HIT-.1)/.3));
  const sd=A(sc,`<rect x="${-STW/2}" y="${-STH/2}" width="${STW}" height="${STH}" rx="40" fill="#000" style="filter:blur(16px)"/>`,{x:PX,y:PY,r:PR,at:15.6});sd.fn=(it,t)=>{const l=lift(t);it.X=PX+l*120;it.Y=PY+18+l*60;it.O=.55*Math.max(0,1-l*1.25)};
  const h=A(sc,stamper(),{x:PX,y:PY,r:PR,at:15.6});h.fn=(it,t)=>{const l=lift(t),pr=t>=HIT?.03*Math.exp(-(t-HIT)*22):0;it.X=PX+l*760;it.Y=PY-l*900;it.S=1+.35*l-pr;it.R=PR+l*14;it.O=l>.995?0:1};
  fade(sc)}});

// ---------- traffic light ----------
function light(on){const L=(y,c,k)=>`<circle cy="${y}" r="62" fill="${on===k?c:'#2A2E37'}" stroke="${INK}" stroke-width="8"/>${on===k?`<ellipse cx="-20" cy="${y-24}" rx="20" ry="12" fill="#fff" opacity=".6" transform="rotate(-25 -20 ${y-24})"/>`:''}`;
 return `<g ${SH}><rect x="-16" y="220" width="32" height="120" fill="#8C93A0" ${K6}/><rect x="-98" y="-240" width="196" height="470" rx="54" fill="#12141A" stroke="#8C93A0" stroke-width="8"/></g>${on===2?`<circle cy="146" r="120" fill="rgba(53,196,106,.4)" style="filter:blur(18px)"/>`:`<circle cy="-150" r="120" fill="rgba(229,72,58,.45)" style="filter:blur(18px)"/>`}${L(-150,RED,0)}${L(-2,GLD,1)}${L(146,GR2,2)}`}
// ===================== 8 16.74–18.2 cheap price → green =====================
scene({s:16.74,e:18.2,tr:'iris',cam:[[16.74,1,540,540],[17.1,1,540,540],[17.55,...Z(1.08,555,470)],[18.8,...Z(1.12,560,470)]],
 caps:[{at:16.82,html:`ได้${tl('ราคาถูก')}ก็ดีไป`,cls:'big'}],
 build(sc){
  glow(sc,540,460,360,'rgba(53,196,106,.2)');
  A(sc,light(2),{x:270,y:450,s:.95});
  A(sc,tub(330),{x:640,y:400}).fn=(it,t)=>{it.Y=400-16*Math.abs(Math.sin((t-16.9)*6))*cl(t-16.9)};
  const p=A(sc,s1669(400),{x:640,y:625});
  A(sc,check(GR2),{x:838,y:560,at:17.35,an:'stamp',s:1.45});
  FLASH.push(17.38);fade(sc)}});

// ===================== 9 18.2–19.92 over 2,000 → red, don't press yet =====================
scene({s:18.2,e:19.92,tr:'slide',cam:[[18.2,1,540,540],[18.6,1,540,540],[18.9,...Z(1.15,610,400)],[19.18,...Z(1.15,610,400)],[19.45,...Z(1.25,610,520)],[20.6,...Z(1.3,610,520)]],
 caps:[{at:18.28,out:19.18,html:`แต่ถ้า${rd('เกิน 2,000')}`,cls:'big'},{at:19.24,html:rd('อย่าเพิ่งกด'),cls:'big'}],
 build(sc){
  glow(sc,540,460,360,'rgba(229,72,58,.22)');
  A(sc,light(0),{x:270,y:450,s:.95});
  const g=A(sc,tag('เกิน 2,000',RED,'#fff',390,74),{x:650,y:325});g.fn=(it,t)=>{it.R=4*Math.sin(t*8);it.S=1+.05*Math.sin(t*12)};
  const b=A(sc,`<g ${SH}><rect x="-165" y="-58" width="330" height="116" rx="30" fill="#E8083E" ${K6}/></g>${txt('ซื้อเลย',68,'#fff',0,24)}`,{x:650,y:590});b.fn=(it,t)=>{it.O=1-.35*cl((t-19.35)/.2)};
  A(sc,`<circle r="112" fill="none" stroke="${INK}" stroke-width="36"/><path d="M-76 -76L76 76" stroke="${INK}" stroke-width="36"/><circle r="112" fill="none" stroke="${RED}" stroke-width="24"/><path d="M-76 -76L76 76" stroke="${RED}" stroke-width="24"/>`,{x:650,y:590,at:19.3,an:'stamp'});
  fade(sc)}});

// ===================== 10 19.92–21.6 wait for another campaign =====================
scene({s:19.92,e:21.8,tr:'zoom',cam:[[19.92,1,540,540],[20.5,1,540,540],[21.0,...Z(1.04,530,465)],[22,...Z(1.07,530,465)]],
 caps:[{at:19.98,html:`รอ${hy('แคมเปญอื่น')}นะ`,cls:'big'}],
 build(sc){
  glow(sc,540,460,360);
  A(sc,tub(330),{x:310,y:480,float:1});
  const W=400,H=430,x=720,y=475;
  A(sc,calendar(W,H,'แคมเปญหน้า',54),{x,y});
  A(sc,big('ลดราคา',92),{x,y:y+30,at:20.72,an:'stamp',r:-6});
  A(sc,`<g transform="scale(1.5)">${basket()}</g>`,{x,y:y+130,at:20.9,an:'pop'});
  // three pages flip away
  for(let i=0;i<3;i++){const t0=20.12+i*.19;const p=A(sc,`<path d="M${-W/2+4} 0H${W/2-4}V${H-104}H${-W/2+4}Z" fill="${['#FFE9C4','#FFF3DC','#FFE9C4'][i]}" stroke="${INK}" stroke-width="5"/><g>${[0,1,2].map(r=>[0,1,2,3,4].map(c=>`<rect x="${-150+c*64}" y="${50+r*84}" width="44" height="44" rx="10" fill="${INK}" opacity=".18"/>`).join('')).join('')}</g>`,{x,y:y-H/2+100});sc.world.insertBefore(p.g,sc.world.children[sc.world.children.length]||null);p.z=i;p.t0=t0;
   p.fn=(it,t)=>{const k=eIO(cl((t-t0)/.3));it.inner.setAttribute('transform',`scale(1 ${1-1.5*k}) skewX(${-14*k})`);it.O=k>=1?0:1-.5*k}}
  // first page flipped is on top
  const ps=sc.items.filter(i=>i.t0);ps.slice().reverse().forEach(p=>sc.world.appendChild(p.g));
  fade(sc)}});
