// option 2: one big real card + crossed 229 tag
scene({s:0,e:5.36,cam:[[0,1,540,490],[5.36,1.04,560,500]],caps:CAPS1,build(sc){
 const W1=420,H1=W1*758/506,[ox,oy]=pOff(W1),X=660,Y=440;
 const c=A(sc,photo('c183.jpg',W1,H1,14),{x:X,y:Y,at:-1,r:2});c.fn=(it,t)=>{it.R=2+Math.sin(t*1.8)*0.7};
 const r2=A(sc,`<ellipse rx="112" ry="44" fill="none" stroke="${RED}" stroke-width="11" transform="rotate(-4)"/>`,{x:X+ox,y:Y+oy+8,at:-1});r2.fn=(it,t)=>{it.S=1+0.06*Math.sin(t*7)};
 A(sc,`<g transform="scale(.72)">${priceBox('ราคาเดิม','฿229','#3A3F4B','#C9CED8',380)}</g>`,{x:230,y:260,at:-1,r:-6});
 A(sc,`<g transform="scale(.72)">${strike(300)}</g>`,{x:230,y:276,at:-1,r:-6});
 A(sc,`<path d="M0 0C10 160 60 300 190 380" stroke="${RED}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M190 380l-58 -6M190 380l-26 -52" stroke="${RED}" stroke-width="16" stroke-linecap="round"/>`,{x:240,y:360,at:-1});
 A(sc,badge31(),{x:220,y:560,at:1.5,an:'stamp',pulse:6,s:.85});
 A(sc,chip('ถูกกว่า!',RED,'#fff',32),{x:850,y:150,at:-1,r:8,pulse:8});
 FLASH.push(1.52);
}});
