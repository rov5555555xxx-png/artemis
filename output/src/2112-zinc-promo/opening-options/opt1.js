// option 1: big drawn price labels
scene({s:0,e:5.36,cam:[[0,1,540,490],[5.36,1.04,540,500]],caps:CAPS1,build(sc){
 A(sc,`<circle r="210" fill="rgba(255,226,170,.15)"/>`,{x:290,y:580,at:-1,pulse:3});
 const j=A(sc,jar(250),{x:290,y:790,at:-1});j.fn=(it,t)=>{it.S=1+0.025*Math.sin(t*5)};
 const a=A(sc,priceBox('ราคาปกติ','฿229','#3A3F4B','#C9CED8',420),{x:730,y:240,at:-1});
 A(sc,strike(330),{x:730,y:262,at:-1});
 const ar=A(sc,bigArrow(120),{x:730,y:480,at:-1});ar.fn=(it,t)=>{it.Y=470+Math.abs(Math.sin(t*4))*14};
 const b=A(sc,priceBox('ราคาตอนนี้','฿183',GLD,'#B3261E',440),{x:730,y:620,at:-1});b.fn=(it,t)=>{it.S=1+0.04*Math.max(0,Math.sin(t*5))};
 A(sc,badge31(),{x:290,y:250,at:1.5,an:'stamp',pulse:6,s:.9});
 A(sc,chip('iCAP ใหม่',RED,'#fff',30),{x:290,y:560,at:3.35,an:'stamp'});
 FLASH.push(1.52);
}});
