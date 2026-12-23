scene({s:0,e:5.36,cam:[[0,1,540,540],[5.36,1,540,540]],
 caps:[{at:-1,out:3.2,html:`กดวันนี้ ${hy('รับคูปอง!')}`,cls:'big'},{at:3.26,out:4.2,html:`ซิงค์ ${hy('iCAP')}`,cls:'big'},{at:4.24,html:`ตัวใหม่ของ <span class="hy">INZENT</span>`}],
 build(sc){
  const Y=430,LX=330,RX=750,PX=priceOff[0],PY=Y+priceOff[1]+4;
  A(sc,photo('c229.jpg',CW,CH,14),{x:LX,y:Y,at:-1});
  A(sc,photo('c183.jpg',CW,CH,14),{x:RX,y:Y,at:-1});
  const rg=A(sc,`<ellipse rx="${104*CW/400}" ry="${42*CW/400}" fill="none" stroke="${RED}" stroke-width="10" transform="rotate(-3)"/>`,{x:RX+PX,y:PY,at:-1});rg.fn=(it,t)=>{it.S=1+0.05*Math.sin(t*7)};
  const ar=A(sc,`<g style="filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))"><path d="M-130 -30H30V-66L130 0L30 66V30H-130Z" fill="${RED}" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><text x="-45" y="13" text-anchor="middle" font-family="K" font-weight="900" font-size="38" fill="#fff">ลดลง</text></g>`,{x:540,y:Y+40,at:-1});ar.fn=(it,t)=>{it.X=530+Math.max(0,Math.sin(t*5))*12};
  FLASH.push(1.52);
 }});

