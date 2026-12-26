import re
s=open('scenes.js').read();h=s[:s.index("// ===================== 1 0")]
def fn(a,b):i=s.index(a);return s[i:s.index(b,i)]
h+=fn("const STW=770","const HIT=")+fn("function light(","// ===================== 8")
c=r'''
const PILL=(sc,t,fs)=>{const w=Math.min(960,[...t.replace(/[\[\]\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/g,'')].length*fs*.585+90);const m=t.replace(/\[(.*?)\]/g,'<tspan fill="#FFE27A">$1</tspan>');
 return A(sc,`<g ${SH}><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.9}" rx="${fs*.95}" fill="${RED}" ${K6}/></g><text y="${fs*.35}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#fff" xml:space="preserve">${m}</text>`,{x:540,y:972-fs*.95})};
const BIG=(sc,t,fs,y,x)=>A(sc,`<text y="11" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#7A5B2E" stroke="${INK}" stroke-width="24" paint-order="stroke" stroke-linejoin="round">${t}</text><text text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#FFD766" stroke="${INK}" stroke-width="15" paint-order="stroke" stroke-linejoin="round">${t}</text>`,{x:x||540,y});
const WH=(sc,t,fs,y)=>A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#fff" stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round" xml:space="preserve">${t.replace(/\[(.*?)\]/g,'<tspan fill="#FFD766">$1</tspan>')}</text>`,{x:540,y});
const C=(i,f)=>scene({s:i*10,e:i*10+10,cam:[[0,1,540,540],[99,1,540,540]],caps:[],build:f});
// safe frame measured from the user's reference cover: x 112–968, y 268–973 (of 1080)
C(0,sc=>{glow(sc,540,640,300);BIG(sc,'ISO SOY',180,408);A(sc,tub(375),{x:540,y:630});A(sc,s1413(500),{x:540,y:775,r:-3});PILL(sc,'ราคานี้[ไม่มีแล้ว] ?',54)});
C(1,sc=>{glow(sc,540,690,290);WH(sc,'หมดโปรแล้ว',94,364);WH(sc,'[ซื้อดีไหม ?]',124,506);A(sc,tub(325),{x:455,y:694});A(sc,tag('?',ORG,INK,230,140),{x:715,y:695,r:11});PILL(sc,'[ISO SOY] ตอนนี้ราคาเท่าไหร่?',47)});
C(2,sc=>{glow(sc,540,650,300);BIG(sc,'ISO SOY',180,408);A(sc,tub(385),{x:370,y:647});
 const P=(t,w,hh,fs)=>`<rect x="${-w/2}" y="${-hh/2}" width="${w}" height="${hh}" rx="28" fill="#fff"/><rect x="${-w/2+13}" y="${-hh/2+13}" width="${w-26}" height="${hh-26}" rx="18" fill="none" stroke="#DF2026" stroke-width="12"/><text y="${fs*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#DF2026">${t}</text>`;
 A(sc,`<g ${SH}>${P('หมดโปร',410,158,103)}</g>`,{x:690,y:772,r:-7});
 A(sc,`<g transform="scale(.53 .8)">${stamper().replace('translate(0 -14) scale(.6)','translate(0 -14) scale(1.02 .676)')}</g>`,{x:775,y:580,r:-7});
 PILL(sc,'ราคาจะ[ขึ้นไปเท่าไหร่] ?',53)});
C(3,sc=>{glow(sc,600,640,300);WH(sc,'กดเลย หรือ [รอก่อน ?]',90,372);
 const L=light(9).replace(/<circle cy="-?150" r="120"[^>]*>/g,'').replace(/<circle cy="(-150|-2|146)" r="62" fill="#2A2E37"/g,(m,y)=>`<circle cy="${y}" r="62" fill="${{'-150':RED,'-2':GLD,'146':GR2}[y]}"`);
 A(sc,L,{x:265,y:633,s:.86});A(sc,tub(415),{x:640,y:640});PILL(sc,'[ISO SOY] ราคาไหนถึงคุ้ม?',52)});
'''
p=open('index.html').read();assert s in p
open('cover.html','w').write(p.replace(s,h+c))
