// ===== zinc iCAP "75 mg on the back, 15 on the front?" 31/12/26 (34.5 s) =====
const BLU='#4A7BE0',JR=810/434,jarI=w=>`<image href="jar.png" x="${-w/2}" y="${-w*JR/2}" width="${w}" height="${w*JR}" style="filter:drop-shadow(0 0 2.5px rgba(255,255,255,.9)) drop-shadow(0 22px 24px rgba(0,0,0,.6))"/>`;
let PP=0;function photo(src,w,h){const id='ph'+(PP++);return `<rect x="${-w/2-10}" y="${-h/2-10}" width="${w+20}" height="${h+20}" rx="28" fill="#fff" style="filter:drop-shadow(0 18px 26px rgba(0,0,0,.55))"/><clipPath id="${id}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="20"/></clipPath><image href="${src}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`}
const pop=(t,t0,a)=>{const k=t-t0;return k>0?(a||.09)*Math.exp(-k*6)*Math.cos(k*17):0};
const burst=(sc,x,y,t0,r1,r2)=>{for(let i=0;i<10;i++){const a=i*.628,p=A(sc,`<path d="M0 0H32" stroke="#FFE27A" stroke-width="10" stroke-linecap="round"/>`,{x,y,r:a*57.3,at:t0,out:t0+.2});p.fn=(it,t)=>{const k=eOC(cl((t-t0)/.35));it.X=x+(r1+r2*k)*Math.cos(a);it.Y=y+(r1+r2*k)*Math.sin(a)}}};
const chk=r=>`<circle r="${r}" fill="${GR2}" ${K6}/><path d="M${-r*.46} ${r*.04}L${-r*.14} ${r*.38}L${r*.5} ${-r*.36}" stroke="#fff" stroke-width="${r*.28}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// real zinc metal (photo) and its protein carrier: two glycines hugging one zinc
const nug=r=>`<image href="nug.png" x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" style="filter:drop-shadow(0 10px 12px rgba(0,0,0,.5))"/>`;
// glycine, simplified: four linked balls holding the zinc at two points (chelate ring)
let BG=0;const ball=(x,y,q,c0,c1)=>{const id='bl'+BG++;return `<radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></radialGradient><circle cx="${x}" cy="${y}" r="${q}" fill="url(#${id})" stroke="${INK}" stroke-width="${Math.max(3,q*.09)}"/><ellipse cx="${x-q*.32}" cy="${y-q*.4}" rx="${q*.24}" ry="${q*.15}" fill="#fff" opacity=".7" transform="rotate(-30 ${x-q*.32} ${y-q*.4})"/>`};
const hug=(r,sd)=>{const a=[[1.22,-.88],[1.22,.88],[2.12,-.6],[2.12,.6]].map(([x,y])=>[sd*x*r,y*r]),L=(p,q)=>`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`,d=L([0,0],a[0])+L([0,0],a[1])+L(a[0],a[2])+L(a[1],a[3])+L(a[2],a[3]);
 return `<path d="${d}" stroke="${INK}" stroke-width="${r*.27}" stroke-linecap="round"/><path d="${d}" stroke="#E9EDF3" stroke-width="${r*.17}" stroke-linecap="round"/>`+a.map(([x,y],i)=>ball(x,y,r*(i<2?.4:.36),i<2?'#FFD08A':'#FFB653',i<2?'#F08A12':'#D96F05')).join('')};
