import re
s=open('scenes.js').read();h=s[:s.index("// ===================== 1 0")]
def fn(a,b):i=s.index(a);return s[i:s.index(b,i)]
h+=fn("const STW=770","const HIT=")+fn("function light(","// ===================== 8")
c=r'''
const PILL=(sc,t,fs)=>{const w=Math.min(960,[...t.replace(/[\[\]\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/g,'')].length*fs*.585+90);const m=t.replace(/\[(.*?)\]/g,'<tspan fill="#FFE27A">$1</tspan>');
 return A(sc,`<g ${SH}><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.9}" rx="${fs*.95}" fill="${RED}" ${K6}/></g><text y="${fs*.35}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#fff" xml:space="preserve">${m}</text>`,{x:540,y:930})};
const BIG=(sc,t,fs,y,x)=>A(sc,`<text y="11" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#7A5B2E" stroke="${INK}" stroke-width="24" paint-order="stroke" stroke-linejoin="round">${t}</text><text text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#FFD766" stroke="${INK}" stroke-width="15" paint-order="stroke" stroke-linejoin="round">${t}</text>`,{x:x||540,y});
const WH=(sc,t,fs,y)=>A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#fff" stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round" xml:space="preserve">${t.replace(/\[(.*?)\]/g,'<tspan fill="#FFD766">$1</tspan>')}</text>`,{x:540,y});
const C=(i,f)=>scene({s:i*10,e:i*10+10,cam:[[0,1,540,540],[99,1,540,540]],caps:[],build:f});
// 1 the old price is crossed out
C(0,sc=>{glow(sc,540,590,340);BIG(sc,'ISO SOY',190,300);A(sc,tub(440),{x:540,y:560});A(sc,s1413(540),{x:540,y:755,r:-3});
 A(sc,`<path d="M-50 -22L150 -48" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M-50 -22L150 -48" stroke="#FFD766" stroke-width="8" stroke-linecap="round"/>`,{x:540,y:755});PILL(sc,'ราคานี้[ไม่มีแล้ว] ?',62)});
// 2 price tag with a question mark
C(1,sc=>{glow(sc,540,610,340);WH(sc,'หมดโปรแล้ว',108,205);WH(sc,'[ซื้อดีไหม ?]',140,378);A(sc,tub(440),{x:470,y:648});A(sc,tag('?',ORG,INK,290,170),{x:780,y:650,r:11});PILL(sc,'[ISO SOY] ตอนนี้ราคาเท่าไหร่?',50)});
// 3 the hand has just stamped it
C(2,sc=>{glow(sc,540,590,340);BIG(sc,'ISO SOY',190,300);A(sc,tub(480),{x:400,y:610});
 const P=(t,w,hh,fs)=>`<rect x="${-w/2}" y="${-hh/2}" width="${w}" height="${hh}" rx="28" fill="#fff"/><rect x="${-w/2+13}" y="${-hh/2+13}" width="${w-26}" height="${hh-26}" rx="18" fill="none" stroke="#DF2026" stroke-width="12"/><text y="${fs*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#DF2026">${t}</text>`;
 A(sc,`<g ${SH}>${P('หมดโปร',470,180,118)}</g>`,{x:695,y:755,r:-7});
 A(sc,`<g transform="scale(.62 .95)">${stamper().replace('translate(0 -14) scale(.6)','translate(0 -14) scale(1.02 .665)')}</g>`,{x:850,y:520,r:-7});
 PILL(sc,'ราคาจะ[ขึ้นไปเท่าไหร่] ?',60)});
// 4 traffic light
C(3,sc=>{glow(sc,600,610,340);WH(sc,'กดเลย หรือ [รอก่อน ?]',90,300);
 const L=light(9).replace(/<circle cy="-?150" r="120"[^>]*>/g,'').replace(/<circle cy="(-150|-2|146)" r="62" fill="#2A2E37"/g,(m,y)=>`<circle cy="${y}" r="62" fill="${{'-150':RED,'-2':GLD,'146':GR2}[y]}"`);
 A(sc,L,{x:265,y:590,s:1.02});A(sc,tub(480),{x:645,y:605});PILL(sc,'[ISO SOY] ราคาไหนถึงคุ้ม?',58)});
'''
p=open('index.html').read();assert s in p
open('cover.html','w').write(p.replace(s,h+c))
