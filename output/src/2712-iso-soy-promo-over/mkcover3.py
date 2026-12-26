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
const X=(sc,x,y,w,h,r,sw)=>A(sc,`<path d="M${-w} ${-h}L${w} ${h}M${w} ${-h}L${-w} ${h}" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round"/>`,{x,y,r:r||0});
// A price + buy button, no ban sign
C(0,sc=>{glow(sc,540,700,330);WH(sc,'ถ้าเห็นราคานี้',92,378);WH(sc,'[อย่าเพิ่งกด !]',138,526);A(sc,tub(395),{x:322,y:758});
 PR(sc,'฿21XX','#fff','#E8003F',748,672,118,410);
 A(sc,`<g ${SH}><rect x="-195" y="-68" width="390" height="136" rx="68" fill="#FE2C55" stroke="${INK}" stroke-width="7"/></g><text y="28" text-anchor="middle" font-family="K" font-weight="900" font-size="82" fill="#fff">ซื้อเลย</text>`,{x:748,y:876})});
// B three prices, the promo one is crossed out
C(1,sc=>{glow(sc,540,700,330);WH(sc,'ถังเดียวกันแท้ๆ',100,370);WH(sc,'ทำไมราคา[ไม่เท่ากัน] ?',90,494);
 [[250,'฿14XX',GR2,'#fff'],[540,'฿16XX',GLD,INK],[830,'฿21XX',RED,'#fff']].forEach(([x,p,c,f])=>{A(sc,tub(268),{x,y:696});PR(sc,p,c,f,x,896,72,262)});X(sc,250,896,112,42,0,9)});
// C real promo price on the tub, crossed out
C(2,sc=>{glow(sc,540,700,330);WH(sc,'ราคานี้ไม่มีแล้ว',94,380);WH(sc,'[ตอนนี้เหลือเท่าไหร่ ?]',88,494);A(sc,tub(360),{x:540,y:712});A(sc,s1413(590),{x:540,y:872,r:-2});X(sc,540,872,275,72,-2,10)});
'''
p=open('index.html').read();assert s in p
open('cover.html','w').write(p.replace(s,h+c))