const unit=r=>hug(r,-1)+hug(r,1)+nug(r);
let SHN=0;const sheet=w=>{const h=w*.69,id='shn'+SHN++;let e='';for(let i=0;i<=12;i++)e+=(i?'Q'+(-w/2+w*(i-.5)/12)+' '+(h/2+(i%2?14:-14))+' ':'M')+(-w/2+w*i/12)+' '+h/2;let f='';for(let i=12;i>=0;i--)f+=(i<12?'Q'+(-w/2+w*(i+.5)/12)+' '+(-h/2+(i%2?-14:14))+' ':'L')+(-w/2+w*i/12)+' '+(-h/2);return `<clipPath id="${id}"><path d="${e}${f}Z"/></clipPath><g style="filter:drop-shadow(0 12px 10px rgba(0,0,0,.45))"><image href="sheet.jpg" x="${-w/2}" y="${-h/2-10}" width="${w}" height="${h+20}" preserveAspectRatio="none" clip-path="url(#${id})"/></g>`};
// one capsule-shaped bar for the whole clip: 20 % real zinc metal | 80 % protein
let CB=0;
function bar(w){const h=w*.3,id='cb'+CB++,x=-w/2,y=-h/2,q=x+w*.2;let b='';for(let i=0;i<46;i++){const c=(i*83)%100/100,d=(i*37)%100/100;b+=`<circle cx="${q+w*.8*c}" cy="${y+h*d}" r="${h*.085}" fill="${i%2?'#FFB44D':'#E88512'}"/>`}
 return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}"/></clipPath><g ${SH}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="#262A33" stroke="#fff" stroke-width="16"/></g><g clip-path="url(#${id})"><g class="un"><rect x="${q}" y="${y}" width="${w*.8}" height="${h}" fill="#30343E"/></g><g class="pr"><rect x="${q}" y="${y}" width="${w*.8}" height="${h}" fill="${ORG}"/>${b}</g><image class="zn" href="sheet.jpg" x="${x-w*.05}" y="${y-w*.0}" width="${w*.3}" height="${w*.3}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id}z)"/><rect x="${x}" y="${y+h*.09}" width="${w}" height="${h*.13}" fill="#fff" opacity=".3"/></g><clipPath id="${id}z"><rect x="${x}" y="${y}" width="${w*.2}" height="${h}"/></clipPath><path d="M${q} ${y}V${-y}" stroke="#fff" stroke-width="10"/>`}
const setBar=(it,z,p)=>{it.inner.querySelector('.zn').setAttribute('opacity',z);it.inner.querySelector('.pr').setAttribute('opacity',p)};
const brk=(w,c)=>`<path d="M${-w/2} -26V0H${w/2}V-26M0 0V24" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// back-of-jar card (drawn, to be swapped for the user's own photo)
function back(w){const h=w*1.12;let s=`<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="26" fill="#fff"/></g><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${w*.17}" rx="26" fill="#1B1E25"/><rect x="${-w/2}" y="${-h/2+w*.1}" width="${w}" height="${w*.07}" fill="#1B1E25"/><text y="${-h/2+w*.12}" text-anchor="middle" font-family="K" font-weight="800" font-size="${w*.085}" fill="#fff">ด้านหลังกระปุก</text>`;
 [0,1,4,5].forEach(i=>{const y=-h/2+w*(.27+i*.135);s+=`<rect x="${-w*.42}" y="${y}" width="${w*(.4+.1*(i%3))}" height="${w*.04}" rx="6" fill="#D5D9E0"/><rect x="${w*.27}" y="${y}" width="${w*.15}" height="${w*.04}" rx="6" fill="#D5D9E0"/>`});
 return s+`<rect x="${-w*.46}" y="${-h/2+w*.51}" width="${w*.92}" height="${w*.24}" rx="16" fill="#FFF1C9"/><text x="${-w*.42}" y="${-h/2+w*.67}" font-family="K" font-weight="900" font-size="${w*.115}" fill="${INK}">ซิงค์</text><text x="${w*.42}" y="${-h/2+w*.68}" text-anchor="end" font-family="K" font-weight="900" font-size="${w*.15}" fill="${INK}">75 มก.</text>`}
const g0=(sc,x,y,r)=>glow(sc,x||540,y||470,r||400,'rgba(120,150,190,.22)');

