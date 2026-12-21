// option 3: price stairs (bars)
scene({s:0,e:5.36,cam:[[0,1,540,490],[5.36,1.04,540,500]],caps:CAPS1,build(sc){
 const B=[[290,'฿229','#4A505E','#C9CED8',420],[590,'฿183',GLD,'#B3261E',336]];
 B.forEach(([x,t,c,f,h],i)=>{A(sc,`<g ${SH}><rect x="-110" y="${-h}" width="220" height="${h}" rx="20" fill="${c}" stroke="${INK}" stroke-width="8"/><text y="${-h-26}" text-anchor="middle" font-family="K" font-weight="900" font-size="${i?100:84}" fill="${i?GLD:'#C9CED8'}" stroke="${INK}" stroke-width="10" paint-order="stroke">${t}</text></g>`,{x,y:760,at:-1})});
 A(sc,strike(200),{x:290,y:300,at:-1});
 A(sc,`<text y="0" text-anchor="middle" font-family="K" font-weight="800" font-size="36" fill="#fff">ราคาเดิม</text>`,{x:290,y:720,at:-1});
 A(sc,`<text y="0" text-anchor="middle" font-family="K" font-weight="800" font-size="36" fill="${INK}">ตอนนี้</text>`,{x:590,y:720,at:-1});
 const ar=A(sc,`<path d="M0 0Q120 -40 190 60" stroke="${RED}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M190 60l-12 -54M190 60l-52 -24" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>`,{x:350,y:240,at:-1});ar.fn=(it,t)=>{it.Y=240+Math.sin(t*4)*6};
 A(sc,jar(200),{x:880,y:780,at:-1,float:.4});
 A(sc,badge31(),{x:860,y:300,at:1.5,an:'stamp',pulse:6,s:.85});
 FLASH.push(1.52);
}});
