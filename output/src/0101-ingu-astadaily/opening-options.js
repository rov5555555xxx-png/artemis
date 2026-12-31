// ===== INGU AstaDaily, 30-minute coupon + vitamin E 2 forms + Atacama astaxanthin 01/01/27 (29.2 s) =====
let PP=0;function photo(src,w,h){const id='ph'+(PP++);return `<rect x="${-w/2-10}" y="${-h/2-10}" width="${w+20}" height="${h+20}" rx="28" fill="#fff" style="filter:drop-shadow(0 18px 26px rgba(0,0,0,.55))"/><clipPath id="${id}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="20"/></clipPath><image href="${src}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`}
const pop=(t,t0,a)=>{const k=(t-t0+.06)/.5;return k<=0||k>=1?0:a*.75*Math.sin(Math.PI*k)**2};
const g0=(sc,x,y,r)=>glow(sc,x||540,y||470,r||400,'rgba(120,150,190,.22)');
const SS=(t,a,b)=>{const n=cl((t-a)/(b-a));return n*n*n*(n*(n*6-15)+10)},CR='#C8102E',GOLD='#FFD766',lerp=(a,b,k)=>a+(b-a)*k;
const im=(src,w,ar,st)=>`<image href="${src}" x="${-w/2}" y="${-w*ar/2}" width="${w}" height="${w*ar}" style="filter:drop-shadow(0 0 2px rgba(255,255,255,.55)) drop-shadow(0 20px 24px rgba(0,0,0,.6));${st||''}"/>`;
const box=h=>im('box.png',h*900/2050,2050/900),blis=h=>im('blister.png',h*900/1720,1720/900),cap=w=>im('cap.png',w,700/1100);
const tx=(t,fs,c,y,x)=>`<text x="${x||0}" y="${y||0}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${c}">${t}</text>`;
let DR=0;const drop=(r,t,fs)=>{const id='dr'+DR++;return `<radialGradient id="${id}" cx=".36" cy=".5" r=".72"><stop offset="0" stop-color="#FFF0B0"/><stop offset=".42" stop-color="#FFC83A"/><stop offset="1" stop-color="#D98504"/></radialGradient><path d="M0 ${-r*1.55}C${r*.34} ${-r*.95} ${r} ${-r*.42} ${r} ${r*.16}A${r} ${r} 0 0 1 ${-r} ${r*.16}C${-r} ${-r*.42} ${-r*.34} ${-r*.95} 0 ${-r*1.55}Z" fill="url(#${id})" style="filter:drop-shadow(0 14px 16px rgba(0,0,0,.45))"/><path d="M${-r*.62} ${r*.2}C${-r*.62} ${-r*.12} ${-r*.42} ${-r*.4} ${-r*.24} ${-r*.62}" stroke="#fff" stroke-width="${r*.12}" fill="none" stroke-linecap="round" opacity=".8"/>${t?tx(t,fs||r*1.05,'#7A3E00',r*.52):''}`};
// coupon ticket with a live countdown
const ticket=w=>{const h=w*.62,n=h*.11;return `<g style="filter:drop-shadow(0 18px 20px rgba(0,0,0,.55))"><path d="M${-w/2+30} ${-h/2}H${w/2-30}Q${w/2} ${-h/2} ${w/2} ${-h/2+30}V${-n}A${n} ${n} 0 0 0 ${w/2} ${n}V${h/2-30}Q${w/2} ${h/2} ${w/2-30} ${h/2}H${-w/2+30}Q${-w/2} ${h/2} ${-w/2} ${h/2-30}V${n}A${n} ${n} 0 0 0 ${-w/2} ${-n}V${-h/2+30}Q${-w/2} ${-h/2} ${-w/2+30} ${-h/2}Z" fill="#FFF6E0"/></g><path d="M${-w/2+n+16} ${-h*.13}H${w/2-n-16}" stroke="${CR}" stroke-width="6" stroke-dasharray="16 14" opacity=".55"/>${tx('คูปอง',w*.185,CR,-h*.21)}<text class="tm" y="${h*.23}" text-anchor="middle" font-family="K" font-weight="900" font-size="${w*.29}" fill="#1B1E25">30:00</text>${tx('นาที',w*.105,CR,h*.41)}`};
const tick=(i,s)=>{const v=Math.max(0,1800-s),m=Math.floor(v/60),q=Math.floor(v%60);i.inner.querySelector('.tm').textContent=String(m).padStart(2,'0')+':'+String(q).padStart(2,'0')};
const ptag=(t,bg,fg,w,fs)=>`<g ${SH}><rect x="${-w/2}" y="${-fs*.82}" width="${w}" height="${fs*1.64}" rx="${fs*.34}" fill="${bg}" stroke="#fff" stroke-width="7"/></g>${tx(t,fs,fg,fs*.36)}`;
const plainJar=w=>{const h=w*1.5;return `<g ${SH}><rect x="${-w*.36}" y="${-h/2}" width="${w*.72}" height="${h*.17}" rx="14" fill="#C9D0DA"/><path d="M${-w*.32} ${-h*.33}H${w*.32}Q${w/2} ${-h*.27} ${w/2} ${-h*.14}V${h*.43}Q${w/2} ${h/2} ${w*.42} ${h/2}H${-w*.42}Q${-w/2} ${h/2} ${-w/2} ${h*.43}V${-h*.14}Q${-w/2} ${-h*.27} ${-w*.32} ${-h*.33}Z" fill="#F2F4F8"/></g><rect x="${-w/2}" y="${-h*.1}" width="${w}" height="${h*.46}" fill="#D9DEE7"/>`};
// algae cell: green when calm, red granules appear under stress (k 0..1)
let CE=0;const CP=[...Array(46)].map((_,i)=>{const r=Math.sqrt((i+.5)/46)*.8,a=i*2.39996;return [r*Math.cos(a),r*Math.sin(a),.085+.05*((i*37)%10)/10,Math.abs(Math.sin(i*12.9898)*43758.5453)%1*.96]});
const cell=r=>{const id='ce'+CE++;return `<radialGradient id="${id}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#C9F29A"/><stop offset=".6" stop-color="#5DB74A"/><stop offset="1" stop-color="#2C7A35"/></radialGradient><radialGradient id="${id}r" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#FF8A7A"/><stop offset=".55" stop-color="#DB1F33"/><stop offset="1" stop-color="#7E0A1C"/></radialGradient><circle r="${r*1.1}" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.75)" stroke-width="${r*.045}"/><circle r="${r}" fill="url(#${id})"/><circle class="rd1" r="${r}" fill="url(#${id}r)" opacity="0"/><g class="gr">${CP.map(([x,y,q])=>`<circle cx="${x*r}" cy="${y*r}" r="${q*r}" fill="#FF5A4C" stroke="#8E0E20" stroke-width="${r*.016}" opacity="0"/>`).join('')}</g><path d="M${-r*.66} ${-r*.3}A${r*.74} ${r*.74} 0 0 1 ${-r*.2} ${-r*.7}" stroke="#fff" stroke-width="${r*.09}" fill="none" stroke-linecap="round" opacity=".75"/>`};
const setCell=(i,k,n)=>{i.inner.querySelector('.rd1').setAttribute('opacity',k);i.inner.querySelectorAll('.gr circle').forEach((c,j)=>c.setAttribute('opacity',cl((n-CP[j][3])*8)))};
const phone=(w,price,bg)=>{const h=w*1.72;return `<g ${SH}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="34" fill="#0F1116" stroke="#D5DAE3" stroke-width="8"/></g><rect x="${-w/2+16}" y="${-h/2+16}" width="${w-32}" height="${h-32}" rx="20" fill="#fff"/><g transform="translate(0 ${-h*.17})"><image href="box.png" x="${-h*.105}" y="${-h*.24}" width="${h*.21}" height="${h*.48}"/></g><rect x="${-w/2+16}" y="${h*.13}" width="${w-32}" height="${h*.17}" fill="${bg}"/>${tx(price,w*.25,'#fff',h*.25)}<rect x="${-w*.36}" y="${h*.345}" width="${w*.72}" height="${h*.09}" rx="${h*.045}" fill="#FF2D55"/>${tx('ซื้อเลย',w*.115,'#fff',h*.407)}`};
const redGlow=sc=>{glow(sc,540,470,420,'rgba(214,30,56,.26)')};