// ===================== 1 0–3.2 the printed 75 blasts out of the real box back; giant and readable on frame 0 =====================
scene({s:0,e:3.2,cam:[[0,1,540,540],[1.72,1,540,540],[1.84,1.05,540,520],[2.4,1.01,540,535],[3.6,1.02,540,532]],shake:t=>(t<.35?14*(1-t/.35):t>1.76&&t<2.2?18*(1-(t-1.76)/.44):0)*Math.sin(t*95),caps:[{at:-1,html:`ซิงค์ ${rd('75 มก.')} คืออะไร?`,cls:'big'}],
 build(sc){glow(sc,700,450,430,'rgba(226,60,48,.42)');
  let ry='';for(let k=0;k<18;k++){const a=k*20*Math.PI/180,b=a+.13;ry+=`<path d="M0 0L${900*Math.cos(a)} ${900*Math.sin(a)}L${900*Math.cos(b)} ${900*Math.sin(b)}Z"/>`}
  A(sc,`<g fill="#FF5A48" opacity=".13">${ry}</g>`,{x:705,y:450}).fn=(i,t)=>{i.R=t*14};
  A(sc,`<g style="filter:drop-shadow(0 24px 26px rgba(0,0,0,.65))"><path d="M-172 -300L-186 -288V306L-172 312Z" fill="#0F1115"/><image href="boxcut.jpg" x="-172" y="-312" width="344" height="626" preserveAspectRatio="none"/><rect x="-172" y="-312" width="344" height="626" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/></g><ellipse cx="112" cy="-176" rx="60" ry="27" fill="none" stroke="${RED}" stroke-width="11" transform="rotate(2 112 -176)"/>`,{x:272,y:490}).fn=(i,t)=>{i.X=272-10*Math.exp(-t*7)-20*pop(t,1.76,1)*(t>1.76?1:0);i.R=-4+1.2*Math.sin(t*2.4)};
  // debris thrown out with the number
  for(let k=0;k<26;k++){const a=(k*137.5)%360*Math.PI/180,v=300+(k*71)%260,z=7+(k*13)%13,c=['#FFD44D','#FF6A5C','#fff'][k%3];A(sc,`<rect x="${-z}" y="${-z*.6}" width="${2*z}" height="${z*1.2}" rx="3" fill="${c}"/>`,{x:0,y:0}).fn=(i,t)=>{const t0=t>=1.76?1.76:-.12,q=t-t0,d=v*(1-Math.exp(-q*3.2));i.X=715+(d+90)*Math.cos(a);i.Y=440+(d*.8+70)*Math.sin(a)+110*q*q;i.R=q*260+k*40;i.O=cl(1.5-q*1.15)}}
  A(sc,`<path d="${(()=>{let d='';for(let k=0;k<28;k++){const a=k*Math.PI/14,r=k%2?205+(k*37)%26:272+(k*53)%38;d+=(k?'L':'M')+(r*1.05*Math.cos(a)).toFixed(0)+' '+(r*.92*Math.sin(a)).toFixed(0)}return d+'Z'})()}" fill="${RED}" stroke="#fff" stroke-width="12" stroke-linejoin="round" ${SH}/>`,{x:725,y:462}).fn=(i,t)=>{i.S=1+.02*Math.sin(t*11)+pop(t,.0,.08)+pop(t,1.76,.14);i.R=2*Math.sin(t*2)};
  A(sc,`<g transform="translate(9 12)">${txt('75',345,'#5A0F0A',26)}</g>${txt('75',345,'#FFD23F',20)}`,{x:722,y:510,r:-4}).fn=(i,t)=>{i.S=1+.1*Math.exp(-t*9)*Math.cos(t*20)+pop(t,1.76,.22)+.012*Math.sin(t*9)};
  A(sc,txt('มิลลิกรัม',92,'#fff',20),{x:722,y:640,r:-4}).fn=(i,t)=>{i.S=1+pop(t,2.14,.12)};
  A(sc,`<g transform="translate(6 8)">${txt('?',210,'#5A0F0A',22)}</g>${txt('?',210,'#fff',20)}`,{x:918,y:300,at:2.62,an:'stamp',r:10}).fn=(i,t)=>{i.R=10+7*Math.sin((t-2.62)*9)};fade(sc)}});

