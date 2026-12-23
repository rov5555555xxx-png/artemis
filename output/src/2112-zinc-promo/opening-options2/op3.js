scene({s:0,e:5.36,cam:[[0,1,540,540],[5.36,1,540,540]],
 caps:[{at:-1,out:3.2,html:`กดวันนี้ ${hy('รับคูปอง!')}`,cls:'big'},{at:3.26,out:4.2,html:`ซิงค์ ${hy('iCAP')}`,cls:'big'},{at:4.24,html:`ตัวใหม่ของ <span class="hy">INZENT</span>`}],
 build(sc){
  const Y=430,LX=330,RX=750,PX=priceOff[0],PY=Y+priceOff[1]+4;
  A(sc,`<g style="filter:grayscale(1) brightness(.8)">${photo('c229.jpg',CW,CH,14)}</g>`,{x:LX,y:Y,at:-1});
  A(sc,`<rect x="${-CW/2-18}" y="${-CH/2-18}" width="${CW+36}" height="${CH+36}" rx="30" fill="none" stroke="${GLD}" stroke-width="10" style="filter:drop-shadow(0 0 18px rgba(246,195,67,.9))"/>`,{x:RX,y:Y,at:-1,pulse:6});
  A(sc,photo('c183.jpg',CW,CH,14),{x:RX,y:Y,at:-1});
  const rg=A(sc,`<ellipse rx="${104*CW/400}" ry="${42*CW/400}" fill="none" stroke="${RED}" stroke-width="10" transform="rotate(-3)"/>`,{x:RX+PX,y:PY,at:-1});rg.fn=(it,t)=>{it.S=1+0.05*Math.sin(t*7)};
  A(sc,`<ellipse rx="${100*CW/400}" ry="${40*CW/400}" fill="none" stroke="#C9CED8" stroke-width="8" transform="rotate(-3)"/>`,{x:LX+PX,y:PY,at:-1});
  const ar=A(sc,`<path d="M-34 -44L14 0L-34 44" stroke="${GLD}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-4 -44L44 0L-4 44" stroke="${GLD}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>`,{x:540,y:Y,at:-1});ar.fn=(it,t)=>{it.X=535+Math.sin(t*6)*8};
  FLASH.push(1.52);
 }});