// the user's own shop page (source crop y 100–1235 of the 1080-wide screenshot). q 0 = whole page, q 1 = full width on the price band
const RG=(c,cx,cy,rx,ry)=>`<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${GOLD}" stroke-width="11" stroke-linecap="round" transform="rotate(-2 ${cx} ${cy})"/>`;
// shop page, big and STILL: product + price are both readable from frame 0, no zoom (t0 = ring start)
let SP=0;const shop=(sc,t0,label,t1=t0+.35)=>{const id='sp'+SP++,z=.66,Y0=240,W=1080*z,H=976*z,cy=490,X=x=>540+(x-540)*z,Y=y=>cy-H/2+(y-Y0)*z;
 A(sc,`<rect x="${-W/2-8}" y="${-H/2-8}" width="${W+16}" height="${H+16}" rx="28" fill="#fff" style="filter:drop-shadow(0 18px 26px rgba(0,0,0,.55))"/><clipPath id="${id}"><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="22"/></clipPath><g clip-path="url(#${id})"><image href="shop.jpg" x="${-W/2}" y="${-H/2-Y0*z}" width="${W}" height="${1655*z}"/></g>`,{x:540,y:cy});
 A(sc,ptag(`แอสตาแซนธิน IN*U`,CR,'#fff',560,58),{x:540,y:cy-H/2-22});
 A(sc,`<ellipse class="drw" rx="${226*z}" ry="${56*z}" fill="none" stroke="${GOLD}" stroke-width="9" stroke-linecap="round"/>`,{x:X(246),y:Y(1117)}).fn=(i,t)=>{const g=SS(t,t0,t0+.5),d=i.inner.querySelector('.drw');d.style.opacity=g>0?1:0;drawOn(i.inner,g)};
 A(sc,`<g ${SH}><path d="M0 -70V-10M-34 -40L0 -4L34 -40" stroke="${RED}" stroke-width="23" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(86 -112)">${ptag(label,RED,'#fff',350,60)}</g>`,{x:X(338),y:Y(1088)}).fn=(i,t)=>{const k=SS(t,t1,t1+.4);i.O=k;i.Y=Y(1088)-30*(1-k)+6*Math.sin((t-t0)*6)}};