// ===================== 2 3.2–6.34 front 15 / back 75: giant numbers under the real pictures =====================
const num2=(n,c,d)=>`<g transform="translate(8 11)">${txt(n,300,d,24)}</g>${txt(n,300,c,20)}`;
scene({s:3.2,e:6.34,tr:'slide',cam:[[3.2,1,540,540],[5.24,1,540,540],[5.4,1.02,545,540],[6.8,1.025,545,540]],shake:t=>t>5.26&&t<5.6?14*(1-(t-5.26)/.34)*Math.sin(t*95):0,caps:[{at:3.26,out:4.24,html:`หน้าปกเขียน ${hy('15')}`,cls:'big'},{at:4.34,html:`แต่ด้านหลัง ${rd('75 มก.')}`,cls:'big'}],
 build(sc){g0(sc);const G=A(sc,`<circle r="330" fill="rgba(226,60,48,.5)" style="filter:blur(40px)"/>`,{x:790,y:520});G.fn=(i,t)=>{i.O=cl((t-4.45)/.3)};
  const rg='<ellipse class="drw" cx="-197" cy="6" rx="228" ry="70" fill="none" stroke="'+RED+'" stroke-width="15" transform="rotate(-2)"/>';
  A(sc,photo('store.jpg',900,562)+rg,{x:540,y:480}).fn=(i,t)=>{const k=eIO(cl((t-4.14)/.34));i.X=540-252*k;i.Y=480-172*k;i.S=(1-.553*k)*(1+pop(t,3.84,.04));drawOn(i.inner,eOC(cl((t-3.8)/.3)))};
  A(sc,pill('หน้าปก',CRM,INK,54,250),{x:288,y:452,at:4.4,an:'pop'});A(sc,num2('15','#FFC93C','#8A4A0C'),{x:288,y:752,at:4.36,an:'pop'}).fn=(i,t)=>{const k=eOC(cl((t-5.24)/.2));i.S=1-.14*k;i.O=1-.25*k};
  A(sc,photo('back75.jpg',402,251)+`<ellipse class="drw" cx="22" cy="-8" rx="146" ry="54" fill="none" stroke="${RED}" stroke-width="13" transform="rotate(-2 22 -8)"/>`,{x:792,y:308,at:4.42,an:'right'}).fn=(i,t)=>{i.S=1+pop(t,5.26,.06);drawOn(i.inner,eOC(cl((t-4.72)/.25)))};
  A(sc,pill('ด้านหลัง',CRM,INK,54,270),{x:792,y:452,at:4.62,an:'pop'});A(sc,num2('75','#FF5A48','#5A0F0A'),{x:792,y:752,at:4.58,an:'stamp'}).fn=(i,t)=>{i.S=1+.1*eOC(cl((t-5.24)/.12))+pop(t,5.28,.2)};fade(sc)}});

