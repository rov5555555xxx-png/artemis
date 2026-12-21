// option 4: zoomed REAL price rows from the screenshots
scene({s:0,e:5.36,cam:[[0,1,540,490],[5.36,1.04,560,500]],caps:CAPS1,build(sc){
 const PW=520,PH=PW*68/186;
 A(sc,`<circle r="200" fill="rgba(255,226,170,.15)"/>`,{x:210,y:560,at:-1,pulse:3});
 A(sc,jar(220),{x:210,y:790,at:-1,float:.3});
 const a=A(sc,photo('c229_price.png',PW,PH,14),{x:650,y:285,at:-1,r:-2});a.fn=(it,t)=>{it.O=.9};
 A(sc,strike(470),{x:650,y:291,at:-1});
 A(sc,`<text text-anchor="middle" font-family="K" font-weight="800" font-size="34" fill="#C9CED8">ราคาเดิม</text>`,{x:650,y:166,at:-1});
 const ar=A(sc,bigArrow(110),{x:650,y:500,at:-1});ar.fn=(it,t)=>{it.Y=495+Math.abs(Math.sin(t*4))*14};
 const b=A(sc,photo('c183_price.png',PW,PH,14),{x:650,y:650,at:-1,r:1});b.fn=(it,t)=>{it.S=1+0.035*Math.max(0,Math.sin(t*5))};
 ring(sc,650,650,282,112,-1,-2);
 A(sc,badge31(),{x:210,y:250,at:1.5,an:'stamp',pulse:6,s:.85});
 FLASH.push(1.52);
}});