const OP=+(location.hash.match(/o(\d)/)||[0,1])[1];
const face=(r)=>`<g ${SH}><circle r="${r*1.07}" fill="#fff"/></g><clipPath id="fc"><circle r="${r}"/></clipPath><image href="ing_face.jpg" x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" clip-path="url(#fc)"/><g transform="translate(0 ${r*1.1})">${ptag('ผู้ก่อตั้ง อิงกุ',CR,'#fff',Math.max(250,r*2),Math.max(38,r*.3))}</g>`;
const price=(fs)=>`${tx('490.-',fs*.42,'#AEB6C4',-fs*.92)}<path d="M${-fs*.5} ${-fs*.98}L${fs*.5} ${-fs*1.14}" stroke="${RED}" stroke-width="${fs*.04}" stroke-linecap="round"/><g ${SH}>${tx('366',fs,GOLD,0)}</g>${tx('บาท',fs*.36,'#fff',fs*.42)}`;
const page=(h)=>{const w=h*1080/1655;return `<rect x="${-w/2-8}" y="${-h/2-8}" width="${w+16}" height="${h+16}" rx="28" fill="#fff" style="filter:drop-shadow(0 18px 26px rgba(0,0,0,.55))"/><clipPath id="pgc"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="22"/></clipPath><image href="shop.jpg" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" clip-path="url(#pgc)"/>`};
scene({s:0,e:2.74,cam:[[0,1,540,540]],caps:[{at:-1,out:1.62,html:`คูปอง ${hy('30 นาที')} มาแล้ว!`,cls:'big'},{at:1.7,html:`แอสตา ${rd('IN*U')}`,cls:'big'}],
 build(sc){redGlow(sc);
 if(OP==1){A(sc,box(600),{x:258,y:478});A(sc,blis(400),{x:478,y:580});A(sc,price(200),{x:800,y:680});A(sc,face(118),{x:800,y:232})}
 if(OP==2){A(sc,page(660),{x:544,y:478});A(sc,box(470),{x:186,y:530});A(sc,price(122),{x:894,y:690});A(sc,face(104),{x:894,y:290})}
 if(OP==3){const z=.72,W=1080*z,H=640;
  A(sc,`<rect x="${-W/2-8}" y="${-H/2-8}" width="${W+16}" height="${H+16}" rx="28" fill="#fff" style="filter:drop-shadow(0 18px 26px rgba(0,0,0,.55))"/><clipPath id="o3"><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="22"/></clipPath><image href="shop.jpg" x="${-W/2}" y="${-H/2-262*z}" width="${W}" height="${1655*z}" clip-path="url(#o3)"/>`,{x:540,y:458});
  A(sc,`<g ${SH}><rect x="-389" y="-92" width="778" height="184" rx="30" fill="${CR}" stroke="#fff" stroke-width="8"/></g><text x="-345" y="24" font-family="K" font-weight="900" font-size="72" fill="#fff" opacity=".75">490</text><path d="M-352 12L-212 -14" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/><text x="-165" y="56" font-family="K" font-weight="900" font-size="164" fill="${GOLD}">366</text><text x="150" y="44" font-family="K" font-weight="900" font-size="92" fill="#fff">บาท</text>`,{x:540,y:716});A(sc,face(112),{x:838,y:460})}
 if(OP==4){A(sc,face(205),{x:290,y:395});A(sc,box(470),{x:650,y:400});A(sc,blis(330),{x:838,y:470});A(sc,`<g ${SH}><rect x="-330" y="-60" width="660" height="120" rx="60" fill="${GOLD}"/></g><text x="-280" y="26" font-family="K" font-weight="900" font-size="62" fill="#7A6530">490</text><path d="M-288 16L-166 -8" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><text x="-125" y="40" font-family="K" font-weight="900" font-size="112" fill="${CR}">366</text><text x="105" y="34" font-family="K" font-weight="900" font-size="80" fill="${INK}">บาท</text>`,{x:540,y:738})}
 fade(sc)}});