// ===================== 3 6.34–8.74 but the limit is 40? (height bar: the 75 load does not fit under 40) =====================
scene({s:6.34,e:8.74,tr:'zoom',cam:[[6.34,1.8,842,322],[6.98,1.86,842,320],[7.42,1,640,540],[7.75,1,640,540],[8.25,1.08,618,520],[9,1.09,618,519]],caps:[{at:6.4,html:`ไม่ควรกินเกิน ${rd('40 มก.')} ?`,cls:'big'}],
 build(sc){g0(sc,680);const HIT=7.75,dx=t=>t<HIT?-860*(1-Math.pow(cl((t-6.95)/(HIT-6.95)),1.1)):-34*Math.exp(-(t-HIT)*5)*Math.abs(Math.sin((t-HIT)*9)),sk=t=>t>HIT?Math.exp(-(t-HIT)*5)*Math.sin((t-HIT)*42):0;
  A(sc,`<rect x="-60" y="752" width="1500" height="120" fill="#2B303B"/><path d="M-60 752H1440" stroke="#59616F" stroke-width="8"/><path d="M-40 806H1440" stroke="#F6C343" stroke-width="10" stroke-dasharray="70 46"/>`,{});
  // far post, then truck, then the bar in front
  A(sc,`<rect x="985" y="400" width="34" height="356" fill="#8A93A3" ${K6}/><rect x="668" y="400" width="26" height="356" fill="#6B7382" ${K6}/>`,{});
  const j=A(sc,jarI(236)+`<g transform="translate(0 62) rotate(-4)">${pill('75 มก.',RED,'#fff',92,330)}</g>`,{x:470,y:430});j.fn=(i,t)=>{const h=cl((t-HIT)/.12);i.X=470+dx(t)-14*h;i.Y=428+(t<HIT?3*Math.sin(t*38):0);i.R=-7*h+4*sk(t)};
  const wh=(x)=>`<g transform="translate(${x} 716)"><circle r="46" fill="#1B1E25" ${K6}/><circle r="20" fill="#C9D2DE"/><g class="wh"><path d="M-17 0H17M0 -17V17" stroke="${INK}" stroke-width="6"/></g></g>`;
  A(sc,`<g ${SH}><rect x="300" y="640" width="352" height="46" rx="8" fill="#33405A" ${K6}/><path d="M300 640V586H318V640" fill="#33405A" ${K6}/><path d="M652 690V528Q652 506 674 506H772Q790 506 798 522L828 588Q872 594 872 630V690Z" fill="${BLU}" ${K6}/><path d="M700 534H762Q770 534 774 542L796 590H700Z" fill="#CFE6FF" ${K6}/><rect x="846" y="620" width="22" height="24" rx="6" fill="#FFE27A" ${K6}/></g>${wh(388)}${wh(560)}${wh(776)}`,{}).fn=(i,t)=>{i.X=dx(t);i.Y=t<HIT?2*Math.sin(t*38+1):0;i.inner.querySelectorAll('.wh').forEach(w=>w.setAttribute('transform',`rotate(${dx(t)*1.25})`))};
  let st='';for(let k=0;k<9;k++)st+=`<path d="M${-240+k*62} 28L${-212+k*62} -28H${-181+k*62}L${-209+k*62} 28Z" fill="${INK}"/>`;
  A(sc,`<clipPath id="bm3"><rect x="-215" y="-28" width="430" height="56" rx="10"/></clipPath><g ${SH}><rect x="-215" y="-28" width="430" height="56" rx="10" fill="${GLD}"/></g><g clip-path="url(#bm3)">${st}</g><rect x="-215" y="-28" width="430" height="56" rx="10" fill="none" ${K6}/><g transform="translate(20 -138)" ${SH}><circle r="112" fill="#fff" ${K6}/><circle r="93" fill="none" stroke="${RED}" stroke-width="26"/><text y="20" text-anchor="middle" font-family="K" font-weight="900" font-size="108" fill="${INK}">40</text><text y="58" text-anchor="middle" font-family="K" font-weight="900" font-size="38" fill="${INK}">มก.</text></g>`,{x:822,y:428}).fn=(i,t)=>{i.X=822+9*sk(t);i.R=1.6*sk(t);i.S=1+pop(t,6.62,.1)+pop(t,7.4,.07)};
  burst(sc,612,430,HIT,40,70);
  fade(sc)}});

// ===================== 4 8.74–11.28 look at the back: the real label =====================
const strip2=w=>photo('strip.jpg',w,w*130/420);
scene({s:8.74,e:11.28,tr:'slide',cam:[[8.74,1,540,540],[11.6,1.02,540,535]],caps:[{at:8.8,out:9.62,html:`ลองดู${hy('ด้านหลัง')}`,cls:'big'},{at:9.72,html:`ตัวนี้ให้ซิงค์ ${hy('75 มก.')}`,cls:'big'}],
 build(sc){g0(sc);A(sc,photo('full.jpg',610,610),{x:540,y:478}).fn=(i,t)=>{i.O=1-.72*cl((t-9.55)/.3)};
  A(sc,strip2(930),{x:0,y:0}).fn=(i,t)=>{const k=eOB(cl((t-9.5)/.45));i.O=cl((t-9.5)/.1);i.S=(.3+.7*k)*(1+pop(t,10.36,.03));i.X=688+(540-688)*k;i.Y=463+7*k};
  ring(sc,884,480,104,46,10.36,-3,null,13);fade(sc)}});

