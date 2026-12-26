import re
s=open('scenes.js').read();h=s[:s.index("// ===================== 1 0")]
def fn(a,b):i=s.index(a);return s[i:s.index(b,i)]
h+="\n";h+=fn("const STW=770","const HIT=")+fn("function light(","// ===================== 8")
c=r'''
const PILL=(sc,t,fs)=>{const w=Math.min(960,[...t.replace(/[\[\]\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/g,'')].length*fs*.585+90);const m=t.replace(/\[(.*?)\]/g,'<tspan fill="#FFE27A">$1</tspan>');
 return A(sc,`<g ${SH}><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.9}" rx="${fs*.95}" fill="${RED}" ${K6}/></g><text y="${fs*.35}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#fff" xml:space="preserve">${m}</text>`,{x:540,y:972-fs*.95})};
const BIG=(sc,t,fs,y,x)=>A(sc,`<text y="11" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#7A5B2E" stroke="${INK}" stroke-width="24" paint-order="stroke" stroke-linejoin="round">${t}</text><text text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#FFD766" stroke="${INK}" stroke-width="15" paint-order="stroke" stroke-linejoin="round">${t}</text>`,{x:x||540,y});
const WH=(sc,t,fs,y)=>A(sc,`<text text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#fff" stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round" xml:space="preserve">${t.replace(/\[(.*?)\]/g,'<tspan fill="#FFD766">$1</tspan>')}</text>`,{x:540,y});
const C=(i,f)=>scene({s:i*10,e:i*10+10,cam:[[0,1,540,540],[99,1,540,540]],caps:[],build:f});
// v2 (user: covers must tell what the clip is about + natural curiosity). safe frame x 112–968, y 268–973 (of 1080)
const PR=(sc,t,c,fg,x,y,fs,w,r)=>A(sc,`<g ${SH}><rect x="${-w/2}" y="${-fs*.82}" width="${w}" height="${fs*1.64}" rx="22" fill="${c}" stroke="#fff" stroke-width="7"/></g><text y="${fs*.36}" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="${fg}">${t}</text>`,{x,y,r:r||0});
// 1 same tub, three prices
C(0,sc=>{glow(sc,540,700,330);WH(sc,'ถังเดียวกันแท้ๆ',100,370);WH(sc,'ทำไมราคา[ไม่เท่ากัน] ?',90,494);
 [[250,'฿14XX',GR2,'#fff'],[540,'฿16XX',GLD,INK],[830,'฿21XX',RED,'#fff']].forEach(([x,p,c,f])=>{A(sc,tub(268),{x,y:696});PR(sc,p,c,f,x,896,72,262)})});
// 2 the price where you should wait
C(1,sc=>{glow(sc,540,700,330);WH(sc,'ถ้าเห็นราคานี้',92,378);WH(sc,'[อย่าเพิ่งกด !]',138,526);A(sc,tub(395),{x:322,y:758});
 PR(sc,'฿21XX','#fff','#E8003F',748,672,118,410);
 A(sc,`<g ${SH}><rect x="-195" y="-68" width="390" height="136" rx="68" fill="#FE2C55" stroke="${INK}" stroke-width="7"/></g><text y="26" text-anchor="middle" font-family="K" font-weight="900" font-size="74" fill="#fff" dx="-48">ซื้อเลย</text>`,{x:748,y:876});
 A(sc,`<circle r="62" fill="none" stroke="#fff" stroke-width="28"/><path d="M-43 -43L43 43" stroke="#fff" stroke-width="28"/><circle r="62" fill="none" stroke="#DF2026" stroke-width="17"/><path d="M-43 -43L43 43" stroke="#DF2026" stroke-width="17"/>`,{x:885,y:876})});
// 3 missed the promo
C(2,sc=>{glow(sc,540,700,330);WH(sc,'พลาดโปรไปแล้ว',96,366);WH(sc,'[ซื้อตอนนี้แพงไหม ?]',92,494);A(sc,tub(400),{x:330,y:755});
 A(sc,`<path d="M-120 130L0 0L120 130" stroke="${GLD}" stroke-width="10" fill="none" stroke-linejoin="round"/><circle r="16" fill="${GLD}" ${K6}/><g transform="translate(0 124) scale(.76)">${sign('หมดโปร',RED,'#fff')}</g>`,{x:755,y:566,r:3});
 A(sc,txt('?',185,'#FFD766',20),{x:755,y:966})});
// 4 which days are cheapest
C(3,sc=>{glow(sc,540,700,330);WH(sc,'โปรตีนถังนี้',92,378);WH(sc,'[ซื้อช่วงไหนถูกสุด ?]',92,498);
 A(sc,`<g ${SH}><rect x="-250" y="-215" width="500" height="430" rx="26" fill="${CRM}" ${K6}/><path d="M-250 -125V-189Q-250 -215 -224 -215H224Q250 -215 250 -189V-125Z" fill="${ORG}" ${K6}/></g>${[-140,140].map(x=>`<rect x="${x-10}" y="-240" width="20" height="54" rx="10" fill="#C9D2DE" stroke="${INK}" stroke-width="5"/>`).join('')}<text y="-147" text-anchor="middle" font-family="K" font-weight="900" font-size="60" fill="${INK}">ราคา</text>${[0,1,2,3,4,5,6,7,8].map(i=>{const x=(i%3-1)*152,y=-70+(i/3|0)*106,c=[GR2,GLD,RED,GLD,RED,GR2,RED,GR2,GLD][i];return `<rect x="${x-66}" y="${y-44}" width="132" height="92" rx="18" fill="${c}"/><text x="${x}" y="${y+30}" text-anchor="middle" font-family="K" font-weight="900" font-size="78" fill="${c===GLD?INK:'#fff'}">?</text>`}).join('')}`,{x:712,y:756});
 A(sc,tub(375),{x:305,y:767})});
'''
p=open('index.html').read();assert s in p
open('cover.html','w').write(p.replace(s,h+c))
