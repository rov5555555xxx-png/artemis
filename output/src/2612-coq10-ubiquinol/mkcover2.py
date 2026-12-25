# covers with the final opening art (two people, hand style A)
s=open('scenes.js').read();h=s[:s.index("// ===================== 1a")]
old=open('mkcover.py').read();c0=old[old.index("function T(sc"):old.index("// 1 hands fighting")]
a=s.index("  // two people, both hands each");b=s.index("  // topic word: on screen");tug=s[a:b]
for x,y in [("t<2.05?1:0","1"),("Math.min(t,1.7)","t"),("far?728:806","far?886:964"),("t>1.6?0:",""),("t<1.6?L*(1-u):0","L*(1-u)")]:
    assert x in tug,x
    tug=tug.replace(x,y)
c=c0+r'''
const BIG=(sc,t,fs,y)=>A(sc,`<text y="11" text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#7A5B2E" stroke="${INK}" stroke-width="24" paint-order="stroke" stroke-linejoin="round">${t}</text><text text-anchor="middle" font-family="K" font-weight="900" font-size="${fs}" fill="#FFD766" stroke="${INK}" stroke-width="15" paint-order="stroke" stroke-linejoin="round">${t}</text>`,{x:540,y});
function tug(sc,dir){const k=()=>.95*dir,gone=()=>0,bx=()=>({x:540+30*dir,y:676,r:6*dir,s:.98});
 const pt=(o,lx,ly)=>{const a=o.r*Math.PI/180,c=Math.cos(a),n=Math.sin(a);return[o.x+o.s*(lx*c-ly*n),o.y+o.s*(lx*n+ly*c)]};
 glow(sc,540,660,330);
'''+tug+r'''
 return{ring(){const o=bx(),l=lab(320),p=pt(o,l.x,l.y);ring(sc,p[0],p[1],114,50,0,6*dir-3,null,10)}}}
C(0,sc=>{tug(sc,1);BIG(sc,'โคคิวเท็น',186,412);PILL(sc,'แย่งกัน[ทำไม] ?',62)});
C(1,sc=>{tug(sc,-1);T(sc,`แย่งกัน${hy('ทำไม')} ?`,124,262);PILL(sc,'[โคคิวเท็น]กล่องนี้มีอะไร?',54)});
C(2,sc=>{tug(sc,1).ring();BIG(sc,'โคคิวเท็น',186,412);PILL(sc,'[ฟอร์มไหน]ที่หลายคนหา?',56)});
C(3,sc=>{tug(sc,-1).ring();T(sc,`ซื้อ${hy('โคคิวเท็น')} ดูตรงไหน ?`,80,298);PILL(sc,'เห็น[คำนี้]บนกล่องหรือยัง?',54)});
'''
p=open('index.html').read();assert s in p
open('cov2.html','w').write(p.replace(s,h+c))