// ===================== 5 11.28–14.62 only 20 % is zinc, where did 80 % go? =====================
scene({s:11.28,e:14.62,tr:'zoom',cam:[[11.28,1,540,540],[12.5,1,540,540],[13,1.02,540,540],[15,1.03,540,540]],caps:[{at:11.34,out:12.58,html:`ซิงค์จริง ${hy('20%')}`,cls:'big'},{at:12.68,html:`อีก ${rd('80%')} หายไปไหน?`,cls:'big'}],
 build(sc){g0(sc);A(sc,photo('strip2.jpg',740,740*70/400),{x:540,y:245});ring(sc,418,281,80,24,11.5,-2,null,9);
  const b=A(sc,bar(840),{x:540,y:490});b.fn=(i,t)=>{setBar(i,cl((t-11.6)/.3),0);i.S=1+pop(t,11.9,.05)+pop(t,12.98,.05)};
  A(sc,brk(150,'#DCE6F2')+`<g transform="translate(0 110)">${txt('20%',104,'#E8F0FA',18)}</g>`,{x:204,y:668,at:11.9,an:'pop'});
  A(sc,brk(640,'#FF6A5C')+`<g transform="translate(0 110)">${txt('80%',104,'#FF6A5C',18)}</g>`,{x:624,y:668,at:12.96,an:'pop'});
  [430,620,810].forEach((x,k)=>A(sc,txt('?',170,'#FFC93C',20,58),{x,y:490,at:13.55+k*.12,an:'pop'}).fn=(i,t)=>{i.R=10*Math.sin(t*6+k)});fade(sc)}});

// ===================== 6 14.62–17.24 protein bound to zinc, called glycine =====================
scene({s:14.62,e:17.24,tr:'iris',cam:[[14.62,1,540,540],[17.5,1.04,540,520]],caps:[{at:14.7,out:16.14,html:`คือ${hy('โปรตีน')}ที่จับกับซิงค์`,cls:'big'},{at:16.22,html:`เรียกว่า ${hy('ไกลซีน')}`,cls:'big'}],
 build(sc){g0(sc);[-1,1].forEach(sd=>{A(sc,hug(128,sd),{x:540,y:440}).fn=(i,t)=>{const k=eOB(cl((t-15.4)/.4));i.X=540+sd*(80*(1-k));i.O=1;i.S=1+pop(t,15.78,.05)}});
  A(sc,nug(128),{x:540,y:440}).fn=(i,t)=>{i.S=1+pop(t,15.76,.09)};A(sc,txt('ซิงค์',82,'#fff',17,28),{x:540,y:440});
  [-1,1].forEach(sd=>{A(sc,txt('โปรตีน',78,'#FFC46B',16),{x:540+sd*270,y:680,at:14.95,an:'pop',out:16.24});A(sc,pill('ไกลซีน',ORG,'#fff',70,310),{x:540+sd*270,y:680,at:16.4+(sd>0?.1:0),an:'stamp'})});
  burst(sc,540,440,15.78,165,55);fade(sc)}});

// ===================== 7 17.24–20.12 80 % is all protein · because zinc is a metal =====================
scene({s:17.24,e:20.12,tr:'slide',cam:[[17.24,1,540,540],[18.8,1.02,540,540],[18.95,1,540,540],[20.4,1.05,540,470]],caps:[{at:17.3,out:18.84,html:`${hy('80%')} คือโปรตีนทั้งหมด`,cls:'big'},{at:18.96,html:`เพราะซิงค์คือ ${rd('สังกะสี')}`,cls:'big'}],
 build(sc){const O=18.86;g0(sc);const b=A(sc,bar(840),{x:540,y:440,out:O});b.fn=(i,t)=>{setBar(i,1,cl((t-17.55)/.35));i.S=1+pop(t,17.6,.06)};
  A(sc,txt('โปรตีน',120,'#fff',22,42),{x:624,y:440,at:18.2,an:'stamp',out:O});
  A(sc,brk(150,'#DCE6F2')+`<g transform="translate(0 100)">${txt('20%',84,'#E8F0FA',16)}</g>`,{x:204,y:618,out:O});A(sc,brk(640,ORG)+`<g transform="translate(0 100)">${txt('80%',110,'#FFC46B',18)}</g>`,{x:624,y:618,at:17.4,an:'pop',out:O});
  A(sc,`<image href="roof.jpg" x="-640" y="-584" width="1280" height="1167"/>`,{x:540,y:420,at:18.9,an:'fade'}).fn=(i,t)=>{i.S=1+.07*cl((t-18.9)/1.4)};
  A(sc,pill('หลังคาสังกะสี',CRM,INK,72,520),{x:540,y:255,at:19.5,an:'stamp',r:-2});fade(sc)}});