// 2 the real label: ring round "Tocotrienol Tocopherol (Provide Vitamin E 20%)"
scene({s:2.74,e:5.5,tr:'slide',cam:[[0,1,540,540]],caps:[{at:2.8,out:4.42,html:`ราคานี้ได้ ${hy('วิตามินอี')}`,cls:'big'},{at:4.5,html:`ที่เป็น${hy('ตัวคุณภาพ')}`,cls:'big'}],
 build(sc){redGlow(sc);const W=880,H=560,k=W/1100;
  A(sc,`<rect x="${-W/2-10}" y="${-H/2-10}" width="${W+20}" height="${H+20}" rx="28" fill="#fff" style="filter:drop-shadow(0 18px 26px rgba(0,0,0,.55))"/><clipPath id="lb"><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="20"/></clipPath><g clip-path="url(#lb)"><g class="zm"><image href="ing.jpg" width="1100" height="1000"/><rect class="drw" x="46" y="501" width="456" height="127" rx="36" fill="none" stroke="${GOLD}" stroke-width="9" stroke-linecap="round"/></g></g>`,{x:540,y:478}).fn=(i,t)=>{
   const q=SS(t,3.0,4.0),z=lerp(k,1.14,q),fx=lerp(-W/2,-W/2-30*z,q),fy=lerp(-H/2,-H/2-288*z,q);i.inner.querySelector('.zm').setAttribute('transform',`translate(${fx} ${fy}) scale(${z})`);const g=cl((t-3.75)/.5),d=i.inner.querySelector('.drw');drawOn(i.inner,g*g*(3-2*g));d.style.opacity=g>0?1:0};fade(sc)}});

