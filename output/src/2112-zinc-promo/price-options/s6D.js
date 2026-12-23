// ===================== S6 17.66–22.58 year-end promo, TikTok coupons, prices differ: 229 → 183.20 =====================
scene({s:17.66,e:22.58,tr:'iris',cam:[[17.66,1,540,500],[20.2,1,540,500],[20.5,1,540,540],[22.58,1,540,540]],
 caps:[{at:17.7,out:19.24,html:`โปรโมชั่น${hy('ช็อปส่งท้ายปี')}`},{at:19.28,out:20.9,html:`TikTok <span class="hy">แจกคูปอง</span>ให้`},{at:20.94,html:`ราคาแต่ละคน<span class="rd">ไม่เท่ากัน</span>`}],
 build(sc){
  const ban=A(sc,yearBanner(),{x:540,y:300,at:17.7,an:'drop'});ban.fn=(it,t)=>{const k=eIO(cl((t-20.2)/0.3));it.O=1-k;it.S=1-0.2*k};
  [[200,170,GLD,17.9],[880,160,PRC,18.1],[150,520,'#5EE0C8',18.3],[930,520,GLD,18.5]].forEach(([x,y,c,t0])=>{const fw=A(sc,firework(c),{x,y,at:t0,an:'pop',out:19.3});fw.fn=(it,t)=>{it.S=0.6+0.8*eOC(cl((t-t0)/0.5))}});
  [[330,'#E5483A'],[540,'#6C5CE7'],[750,'#2BB3A3']].forEach(([x,c],i)=>A(sc,giftBox(c),{x,y:600,at:17.85+i*.1,an:'up',out:19.3}));
  // coupons rain
  for(let i=0;i<8;i++){const t0=19.3+i*0.11,x=150+((i*113)%780);const cpn=A(sc,coupon('คูปอง',['฿','%'][i%2],i%2?GLD:PRC,170),{x,y:-100,at:t0,an:'fade',out:20.3});cpn.fn=(it,t)=>{const d=t-t0;it.Y=-100+Math.min(560+((i*71)%160),d*900);it.R=(i%2?1:-1)*(10+d*40)}}
  // the user's real screenshots: 229 card, then 183.20 card with an arrow
  const L=A(sc,photo('c229.jpg',CW,CH,14),{x:330,y:430,at:20.25,an:'left'});L.fn=(it,t)=>{it.O=1-0.25*cl((t-21.0)/0.4)};
  ring(sc,330+priceOff[0],430+priceOff[1]+4,96,38,20.5,-3);
  const R=A(sc,photo('c183.jpg',CW,CH,14),{x:750,y:430,at:20.85,an:'right'});
  A(sc,`<path d="M-90 30Q0 -60 90 30" stroke="${GLD}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M90 30l-44 -4M90 30l-10 -42" stroke="${GLD}" stroke-width="14" stroke-linecap="round"/>`,{x:540,y:200,at:21.0,an:'pop'});
  ring(sc,750+priceOff[0],430+priceOff[1]+4,100,40,21.25,-3);
  arrowTo(sc,750+priceOff[0]+10,430+priceOff[1]-36,21.3,0,null,110);
  A(sc,chip('ถูกกว่า!',RED,'#fff',30),{x:830,y:175,at:21.55,an:'stamp',pulse:8,r:6});
  A(sc,`<g style="filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))"><rect x="-92" y="-40" width="184" height="80" rx="20" fill="${GLD}" stroke="${INK}" stroke-width="6"/><text y="20" text-anchor="middle" font-family="K" font-weight="900" font-size="56" fill="${INK}">฿ ???</text></g>`,{x:750+priceOff[0]+22,y:430+priceOff[1]+4,at:20.85,r:-4});
  A(sc,chip('กดดูราคาของคุณในตะกร้า',RED,'#fff',28),{x:540,y:768,at:21.3,an:'pop'});
 }});

