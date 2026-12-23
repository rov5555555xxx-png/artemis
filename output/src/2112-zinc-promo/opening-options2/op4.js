scene({s:0,e:5.36,cam:[[0,1,540,540],[5.36,1,540,540]],
 caps:[{at:-1,out:3.2,html:`กดวันนี้ ${hy('รับคูปอง!')}`,cls:'big'},{at:3.26,out:4.2,html:`ซิงค์ ${hy('iCAP')}`,cls:'big'},{at:4.24,html:`ตัวใหม่ของ <span class="hy">INZENT</span>`}],
 build(sc){
  const Y=430,LX=330,RX=750,PX=priceOff[0],PY=Y+priceOff[1]+4;
  A(sc,photo('c229.jpg',CW,CH,14),{x:LX,y:Y,at:-1});
  A(sc,photo('c183.jpg',CW,CH,14),{x:RX,y:Y,at:-1});
  const rg=A(sc,`<ellipse rx="${104*CW/400}" ry="${42*CW/400}" fill="none" stroke="${RED}" stroke-width="10" transform="rotate(-3)"/>`,{x:RX+PX,y:PY,at:-1});rg.fn=(it,t)=>{it.S=1+0.05*Math.sin(t*7)};
  A(sc,`<g style="filter:drop-shadow(0 6px 10px rgba(0,0,0,.55))"><path d="M-130 -120L-30 -10L20 -60L120 60" stroke="#fff" stroke-width="40" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-130 -120L-30 -10L20 -60L120 60" stroke="${RED}" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M130 72L130 0M130 72L58 72" stroke="#fff" stroke-width="40" stroke-linecap="round"/><path d="M130 72L130 0M130 72L58 72" stroke="${RED}" stroke-width="26" stroke-linecap="round"/></g>`,{x:540,y:470,at:-1,s:.9});
  A(sc,chip('ราคาลดลง',RED,'#fff',36),{x:540,y:205,at:-1,pulse:7});
  FLASH.push(1.52);
 }});