// 3 IN*U first on the left, then linked to the 1,000+ baht jar on the right
scene({s:5.5,e:8.62,tr:'slide',cam:[[0,1,540,540]],caps:[{at:5.56,out:6.7,html:`ที่อยู่ในตัว${rd('ราคาแพงๆ')}`,cls:'big'},{at:6.8,html:`คล้ายตัว${hy('หลักพัน')}เลย`,cls:'big'}],
 build(sc){redGlow(sc);
  A(sc,box(450),{x:236,y:570});A(sc,ptag('IN*U',CR,'#fff',256,64),{x:236,y:284});
  A(sc,`<path class="drw" d="M452 512C500 482 566 482 612 506" stroke="${GOLD}" stroke-width="15" fill="none" stroke-linecap="round"/>`,{x:0,y:0}).fn=(i,t)=>{const k=SS(t,6.1,6.75),d=i.inner.querySelector('.drw');d.style.opacity=k>0?1:0;drawOn(i.inner,k)};
  A(sc,`<path d="M-36 -6L0 0L-2 -37" stroke="${GOLD}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,{x:617,y:510}).fn=(i,t)=>{i.O=SS(t,6.6,6.8)};
  A(sc,plainJar(262),{x:800,y:598}).fn=(i,t)=>{const k=SS(t,6.0,6.6);i.O=k;i.X=800+110*(1-k)};
  A(sc,ptag('หลักพัน',GOLD,INK,330,76),{x:800,y:290}).fn=(i,t)=>{const k=SS(t,6.0,6.6);i.O=k;i.X=800+110*(1-k);i.S=1+pop(t,8.14,.14)};
  A(sc,drop(66,'E'),{x:368,y:606}).fn=(i,t)=>{i.S=1+pop(t,5.95,.14)};
  A(sc,drop(66,'E'),{x:368,y:606}).fn=(i,t)=>{const k=SS(t,6.55,7.3);i.O=k>0?1:0;i.X=lerp(368,800,k);i.Y=lerp(606,644,k)+16*Math.sin(Math.PI*k);i.S=1+.12*k};
  A(sc,tx('คล้ายกัน',50,'#fff',0),{x:534,y:456}).fn=(i,t)=>{const k=SS(t,7.25,7.6);i.O=k;i.S=.8+.2*k};fade(sc)}});

// 4 two forms of vitamin E, then astaxanthin joins
scene({s:8.62,e:11.84,tr:'slide',cam:[[0,1,540,540]],caps:[{at:8.68,out:10.42,html:`วิตามินอี ${hy('2 ฟอร์ม')}`,cls:'big'},{at:10.54,html:`พร้อมด้วย${rd('แอสตาแซนธิน')}`,cls:'big'}],
 build(sc){redGlow(sc);const k=t=>SS(t,10.35,11.05);
  [['โทโคเฟอรอล',-1,8.72],['โทโคไตรอีนอล',1,9.1]].forEach(([n,s,t0])=>{A(sc,drop(150,'E')+`<g transform="translate(0 228)">${ptag(n,'#FFF6E0','#7A3E00',400,58)}</g>`,{x:540+s*225,y:440}).fn=(i,t)=>{const q=SS(t,t0,t0+.55),m=k(t);i.O=q;i.X=lerp(540+s*(225+80*(1-q)),540+s*215,m);i.Y=lerp(440,300,m);i.S=lerp(1,.56,m)}});
  A(sc,`<path d="M-34 0H34M0 -34V34" stroke="#fff" stroke-width="18" stroke-linecap="round"/>`,{x:540,y:440}).fn=(i,t)=>{const m=k(t);i.O=SS(t,9.45,9.8);i.Y=lerp(440,300,m);i.S=lerp(1,.7,m)};
  A(sc,`<radialGradient id="cg"><stop offset="0" stop-color="#FFE9D6" stop-opacity=".95"/><stop offset=".5" stop-color="#FFC9B0" stop-opacity=".55"/><stop offset="1" stop-color="#FF9C86" stop-opacity="0"/></radialGradient><ellipse rx="370" ry="200" fill="url(#cg)"/>`+cap(446),{x:540,y:598}).fn=(i,t)=>{const q=SS(t,10.55,11.2);i.O=q;i.Y=598+80*(1-q);i.R=-12};
  A(sc,ptag('แอสตาแซนธิน',CR,'#fff',480,62),{x:540,y:782}).fn=(i,t)=>{i.O=SS(t,10.95,11.35)};fade(sc)}});

// 5 born and grown in the driest desert
const land=(sc,z0,z1,t0,t1)=>{A(sc,`<image href="des.jpg" x="-540" y="-540" width="1080" height="1080"/>`,{x:540,y:540}).fn=(i,t)=>{i.S=lerp(z0,z1,cl((t-t0)/(t1-t0)))}};
scene({s:11.84,e:14.46,tr:'iris',cam:[[0,1,540,540]],caps:[{at:11.9,out:13.1,html:`เกิดและโตใน${hy('ทะเลทราย')}`,cls:'big'},{at:13.2,html:`ที่${rd('แห้งแล้งที่สุด')}`,cls:'big'}],
 build(sc){land(sc,1.04,1.14,11.4,14.9);
  A(sc,`<circle r="196" fill="#BFE6F5" stroke="#fff" stroke-width="14" style="filter:drop-shadow(0 18px 24px rgba(0,0,0,.45))"/><circle r="188" fill="#7CC4DE" opacity=".5"/>`,{x:540,y:420}).fn=(i,t)=>{const k=SS(t,11.95,12.6);i.O=k;i.S=.5+.5*k};
  A(sc,cell(120),{x:540,y:420}).fn=(i,t)=>{const k=SS(t,12.1,13.3);i.S=.25+.75*k;i.O=cl((t-12.1)/.2);setCell(i,.0,.0);i.R=6*Math.sin(t*1.6)};
  A(sc,ptag('สาหร่ายแอสตา','#fff','#2C7A35',430,58),{x:540,y:680}).fn=(i,t)=>{i.O=SS(t,12.4,12.8)};fade(sc)}});

// 6 where: Atacama, Chile
scene({s:14.46,e:16.36,tr:'zoom',cam:[[0,1,540,540]],caps:[{at:14.52,html:`${hy('อาตากามา')} ประเทศชิลี`,cls:'big'}],
 build(sc){g0(sc);A(sc,`<g ${SH}><path d="${SAMAP}" fill="#59616F" stroke="#1B1E25" stroke-width="1.6"/><path d="${CHILE}" fill="${CR}" stroke="#fff" stroke-width="2.4"/></g>`,{x:0,y:0}).fn=(i,t)=>{const q=SS(t,14.5,15.5),z=lerp(1.02,2.3,q);i.S=z;i.X=lerp(545,430,q)-lerp(0,ATA[0],q)*z;i.Y=lerp(400,500,q)-lerp(-10,ATA[1],q)*z};
  A(sc,`<g ${SH}><path d="M0 0C-16 -34 -56 -62 -56 -104A56 56 0 0 1 56 -104C56 -62 16 -34 0 0Z" fill="${GOLD}" stroke="#fff" stroke-width="8"/><circle cy="-104" r="22" fill="#fff"/></g>`,{x:430,y:500}).fn=(i,t)=>{const k=SS(t,15.0,15.5);i.O=cl((t-15)/.15);i.Y=500-150*(1-k)};
  A(sc,ptag('ทะเลทรายอาตากามา','#FFF6E0',INK,520,54),{x:680,y:300}).fn=(i,t)=>{i.O=SS(t,15.2,15.6)};
  A(sc,ptag('ชิลี',CR,'#fff',190,64),{x:240,y:650}).fn=(i,t)=>{i.O=SS(t,15.6,15.95)};fade(sc)}});

// 7 the harsher it gets, the redder the algae: more of the good stuff
scene({s:16.36,e:20.46,tr:'slide',cam:[[0,1,540,540]],caps:[{at:16.42,out:17.5,html:`อุณหภูมิ${rd('ยิ่งโหดร้าย')}`,cls:'big'},{at:17.58,out:18.66,html:`แอสตา${hy('ยิ่งมีคุณภาพ')}`,cls:'big'},{at:18.76,html:`ยิ่งผลิตสารที่${hy('ให้ประโยชน์')}`,cls:'big'}],
 build(sc){land(sc,1.14,1.2,16,20.6);A(sc,`<rect x="-540" y="-540" width="1080" height="1080" fill="#E2571B"/>`,{x:540,y:540}).fn=(i,t)=>{i.O=.18+.42*SS(t,16.5,18.2)};
  const T=600,B=0;A(sc,`<g ${SH}><rect x="-44" y="-230" width="88" height="400" rx="44" fill="#fff"/><circle cy="190" r="78" fill="#fff"/></g><rect class="hg" x="-20" width="40" rx="20" fill="${CR}"/><circle cy="190" r="56" fill="${CR}"/>${[0,1,2,3,4].map(j=>`<path d="M52 ${-190+j*70}H84" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`).join('')}`,{x:230,y:430}).fn=(i,t)=>{const k=SS(t,16.55,18.1),h=lerp(90,390,k),g=i.inner.querySelector('.hg');g.setAttribute('y',190-h);g.setAttribute('height',h);const o=SS(t,18.7,19.3);i.O=1-o;i.X=230-120*o};
  A(sc,`<g>${[...Array(12)].map((_,j)=>`<path d="M0 -104V-138" transform="rotate(${j*30})" stroke="#FFE08A" stroke-width="15" stroke-linecap="round"/>`).join('')}<circle r="82" fill="#FFD24A" stroke="#fff" stroke-width="8"/></g>`,{x:830,y:300}).fn=(i,t)=>{const m=SS(t,18.7,19.4);i.R=t*22;i.S=.75+.25*SS(t,16.5,18.2)-.25*m;i.X=865+27*m;i.Y=265-11*m};
  A(sc,cell(170),{x:600,y:520}).fn=(i,t)=>{const m=SS(t,18.7,19.4);i.X=lerp(600,540,m);i.Y=lerp(520,480,m);i.S=lerp(1,1.34,m);setCell(i,SS(t,17.1,18.6),.32*SS(t,17.3,18.6)+.85*SS(t,18.8,20.1));i.R=5*Math.sin(t*1.5)};
  fade(sc)}});

// 8 the same page, ring on the price
scene({s:20.46,e:23.36,tr:'slide',cam:[[0,1,540,540]],caps:[{at:20.52,out:21.84,html:`อยากลอง${rd('แอสตา IN*U')}`,cls:'big'},{at:21.92,html:`ในราคาที่${hy('ไม่ใช่ราคาเต็ม')}`,cls:'big'}],
 build(sc){redGlow(sc);shop(sc,21.7,'เหลือ 366.-');fade(sc)}});

// 9 tap here
scene({s:23.36,e:24.6,tr:'slide',cam:[[0,1,540,540]],caps:[{at:23.4,html:`ลองกด${hy('ตรงนี้')}เลยครับ`,cls:'big'}],
 build(sc){redGlow(sc);A(sc,`<g transform="scale(4.6)" style="filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 1px #fff)">${basket()}</g>`,{x:540,y:620}).fn=(i,t)=>{i.S=1+.05*Math.sin((t-23.4)*8)**2};
  A(sc,`<g ${SH}><path d="M0 -190V-40M-74 -104L0 -24L74 -104" stroke="${RED}" stroke-width="44" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,{x:540,y:400}).fn=(i,t)=>{i.Y=400+26*Math.sin((t-23.4)*8)};fade(sc)}});