// ===================== 8 20.12–22.36 on its own = eating metal =====================
scene({s:20.12,e:22.36,tr:'zoom',cam:[[20.12,1,540,540],[22.7,1.04,540,530]],caps:[{at:20.18,out:20.88,html:`ถ้ากิน${hy('เดี่ยวๆ')}`,cls:'big'},{at:20.96,html:`เหมือนกิน${rd('สังกะสี')}`,cls:'big'}],
 build(sc){g0(sc);A(sc,`<g ${SH}><circle r="262" fill="#F4F6FA" ${K6}/><circle r="196" fill="#E4E8EF" stroke="#C9D0DB" stroke-width="5"/></g>`,{x:400,y:490});
  A(sc,sheet(330),{x:400,y:488,r:-8}).fn=(i,t)=>{const k=cl((t-20.2)/.3);i.Y=480-420*(1-k*k);i.S=1+pop(t,20.5,.12)};
  A(sc,`<path d="M0 -170V190M-34 -170V-90Q-34 -50 0 -50Q34 -50 34 -90V-170" stroke="${INK}" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -170V190M-34 -170V-90Q-34 -50 0 -50Q34 -50 34 -90V-170" stroke="#DDE3EC" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:86,y:490});
  A(sc,person({shirt:BLUE,mood:'sad'}),{x:850,y:785,s:1.18}).fn=(i,t)=>{i.R=t>21.5?2.5*Math.sin(t*22)*Math.exp(-(t-21.5)*2.5):0};
  A(sc,txt('?!',150,'#FF6A5C',20),{x:975,y:262,at:21.5,an:'stamp',r:8});fade(sc)}});

// ===================== 9 22.36–26.62 the body lets it in only with a carrier =====================
const WX=600;
scene({s:22.36,e:26.62,tr:'slide',cam:[[22.36,1,540,540],[27,1,540,540]],caps:[{at:22.42,out:23.86,html:`ร่างกาย${rd('ดูดซึมไม่ค่อยดี')}`,size:92},{at:23.96,out:25.12,html:`เลยต้องจับกับ${hy('โปรตีน')}`,size:92},{at:25.22,html:`ให้โปรตีน${tl('พาเข้าไป')}`,cls:'big'}],
 build(sc){A(sc,`<rect x="${WX}" y="-200" width="900" height="1500" fill="#C2454C" opacity=".32"/>`,{});
  const cell=(y,h)=>`<rect x="-55" y="${y}" width="110" height="${h}" rx="34" fill="#F2A59B" ${K6}/><circle cx="6" cy="${y+h/2}" r="17" fill="#C9625C"/>`;
  A(sc,`<g ${SH}>${[-420,-300,-180].map(y=>cell(y-60,114)).join('')}</g>`,{x:WX,y:480}).fn=(i,t)=>{i.Y=480-46*eIO(cl((t-25.1)/.3))};
  A(sc,`<g ${SH}>${[180,300,420].map(y=>cell(y-54,114)).join('')}</g>`,{x:WX,y:480}).fn=(i,t)=>{i.Y=480+46*eIO(cl((t-25.1)/.3))};
  A(sc,`<g ${SH}>${cell(-117,114)}${cell(3,114)}</g>`,{x:WX,y:480}).fn=(i,t)=>{const k=eIO(cl((t-25.1)/.3));i.O=1-k;i.S=1-.3*k};
  A(sc,pill('ร่างกาย',CRM,INK,58,270),{x:815,y:225});
  // alone: bounce back
  [[410,22.6],[540,22.95],[480,23.3]].forEach(([y,t0],n)=>{const a=A(sc,nug(62),{x:0,y,out:24.0});a.fn=(i,t)=>{const q=(t-t0)/.42;i.X=q<1?-80+(WX-125+80)*Math.max(0,q):WX-125-(230+70*n)*eOC(cl((t-t0-.42)/.6));i.Y=y+(q>1?(n-1)*70*eOC(cl((t-t0-.42)/.6)):0);i.R=q*120}});
  A(sc,cross(),{x:WX-20,y:480,at:23.4,an:'stamp',out:24.0,s:1.5});
  // with protein: grabbed, then carried through
  [[25.12,0],[25.5,1],[25.88,2]].forEach(([t0,n])=>{const xs=[400,190,330][n],ys=[480,330,680][n];
   [-1,1].forEach(sd=>{A(sc,hug(47,sd),{x:xs,y:ys,at:24.3,an:'fade'}).fn=(i,t)=>{mv(i,t);i.X+=sd*110*(1-eOB(cl((t-24.45-n*.08)/.35)))}});A(sc,nug(47),{x:xs,y:ys,at:24.02,an:'pop'}).fn=mv;
   function mv(i,t){const k=eIO(cl((t-t0)/.7));i.X=xs+([890,890,790][n]-xs)*k;i.Y=ys+([385,690,540][n]-ys)*k*k+(480-ys)*Math.sin(Math.PI*k)*.9;i.S=1+pop(t,24.8+n*.08,.1)}});
  A(sc,chk(50),{x:1012,y:225,at:26.2,an:'stamp'});fade(sc)}});

// ===================== 10 26.62–31.02 so that is why 75 mg: 75 × 20 % = 15 =====================
scene({s:26.62,e:31.02,tr:'iris',cam:[[26.62,1,540,540],[31.4,1.02,540,540]],caps:[{at:26.7,out:29.5,html:`ทำไมต้องให้มา ${hy('75 มก.')}`,size:92},{at:29.6,html:`เพราะ ${hy('80%')} ไม่ใช่ซิงค์`,cls:'big'}],
 build(sc){g0(sc);A(sc,photo('lid.jpg',270,270),{x:235,y:310});
  A(sc,big('75 มก.',170),{x:710,y:360,at:26.75,an:'pop'}).fn=(i,t)=>{i.S=1+pop(t,28.55,.12)};
  A(sc,bar(840),{x:540,y:615}).fn=(i,t)=>{setBar(i,1,1);i.S=1+pop(t,27.9,.03)};
  A(sc,`<g ${SH}><rect x="-336" y="-126" width="672" height="252" rx="0" fill="none"/></g>${txt('ไม่ใช่ซิงค์',116,'#fff',22,40)}`,{x:624,y:615,at:30.3,an:'stamp'});
  A(sc,`<g transform="translate(0 0)">${pill('ซิงค์จริง 15',CRM,INK,56,340)}</g>`,{x:262,y:776,at:30.72,an:'pop'});A(sc,`<path d="M0 0V-30" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`,{x:204,y:738,at:30.72,an:'fade'});fade(sc)}});

// ===================== 11 31.02–34.6 the 80 % carries the 20 % into the body =====================
scene({s:31.02,e:34.9,tr:'slide',cam:[[31.02,1,540,540],[35,1.03,540,530]],caps:[{at:31.1,out:32.02,html:`แต่คือ${hy('โปรตีน')}`,cls:'big'},{at:32.1,out:33.04,html:`พาซิงค์อีก ${hy('20%')}`,cls:'big'},{at:33.12,html:`${tl('เข้าสู่ร่างกาย')}`,cls:'big'}],
 build(sc){g0(sc);A(sc,jarI(250),{x:200,y:530});
  A(sc,person({shirt:TEAL,mood:'happy',armL:'up',armR:'up'}),{x:858,y:795,s:1.22}).fn=(i,t)=>{i.S=1.22*(1+pop(t,33.2,.04))};
  for(let n=0;n<7;n++){const t0=31.2+n*.42;A(sc,unit(40),{x:0,y:0}).fn=(i,t)=>{const k=cl((t-t0)/1.15);i.X=300+(850-300)*k;i.Y=430-210*Math.sin(Math.PI*k)+60*k;i.S=k>.82?1-(k-.82)/.18*.7:cl(k*8);i.O=k<=0||k>=1?0:1;i.R=k*40}}
  A(sc,txt('โปรตีน',72,'#FFC46B',15),{x:522,y:462,at:31.36,an:'pop'});A(sc,`<path d="M-100 0H100M68 -30L104 0L68 30" stroke="#FFC46B" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:522,y:512,at:31.5,an:'fade'});
  A(sc,txt('พาซิงค์',68,'#fff',14),{x:522,y:606,at:31.95,an:'pop'});A(sc,big('20%',168),{x:522,y:752,at:32.5,an:'stamp'}).fn=(i,t)=>{i.S=1+pop(t,32.62,.1)};
  A(sc,chk(56),{x:952,y:655,at:33.35,an:'stamp'});fade(sc)}});
