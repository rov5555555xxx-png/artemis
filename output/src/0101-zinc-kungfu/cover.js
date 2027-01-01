scene({s:0,e:9,cam:[[0,1,540,540]],caps:[],build(sc){
 A(sc,`<circle cx="540" cy="600" r="430" fill="rgba(246,195,67,.14)" style="filter:blur(34px)"/><circle cx="540" cy="610" r="375" fill="#B98A35" opacity=".7"/><circle cx="540" cy="610" r="355" fill="none" stroke="#FFE2A0" stroke-width="4" opacity=".4"/><rect x="-10" y="944" width="1100" height="200" fill="#3A2A20"/><path d="M0 944H1080" stroke="#8A6234" stroke-width="7"/><path d="M0 1000H1080" stroke="#241912" stroke-width="5"/>`,{});
 const P=POSE.palm,x=300,s=.9,y=958,p=hW(x,y,s,P,'hr');
 A(sc,HX(x,y,s,P,{kf:1,t:.5,m:'shock',hands:'palm'}),{});
 A(sc,puff(p[0]+96,p[1]-34,30,1)+puff(p[0]+128,p[1]+30,38,1)+`<g fill="none" stroke-linecap="round">`+['#23283B','#E3E8F0'].map((c,i)=>`<g stroke="${c}" stroke-width="${i?10:20}">`+[-62,0,58].map(d=>`<path d="M${p[0]+66} ${p[1]+d}q34 -14 66 0t50 -4q26 -26 4 -40q-20 -4 -20 14"/>`).join('')+'</g>').join('')+'</g>'+T3(p[0]+30,p[1]+84,1,wdrop(20)),{});
 A(sc,`<circle r="190" fill="rgba(255,226,122,.45)" style="filter:blur(30px)"/>`+jarI(200),{x:846,y:770});
 const tt=(t,fs,c,y)=>`<text x="540" y="${y}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${c}" stroke="#14161C" stroke-width="30" paint-order="stroke" stroke-linejoin="round" style="filter:drop-shadow(0 8px 0 rgba(0,0,0,.55))">${t}</text>`;
 A(sc,tt('ปล่อยน้ำจน',108,'#fff',390)+tt('ออกแต่ลม?',146,'#FFD04A',522),{});
}});
