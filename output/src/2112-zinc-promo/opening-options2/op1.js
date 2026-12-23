scene({s:0,e:5.36,cam:[[0,1,540,540],[5.36,1,540,540]],
 caps:[{at:-1,out:3.2,html:`กดวันนี้ ${hy('รับคูปอง!')}`,cls:'big'},{at:3.26,out:4.2,html:`ซิงค์ ${hy('iCAP')}`,cls:'big'},{at:4.24,html:`ตัวใหม่ของ <span class="hy">INZENT</span>`}],
 build(sc){
  const Y=430,LX=330,RX=750,PX=priceOff[0],PY=Y+priceOff[1]+4;
  A(sc,photo('c229.jpg',CW,CH,14),{x:LX,y:Y,at:-1});
  A(sc,photo('c183.jpg',CW,CH,14),{x:RX,y:Y,at:-1});
  const rg=A(sc,`<ellipse rx="${104*CW/400}" ry="${42*CW/400}" fill="none" stroke="${RED}" stroke-width="10" transform="rotate(-3)"/>`,{x:RX+PX,y:PY,at:-1});rg.fn=(it,t)=>{it.S=1+0.05*Math.sin(t*7)};
  A(sc,`<ellipse rx="${100*CW/400}" ry="${40*CW/400}" fill="none" stroke="#8C93A0" stroke-width="8" transform="rotate(-3)"/>`,{x:LX+PX,y:PY,at:-1});
  const ar=A(sc,`<path class="drw" d="M${LX+PX} ${PY+44}C${LX+PX} 800 ${RX+PX} 800 ${RX+PX} ${PY+50}" stroke="${RED}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M${RX+PX} ${PY+46}l-30 40M${RX+PX} ${PY+46}l32 36" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>`,{at:-1});
  A(sc,chip('ลดลง!',RED,'#fff',34),{x:(LX+RX)/2+PX,y:782,at:-1,pulse:7});
  FLASH.push(1.52);
 }});