// 10 everyone sees a different price
scene({s:24.6,e:26.0,tr:'slide',cam:[[0,1,540,540]],caps:[{at:24.66,html:`ราคาแต่ละคน${rd('ไม่เท่ากัน')}`,cls:'big'}],
 build(sc){redGlow(sc);[['฿3XX','#2FA35B',220,24.4],['฿4XX',CR,540,24.7],['฿ ?','#E08A00',860,25.0]].forEach(([p,c,x,t0])=>A(sc,phone(276,p,c),{x,y:470}).fn=(i,t)=>{const k=SS(t,t0,t0+.5);i.O=k;i.Y=470+70*(1-k)});fade(sc)}});

// 11 the coupon again: try pressing
scene({s:26.0,e:29.4,tr:'slide',cam:[[0,1,540,540]],caps:[{at:26.06,out:27.72,html:`คูปองแบรนด์ ${hy('30 นาที')}`,cls:'big'},{at:27.8,html:`ต้อง${rd('ลองกดดู')}ครับ`,cls:'big'}],
 build(sc){redGlow(sc);A(sc,box(660),{x:262,y:490,r:-3});
  A(sc,ticket(530),{x:712,y:420}).fn=(i,t)=>{tick(i,t);i.R=4*Math.sin(t*2.2);i.S=1-.07*Math.exp(-(((t-28.35)/.13)**2))};
  A(sc,`<g ${SH}><rect x="-215" y="-62" width="430" height="124" rx="62" fill="#FF2D55" stroke="#fff" stroke-width="7"/></g>${tx('กดเลย',78,'#fff',28)}`,{x:700,y:720}).fn=(i,t)=>{const k=SS(t,27.6,28.1);i.O=k;i.S=(.85+.15*k)*(1-.08*Math.exp(-(((t-28.35)/.13)**2)))*(1+.03*Math.sin(cl(t-28.7,0,9)*8)**2)};fade(sc)}});
