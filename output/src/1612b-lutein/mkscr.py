import sys,json,re
o=json.loads(sys.argv[1]);out=sys.argv[2]
s=open('cover.html').read()
a=s.index("let rays='';");b=s.index("document.getElementById('s')")
js=r'''
const O=__OPTS__;const rad=x=>x*Math.PI/180;let beams='',defs='',fl='',cone='';
const AX=570,AY=690,AR=150,PHX=O.dev=='mon'?945:975,PHY=690,SX=O.dev=='mon'?PHX-120:PHX-58;
function beam(i,P,d,r,L1,L2){const S=[P[0]-d[0]*L1,P[1]-d[1]*L1],E=[P[0]+r[0]*L2,P[1]+r[1]*L2];
 defs+=`<linearGradient id="bi${i}" gradientUnits="userSpaceOnUse" x1="${S[0]}" y1="${S[1]}" x2="${P[0]}" y2="${P[1]}"><stop offset="0" stop-color="#4FC3F7" stop-opacity=".6"/><stop offset=".6" stop-color="#4FC3F7" stop-opacity=".95"/><stop offset="1" stop-color="#E1F5FE"/></linearGradient>
 <linearGradient id="bo${i}" gradientUnits="userSpaceOnUse" x1="${P[0]}" y1="${P[1]}" x2="${E[0]}" y2="${E[1]}"><stop offset="0" stop-color="#E1F5FE"/><stop offset=".45" stop-color="#4FC3F7" stop-opacity=".85"/><stop offset="1" stop-color="#4FC3F7" stop-opacity="0"/></linearGradient>`;
 const ln=(A,B,st,w,op)=>`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${st}" stroke-width="${w}" stroke-linecap="round" opacity="${op||1}"/>`;
 beams+=`<g style="filter:drop-shadow(0 0 ${O.glow||12}px rgba(79,195,247,.95))">${ln(S,P,`url(#bi${i})`,O.wi)}${O.splash?'':ln(P,E,`url(#bo${i})`,O.wo)}</g>${O.splash?[-65,-30,0,30,65].map((g,k)=>{const c=Math.cos(rad(g)),z=Math.sin(rad(g)),a0=O.wi*.9,a1=a0+(k%2?26:40);return ln([P[0]+c*a0,P[1]+z*a0],[P[0]+c*a1,P[1]+z*a1],'#BFEBFF',7)}).join(''):''}${ln([S[0]*.5+P[0]*.5,S[1]*.5+P[1]*.5],P,'#fff',O.wi*.35,.75)}`;
 if(O.arrows!==false){const ah=(M,dd,sc)=>`<path d="M-13 -13L4 0L-13 13" transform="translate(${M[0]} ${M[1]}) rotate(${Math.atan2(dd[1],dd[0])*180/Math.PI}) scale(${sc})" stroke="#DFF5FF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 beams+=ah([S[0]*.5+P[0]*.5,S[1]*.5+P[1]*.5],d,O.wi/18)+(O.ao?ah([P[0]+r[0]*L2*.62,P[1]+r[1]*L2*.62],r,O.wo/11):'');}
 fl+=`<g transform="translate(${P[0]} ${P[1]})"><circle r="${O.fr||48}" fill="url(#flash)"/>${sparkle(O.sp||26)}</g>`;}
const angs=O.angs;
if(O.cone){const t=angs[0],bt=angs[angs.length-1];const P1=[AX+AR*Math.cos(rad(t)),AY+AR*Math.sin(rad(t))],P2=[AX+AR*Math.cos(rad(bt)),AY+AR*Math.sin(rad(bt))];
 cone=`<path d="M${SX} ${PHY-95}L${P1[0]} ${P1[1]-30}L${P2[0]} ${P2[1]+30}L${SX} ${PHY+95}z" fill="url(#cg)"/>`;
 defs+=`<linearGradient id="cg" x1="1" x2="0"><stop offset="0" stop-color="#4FC3F7" stop-opacity=".45"/><stop offset="1" stop-color="#4FC3F7" stop-opacity=".12"/></linearGradient>`;}
angs.forEach((ph,i)=>{const P=[AX+AR*Math.cos(rad(ph)),AY+AR*Math.sin(rad(ph))];
 const ro=O.fan?rad(O.fan[i]):rad(35);const r=[Math.cos(ro),-Math.sin(ro)];beam(i,P,[-1,0],r,SX-P[0],O.lo||100)});
const dev=O.dev=='mon'?`<g transform="translate(${PHX} ${PHY})"><rect x="-120" y="-95" width="240" height="160" rx="16" fill="#1B1D22" ${OL}/><rect x="-108" y="-83" width="216" height="136" rx="8" fill="${CY}"/><rect x="-92" y="-68" width="120" height="30" rx="6" fill="#fff" opacity=".55"/><rect x="-92" y="-28" width="180" height="22" rx="6" fill="#fff" opacity=".35"/><rect x="-92" y="4" width="140" height="22" rx="6" fill="#fff" opacity=".35"/><path d="M-30 65L-40 110H40L30 65z" fill="#1B1D22" ${OL}/><rect x="-70" y="106" width="140" height="16" rx="8" fill="#1B1D22" ${OL}/></g>`
 :`<g transform="translate(${PHX} ${PHY}) rotate(-6)">${phone(125)}</g>`;
'''.replace('__OPTS__',json.dumps(o))
t=s[:a]+js+s[b:]
t=t.replace("const PX=290,EX=765,EY=730;","const PX=235,EX=570,EY=690;")
t=t.replace("${pouch(270)}","${pouch(235)}").replace("translate(${PX} 668)","translate(${PX} 680)").replace('cx="${PX}" cy="668"','cx="${PX}" cy="680"')
t=t.replace("${eyeFront(250)}","${eyeFront(215)}")
t=re.sub(r'<path d="M\$\{EX-175\}[^>]*/>',
 '<path d="M${AX+AR*Math.cos(rad(-75))} ${AY+AR*Math.sin(rad(-75))}A${AR} ${AR} 0 0 1 ${AX+AR*Math.cos(rad(75))} ${AY+AR*Math.sin(rad(75))}" fill="none" stroke="${GOLD}" stroke-width="${O.aw||20}" stroke-linecap="round" style="filter:drop-shadow(0 0 18px rgba(246,195,67,.95))"/>'
 '<circle cx="${PHX}" cy="${PHY}" r="180" fill="url(#eg)"/>${cone}',t)
t=t.replace('<radialGradient id="eg">','<radialGradient id="flash"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".4" stop-color="#4FC3F7" stop-opacity=".6"/><stop offset="1" stop-color="#4FC3F7" stop-opacity="0"/></radialGradient>${defs}<radialGradient id="eg">')
t=t.replace("${rays}${sp}","${beams}${dev}${fl}")
open(out,'w').write(t)
